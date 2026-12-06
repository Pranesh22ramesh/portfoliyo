import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export type SculptureKind = 'mark' | 'processor';

const material = (color: string, metalness: number, roughness: number) =>
  new THREE.MeshStandardMaterial({ color, metalness, roughness });

function slab(width: number, height: number, depth: number, bevel: number) {
  const x = width / 2;
  const y = height / 2;
  const cut = bevel * 2;
  const outline = new THREE.Shape()
    .moveTo(-x + cut, -y).lineTo(x - cut, -y).lineTo(x, -y + cut)
    .lineTo(x, y - cut).lineTo(x - cut, y).lineTo(-x + cut, y)
    .lineTo(-x, y - cut).lineTo(-x, -y + cut).closePath();
  const geometry = new THREE.ExtrudeGeometry(outline, {
    depth, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, steps: 1,
  });
  return geometry.translate(0, 0, -depth / 2);
}

function addMesh(
  group: THREE.Group, geometry: THREE.BufferGeometry, surface: THREE.Material,
  x = 0, y = 0, z = 0,
) {
  const mesh = new THREE.Mesh(geometry, surface);
  mesh.position.set(x, y, z);
  group.add(mesh);
  return mesh;
}

function letter(isR: boolean) {
  const outer = new THREE.Shape().moveTo(0, 0).lineTo(.23, 0).lineTo(.23, .72);
  if (isR) outer.lineTo(.54, .72).lineTo(1.02, 0).lineTo(1.31, 0).lineTo(.81, .75);
  else outer.lineTo(.66, .72);
  outer.bezierCurveTo(1.02, .72, 1.23, .94, 1.23, 1.27)
    .bezierCurveTo(1.23, 1.63, 1.03, 1.83, .66, 1.83)
    .lineTo(0, 1.83).closePath();
  const counter = new THREE.Path().moveTo(.23, .96).lineTo(.23, 1.60).lineTo(.64, 1.60)
    .bezierCurveTo(.88, 1.60, .99, 1.49, .99, 1.28)
    .bezierCurveTo(.99, 1.07, .88, .96, .64, .96).closePath();
  outer.holes.push(counter);
  return new THREE.ExtrudeGeometry(outer, {
    depth: .24, bevelSize: .034, bevelThickness: .035, bevelSegments: 3, curveSegments: 14,
  });
}

function makeMark(root: THREE.Group) {
  const graphite = material('#343635', .72, .31);
  const rim = material('#8e8173', .75, .29);
  const steel = material('#c6c0b3', .82, .23);
  const vermilion = material('#da5339', .58, .30);
  const dark = material('#17201e', .25, .52);
  addMesh(root, slab(3.38, 2.55, .22, .075), rim);
  addMesh(root, slab(3.32, 2.49, .15, .05), graphite, 0, 0, .16);
  addMesh(root, slab(3.14, 2.30, .032, .035), dark, 0, 0, .263);
  addMesh(root, letter(false), steel, -1.33, -.91, .33);
  addMesh(root, letter(true), vermilion, .06, -.91, .33);
  const screw = new THREE.CylinderGeometry(.051, .054, .022, 16).rotateX(Math.PI / 2);
  const slot = new THREE.BoxGeometry(.051, .008, .004).rotateZ(Math.PI / 4);
  for (const x of [-1.45, 1.45]) {
    for (const y of [-1.02, 1.02]) {
      addMesh(root, screw, rim, x, y, .31);
      addMesh(root, slot, dark, x, y, .323);
    }
  }
  const ribs = new THREE.BoxGeometry(.095, .012, .022);
  for (let index = 0; index < 5; index++) {
    addMesh(root, ribs, rim, 1.40, -.68 + index * .062, .30);
  }
}

