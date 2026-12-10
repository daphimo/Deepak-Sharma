// ── src/lib/particle-field/core.ts
// Particle Field generation engine.
// Do NOT hand-edit beyond the documented adaptations.
// Layout core. A form is a set of curves and surface grids baked into a float texture
// (TEX_W samples per row), plus free points. Each particle stores where it lives on that
// structure and how fast it travels along it; the shader moves it continuously.
//
// Per-particle attributes (vec4 each):
//   aL: row0, rows, closed, mode (0 curve, 1 grid, 2 free)
//   aU: u0, v0 | mix(free), du | drift speed(free), vAmp | drift amp(free)
//   aO: offset xyz (free: absolute position), mix offset
//   aR: size, phase, delay, fade-at-ends flag

export const TEX_W = 256;

const MAX_ROWS = 4000;

type RandomSource = () => number;
type CurveSample = (u: number, out: number[]) => void;
type GridSample = (u: number, v: number, out: number[]) => number | void;
type FreeSample = (rng: RandomSource, out: number[]) => void;
type CurveData = { row: number; len: number; closed: boolean };
type GridData = { row0: number; rows: number; len: number; closed: boolean; dens: Float32Array | null };
type ParticleMotion = { spin: number; wobble: number; pulse?: number; tilt: [number, number, number] };
type LayerOptions = {
  weight?: number; speed?: number; speedVar?: number; thick?: number; size?: number;
  mixJit?: number; dir?: number; dirPerCurve?: boolean; fade?: boolean; ambient?: boolean;
  useDens?: boolean; vAmp?: number; driftSpeed?: number; driftAmp?: number;
  uDist?: (rng: RandomSource) => number; vDist?: (rng: RandomSource) => number;
  duFn?: (u: number, v: number, speed: number) => number;
};
type CurveLayer = LayerOptions & { type: 0; curves: CurveData[] };
type GridLayer = LayerOptions & { type: 1; grids: GridData[] };
type FreeLayer = LayerOptions & { type: 2; gen: FreeSample };
type ParticleLayer = CurveLayer | GridLayer | FreeLayer;
type NoiseField = {
  n3: (x: number, y: number, z: number) => number;
  fbm: (x: number, y: number, z: number, oct?: number) => number;
  field: (x: number, y: number, z: number) => number[];
};
type ParticleLayout = {
  rng: RandomSource;
  nz: NoiseField;
  rows: Float32Array[];
  layers: ParticleLayer[];
  motion: ParticleMotion;
  full: () => boolean;
  curve: (fn: CurveSample, closed?: boolean) => CurveData;
  polyline: (pts: Float32Array, closed?: boolean, mixFn?: ((u: number, index: number) => number) | null) => CurveData;
  mapped: (poly: Float32Array, closed: boolean, fn: (x: number, y: number, z: number, out: number[]) => void) => CurveData;
  grid: (fn: GridSample, rows: number, closed?: boolean) => GridData;
  addCurves: (curves: CurveData[], options?: LayerOptions) => void;
  addGrid: (grids: GridData | GridData[], options?: LayerOptions) => void;
  addFree: (gen: FreeSample, options?: LayerOptions) => void;
};
type ParticleBuffers = {
  tex: Float32Array; H: number; aL: Float32Array; aU: Float32Array;
  aO: Float32Array; aR: Float32Array; ambient?: Uint8Array; gain?: number;
};
type ParticleArchetype = { fn: (layout: ParticleLayout) => void; label: string; noDeform?: boolean; noAccent?: boolean };
type TreeSegment = { p: number[]; mid: number[]; end: number[]; thick: number; depth: number; down: boolean };
type GeneratedParticleField = ParticleBuffers & {
  gain: number;
  motion: ParticleMotion & { label: string; gain: number };
};

export function mulberry32(a: number): RandomSource {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ── Seeded 3D simplex noise ────────────────────────────────────────────────
const GRAD3 = new Float32Array([1,1,0, -1,1,0, 1,-1,0, -1,-1,0, 1,0,1, -1,0,1, 1,0,-1, -1,0,-1, 0,1,1, 0,-1,1, 0,1,-1, 0,-1,-1]);

const F3 = 1 / 3, G3 = 1 / 6;

export function makeNoise(rng: RandomSource): NoiseField {
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); const t = p[i]; p[i] = p[j]; p[j] = t; }
  const perm = new Uint8Array(512), pm12 = new Uint8Array(512);
  for (let i = 0; i < 512; i++) { perm[i] = p[i & 255]; pm12[i] = perm[i] % 12; }

  function n3(x: number, y: number, z: number): number {
    const s = (x + y + z) * F3;
    const i = Math.floor(x + s), j = Math.floor(y + s), k = Math.floor(z + s);
    const t = (i + j + k) * G3;
    const x0 = x - (i - t), y0 = y - (j - t), z0 = z - (k - t);
    let i1, j1, k1, i2, j2, k2;
    if (x0 >= y0) {
      if (y0 >= z0) { i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 1; k2 = 0; }
      else if (x0 >= z0) { i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 0; k2 = 1; }
      else { i1 = 0; j1 = 0; k1 = 1; i2 = 1; j2 = 0; k2 = 1; }
    } else {
      if (y0 < z0) { i1 = 0; j1 = 0; k1 = 1; i2 = 0; j2 = 1; k2 = 1; }
      else if (x0 < z0) { i1 = 0; j1 = 1; k1 = 0; i2 = 0; j2 = 1; k2 = 1; }
      else { i1 = 0; j1 = 1; k1 = 0; i2 = 1; j2 = 1; k2 = 0; }
    }
    const x1 = x0 - i1 + G3, y1 = y0 - j1 + G3, z1 = z0 - k1 + G3;
    const x2 = x0 - i2 + 2 * G3, y2 = y0 - j2 + 2 * G3, z2 = z0 - k2 + 2 * G3;
    const x3 = x0 - 1 + 3 * G3, y3 = y0 - 1 + 3 * G3, z3 = z0 - 1 + 3 * G3;
    const ii = i & 255, jj = j & 255, kk = k & 255;
    let n = 0, tt, g;
    tt = 0.6 - x0 * x0 - y0 * y0 - z0 * z0;
    if (tt > 0) { g = pm12[ii + perm[jj + perm[kk]]] * 3; tt *= tt; n += tt * tt * (GRAD3[g] * x0 + GRAD3[g + 1] * y0 + GRAD3[g + 2] * z0); }
    tt = 0.6 - x1 * x1 - y1 * y1 - z1 * z1;
    if (tt > 0) { g = pm12[ii + i1 + perm[jj + j1 + perm[kk + k1]]] * 3; tt *= tt; n += tt * tt * (GRAD3[g] * x1 + GRAD3[g + 1] * y1 + GRAD3[g + 2] * z1); }
    tt = 0.6 - x2 * x2 - y2 * y2 - z2 * z2;
    if (tt > 0) { g = pm12[ii + i2 + perm[jj + j2 + perm[kk + k2]]] * 3; tt *= tt; n += tt * tt * (GRAD3[g] * x2 + GRAD3[g + 1] * y2 + GRAD3[g + 2] * z2); }
    tt = 0.6 - x3 * x3 - y3 * y3 - z3 * z3;
    if (tt > 0) { g = pm12[ii + 1 + perm[jj + 1 + perm[kk + 1]]] * 3; tt *= tt; n += tt * tt * (GRAD3[g] * x3 + GRAD3[g + 1] * y3 + GRAD3[g + 2] * z3); }
    return 32 * n;
  }
  function fbm(x: number, y: number, z: number, oct = 3): number {
    let a = 0.5, f = 1, s = 0;
    for (let o = 0; o < oct; o++) { s += a * n3(x * f, y * f, z * f); f *= 2.03; a *= 0.5; }
    return s;
  }
  const vec = [0, 0, 0];
  function field(x: number, y: number, z: number): number[] {
    vec[0] = n3(x, y, z);
    vec[1] = n3(y + 31.4, z - 17.1, x + 9.2);
    vec[2] = n3(z + 71.3, x - 3.3, y + 47.7);
    return vec;
  }
  return { n3, fbm, field };
}

