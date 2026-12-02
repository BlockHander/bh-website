// Chapter 8 of Statics: centroids and moments of inertia, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const e6 = x => `${f(x / 1e6, 2)}e6 mm⁴`;

startBook({
  no: 8, PAGES, PLATES, equations: false, clock0: 3,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'cg': { const h = M.hangAt(t(s, 'cg')); return `${h.key} से लटकी
G (${f(M.LP.x, 3)}, ${f(M.LP.y, 3)}) m पर`; }
      case 'integrate': { const p = M.triAt(t(s, 'integrate')), y = Math.min(p.y, M.TRI.h); return `y = ${f(y, 2)} m पर पट्टी, ${f(M.triWidth(y), 2)} m चौड़ी
ȳ = h/3 = ${f(M.TRI.y, 2)} m`; }
      case 'composite': return `ȳ = (50·2000 + 110·2000)/4000
= ${M.TS.y} mm`;
      case 'inertia': { const phi = M.plankAt(t(s, 'inertia')); return `${f(phi * 180 / Math.PI, 0)}° घुमाया
I ${e6(M.plankI(phi))}`; }
      case 'parallel': return `I = Σ(Ī + Ad²)
= ${e6(M.TS.I)}`;
      case 'ibeam': { const m = M.morph(M.ibAt(t(s, 'ibeam'))); return `A ${M.IB.A} mm²
I ${e6(m.I)}   k ${f(Math.sqrt(m.I / M.IB.A))} mm`; }
    }
    return '';
  },
});