function makeProcessor(root: THREE.Group) {
  const board = new THREE.Group();
  const substrate = new THREE.Group();
  const die = new THREE.Group();
  const lid = new THREE.Group();
  root.add(board, substrate, die, lid);

  const green = material('#283b32', .25, .57);
  const black = material('#252523', .37, .5);
  const copper = material('#b08557', .73, .34);
  const steel = material('#aba99f', .72, .28);
  const red = material('#d35137', .59, .35);
  addMesh(board, slab(3.22, 3.22, .14, .055), green);
  addMesh(substrate, slab(2.20, 2.20, .13, .03), black);
  addMesh(substrate, slab(1.73, 1.73, .025, .024), copper, 0, 0, .08);

  const traces: THREE.BufferGeometry[] = [];
  const contacts: THREE.BufferGeometry[] = [];
  for (let side = 0; side < 4; side++) {
    const angle = side * Math.PI / 2;
    for (let index = 0; index < 10; index++) {
      const x = -.99 + index * .22;
      const padX = x * 1.29;
      const bendY = 1.34 + (index % 3) * .039;
      const run = [[x, .91], [x, bendY - .12], [padX, bendY], [padX, 1.48]];
      for (let segment = 1; segment < run.length; segment++) {
        const [ax, ay] = run[segment - 1];
        const [bx, by] = run[segment];
        traces.push(new THREE.BoxGeometry(Math.hypot(bx - ax, by - ay), .017, .009)
          .rotateZ(Math.atan2(by - ay, bx - ax)).translate((ax + bx) / 2, (ay + by) / 2, .135)
          .rotateZ(angle));
      }
      contacts.push(new THREE.BoxGeometry(.073, .08, .018).translate(padX, 1.49, .142).rotateZ(angle));
    }
  }
  addMesh(board, mergeGeometries([...traces, ...contacts]), copper);
  [...traces, ...contacts].forEach(geometry => geometry.dispose());

  const standoff = new THREE.CylinderGeometry(.079, .079, .024, 20).rotateX(Math.PI / 2);
  const hole = new THREE.CylinderGeometry(.042, .042, .015, 16).rotateX(Math.PI / 2);
  for (const x of [-1.36, 1.36]) {
    for (const y of [-1.36, 1.36]) {
      addMesh(board, standoff, copper, x, y, .143);
      addMesh(board, hole, black, x, y, .158);
    }
  }
  addMesh(die, slab(1.17, 1.17, .11, .037), red);
  addMesh(die, slab(1.02, 1.02, .03, .028), black, 0, 0, .081);
  const tile = new THREE.BoxGeometry(.104, .104, .009);
  const tiles = new THREE.InstancedMesh(tile, copper, 36);
  const placement = new THREE.Matrix4();
  for (let index = 0; index < 36; index++) {
    tiles.setMatrixAt(index, placement.makeTranslation((index % 6 - 2.5) * .146, (Math.floor(index / 6) - 2.5) * .146, .105));
  }
  die.add(tiles);

  addMesh(lid, slab(1.81, 1.81, .165, .055), steel);
  addMesh(lid, slab(1.58, 1.58, .063, .045), black, 0, 0, .10);
  const p = addMesh(lid, letter(false), steel, -.49, -.35, .16);
  const r = addMesh(lid, letter(true), red, .02, -.35, .16);
  p.scale.setScalar(.37);
  r.scale.setScalar(.37);
  return (amount: number) => {
    board.position.z = -.25 - amount * .56;
    substrate.position.z = -.01 - amount * .16;
    die.position.z = .17 + amount * .47;
    lid.position.z = .35 + amount * 1.48;
  };
}

// A tiny untextured studio light rig with three rectangular softboxes.
function studioReflection() {
  const width = 128;
  const height = 64;
  const pixels = new Float32Array(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const key = x > 18 && x < 44 && y > 8 && y < 26 ? 3.6 : 0;
      const fill = x > 79 && x < 99 && y > 19 && y < 47 ? 1.55 : 0;
      const rim = x > 49 && x < 57 && y > 13 && y < 47 ? 2.7 : 0;
      pixels.set([.14 + key + fill + rim, .15 + key * .88 + fill + rim * .35, .16 + key * .69 + fill + rim * .20, 1], (y * width + x) * 4);
    }
  }
  const texture = new THREE.DataTexture(pixels, width, height, THREE.RGBAFormat, THREE.FloatType);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.needsUpdate = true;
  return texture;
}