// ── Math helpers ───────────────────────────────────────────────────────────
export const TAU = Math.PI * 2;

export const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

export const R = (rng: RandomSource, a: number, b: number): number => a + (b - a) * rng();

export const int = (rng: RandomSource, a: number, b: number): number => Math.floor(a + (b - a + 1) * rng());

export const sgn = (rng: RandomSource): number => (rng() < 0.5 ? -1 : 1);

export function gauss(rng: RandomSource): number {
  let u = 0; while (u === 0) u = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * rng());
}

export function unitVec(rng: RandomSource, out: number[] = [0, 0, 0]): number[] {
  const z = rng() * 2 - 1, a = rng() * TAU, r = Math.sqrt(1 - z * z);
  out[0] = r * Math.cos(a); out[1] = z; out[2] = r * Math.sin(a);
  return out;
}

export function norm3(v: number[]): number[] { const l = Math.hypot(v[0], v[1], v[2]) || 1; v[0] /= l; v[1] /= l; v[2] /= l; return v; }

export function cross(a: number[], b: number[], o: number[] = [0, 0, 0]): number[] {
  const x = a[1] * b[2] - a[2] * b[1], y = a[2] * b[0] - a[0] * b[2], z = a[0] * b[1] - a[1] * b[0];
  o[0] = x; o[1] = y; o[2] = z; return o;
}

// Random rotation matrix (row-major 3x3)
export function randRot(rng: RandomSource): number[] {
  const a = rng() * TAU, b = Math.acos(rng() * 2 - 1), c = rng() * TAU;
  const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cc = Math.cos(c), sc = Math.sin(c);
  return [
    ca * cc - sa * cb * sc, -ca * sc - sa * cb * cc, sa * sb,
    sa * cc + ca * cb * sc, -sa * sc + ca * cb * cc, -ca * sb,
    sb * sc, sb * cc, cb,
  ];
}

export function applyRot(m: number[], o: number[]): number[] {
  const x = o[0], y = o[1], z = o[2];
  o[0] = m[0] * x + m[1] * y + m[2] * z;
  o[1] = m[3] * x + m[4] * y + m[5] * z;
  o[2] = m[6] * x + m[7] * y + m[8] * z;
  return o;
}

// ── Layout builder ─────────────────────────────────────────────────────────
// Resamples a row so its samples are evenly spaced along the curve: particles then spread
// evenly and travel at a steady speed however unevenly the source curve was parameterized.
function arcResample(row: Float32Array, closed: boolean): Float32Array {
  const n = TEX_W, segs = closed ? n : n - 1;
  const cum = new Float32Array(segs + 1);
  for (let i = 0; i < segs; i++) {
    const a = i * 4, b = ((i + 1) % n) * 4;
    cum[i + 1] = cum[i] + Math.hypot(row[b] - row[a], row[b + 1] - row[a + 1], row[b + 2] - row[a + 2]);
  }
  const total = cum[segs];
  if (!(total > 1e-6)) return row;
  const out = new Float32Array(n * 4);
  let j = 0;
  for (let k = 0; k < n; k++) {
    const target = (k / (closed ? n : n - 1)) * total;
    while (j < segs - 1 && cum[j + 1] < target) j++;
    const f = cum[j + 1] > cum[j] ? (target - cum[j]) / (cum[j + 1] - cum[j]) : 0;
    const a = j * 4, b = ((j + 1) % n) * 4;
    for (let c = 0; c < 4; c++) out[k * 4 + c] = row[a + c] + (row[b + c] - row[a + c]) * f;
  }
  return out;
}

export function makeLayout(rng: RandomSource, nz: NoiseField): ParticleLayout {
  const rows: Float32Array[] = [];
  const layers: ParticleLayer[] = [];
  const tmp = [0, 0, 0, 0.5];

    function rowLength(row: Float32Array, closed: boolean): number {
    let len = 0;
    for (let i = 4; i < TEX_W * 4; i += 4) len += Math.hypot(row[i] - row[i - 4], row[i + 1] - row[i - 3], row[i + 2] - row[i - 2]);
    if (closed) len += Math.hypot(row[0] - row[TEX_W * 4 - 4], row[1] - row[TEX_W * 4 - 3], row[2] - row[TEX_W * 4 - 2]);
    return Math.max(len, 1e-3);
  }

  const L: ParticleLayout = {
    rng, nz, rows, layers,
    motion: { spin: 0.08, wobble: 0.03, pulse: 0, tilt: [0, 0, 0] },
    full: () => rows.length >= MAX_ROWS - 64,

    // fn(u, out) writes x,y,z and optional mix into out
    curve(fn: CurveSample, closed = false): CurveData {
      const row = new Float32Array(TEX_W * 4);
      const n = closed ? TEX_W : TEX_W - 1;
      for (let i = 0; i < TEX_W; i++) {
        tmp[3] = 0.5;
        fn(i / n, tmp);
        row[i * 4] = tmp[0]; row[i * 4 + 1] = tmp[1]; row[i * 4 + 2] = tmp[2]; row[i * 4 + 3] = tmp[3];
      }
      const even = arcResample(row, closed);
      rows.push(even);
      return { row: rows.length - 1, len: rowLength(even, closed), closed };
    },

    // pts: Float32Array(TEX_W*3), sampled at i/(TEX_W-1) (or i/TEX_W when closed)
    polyline(pts: Float32Array, closed = false, mixFn: ((u: number, index: number) => number) | null = null): CurveData {
      return L.curve((u, o) => {
        const i = closed ? Math.round(u * TEX_W) % TEX_W : Math.round(u * (TEX_W - 1));
        o[0] = pts[i * 3]; o[1] = pts[i * 3 + 1]; o[2] = pts[i * 3 + 2];
        o[3] = mixFn ? mixFn(u, i) : u;
      }, closed);
    },

    // Curve through a TEX_W polyline, with fn(x, y, z, out) mapping each sample to world space.
    mapped(poly: Float32Array, closed: boolean, fn: (x: number, y: number, z: number, out: number[]) => void): CurveData {
      return L.curve((u, o) => {
        const i = closed ? Math.round(u * TEX_W) % TEX_W : Math.round(u * (TEX_W - 1));
        fn(poly[i * 3], poly[i * 3 + 1], poly[i * 3 + 2], o);
      }, closed);
    },

    // fn(u, v, out) writes position/mix and may return a sampling density 0..1
    grid(fn: GridSample, nRows: number, closed = false): GridData {
      const row0 = rows.length;
      const n = closed ? TEX_W : TEX_W - 1;
      const dens = new Float32Array(nRows * TEX_W);
      let hasDens = false;
      for (let j = 0; j < nRows; j++) {
        const v = j / (nRows - 1);
        const row = new Float32Array(TEX_W * 4);
        for (let i = 0; i < TEX_W; i++) {
          tmp[3] = 0.5;
          const d = fn(i / n, v, tmp);
          row[i * 4] = tmp[0]; row[i * 4 + 1] = tmp[1]; row[i * 4 + 2] = tmp[2]; row[i * 4 + 3] = tmp[3];
          if (d !== undefined) { dens[j * TEX_W + i] = d; hasDens = true; } else dens[j * TEX_W + i] = 1;
        }
        rows.push(row);
      }
      if (hasDens) {
        let mx = 0;
        for (let k = 0; k < dens.length; k++) mx = Math.max(mx, dens[k]);
        if (mx > 0) for (let k = 0; k < dens.length; k++) dens[k] /= mx;
      }
      return { row0, rows: nRows, len: rowLength(rows[row0 + (nRows >> 1)], closed), closed, dens: hasDens ? dens : null };
    },

    addCurves(curves: CurveData[], o: LayerOptions = {}) { if (curves.length) layers.push({ type: 0, curves, ...o }); },
    addGrid(g: GridData | GridData[], o: LayerOptions = {}) { layers.push({ type: 1, grids: Array.isArray(g) ? g : [g], ...o }); },
    addFree(gen: FreeSample, o: LayerOptions = {}) { layers.push({ type: 2, gen, ...o }); },
  };
  return L;
}

