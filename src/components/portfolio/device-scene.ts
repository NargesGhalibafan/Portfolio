import {
  ACESFilmicToneMapping, CanvasTexture, DirectionalLight, Group, HemisphereLight, MathUtils, Mesh,
  MeshBasicMaterial, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene, Vector3, WebGLRenderer,
  Texture, type Material
} from "three";
import {RoomEnvironment} from "three/addons/environments/RoomEnvironment.js";
import {laptopModel, loadDeviceHardware, pencilModel, tabletModel} from "./device-models";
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

export async function mountDeviceScene(
  mount: HTMLDivElement, story: DeviceStory, getProgress: () => number, isCurrent: () => boolean
) {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({alpha: true, antialias: true, powerPreference: "low-power"});
  } catch {
    return;
  }

  renderer.setClearColor(0, 0);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.26;
  const canvas = renderer.domElement;

  let hardware: Awaited<ReturnType<typeof loadDeviceHardware>>;
  try {
    hardware = await loadDeviceHardware();
  } catch {
    renderer.dispose();
    renderer.forceContextLoss();
    return;
  }
  if (!isCurrent()) {
    renderer.dispose();
    renderer.forceContextLoss();
    return;
  }

  const screens = deviceScreens(story, wake);
  const laptop = laptopModel(screens.laptop, hardware);
  const {tablet, screenBounds} = tabletModel(screens.tablet, hardware);
  const pencil = pencilModel(hardware);
  tablet.add(pencil);
  mount.append(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, 0.1, 85);
  const target = new Vector3();
  const room = new RoomEnvironment();
  const pmrem = new PMREMGenerator(renderer);
  const environment = pmrem.fromScene(room, 0.055);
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

  const devices = new Group();
  devices.add(laptop.base, tablet, laptopShadow, tabletShadow);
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
    const sketchProgress = ease(progress, 0.665, 0.925);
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

    tablet.position.set(direction * (7.5 * (1 - tabletArrival) - focus * 0.44 + profile * 0.35), 0.27 + tabletArrival * 0.21, 0);
    tablet.rotation.set(
      mix(0.32, 0.92, tabletArrival) - work * 0.46 + profile * 0.26 - rest * 0.4,
      direction * (0.25 * (1 - tabletArrival) - profile * 0.42 + rest * 0.57),
      direction * (0.055 + tabletArrival * 0.07 - profile * 0.16 + rest * 0.06)
    );
    tablet.scale.setScalar(1 + focus * 0.06 - work * 0.17 + rest * 0.07);
    tablet.visible = progress >= 0.5;
    tabletShadow.visible = tablet.visible;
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

    screens.redraw(progress, ink, designAlpha);
    renderer.render(scene, camera);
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

  return {
    wake,
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("pointermove", onPointer);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      canvas.remove();
      delete mount.dataset.rendered;

      const materials = new Set<Material>();
      devices.traverse(object => {
        if (object instanceof Mesh) {
          object.geometry.dispose();
          const slots = Array.isArray(object.material) ? object.material : [object.material];
          slots.forEach(material => materials.add(material));
        }
      });
      const textures = new Set<Texture>();
      materials.forEach(material => {
        for (const value of Object.values(material)) {
          if (value instanceof Texture) textures.add(value);
        }
        material.dispose();
      });
      textures.delete(screens.laptop);
      textures.delete(screens.tablet);
      textures.forEach(texture => texture.dispose());
      screens.dispose();
      environment.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    }
  };
}