export function mountSculpture(canvas: HTMLCanvasElement, kind: SculptureKind, frame: HTMLDivElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  const gl = renderer.getContext();
  const debug = gl.getExtension('WEBGL_debug_renderer_info');
  const software = debug && /swiftshader|llvmpipe|software/i.test(String(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL)));
  const pixelRatio = Math.min(window.devicePixelRatio || 1, software ? .65 : 1.4);
  renderer.setPixelRatio(pixelRatio);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.24;
  const scene = new THREE.Scene();
  const panorama = studioReflection();
  const prefilter = new THREE.PMREMGenerator(renderer);
  const environment = prefilter.fromEquirectangular(panorama);
  scene.environment = environment.texture;
  prefilter.dispose();
  panorama.dispose();
  const key = new THREE.DirectionalLight('#fff2dc', 2.05);
  key.position.set(-3, 5, 7);
  const fill = new THREE.DirectionalLight('#c0d6ed', 1.35);
  fill.position.set(5, 0, 2);
  scene.add(key, fill, new THREE.HemisphereLight('#edf3ff', '#4c362b', .65));

  const model = new THREE.Group();
  scene.add(model);
  const separate = kind === 'processor' ? makeProcessor(model) : undefined;
  if (kind === 'mark') makeMark(model);
  const camera = new THREE.OrthographicCamera(-2.6, 2.6, 2, -2, .1, 40);
  camera.position.z = 12;
  let visible = true;
  let raf = 0;
  let lastFrame = 0;
  let width = 0;
  let height = 0;
  let angle = 0;
  let separation = kind === 'processor' ? .8 : 0;
  let nextAngle = angle;
  let nextSeparation = separation;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  const draw = () => {
    model.rotation.set(kind === 'mark' ? -.19 : -.82, (kind === 'mark' ? -.38 : -.54) + angle, kind === 'mark' ? .13 : .23);
    separate?.(separation);
    renderer.render(scene, camera);
  };
  const tick = (time: number) => {
    raf = 0;
    if (!visible || document.hidden) {
      lastFrame = 0;
      return;
    }
    const settled = Math.abs(nextAngle - angle) + Math.abs(nextSeparation - separation) < .003;
    const snap = reduced.matches || settled;
    const blend = 1 - Math.exp(-(lastFrame ? time - lastFrame : 16) / 94);
    angle = snap ? nextAngle : THREE.MathUtils.lerp(angle, nextAngle, blend);
    separation = snap ? nextSeparation : THREE.MathUtils.lerp(separation, nextSeparation, blend);
    lastFrame = snap ? 0 : time;
    draw();
    if (!snap) raf = requestAnimationFrame(tick);
  };
  const schedule = () => {
    if (!raf && visible && !document.hidden) raf = requestAnimationFrame(tick);
  };
  const resize = () => {
    if (frame.clientWidth === width && frame.clientHeight === height) return;
    width = Math.max(frame.clientWidth, 1);
    height = Math.max(frame.clientHeight, 1);
    const aspect = width / height;
    const vertical = Math.max(kind === 'mark' ? 1.9 : 2.30, 2.25 / aspect);
    camera.top = vertical;
    camera.bottom = -vertical;
    camera.left = -vertical * aspect;
    camera.right = vertical * aspect;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    schedule();
  };
  const resizeObserver = new ResizeObserver(resize);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
  });
  resizeObserver.observe(frame);
  intersection.observe(frame);
  document.addEventListener('visibilitychange', schedule);
  resize();
  draw();

  return {
    setAngle(value: number) { nextAngle = value; schedule(); },
    setSeparation(value: number) { nextSeparation = value; schedule(); },
    dispose() {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener('visibilitychange', schedule);
      const geometries = new Set<THREE.BufferGeometry>();
      const materials = new Set<THREE.Material>();
      scene.traverse(object => {
        if (!(object instanceof THREE.Mesh)) return;
        geometries.add(object.geometry);
        for (const surface of [object.material].flat()) materials.add(surface);
        if (object instanceof THREE.InstancedMesh) object.dispose();
      });
      geometries.forEach(geometry => geometry.dispose());
      materials.forEach(surface => surface.dispose());
      environment.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