// ── Particle distribution ──────────────────────────────────────────────────
export function fill(L: ParticleLayout, N: number, rng: RandomSource): ParticleBuffers & { ambient: Uint8Array } {
  const H = Math.max(1, L.rows.length);
  const tex = new Float32Array(TEX_W * H * 4);
  L.rows.forEach((r, i) => tex.set(r, i * TEX_W * 4));
  const aL = new Float32Array(N * 4), aU = new Float32Array(N * 4), aO = new Float32Array(N * 4), aR = new Float32Array(N * 4);
  const ambient = new Uint8Array(N); // background layers that should not drive the framing
  const layers = L.layers;
  const total = layers.reduce((s, l) => s + (l.weight ?? 1), 0);
  const tmp = [0, 0, 0, 0.5];
  let idx = 0;

  layers.forEach((ly, li) => {
    const cnt = li === layers.length - 1 ? N - idx : Math.min(N - idx, Math.round((N * (ly.weight ?? 1)) / total));
    const speed = ly.speed ?? 0.2, speedVar = ly.speedVar ?? 0.35, thick = ly.thick ?? 0.01;
    const size = ly.size ?? 1, mixJit = ly.mixJit ?? 0.12, dir = ly.dir ?? 1;
    let curveCumulative: Float32Array | null = null;
    let curveSigns: number[] | null = null;
    if (ly.type === 0) {
      curveCumulative = new Float32Array(ly.curves.length);
      const cumulative = curveCumulative;
      let s = 0;
      ly.curves.forEach((c, k) => { s += c.len; cumulative[k] = s; });
      if (ly.dirPerCurve) curveSigns = ly.curves.map(() => (rng() < 0.5 ? -1 : 1));
    }
    for (let k = 0; k < cnt; k++, idx++) {
      const i = idx, i4 = i * 4;
      if (ly.ambient) ambient[i] = 1;
      const s = rng();
      aR[i4] = size * (0.45 + s * s * s * 1.0);
      aR[i4 + 1] = rng();
      aR[i4 + 2] = rng();
      const sp = speed * (1 + (rng() * 2 - 1) * speedVar) * (dir === 0 ? (rng() < 0.5 ? -1 : 1) : dir);
      const th = thick * Math.abs(gauss(rng)) ;
      const ox = gauss(rng), oy = gauss(rng), oz = gauss(rng);
      const ol = Math.hypot(ox, oy, oz) || 1;

      if (ly.type === 0) {
        const cumulative = curveCumulative!;
        const target = rng() * cumulative[cumulative.length - 1];
        let lo = 0, hi = cumulative.length - 1;
        while (lo < hi) { const m = (lo + hi) >> 1; if (cumulative[m] < target) lo = m + 1; else hi = m; }
        const c = ly.curves[lo];
        const u0 = ly.uDist ? ly.uDist(rng) : rng();
        const dsp = sp * (curveSigns ? curveSigns[lo] : 1);
        aL[i4] = c.row; aL[i4 + 1] = 1; aL[i4 + 2] = c.closed ? 1 : 0; aL[i4 + 3] = 0;
        aU[i4] = u0; aU[i4 + 1] = 0; aU[i4 + 2] = dsp / c.len; aU[i4 + 3] = 0;
        aO[i4] = (ox / ol) * th; aO[i4 + 1] = (oy / ol) * th; aO[i4 + 2] = (oz / ol) * th; aO[i4 + 3] = (rng() - 0.5) * mixJit;
        aR[i4 + 3] = !c.closed && ly.fade !== false && dsp !== 0 ? 1 : 0;
      } else if (ly.type === 1) {
        const g = ly.grids[Math.floor(rng() * ly.grids.length)];
        let u0, v0;
        if (ly.useDens && g.dens) {
          let best = -1;
          for (let t = 0; t < 48; t++) {
            const uu = rng(), vv = rng();
            const d = g.dens[Math.round(vv * (g.rows - 1)) * TEX_W + Math.min(TEX_W - 1, Math.round(uu * (TEX_W - 1)))];
            if (d > best) { best = d; u0 = uu; v0 = vv; }
            if (rng() < d) { u0 = uu; v0 = vv; break; }
          }
        } else {
          u0 = ly.uDist ? ly.uDist(rng) : rng();
          v0 = ly.vDist ? ly.vDist(rng) : rng();
        }
        const du = (ly.duFn ? ly.duFn(u0, v0, sp) : sp) / g.len;
        aL[i4] = g.row0; aL[i4 + 1] = g.rows; aL[i4 + 2] = g.closed ? 1 : 0; aL[i4 + 3] = 1;
        aU[i4] = u0; aU[i4 + 1] = v0; aU[i4 + 2] = du; aU[i4 + 3] = (ly.vAmp ?? 0) * rng();
        aO[i4] = (ox / ol) * th; aO[i4 + 1] = (oy / ol) * th; aO[i4 + 2] = (oz / ol) * th; aO[i4 + 3] = (rng() - 0.5) * mixJit;
        aR[i4 + 3] = !g.closed && ly.fade !== false && du !== 0 ? 1 : 0;
      } else {
        tmp[3] = 0.5;
        ly.gen(rng, tmp);
        aL[i4 + 3] = 2;
        aU[i4] = 0; aU[i4 + 1] = clamp01(tmp[3] + (rng() - 0.5) * mixJit);
        aU[i4 + 2] = (ly.driftSpeed ?? 0.3) * (0.5 + rng());
        aU[i4 + 3] = (ly.driftAmp ?? 0.02) * (0.3 + rng());
        aO[i4] = tmp[0]; aO[i4 + 1] = tmp[1]; aO[i4 + 2] = tmp[2]; aO[i4 + 3] = 0;
        aR[i4 + 3] = 0;
      }
    }
  });
  return { tex, H, aL, aU, aO, aR, ambient };
}

