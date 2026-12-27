import * as THREE from 'three';

type VanteProject = { title: string; image: string };
type VanteCardRect = { x: number; y: number; w: number; h: number; vw: number; vh: number };
type VanteCard = {
  i: number;
  title: string;
  tex: THREE.Texture;
  geo: THREE.PlaneGeometry;
  mat: THREE.ShaderMaterial;
  mesh: THREE.Mesh;
  rect: VanteCardRect | null;
};

export function mountVante(root: HTMLElement, projects: VanteProject[]) {
  const $ = <T extends HTMLElement = HTMLElement>(id: string): T => root.querySelector<T>('#' + id)!;
  const stage = $('stage');
  const controller = new AbortController();
  let rafId = 0;
  let active = true;

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);
const out = t => 1 - (1 - t) ** 3;
const span = (p, a, b) => clamp((p - a) / (b - a));
const INTRO_START_PROGRESS = .251;
const INTRO_TITLE_CENTER_PROGRESS = .332;
const INTRO_RIBBON_START_PROGRESS = .14;

/* ---------- renderer ---------- */
const canvas = $<HTMLCanvasElement>('gl');
const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true});
renderer.setClearColor(0, 0);
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
const scene = new THREE.Scene();
const FOV = 35, camera = new THREE.PerspectiveCamera(FOV, 1, .1, 100);

/* ---------- ribbon path ---------- */
let path, PATH_L = 1;
const SAMPLES = 1200, pathP: THREE.Vector3[] = [], pathT: THREE.Vector3[] = [];
const PH0 = -1.5, PH1 = Math.PI * 2 + 1.35;
function buildPath() {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 160; i++) {
    const t = i / 160, ph = mix(PH0, PH1, t), cs = Math.cos(ph), u = 2 * t - 1;
    // a shallow arc close to the camera, then long runs far behind it
    const depth = cs > 0 ? 7.6 + 16.4 * cs ** .9 : 7.6 + 2.2 * cs;
    const edge = .84 + .5 * span(.14 - t, 0, .14) + .8 * span(t, .84, 1);
    pts.push(new THREE.Vector3(edge * Math.sin(ph) * depth * .561, .5 * Math.sign(u) * Math.abs(u) ** 1.4 * depth * .63, -depth));
  }
  path = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  path.arcLengthDivisions = 1500;
  PATH_L = path.getLength(); pathP.length = pathT.length = 0;
  for (let i = 0; i <= SAMPLES; i++) { const u = i / SAMPLES; pathP.push(path.getPointAt(u)); pathT.push(path.getTangentAt(u)); }
}
const at = (s, op, ot) => {
  const f = clamp(s / PATH_L) * SAMPLES, i = Math.min(SAMPLES - 1, Math.floor(f)), k = f - i;
  if (s > PATH_L) {
    const extra = s - PATH_L;
    op.copy(pathP[SAMPLES]).addScaledVector(pathT[SAMPLES], extra);
    ot.copy(pathT[SAMPLES]);
    return;
  }
  op.lerpVectors(pathP[i], pathP[i + 1], k); ot.lerpVectors(pathT[i], pathT[i + 1], k).normalize();
};

