import {
  ACESFilmicToneMapping, CanvasTexture, DirectionalLight, Group, HemisphereLight, MathUtils, Mesh,
  MeshBasicMaterial, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene, Vector3, WebGLRenderer,
  Texture, type BufferGeometry, type Material, type Object3D
} from "three";
import {RoomEnvironment} from "three/addons/environments/RoomEnvironment.js";
import {fetchTabletModel, laptopModel, loadLaptopHardware, loadPencilTexture, parseTabletModel, pencilModel, tabletModel} from "./device-models";
import {deviceScreens, inkSegments, tabletTextureSize} from "./device-screens";
import type {DeviceStory} from "./device-story";

const ease = MathUtils.smoothstep;
const mix = MathUtils.lerp;

function shadowTexture() {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 128;
  const context = tile.getContext("2d");
  if (context) {
    const shadow = context.createRadialGradient(64, 64, 10, 64, 64, 64);
    shadow.addColorStop(0, "rgba(12, 8, 17, .85)");
    shadow.addColorStop(0.55, "rgba(12, 8, 17, .47)");
    shadow.addColorStop(1, "rgba(12, 8, 17, 0)");
    context.fillStyle = shadow;
    context.fillRect(0, 0, 128, 128);
  }
  return new CanvasTexture(tile);
}

function modelMaterials(model: Object3D) {
  const materials = new Set<Material>();
  const geometries = new Set<BufferGeometry>();
  model.traverse(object => {
    if (!(object instanceof Mesh)) return;
    geometries.add(object.geometry);
    const slots = Array.isArray(object.material) ? object.material : [object.material];
    slots.forEach(material => materials.add(material));
  });
  return {materials, geometries};
}

function materialTextures(materials: Set<Material>) {
  const textures = new Set<Texture>();
  materials.forEach(material => {
    for (const value of Object.values(material)) {
      if (value instanceof Texture) textures.add(value);
    }
  });
  return textures;
}

function disposeModel(model: Object3D, ...screenTextures: Texture[]) {
  const {materials, geometries} = modelMaterials(model);
  const textures = materialTextures(materials);
  screenTextures.forEach(texture => textures.delete(texture));
  geometries.forEach(geometry => geometry.dispose());
  materials.forEach(material => material.dispose());
  textures.forEach(texture => texture.dispose());
}

function waitForIdle() {
  return new Promise<void>(resolve => {
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(() => resolve(), {timeout: 100});
    } else {
      window.setTimeout(resolve, 16);
    }
  });
}

