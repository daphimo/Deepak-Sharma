// Particle Field generation engine.
// Off-main-thread form generation. The engine falls back to main-thread `generate`
// if the worker can't be constructed (see engine.ts).
import { generate } from './generators';

type ParticleKind = 'tree' | 'horizon' | 'cosmicWeb' | 'lotus' | 'armillary' | 'vortex';

type ParticleRequest = {
  id: number;
  kind: ParticleKind;
  seed: number;
  count: number;
};

type ParticleWorkerScope = {
  onmessage: ((event: MessageEvent<ParticleRequest>) => void) | null;
  postMessage(message: unknown, transfer: Transferable[]): void;
};

const workerScope = self as unknown as ParticleWorkerScope;

workerScope.onmessage = (e) => {
  const { id, kind, seed, count } = e.data;
  const r = generate(kind, seed, count);
  workerScope.postMessage({ id, ...r }, [r.tex.buffer, r.aL.buffer, r.aU.buffer, r.aO.buffer, r.aR.buffer]);
};

