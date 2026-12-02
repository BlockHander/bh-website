// Chapter 2 of Statics: equilibrium of a particle, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 7,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ring': return `W ${f(M.RING.W, 0)} N
T1 ${f(M.RING.T1)} N   T2 ${f(M.RING.T2)} N`;
      case 'spring': { const p = M.springAt(t(s, 'spring')); return `s ${f(p.s, 3)} m   ks ${f(p.F)} N
tangan ${f(p.hand)} N   W ${f(M.SPR.W, 2)} N`; }
      case 'pulley': { const th = M.pulleyAt(t(s, 'pulley')); return `T ${f(M.PUL.W)} N kedua-dua sisi   θ ${f(th, 0)}°
gandar ${f(M.axleOf(th))} N`; }
      case 'solve': return `ΣFx = 0   ΣFy = 0
T1 ${f(M.RING.T1)} N   T2 ${f(M.RING.T2)} N`;
      case 'maxload': { const m = M.loadAt(t(s, 'maxload')), W = m * M.G; return `m ${f(m, 0)} kg   T1 ${f(M.K1 * W, 0)} N
T2 ${f(M.K2 * W, 0)} N${M.K2 * W > M.CAP ? "   melebihi 2000 N" : ''}`; }
      case 'threed': return `W ${f(M.D3.W, 0)} N
TA ${f(M.D3.TA, 2)}   TB ${f(M.D3.TB, 2)}   TC ${f(M.D3.TC, 2)} N`;
    }
    return '';
  },
});