// ── Evaluation (mirrors the vertex shader) ─────────────────────────────────
function rowS(tex: Float32Array, row: number, u: number, closed: boolean, out: number[], add: number) {
  let i0, i1, f;
  if (closed) {
    const x = (u - Math.floor(u)) * TEX_W;
    i0 = Math.min(TEX_W - 1, Math.floor(x)); f = x - i0; i1 = (i0 + 1) % TEX_W;
  } else {
    const x = Math.min(Math.max(u, 0), 1) * (TEX_W - 1);
    i0 = Math.floor(x); f = x - i0; i1 = Math.min(i0 + 1, TEX_W - 1);
  }
  const a0 = (row * TEX_W + i0) * 4, a1 = (row * TEX_W + i1) * 4;
  for (let c = 0; c < 4; c++) {
    const v = tex[a0 + c] + (tex[a1 + c] - tex[a0 + c]) * f;
    if (add) out[c] += v * add; else out[c] = v;
  }
}

// out: [x, y, z, mix, alpha]
export function evalParticle(F: ParticleBuffers, i: number, t: number, out: number[]): number[] {
  const { tex, aL, aU, aO, aR } = F;
  const i4 = i * 4;
  const mode = aL[i4 + 3];
  if (mode > 1.5) {
    const tt = t * aU[i4 + 2], ph = aR[i4 + 1] * TAU, a = aU[i4 + 3];
    out[0] = aO[i4] + Math.sin(tt + ph) * a;
    out[1] = aO[i4 + 1] + Math.sin(tt * 0.83 + ph * 1.7 + 1.3) * a;
    out[2] = aO[i4 + 2] + Math.sin(tt * 0.71 + ph * 2.3 + 2.1) * a;
    out[3] = aU[i4 + 1];
    out[4] = 1;
    return out;
  }
  let u = aU[i4] + aU[i4 + 2] * t;
  u -= Math.floor(u);
  const ss = (e0, e1, x) => { const k = clamp01((x - e0) / (e1 - e0)); return k * k * (3 - 2 * k); };
  out[4] = aR[i4 + 3] > 0.5 ? ss(0, 0.07, u) * (1 - ss(0.9, 1, u)) : 1;
  const closed = aL[i4 + 2] > 0.5;
  if (mode < 0.5) {
    rowS(tex, aL[i4], u, closed, out, 0);
  } else {
    const rowsN = aL[i4 + 1];
    const v = clamp01(aU[i4 + 1] + aU[i4 + 3] * Math.sin(t * 0.5 + aR[i4 + 1] * TAU));
    const y = v * (rowsN - 1), j0 = Math.floor(y), g = y - j0, j1 = Math.min(j0 + 1, rowsN - 1);
    rowS(tex, aL[i4] + j0, u, closed, out, 0);
    for (let c = 0; c < 4; c++) out[c] *= 1 - g;
    rowS(tex, aL[i4] + j1, u, closed, out, g);
  }
  out[0] += aO[i4]; out[1] += aO[i4 + 1]; out[2] += aO[i4 + 2]; out[3] += aO[i4 + 3];
  return out;
}

// ── Post: global deformation + normalization ───────────────────────────────
function forEachPoint(F: ParticleBuffers, cb: (array: Float32Array, offset: number) => void) {
  const { tex, H, aL, aO } = F;
  for (let i = 0; i < TEX_W * H * 4; i += 4) cb(tex, i);
  const N = aL.length / 4;
  for (let i = 0; i < N; i++) if (aL[i * 4 + 3] > 1.5) cb(aO, i * 4);
}

export function deform(F: ParticleBuffers, rng: RandomSource) {
  const k = R(rng, 0.4, 1.2) * sgn(rng), pinch = rng() < 0.35;
  forEachPoint(F, (a, i) => {
    const x = a[i], y = a[i + 1], z = a[i + 2];
    if (pinch) {
      const f = 1 - 0.3 * Math.exp(-y * y * 3) * Math.abs(k);
      a[i] = x * f; a[i + 2] = z * f;
    } else {
      const an = y * k, c = Math.cos(an), s = Math.sin(an);
      a[i] = x * c - z * s; a[i + 2] = x * s + z * c;
    }
  });
}

// Re-assigns the color blend by a spatial rule so the same structure can read very differently.
export function remix(F: ParticleBuffers, mode: number, freq: number) {
  const f = (x: number, y: number, z: number, m: number): number => {
    const r = Math.hypot(x, y, z);
    if (mode === 1) return 1 - m;
    if (mode === 2) return clamp01(r / 1.35);
    if (mode === 3) return clamp01(0.5 + y * 0.42);
    if (mode === 4) return 0.5 + 0.5 * Math.sin(r * freq);
    return m;
  };
  const { tex, H, aL, aU, aO } = F;
  for (let i = 0; i < TEX_W * H * 4; i += 4) tex[i + 3] = f(tex[i], tex[i + 1], tex[i + 2], tex[i + 3]);
  const N = aL.length / 4;
  for (let i = 0; i < N; i++) {
    const i4 = i * 4;
    if (aL[i4 + 3] > 1.5) aU[i4 + 1] = f(aO[i4], aO[i4 + 1], aO[i4 + 2], aU[i4 + 1]);
    else if (mode === 1) aO[i4 + 3] = -aO[i4 + 3];
  }
}

export function normalize(F: ParticleBuffers, target = 1.25): asserts F is ParticleBuffers & { gain: number } {
  const N = F.aL.length / 4;
  const step = Math.max(1, Math.floor(N / 5000));
  const o = [0, 0, 0, 0, 0];
  const xs: number[] = [], ys: number[] = [], zs: number[] = [];
  for (let i = 0; i < N; i += step) {
    if (F.ambient && F.ambient[i]) continue;
    evalParticle(F, i, 0, o);
    if (Number.isFinite(o[0] + o[1] + o[2])) { xs.push(o[0]); ys.push(o[1]); zs.push(o[2]); }
  }
  const med = (arr: number[]): number => { const s = [...arr].sort((a, b) => a - b); return (s[Math.floor(s.length * 0.02)] + s[Math.floor(s.length * 0.98)]) / 2; };
  const cx = med(xs), cy = med(ys), cz = med(zs);
  const rad = xs.map((x, k) => Math.hypot(x - cx, ys[k] - cy, zs[k] - cz)).sort((a, b) => a - b);
  const r97 = rad[Math.floor(rad.length * 0.97)] || 1;
  const s = target / r97;
  // Coverage of the silhouette: concentrated forms stack more additive light, so dim them.
  const B = 48, occ = new Uint8Array(B * B);
  for (let k = 0; k < xs.length; k++) {
    const bx = Math.floor(((xs[k] - cx) * s / 1.6 + 1) * 0.5 * B), by = Math.floor(((ys[k] - cy) * s / 1.6 + 1) * 0.5 * B);
    if (bx >= 0 && by >= 0 && bx < B && by < B) occ[by * B + bx] = 1;
  }
  let filled = 0;
  for (let k = 0; k < occ.length; k++) filled += occ[k];
  F.gain = Math.min(1.15, Math.max(0.78, Math.pow(filled / occ.length / 0.3, 0.35)));
  const { tex, H, aL, aU, aO } = F;
  for (let i = 0; i < TEX_W * H * 4; i += 4) {
    tex[i] = (tex[i] - cx) * s; tex[i + 1] = (tex[i + 1] - cy) * s; tex[i + 2] = (tex[i + 2] - cz) * s;
  }
  for (let i = 0; i < N; i++) {
    const i4 = i * 4;
    if (aL[i4 + 3] > 1.5) {
      aO[i4] = (aO[i4] - cx) * s; aO[i4 + 1] = (aO[i4 + 1] - cy) * s; aO[i4 + 2] = (aO[i4 + 2] - cz) * s;
      aU[i4 + 3] *= s;
    } else {
      aO[i4] *= s; aO[i4 + 1] *= s; aO[i4 + 2] *= s;
    }
  }
  // sanitize (attractors can occasionally spit NaN)
  for (let i = 0; i < tex.length; i++) if (!Number.isFinite(tex[i])) tex[i] = 0;
  for (let i = 0; i < aO.length; i++) if (!Number.isFinite(aO[i])) aO[i] = 0;
}