export async function mountDeviceScene(
  mount: HTMLDivElement, story: DeviceStory, getProgress: () => number, isScrolling: () => boolean, isCurrent: () => boolean
) {
  // Keep the responsive illustration in view until the current scroll gesture settles.
  async function waitForScrollIdle() {
    while (isCurrent()) {
      await waitForIdle();
      if (!isScrolling()) return isCurrent();
      await new Promise(resolve => window.setTimeout(resolve, 120));
    }
    return false;
  }

  let hardware: Awaited<ReturnType<typeof loadLaptopHardware>>;
  try {
    hardware = await loadLaptopHardware();
  } catch {
    return;
  }
  if (!await waitForScrollIdle()) {
    hardware.deck.dispose();
    hardware.lid.dispose();
    return;
  }

  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({alpha: true, antialias: true, powerPreference: "low-power"});
  } catch {
    hardware.deck.dispose();
    hardware.lid.dispose();
    return;
  }
  renderer.setClearColor(0, 0);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.26;
  const canvas = renderer.domElement;

  const screens = deviceScreens(story, wake);
  const laptop = laptopModel(screens.laptop, hardware);
  mount.append(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, 0.1, 85);
  const target = new Vector3();
  const room = new RoomEnvironment();
  const pmrem = new PMREMGenerator(renderer);
  const environment = pmrem.fromScene(room, 0.055, 0.1, 100, {size: 128});
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.78;
  room.dispose();
  pmrem.dispose();

  const shadowMap = shadowTexture();
  const laptopShadow = new Mesh(new PlaneGeometry(6.6, 4), new MeshBasicMaterial({
    map: shadowMap, transparent: true, depthWrite: false, opacity: 0.72
  }));
  const tabletShadow = new Mesh(new PlaneGeometry(6.3, 4), new MeshBasicMaterial({
    map: shadowMap, transparent: true, depthWrite: false, opacity: 0.60
  }));
  [laptopShadow, tabletShadow].forEach(shadow => {
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -0.19;
  });
  tabletShadow.visible = false;

  const devices = new Group();
  devices.add(laptop.base, laptopShadow, tabletShadow);
  scene.add(devices);
  const key = new DirectionalLight("#ffeee9", 2.85);
  key.position.set(-5.3, 7.7, 7);
  const rim = new DirectionalLight("#ddd8ff", 2.8);
  rim.position.set(6, 3.4, -5.2);
  const fill = new HemisphereLight("#e3d8f6", "#6a493c", 1.02);
  scene.add(key, rim, fill);

  const direction = story.direction === "rtl" ? -1 : 1;
  let progress = getProgress();
  let pointer = 0;
  let easedPointer = 0;
  let width = 1;
  let height = 1;
  let frame = 0;
  let lastFrameTime = 0;
  let contextLost = false;
  let disposed = false;
  const tabletRequest = new AbortController();
  let tabletRig: (ReturnType<typeof tabletModel> & {pencil: Group}) | undefined;

  function warmTabletGeometry(tablet: Group) {
    const warmScene = new Scene();
    warmScene.environment = scene.environment;
    warmScene.environmentIntensity = scene.environmentIntensity;
    warmScene.add(key.clone(), rim.clone(), fill.clone(), tablet);
    const warmCamera = new PerspectiveCamera(35, 1, 0.1, 85);
    warmCamera.position.set(0, 7, 11);
    warmCamera.lookAt(0, 0, 0);
    tablet.visible = true;
    try {
      // Use the onscreen shader variants, with only a tiny scissor region to rasterize.
      renderer.setScissor(0, 0, 2, 2);
      renderer.setScissorTest(true);
      renderer.render(warmScene, warmCamera);
    } finally {
      renderer.setScissorTest(false);
      tablet.visible = false;
      devices.add(tablet);
    }
  }

  async function prepareTablet() {
    await waitForIdle();
    if (disposed || !isCurrent()) return;

    const modelTask = fetchTabletModel(tabletRequest.signal).then(async buffer => {
      if (await waitForScrollIdle()) return parseTabletModel(buffer);
      throw Error("The device scene was closed");
    });
    const [model, pencilTexture] = await Promise.allSettled([modelTask, loadPencilTexture()]);
    if (disposed || !isCurrent() || model.status === "rejected" || pencilTexture.status === "rejected") {
      if (model.status === "fulfilled") disposeModel(model.value);
      if (pencilTexture.status === "fulfilled") pencilTexture.value.dispose();
      return;
    }

    const tablet = model.value;
    try {
      const {screenBounds} = tabletModel(screens.tablet, tablet);
      const pencil = pencilModel(pencilTexture.value);
      tablet.add(pencil);
      tablet.visible = false;
      devices.add(tablet);
      screens.prepareDesign();
      screens.redrawTablet(0, 0);

      // Prepare materials against the live lighting while the photo fills in for the model.
      if (!await waitForScrollIdle()) return;
      if (!contextLost) await renderer.compileAsync(tablet, camera, scene);
      for (const texture of materialTextures(modelMaterials(tablet).materials)) {
        if (!await waitForScrollIdle()) return;
        if (!contextLost) renderer.initTexture(texture);
      }
      if (!await waitForScrollIdle()) return;
      if (!contextLost) warmTabletGeometry(tablet);

      tabletRig = {tablet, screenBounds, pencil};
      wake();
    } catch {
      if (disposed) return;
      tablet.removeFromParent();
      disposeModel(tablet, screens.tablet, pencilTexture.value);
      pencilTexture.value.dispose();
    }
  }

  function resize() {
    width = Math.max(1, mount.clientWidth);
    height = Math.max(1, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width <= 750 ? 1.35 : 1.65));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    wake();
  }

  function paint() {
    const opening = ease(progress, 0, 0.25);
    const handoff = ease(progress, 0.49, 0.71);
    const tabletArrival = ease(progress, 0.50, 0.72);
    const focus = ease(progress, 0.85, 0.985);
    const work = ease(progress, 0.94, 1.37);
    const profile = ease(progress, 1.35, 2.08);
    const rest = ease(progress, 2.28, 3);

    const mobile = width <= 750;
    const distance = mobile ? Math.max(13, height / width * 10.6) : Math.max(10.85, height / width * 14.7);
    camera.position.set(
      direction * (mix(1.7, 0.25, opening) + handoff * 0.4 - profile * 1.5) + easedPointer * 0.32,
      mix(4.0, 2.55, opening) + handoff * 0.42 - work * 0.39 + profile * 1.6,
      distance - opening * (mobile ? 0.42 : 0.78) - tabletArrival * (mobile ? 0.22 : 0.34) + work * 1.4
    );
    target.set(0, mix(0.46, 1.24, opening) - tabletArrival * 0.85, 0);
    camera.lookAt(target);

    const inset = mobile
      ? 0.021 - work * 0.06 + profile * 0.12
      : 0.201 - work * 0.235 - profile * 0.104 + rest * 0.345;
    const down = mobile
      ? 0.253 - opening * 0.025 + tabletArrival * 0.009 - work * 0.19 + rest * 0.095
      : 0.035 - opening * 0.065 + tabletArrival * 0.046 - work * 0.01;
    camera.setViewOffset(width, height, -width * inset * direction, -height * down, width, height);

    laptop.lid.rotation.x = -(0.274 + opening * 1.52) * (1 - handoff) - handoff * 0.015;
    laptop.base.position.set(-direction * handoff * 8.2, -handoff * 0.29, -handoff * 0.8);
    laptop.base.rotation.y = -0.29 * direction * (1 - opening) + handoff * -0.42 * direction;
    laptop.base.visible = handoff < 0.998;
    laptopShadow.visible = laptop.base.visible;
    laptopShadow.position.x = laptop.base.position.x;
    laptopShadow.position.z = laptop.base.position.z;

    screens.redrawLaptop(progress);
    tabletShadow.visible = Boolean(tabletRig && progress >= 0.5);
    if (tabletRig) tabletRig.tablet.visible = tabletShadow.visible;
    if (tabletRig && tabletShadow.visible) {
      const {tablet, screenBounds, pencil} = tabletRig;
      const sketchProgress = ease(progress, 0.665, 0.925);
      tablet.position.set(direction * (7.5 * (1 - tabletArrival) - focus * 0.44 + profile * 0.35), 0.27 + tabletArrival * 0.21, 0);
      tablet.rotation.set(
        mix(0.32, 0.92, tabletArrival) - work * 0.46 + profile * 0.26 - rest * 0.4,
        direction * (0.25 * (1 - tabletArrival) - profile * 0.42 + rest * 0.57),
        direction * (0.055 + tabletArrival * 0.07 - profile * 0.16 + rest * 0.06)
      );
      tablet.scale.setScalar(1 + focus * 0.06 - work * 0.17 + rest * 0.07);
      tabletShadow.position.x = tablet.position.x;
      tabletShadow.position.y = tablet.position.y - tablet.scale.x * (1.8 * Math.abs(Math.sin(tablet.rotation.x)) + 0.3);
      tabletShadow.position.z = tablet.position.z + 0.25;

      const liveSketch = progress < 1;
      const ink = liveSketch ? sketchProgress : 1 - profile * 0.34 + rest * 0.34;
      const designAlpha = focus * (1 - profile * 0.77) + rest * 0.77 * focus;
      const {tip, lift} = inkSegments(ink);
      const drawing = ease(progress, 0.645, 0.713) * (1 - ease(progress, 0.923, 1.05));
      const nibX = mix(screenBounds.min.x, screenBounds.max.x, tip[0] / tabletTextureSize[0]);
      const nibZ = mix(screenBounds.min.z, screenBounds.max.z, tip[1] / tabletTextureSize[1]);
      const nibY = screenBounds.max.y + (lift ? 0.125 : 0.013);
      pencil.position.set(
        mix(2.46 - rest * 0.43, nibX, drawing),
        mix(0.17 - rest * 0.01, nibY, drawing),
        mix(0.75 - rest * 1.5, nibZ, drawing)
      );
      pencil.rotation.set(mix(-1.35, -0.32, drawing), 0, mix(-0.3 - rest * 1.13, -0.88, drawing));

      screens.redrawTablet(ink, designAlpha);
    }
    renderer.render(scene, camera);
    if (tabletShadow.visible && !contextLost && !mount.hasAttribute("data-tablet-rendered")) {
      mount.dataset.tabletRendered = "true";
    }
  }

  function render(time: number) {
    frame = 0;
    if (disposed || contextLost || document.hidden) return;
    const requested = getProgress();
    const elapsed = lastFrameTime ? Math.min(time - lastFrameTime, 160) : 16.7;
    lastFrameTime = time;
    progress = mix(progress, requested, 1 - Math.exp(-elapsed / 87));
    easedPointer = mix(easedPointer, pointer, 1 - Math.exp(-elapsed / 115));
    paint();
    if (Math.abs(progress - requested) > 0.00015 || Math.abs(pointer - easedPointer) > 0.007) {
      wake();
    } else {
      lastFrameTime = 0;
    }
  }

  function wake() {
    if (!frame && !disposed && !contextLost && !document.hidden) {
      frame = requestAnimationFrame(render);
    }
  }

  function onPointer(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    pointer = event.clientX / window.innerWidth * 2 - 1;
    wake();
  }

  function onContextLost(event: Event) {
    event.preventDefault();
    contextLost = true;
    mount.removeAttribute("data-rendered");
    mount.removeAttribute("data-tablet-rendered");
  }

  function onContextRestored() {
    contextLost = false;
    paint();
    mount.dataset.rendered = "true";
    wake();
  }

  const sizeObserver = new ResizeObserver(resize);
  sizeObserver.observe(mount);
  document.addEventListener("visibilitychange", wake);
  window.addEventListener("pointermove", onPointer, {passive: true});
  canvas.addEventListener("webglcontextlost", onContextLost);
  canvas.addEventListener("webglcontextrestored", onContextRestored);
  void document.fonts.ready.then(() => {
    if (!disposed) {
      screens.refreshFonts();
      wake();
    }
  });
  resize();
  paint();
  mount.dataset.rendered = "true";
  void prepareTablet();

  return {
    wake,
    dispose() {
      disposed = true;
      tabletRequest.abort();
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("pointermove", onPointer);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      canvas.remove();
      delete mount.dataset.rendered;
      delete mount.dataset.tabletRendered;
      disposeModel(devices, screens.laptop, screens.tablet);
      screens.dispose();
      environment.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    }
  };
}
