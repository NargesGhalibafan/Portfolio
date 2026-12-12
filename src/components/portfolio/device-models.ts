import {
  Box3, CylinderGeometry, DoubleSide, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PlaneGeometry, SRGBColorSpace, TextureLoader, type Material, type Texture
} from "three";
import {RoundedBoxGeometry} from "three/addons/geometries/RoundedBoxGeometry.js";
import {GLTFLoader} from "three/addons/loaders/GLTFLoader.js";

import {hardwarePath} from "./device-story";

export async function loadDeviceHardware() {
  const loader = new TextureLoader();
  const [deck, lid, pencil, model] = await Promise.all([
    loader.loadAsync(`${hardwarePath}/macbook-m4-keyboard.webp`),
    loader.loadAsync(`${hardwarePath}/macbook-m4-lid.webp`),
    loader.loadAsync(`${hardwarePath}/apple-pencil-pro.webp`),
    new GLTFLoader().loadAsync(`${hardwarePath}/ipad-pro-space-black.glb`)
  ]);

  for (const texture of [deck, lid, pencil]) {
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 8;
  }

  return {deck, lid, pencil, tablet: model.scene};
}

type Hardware = Awaited<ReturnType<typeof loadDeviceHardware>>;

const aluminum = new MeshStandardMaterial({color: "#27272b", metalness: 0.82, roughness: 0.39});
const edge = new MeshStandardMaterial({color: "#343439", metalness: 0.75, roughness: 0.33});
const recess = new MeshStandardMaterial({color: "#101014", metalness: 0.24, roughness: 0.58});
const glass = new MeshStandardMaterial({color: "#0a0a0d", metalness: 0.04, roughness: 0.6});
const ceramic = new MeshStandardMaterial({color: "#eee7de", metalness: 0.08, roughness: 0.32});

function body(parent: Group, material: Material, dimensions: [number, number, number], radius: number, x: number, y: number, z: number) {
  const part = new Mesh(new RoundedBoxGeometry(...dimensions, 3, radius), material);
  part.position.set(x, y, z);
  parent.add(part);
}

function photo(parent: Group, texture: Texture, width: number, height: number, angle: number, y: number, z: number) {
  const surface = new Mesh(new PlaneGeometry(width, height), new MeshBasicMaterial({
    map: texture, alphaTest: 0.45, toneMapped: false
  }));
  surface.rotation.x = angle;
  surface.position.set(0, y, z);
  parent.add(surface);
  return surface;
}

export function laptopModel(texture: Texture, hardware: Hardware) {
  const base = new Group();
  body(base, aluminum, [4.85, 0.15, 3.435], 0.069, 0, 0, 0);
  body(base, edge, [4.807, 0.037, 3.393], 0.018, 0, 0.058, 0);
  photo(base, hardware.deck, 4.79, 3.389, -Math.PI / 2, 0.079, 0);
  [-1.12, -0.75, -0.37].forEach(z => {
    body(base, recess, [0.012, 0.048, 0.206], 0.006, -2.418, 0.01, z);
  });
  [0.15, 0.54].forEach(z => {
    body(base, recess, [0.012, 0.045, 0.24], 0.006, 2.418, 0.01, z);
  });
  body(base, recess, [0.64, 0.046, 0.05], 0.015, 0, 0.045, 1.716);
  body(base, recess, [3.69, 0.088, 0.127], 0.032, 0, 0.092, -1.65);

  const lid = new Group();
  lid.position.set(0, 0.127, -1.665);
  body(lid, aluminum, [4.82, 0.095, 3.37], 0.045, 0, 0.018, 1.677);
  const back = photo(lid, hardware.lid, 4.77, 3.36, -Math.PI / 2, 0.067, 1.676);
  back.rotateZ(Math.PI);
  body(lid, glass, [4.769, 0.026, 3.309], 0.012, 0, -0.024, 1.67);
  photo(lid, texture, 4.594, 3.016, Math.PI / 2, -0.039, 1.739);
  base.add(lid);
  return {base, lid};
}

export function tabletModel(texture: Texture, hardware: Hardware) {
  const tablet = hardware.tablet;
  const screen = tablet.getObjectByName("LiveDisplay");
  if (!(screen instanceof Mesh)) throw Error("The iPad asset is missing its display surface");
  const originalMaterial = screen.material;
  screen.position.y += 0.006;
  const screenBounds = new Box3().setFromObject(screen);
  texture.flipY = false;
  texture.channel = 1;
  screen.material = new MeshBasicMaterial({map: texture, toneMapped: false, side: DoubleSide});
  if (!Array.isArray(originalMaterial)) originalMaterial.dispose();
  return {tablet, screenBounds};
}

export function pencilModel(hardware: Hardware) {
  const pencil = new Group();
  const tip = new Mesh(new CylinderGeometry(0.048, 0.009, 0.155, 20), ceramic);
  tip.position.y = 0.0775;
  pencil.add(tip);

  const shaft = new Mesh(new CylinderGeometry(0.046, 0.046, 1.54, 24), ceramic);
  shaft.position.y = 0.918;
  pencil.add(shaft);
  const end = new Mesh(new CylinderGeometry(0.033, 0.046, 0.034, 20), ceramic);
  end.position.y = 1.70;
  pencil.add(end);

  // The official product image supplies the engraving and real finish on the flat barrel face.
  const engraving = new Mesh(new PlaneGeometry(0.093, 1.708), new MeshBasicMaterial({
    map: hardware.pencil, alphaTest: 0.5, toneMapped: false, side: DoubleSide
  }));
  engraving.position.set(0, 0.854, 0.048);
  pencil.add(engraving);
  return pencil;
}