// ── src/lib/particle-field/forms-c.ts

// ── Accents: optional extra layers that make a form feel like a scene ──────
export function addAccent(L: ParticleLayout) {
  const { rng } = L;
  const kind = int(rng, 0, 3);
  if (kind === 0) {
    const n = int(rng, 2, 5), rings: CurveData[] = [];
    for (let k = 0; k < n; k++) {
      const m = randRot(rng), rr = R(rng, 1.5, 2.1);
      rings.push(L.curve((u, o) => { const a = u * TAU; o[0] = Math.cos(a) * rr; o[1] = 0; o[2] = Math.sin(a) * rr; applyRot(m, o); o[3] = 1; }, true));
    }
    L.addCurves(rings, { weight: 0.06, speed: 0.35, thick: 0.004, dirPerCurve: true });
  } else if (kind === 1) {
    L.addFree((r, o) => {
      const v = unitVec(r), g = R(r, 1.6, 2.6);
      o[0] = v[0] * g; o[1] = v[1] * g; o[2] = v[2] * g; o[3] = r();
    }, { weight: 0.05, driftAmp: 0.12, driftSpeed: 0.2, size: 0.8 });
  } else if (kind === 2) {
    const sats: number[][] = [];
    const ns = int(rng, 3, 8);
    for (let k = 0; k < ns; k++) { const v = unitVec(rng), g = R(rng, 1.5, 2); sats.push([v[0] * g, v[1] * g, v[2] * g, R(rng, 0.03, 0.08)]); }
    L.addFree((r, o) => {
      const s = sats[Math.floor(r() * sats.length)], v = unitVec(r), g = Math.abs(gauss(r)) * s[3];
      o[0] = s[0] + v[0] * g; o[1] = s[1] + v[1] * g; o[2] = s[2] + v[2] * g; o[3] = 1;
    }, { weight: 0.04, driftAmp: 0.02, size: 1.1 });
  } else {
    // a ring disc; density depends only on radius so its flow never smears the pattern
    const disc = L.grid((u, v, o) => {
      const a = u * TAU, rr = lerp(1.5, 2.2, v);
      o[0] = Math.cos(a) * rr; o[1] = 0; o[2] = Math.sin(a) * rr; o[3] = v;
      return 0.2 + 0.8 * Math.pow(Math.sin(v * Math.PI * 4), 8);
    }, 32, true);
    L.addGrid(disc, { weight: 0.07, useDens: true, speed: 0.3, thick: 0.005 });
  }
}

// ── src/lib/particle-field/forms-d.ts

