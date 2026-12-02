// Chapter 1: linear equations, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const vc = (v, n = 2) => `⟨${v.map(x => f(x, n)).join(', ')}⟩`;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // one clock; each scene takes its own fraction of its own run (model.js phase), or its chosen still when reduced
  state: (clock, reduced) => ({ c: clock, reduced }),
  // two short lines: the corner is narrow
  readout(s, page) {
    const u = M.phase(page.scene, s);
    switch (page.scene) {
      case 'open': { const b = M.openB(u); return `sebelah kanan ${vc(b)}
penyelesaian ${vc(M.solve(M.P3, b))}`; }
      case 'cases': { const x = M.rideX(u); return `pada x + y = 3 di (${f(x)}, ${f(3 - x)})
x − y ${f(2 * x - 3)}`; }
      case 'rows': { const [a, b] = M.rowsAt(u); return `${M.rowStage(u)}\n[${a.map(x => f(x)).join(' ')}] [${b.map(x => f(x)).join(' ')}]`; }
      case 'cols': { const [a, b] = M.wts(u); return `x₁ ${f(a)}   x₂ ${f(b)}
x₁a₁ + x₂a₂ ${vc(M.add(M.scale(a, M.A1), M.scale(b, M.A2)))}`; }
      case 'span': { const [a, b] = M.comb(u), v = M.add(M.scale(a, M.S1), M.scale(b, M.S2)); return `s ${f(a)}   t ${f(b)}
sa₁ + ta₂ ${vc(v)}`; }
      case 'sols': { const t = M.tSol(u); return `t ${f(t)}   tv ${vc(M.homAt(t))}
p + tv ${vc(M.solAt(t))}`; }
      case 'indep': { const [a, b, c] = M.legs(u), v = M.add(M.add(M.scale(a, M.V1), M.scale(b, M.V2)), M.scale(-c, M.V3)); return `pemberat ${f(a)}, ${f(b)}, ${f(-c)}
hasil tambah ${vc(v)}`; }
    }
    return '';
  },
});