/* ---------- cards ---------- */
const CARD_W = 2.1, CARD_H = 1.32, GAP = .03, CARD_SCALE = typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 520px)').matches ? 2.25 : 1, STEP = CARD_W + GAP, NX = 28, NY = 3;
const STRIP_COUNT = Math.min(8, projects.length);
const vs = `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const fs = `uniform sampler2D map;uniform vec2 cover;uniform float aspect,ready,radius;varying vec2 vUv;
void main(){
  vec2 q=(abs(vUv-.5)-.5)*vec2(aspect,1.)+radius;
  float d=length(max(q,0.))+min(max(q.x,q.y),0.)-radius;
  float px=fwidth(d),a=1.-smoothstep(-px,px,d);
  if(a<.01)discard;
  vec2 uv=vUv;if(!gl_FrontFacing)uv.x=1.-uv.x;
  vec3 c=mix(vec3(.075),texture2D(map,(uv-.5)*cover+.5).rgb,ready);
  float edge=smoothstep(-.012-px,-.012,d);
  gl_FragColor=vec4(mix(c,vec3(1.),edge*.1),a);
}`;
const cards: VanteCard[] = projects.map(({title, image}, i) => {
  const tex = new THREE.TextureLoader().load(image, loaded => {
    const va = loaded.image.width / loaded.image.height, ca = CARD_W / CARD_H;
    mat.uniforms.cover.value.set(va > ca ? ca / va : 1, va > ca ? 1 : va / ca);
    mat.uniforms.ready.value = 1;
  });
  tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const geo = new THREE.PlaneGeometry(1, 1, NX, NY);
  const mat = new THREE.ShaderMaterial({vertexShader:vs, fragmentShader:fs, transparent:true, side:THREE.DoubleSide,
    uniforms:{map:{value:tex}, cover:{value:new THREE.Vector2(1, 1)}, aspect:{value:CARD_W / CARD_H}, ready:{value:0}, radius:{value:.018}}});
  const mesh = new THREE.Mesh(geo, mat); mesh.scale.setScalar(CARD_SCALE); mesh.frustumCulled = false; scene.add(mesh);
  const c: VanteCard = {i, title, tex, geo, mat, mesh, rect:null};
  return c;
});

/* ---------- cinematic section sizing ---------- */
let W = 1, H = 1, asp = 1;
function resize() {
  H = stage.clientHeight || window.innerHeight; W = root.clientWidth; asp = W / H;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(W, H, false);
  camera.aspect = asp; camera.fov = asp < 16 / 9 ? Math.atan(.561 / asp) * 360 / Math.PI : FOV;
  camera.zoom = typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 520px)').matches ? 1.75 : 1;
  camera.updateProjectionMatrix();

  const introHeight = H * (1 + 8 * .86);
  $('track').style.height = `${introHeight}px`;
  root.querySelector<HTMLElement>('.vante-intro')!.style.height = `${introHeight}px`;
  root.querySelector<HTMLElement>('.vante-projects')!.style.marginTop = `${-H * 2.27}px`;
}
window.addEventListener('resize', resize, {signal: controller.signal}); resize(); buildPath();

/* ---------- cinematic scroll ---------- */
let p = INTRO_START_PROGRESS;
let ribbonProgress = 0;

/* ---------- pose ---------- */
const op = new THREE.Vector3(), ot = new THREE.Vector3(), up = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), vp = new THREE.Vector3();
function poseRibbon(c, head) {
  const pos = c.geo.attributes.position, centre = head - c.i * STEP;
  for (let iy = 0; iy <= NY; iy++) for (let ix = 0; ix <= NX; ix++) {
    const k = iy * (NX + 1) + ix, lu = ix / NX - .5, lv = .5 - iy / NY;
    at(centre + lu * CARD_W, op, ot);
    // keep the sheet upright, leaning a little into the turn
        up.copy(Y).addScaledVector(ot, -Y.dot(ot)).normalize();
    vp.copy(op).addScaledVector(up, lv * CARD_H);
    pos.setXYZ(k, vp.x, vp.y, vp.z);
  }
  pos.needsUpdate = true;
}


const RIB_A = .14, RIB_B = .63;
function render(titleProgress: number) {
  const pp = p;
  const handoff = pp >= RIB_B - .015;
  stage.style.background = handoff ? 'transparent' : 'var(--bg)';
  stage.style.pointerEvents = handoff ? 'none' : 'auto';
  // Preserve the original title motion through the existing progress curve.
  const rise = 1 - out(span(pp, 0, .12));
  const run = mix(-60, 76, span(titleProgress, .12, .58));
  $('l1').style.transform = `translate3d(${run}vw,${rise * 34}vh,0)`;
  $('l2').style.transform = `translate3d(${-run}vw,${rise * 34}vh,0)`;
  const capA = 1 - span(pp, .52, .57);
  $('cap').style.opacity = String(capA); $('cap').style.transform = `translate(-50%,calc(-50% + ${rise * 34}vh))`;
  const intro = 1 - span(pp, 0, .05);
  for (const id of ['cross', 'glow']) {
    const element = $(id);
    if (element) element.style.opacity = String(intro);
  }
  $('rule').style.transform = `scaleX(${ease(span(pp, .72, .86))})`;
  $('rule').style.top = '50%';
  $('rule').style.opacity = pp >= .86 ? '0' : '1';
  // The existing ribbon runs through its fly-in and flies off the same path.
  const ribbonP = ribbonProgress;
  const pr = span(ribbonP, RIB_A, RIB_B), head = mix(0, PATH_L + STRIP_COUNT * STEP, pr);
  for (const c of cards) {
    if (c.i >= STRIP_COUNT) { c.mesh.visible = false; c.rect = null; continue; }
    const centre = head - c.i * STEP;
    c.mesh.visible = ribbonP >= RIB_A && centre < PATH_L + CARD_W && centre > -CARD_W;
    c.rect = null;
    if (c.mesh.visible) poseRibbon(c, head);
  }
  renderer.render(scene, camera);
}

/* ---------- hover ---------- */
const nameEl = $('name');
const onPointerMove = (e: PointerEvent) => {
  let hit: VanteCard | null = null;
  if (p > .14 && p < .64) {
    const nx = (e.clientX / W - .5), ny = (.5 - e.clientY / H);
    for (const c of cards) { const g = c.rect; if (!g) continue; const x = nx * g.vw, y = ny * g.vh; if (Math.abs(x - g.x) < g.w / 2 && Math.abs(y - g.y) < g.h / 2) hit = c; }
  }
  nameEl.style.opacity = hit ? '1' : '0';
  if (hit) { nameEl.textContent = hit.title; nameEl.style.transform = `translate(${e.clientX + 14}px,${e.clientY + 16}px)`; }
};
stage.addEventListener('pointermove', onPointerMove);
let dispose = () => {};
const onContextLost = (event: Event) => {
  event.preventDefault();
  dispose();
};
dispose = () => {
  if (!active) return;
  active = false;
  controller.abort();
  cancelAnimationFrame(rafId);
  stage.removeEventListener('pointermove', onPointerMove);
  canvas.removeEventListener('webglcontextlost', onContextLost);
  for (const c of cards) { c.tex.dispose(); c.geo.dispose(); c.mat.dispose(); scene.remove(c.mesh); }
  renderer.dispose();
};
canvas.addEventListener('webglcontextlost', onContextLost);

/* ---------- loop ---------- */
function loop() {
  if (!active) return;
  try {
  // Lenis already smooths the document scroll. Sample it once for both tracks.
  const travel = Math.max(0, window.scrollY) / (H * 8);
  const convergence = INTRO_TITLE_CENTER_PROGRESS - INTRO_START_PROGRESS;
  const flight = Math.max(0, travel - convergence);
  ribbonProgress = travel <= convergence ? 0 : INTRO_RIBBON_START_PROGRESS + flight;
  p = clamp(Math.min(INTRO_START_PROGRESS + travel, INTRO_TITLE_CENTER_PROGRESS)
    + Math.max(0, ribbonProgress - INTRO_TITLE_CENTER_PROGRESS));
  canvas.style.opacity = String(span(flight, 0, .025));
  render(INTRO_START_PROGRESS + travel);
  rafId = requestAnimationFrame(loop);
  } catch (error) {
    console.warn('[portfolio] Project animation stopped after a renderer failure.', error);
    dispose();
  }
}
rafId = requestAnimationFrame(loop);
return dispose;

}