// ── Tree: branches and roots made of twisting fibre bundles ────────────────
export function tree(L: ParticleLayout) {
  const { rng, nz } = L;
  const segs: TreeSegment[] = [];
  const grow = (p: number[], d: number[], len: number, thick: number, depth: number, down: boolean) => {
    const bendV = unitVec(rng);
    const end = [p[0] + d[0] * len, p[1] + d[1] * len, p[2] + d[2] * len];
    const mid = [(p[0] + end[0]) / 2 + bendV[0] * len * 0.2, (p[1] + end[1]) / 2 + bendV[1] * len * 0.15, (p[2] + end[2]) / 2 + bendV[2] * len * 0.2];
    segs.push({ p, mid, end, thick, depth, down });
    if (depth <= 0) return;
    const kids = int(rng, 2, down ? 4 : 3);
    for (let k = 0; k < kids; k++) {
      const nd = unitVec(rng);
      const g = down ? -0.9 : 0.9;
      const dd = norm3([d[0] + nd[0] * 0.9, d[1] + nd[1] * 0.5 + (down ? g * 0.3 : 0.2), d[2] + nd[2] * 0.9]);
      if (down) dd[1] = Math.min(dd[1], -0.1) * 0.5;
      grow(end, dd, len * R(rng, 0.6, 0.8), thick * R(rng, 0.5, 0.7), depth - 1, down);
    }
  };
  const base = [0, -0.9, 0];
  grow(base, [0, 1, 0], R(rng, 0.9, 1.2), R(rng, 0.08, 0.14), int(rng, 3, 4), false);
  for (let k = 0; k < int(rng, 3, 6); k++) {
    const a = rng() * TAU;
    grow(base, norm3([Math.cos(a), -0.35, Math.sin(a)]), R(rng, 0.4, 0.7), R(rng, 0.05, 0.09), int(rng, 2, 3), true);
  }
  const fibres: CurveData[] = [], loops: CurveData[] = [];
  const P = [0, 0, 0], T = [0, 0, 0], Nn = [0, 0, 0], Bb = [0, 0, 0];
  for (const s of segs) {
    const n = Math.max(2, Math.round(s.thick * 120));
    const bez = (t: number, o: number[]) => {
      const a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t;
      for (let i = 0; i < 3; i++) o[i] = a * s.p[i] + b * s.mid[i] + c * s.end[i];
    };
    for (let k = 0; k < n && !L.full(); k++) {
      const a0 = rng() * TAU, rr = s.thick * Math.sqrt(rng()), spin = R(rng, -3, 3), off = rng() * 10;
      fibres.push(L.curve((u, o) => {
        const t = s.down ? u : u;
        bez(t, P); bez(Math.min(1, t + 0.01), T);
        T[0] -= P[0]; T[1] -= P[1]; T[2] -= P[2]; norm3(T);
        cross(T, Math.abs(T[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], Nn); norm3(Nn); cross(T, Nn, Bb);
        const taper = 1 - 0.5 * t, a = a0 + spin * t * TAU;
        const w = nz.field(P[0] * 3 + off, P[1] * 3, P[2] * 3);
        const r2 = rr * taper * (1 + 0.3 * w[0]);
        o[0] = P[0] + (Nn[0] * Math.cos(a) + Bb[0] * Math.sin(a)) * r2 + w[1] * 0.01;
        o[1] = P[1] + (Nn[1] * Math.cos(a) + Bb[1] * Math.sin(a)) * r2 + w[2] * 0.01;
        o[2] = P[2] + (Nn[2] * Math.cos(a) + Bb[2] * Math.sin(a)) * r2;
        o[3] = clamp01(s.down ? 0.1 * (1 - t) : 0.2 + (3 - s.depth) * 0.2 + t * 0.2);
      }));
    }
    if (s.thick > 0.05 && rng() < 0.6) {
      for (let k = 0; k < int(rng, 1, 3); k++) {
        const t0 = rng(), rad = s.thick * R(rng, 0.3, 0.6);
        bez(t0, P);
        const c = P.slice(), nv = unitVec(rng), e1 = norm3(cross(nv, [0, 1, 0])), e2 = cross(nv, e1);
        for (let ring = 0; ring < 3; ring++) {
          const rr2 = rad * (1 - ring * 0.25);
          loops.push(L.curve((u, o) => {
            const a = u * TAU;
            o[0] = c[0] + (e1[0] * Math.cos(a) + e2[0] * Math.sin(a)) * rr2;
            o[1] = c[1] + (e1[1] * Math.cos(a) + e2[1] * Math.sin(a)) * rr2;
            o[2] = c[2] + (e1[2] * Math.cos(a) + e2[2] * Math.sin(a)) * rr2;
            o[3] = 0.8;
          }, true));
        }
      }
    }
  }
  L.addCurves(fibres, { weight: 0.8, speed: R(rng, 0.15, 0.3), thick: 0.003 });
  L.addCurves(loops, { weight: 0.08, speed: 0.4, thick: 0.003, dir: 0 });
  L.addFree((r, o) => {
    const s = segs[Math.floor(r() * segs.length)], t = r();
    o[0] = lerp(s.p[0], s.end[0], t) + gauss(r) * 0.12; o[1] = lerp(s.p[1], s.end[1], t) + gauss(r) * 0.12; o[2] = lerp(s.p[2], s.end[2], t) + gauss(r) * 0.12; o[3] = 0.5;
  }, { weight: 0.1, driftAmp: 0.05, size: 0.8 });
  L.motion = { spin: R(rng, 0.03, 0.08), wobble: R(rng, 0.01, 0.025), tilt: [R(rng, -0.15, 0.15), 0, R(rng, -0.15, 0.15)] };
}

// ── src/lib/particle-field/generators.ts

export function cosmicWeb(L: ParticleLayout) {
  const { rng, nz } = L;
  const M = int(rng, 30, 80), spread = R(rng, 0.12, 0.45), bend = R(rng, 0, 0.25);
  const lines: CurveData[] = [], nodes: number[][] = [];
  for (let k = 0; k < M; k++) {
    const d = unitVec(rng), c = [gauss(rng) * spread, gauss(rng) * spread, gauss(rng) * spread];
    const half = R(rng, 1.2, 2.2), bundle = int(rng, 1, 5), off = rng() * 10;
    for (let s = 0; s < bundle; s++) {
      const o2 = [gauss(rng) * 0.02, gauss(rng) * 0.02, gauss(rng) * 0.02];
      lines.push(L.curve((u, o) => {
        const t = (u * 2 - 1) * half;
        const w = nz.field(t * 0.6 + off, s, 0);
        o[0] = c[0] + d[0] * t + o2[0] + w[0] * bend; o[1] = c[1] + d[1] * t + o2[1] + w[1] * bend; o[2] = c[2] + d[2] * t + o2[2] + w[2] * bend;
        o[3] = clamp01(1 - Math.abs(t) / half);
      }));
    }
    for (let n = 0; n < int(rng, 1, 3); n++) {
      const t = gauss(rng) * half * 0.5;
      nodes.push([c[0] + d[0] * t, c[1] + d[1] * t, c[2] + d[2] * t, R(rng, 0.01, 0.04)]);
    }
  }
  L.addCurves(lines, { weight: 0.62, speed: R(rng, 0.3, 0.6), thick: 0.004, dirPerCurve: true, mixJit: 0.2 });
  L.addFree((r, o) => {
    const n = nodes[Math.floor(r() * nodes.length)], g = Math.abs(gauss(r)) * n[3];
    const v = unitVec(r);
    o[0] = n[0] + v[0] * g; o[1] = n[1] + v[1] * g; o[2] = n[2] + v[2] * g; o[3] = 1;
  }, { weight: 0.1, driftAmp: 0.005, size: 1.5 });
  L.addFree((r, o) => {
    const v = unitVec(r), g = Math.abs(gauss(r)) * R(r, 0.06, 0.2);
    o[0] = v[0] * g * 1.6; o[1] = v[1] * g; o[2] = v[2] * g; o[3] = 1;
  }, { weight: 0.14, driftAmp: 0.02, size: 1.1 });
  starfield(L, 0.14, 2.2);
  L.motion = { spin: R(rng, 0.03, 0.07), wobble: R(rng, 0.005, 0.015), tilt: [R(rng, -0.8, 0.8), 0, R(rng, -0.8, 0.8)] };
}

// ── src/lib/particle-field/generators.ts

// ARCHETYPES narrowed to the current archetype (entry verbatim).

function starfield(L: ParticleLayout, weight: number, radius = 2.4) {
  L.addFree((r, o) => {
    const v = unitVec(r), g = radius * (0.35 + Math.cbrt(r()) * 0.65);
    o[0] = v[0] * g; o[1] = v[1] * g * 0.7; o[2] = v[2] * g; o[3] = r();
  }, { weight, driftAmp: 0.04, driftSpeed: 0.15, size: 1.1, mixJit: 0.3, ambient: true });
}

// ── Cosmic web: long filaments crossing a bright nucleus, nodes and stars ──

export function horizon(L: ParticleLayout) {
  const { rng, nz } = L;
  const warp3d = rng() < 0.35;
  const N = int(rng, 400, 900), Rr = 1.8, thick = R(rng, 0.01, 0.05);
  const rays: CurveData[] = [];
  for (let k = 0; k < N; k++) {
    const d = warp3d ? unitVec(rng) : norm3([Math.cos(k * 2.399963), gauss(rng) * thick, Math.sin(k * 2.399963)]);
    const len = Rr * R(rng, 0.4, 1), r0 = R(rng, 0.01, 0.08), curveK = gauss(rng) * 0.05;
    rays.push(L.curve((u, o) => {
      const t = r0 + u * u * len;
      o[0] = d[0] * t - d[2] * curveK * t * t; o[1] = d[1] * t; o[2] = d[2] * t + d[0] * curveK * t * t;
      o[3] = clamp01(u);
    }));
  }
  L.addCurves(rays, { weight: 0.62, speed: R(rng, 0.5, 1.0), thick: 0.003 });
  L.addFree((r, o) => {
    const g = Math.abs(gauss(r)) * 0.08;
    o[0] = gauss(r) * g * 2; o[1] = gauss(r) * g * 0.3; o[2] = gauss(r) * g * 2; o[3] = 0;
  }, { weight: 0.08, driftAmp: 0.01, size: 1.3 });
  if (!warp3d) {
    const beams: CurveData[] = [];
    for (let k = 0; k < int(rng, 10, 40); k++) {
      const s = rng() < 0.5 ? 1 : -1, a = rng() * TAU, spr = R(rng, 0, 0.25), bl = R(rng, 0.8, 1.4);
      beams.push(L.curve((u, o) => {
        const t = 0.02 + u * bl;
        o[0] = Math.cos(a) * spr * t; o[1] = s * t; o[2] = Math.sin(a) * spr * t; o[3] = u;
      }));
    }
    L.addCurves(beams, { weight: 0.06, speed: 0.5, thick: 0.02, size: 0.7 });
  }
  L.addFree((r, o) => {
    const x = (r() - 0.5) * 4, z = (r() - 0.5) * 4, y = gauss(r) * 0.6;
    const w = nz.n3(x, y, z);
    o[0] = x; o[1] = y + w * 0.1; o[2] = z; o[3] = r();
  }, { weight: 0.22, driftAmp: 0.06, driftSpeed: 0.15, size: 1.1, mixJit: 0.3, ambient: true });
  L.motion = { spin: R(rng, 0.03, 0.08) * sgn(rng), wobble: R(rng, 0.005, 0.015), tilt: [warp3d ? R(rng, -0.5, 0.5) : R(rng, 0.08, 0.3), 0, R(rng, -0.08, 0.08)] };
}

// ── src/lib/particle-field/generators.ts

// ARCHETYPES narrowed to the current archetype (entry verbatim).

export function lotus(L: ParticleLayout) {
  const { rng, nz } = L;
  const layersN = int(rng, 2, 4);
  const petals: GridData[] = [], veins: CurveData[] = [], tips: number[][] = [];
  const cupK = R(rng, 0.2, 1.2);
  for (let l = 0; l < layersN; l++) {
    const n = int(rng, 5, 13), lf = l / Math.max(1, layersN - 1);
    const len = lerp(0.7, 1.3, lf) * R(rng, 0.9, 1.1), wid = R(rng, 0.18, 0.4) * lerp(0.8, 1.1, lf);
    const elev = lerp(1.25, 0.25, lf) + R(rng, -0.1, 0.1), curl = R(rng, -1.2, 0.8);
    const off = rng() * TAU;
    for (let k = 0; k < n; k++) {
      const beta = off + (k / n) * TAU;
      const spine = new Float32Array(TEX_W * 3);
      let h = 0, y = 0;
      for (let i = 0; i < TEX_W; i++) {
        const u = i / (TEX_W - 1);
        spine[i * 3] = h; spine[i * 3 + 1] = y;
        const el = elev + curl * u * u;
        h += (Math.cos(el) * len) / TEX_W; y += (Math.sin(el) * len) / TEX_W;
      }
      const cb = Math.cos(beta), sb = Math.sin(beta);
      const place = (i: number, across: number, lift: number, o: number[]) => {
        const hh = spine[i * 3], yy = spine[i * 3 + 1];
        const el = elev + curl * (i / TEX_W) ** 2;
        const nh = -Math.sin(el), ny = Math.cos(el);
        const rad = hh + nh * lift;
        o[0] = cb * rad - sb * across; o[1] = yy + ny * lift; o[2] = sb * rad + cb * across;
      };
      petals.push(L.grid((u, v, o) => {
        const i = Math.round(u * (TEX_W - 1));
        const s = v * 2 - 1;
        const w = wid * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.04)), 0.75) * (1 - 0.2 * u);
        const ripple = nz.n3(u * 4 + k, s * 2, l) * 0.02;
        place(i, s * w, s * s * w * cupK * 0.6 + ripple, o);
        o[3] = clamp01(u * 0.75 + lf * 0.25);
        return 0.25 + 0.75 * Math.pow(Math.abs(s), 5);
      }, 12, false));
      veins.push(L.curve((u, o) => { place(Math.round(u * (TEX_W - 1)), 0, 0.004, o); o[3] = u; }));
    }
  }
  L.addGrid(petals, { weight: 0.74, useDens: true, speed: R(rng, 0.12, 0.25), thick: 0.004, vAmp: 0.01 });
  L.addCurves(veins, { weight: 0.12, speed: 0.3, thick: 0.003 });
  const S = int(rng, 30, 90), stamens: CurveData[] = [], sh = R(rng, 0.3, 0.6);
  for (let s = 0; s < S; s++) {
    const a = rng() * TAU, spread = R(rng, 0.05, 0.4), hh = sh * R(rng, 0.7, 1.1);
    tips.push([Math.cos(a) * spread * 1.5, hh, Math.sin(a) * spread * 1.5]);
    stamens.push(L.curve((u, o) => {
      o[0] = Math.cos(a) * spread * u * (0.5 + u); o[1] = hh * u; o[2] = Math.sin(a) * spread * u * (0.5 + u); o[3] = 1;
    }));
  }
  L.addCurves(stamens, { weight: 0.06, speed: 0.25, thick: 0.003 });
  L.addFree((r, o) => {
    const t = tips[Math.floor(r() * tips.length)];
    o[0] = t[0] + gauss(r) * 0.018; o[1] = t[1] + gauss(r) * 0.018; o[2] = t[2] + gauss(r) * 0.018; o[3] = 1;
  }, { weight: 0.05, driftAmp: 0.006, size: 1.2 });
  L.motion = { spin: R(rng, 0.05, 0.12), wobble: R(rng, 0.01, 0.025), pulse: 0.5, tilt: [R(rng, 0.25, 0.8), 0, R(rng, -0.2, 0.2)] };
}

// ── Accents: optional extra layers that make a form feel like a scene ──────


// ── src/lib/particle-field/generators.ts

// ARCHETYPES narrowed to the current archetype (entry verbatim).

export function armillary(L: ParticleLayout) {
  const { rng, nz } = L;
  const n = int(rng, 6, 16);
  for (let k = 0; k < n; k++) {
    const m = randRot(rng);
    const Rr = R(rng, 0.55, 1.4), e = R(rng, 0.75, 1), und = rng() < 0.5 ? int(rng, 2, 12) : 0, ua = R(rng, 0.03, 0.12);
    const sp = R(rng, 0.2, 0.6) * sgn(rng), mixv = k / n;
    const ringAt = (u: number, off: number, o: number[]) => {
      const a = u * TAU, rr = Rr * (1 + (und ? ua * Math.sin(a * und) : 0)) + off;
      o[0] = Math.cos(a) * rr; o[1] = und ? Math.cos(a * und) * ua * 0.6 : 0; o[2] = Math.sin(a) * rr * e;
      applyRot(m, o);
      o[3] = mixv;
    };
    if (rng() < 0.4) {
      const bw = R(rng, 0.04, 0.16);
      const g = L.grid((u, v, o) => { ringAt(u, (v - 0.5) * bw, o); return 0.3 + 0.7 * Math.pow(Math.abs(v * 2 - 1), 6); }, 8, true);
      L.addGrid(g, { weight: 0.08, useDens: true, speed: sp, thick: 0.003 });
    } else {
      const S = int(rng, 1, 6), bundle: CurveData[] = [];
      for (let s = 0; s < S; s++) bundle.push(L.curve((u, o) => ringAt(u, (s - S / 2) * 0.015, o), true));
      L.addCurves(bundle, { weight: 0.06, speed: sp, thick: 0.004 });
    }
  }
  const rc = R(rng, 0.18, 0.35), f = R(rng, 2, 5);
  const core = L.grid((u, v, o) => {
    const th = u * TAU, ph = (v - 0.5) * Math.PI, cp = Math.cos(ph);
    const cx = cp * Math.cos(th), cy = Math.sin(ph), cz = cp * Math.sin(th);
    const nv = nz.n3(cx * f, cy * f, cz * f) / 0.08, ridge = Math.exp(-nv * nv);
    const r = rc * (1 + 0.15 * ridge);
    o[0] = cx * r; o[1] = cy * r; o[2] = cz * r; o[3] = 1;
    return (0.1 + ridge) * cp;
  }, 64, true);
  L.addGrid(core, { weight: 0.14, useDens: true, speed: 0, thick: 0.004, vAmp: 0.004 });
  L.addFree((r, o) => {
    const v = unitVec(r), g = Math.abs(gauss(r)) * rc * 0.5;
    o[0] = v[0] * g; o[1] = v[1] * g; o[2] = v[2] * g; o[3] = 1;
  }, { weight: 0.05, driftAmp: 0.01, size: 1.2 });
  L.motion = { spin: R(rng, 0.03, 0.08), wobble: R(rng, 0.005, 0.015), tilt: [R(rng, -0.5, 0.5), 0, R(rng, -0.5, 0.5)] };
}

// ── src/lib/particle-field/forms-c.ts

// ── Accents: optional extra layers that make a form feel like a scene ──────


// ── src/lib/particle-field/generators.ts

// ARCHETYPES narrowed to the current archetype (entry verbatim).

export function vortex(L: ParticleLayout) {
  const { rng, nz } = L;
  const Rr = 1.4, rMin = R(rng, 0.06, 0.16), depth = R(rng, 0.5, 1.6), pw = R(rng, 1.8, 4);
  const tw = R(rng, 1.5, 5) * sgn(rng);
  const hourglass = rng() < 0.3;
  const S = int(rng, 24, 90), tail = R(rng, 0.4, 1.3), wob = R(rng, 0.02, 0.1);
  const funnelY = (r: number) => -depth * Math.pow(clamp01(1 - (r - rMin) / (Rr - rMin)), pw);
  const arms: CurveData[] = [];
  for (let s = 0; s < S; s++) {
    const th0 = (s / S) * TAU + rng() * 0.15, side = hourglass && s % 2 ? -1 : 1, rJ = R(rng, 0.85, 1.15);
    arms.push(L.curve((u, o) => {
      let r, y, th;
      if (u < 0.82) {
        const k = u / 0.82;
        r = rMin + (Rr * rJ - rMin) * Math.pow(1 - k, 1.6);
        th = th0 + tw * Math.log((Rr * rJ) / r); y = funnelY(Math.min(r, Rr)); o[3] = k * 0.85;
      } else {
        const k = (u - 0.82) / 0.18;
        r = rMin * (1 - 0.6 * k);
        th = th0 + tw * Math.log((Rr * rJ) / rMin) + k * tw * 3; y = funnelY(rMin) - k * tail; o[3] = 0.85 + 0.15 * k;
      }
      const x = Math.cos(th) * r, z = Math.sin(th) * r;
      const w = nz.field(x * 1.5 + s * 0.13, y * 1.5, z * 1.5);
      o[0] = x + w[0] * wob; o[1] = (y + w[1] * wob) * side; o[2] = z + w[2] * wob;
    }));
  }
  L.addCurves(arms, { weight: 0.5, speed: R(rng, 0.25, 0.5), thick: R(rng, 0.004, 0.014) });
  const rAt = (v: number) => rMin + (Rr - rMin) * v;
  const surf = (side: number) => L.grid((u, v, o) => {
    const r = rAt(v), th = u * TAU;
    const x = Math.cos(th) * r, z = Math.sin(th) * r, y = funnelY(r);
    const n = nz.fbm(x * 2 + side, y * 2, z * 2, 2) * 0.05;
    o[0] = x; o[1] = (y + n) * side; o[2] = z; o[3] = 1 - v;
    return 1 - v * 0.6;
  }, 48, true);
  const duFn = (_u: number, v: number, sp: number) => (sp * Math.sign(tw) * rAt(0.5)) / rAt(v);
  const surfs = hourglass ? [surf(1), surf(-1)] : [surf(1)];
  L.addGrid(surfs, { weight: 0.28, useDens: true, speed: R(rng, 0.2, 0.4), duFn, thick: 0.02, size: 0.8, vAmp: 0.02 });
  L.addFree((r, o) => {
    const th = r() * TAU, rr = Rr * (1 + Math.abs(gauss(r)) * 0.18);
    o[0] = Math.cos(th) * rr; o[1] = funnelY(Rr) + gauss(r) * 0.07; o[2] = Math.sin(th) * rr; o[3] = 0;
  }, { weight: 0.1, driftAmp: 0.04, size: 0.85 });
  L.addFree((r, o) => {
    o[0] = gauss(r) * 0.05; o[1] = funnelY(rMin) - tail * 0.5 + gauss(r) * tail * 0.3; o[2] = gauss(r) * 0.05; o[3] = 1;
    if (hourglass && r() < 0.5) o[1] = -o[1];
  }, { weight: 0.05, driftAmp: 0.02, size: 1.2 });
  L.motion = { spin: -Math.sign(tw) * R(rng, 0.1, 0.25), wobble: R(rng, 0.01, 0.03), tilt: [R(rng, 0.45, 1.05), 0, R(rng, -0.3, 0.3)] };
}

// ── src/lib/particle-field/forms-c.ts

// ── Accents: optional extra layers that make a form feel like a scene ──────


// ── src/lib/particle-field/generators.ts

// ARCHETYPES narrowed to the current archetype (entry verbatim).

export const ARCHETYPES: Record<string, ParticleArchetype> = {
  tree: { fn: tree, label: 'Tree', noDeform: true, noAccent: true },
  horizon: { fn: horizon, label: 'Horizon', noDeform: true, noAccent: true },
  cosmicWeb: { fn: cosmicWeb, label: 'Cosmic web', noAccent: true },
  lotus: { fn: lotus, label: 'Lotus', noDeform: true },
  armillary: { fn: armillary, label: 'Gyroscope' },
  vortex: { fn: vortex, label: 'Vortex' },
};
export function generate(kind: string, seed: number, N: number): GeneratedParticleField {
  const rng = mulberry32(seed);
  const nz = makeNoise(mulberry32(seed * 7 + 13));
  const L = makeLayout(rng, nz);
  const arch = ARCHETYPES[kind];
  arch.fn(L);
  if (!arch.noAccent && rng() < 0.35) addAccent(L);
  const F = fill(L, N, rng);
  if (!arch.noDeform && rng() < 0.28) deform(F, rng);
  normalize(F);
  // Occasional alternative color layouts keep repeat visits of an archetype from looking identical.
  const roll = rng();
  const mode = roll < 0.7 ? 0 : roll < 0.8 ? 1 : roll < 0.87 ? 2 : roll < 0.94 ? 3 : 4;
  if (mode) remix(F, mode, R(rng, 4, 12));
  const grain = R(rng, 0.85, 1.2);
  for (let i = 0; i < F.aR.length; i += 4) F.aR[i] *= grain;
  return { ...F, motion: { label: arch.label, gain: F.gain, ...L.motion } };
}


