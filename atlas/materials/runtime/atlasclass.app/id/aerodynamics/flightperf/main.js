// Chapter 6 of Aerodynamics: airplane performance, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.AC;

startBook({
  no: 6, PAGES, PLATES, equations: false, clock0: 4,
  lookKeys: [],
  buildWorld,
  // one clock in seconds; the sweeps repeat every 16 s, the glide every 10 s
  state: (clock, reduced) => ({ c: reduced ? 4 : clock }),
  readout(s, page) {
    switch (page.scene) {
      case 'forces': return `L = W = ${f(A.W / 1000, 0)} kN
T = D = ${f(A.Dcr, 0)} N pada ${A.Vcr} m/s`;
      case 'polar': { const CL = M.polarCL(s.c); return `C_L ${f(CL, 2)}   L/D ${f(CL / M.CD(CL), 1)}
L/D terbaik ${f(A.LDmax, 1)}`; }
      case 'drag': { const v = M.dragV(s.c); return `V ${f(v, 0)} m/s
hambatan ${f(M.Dtot(v), 0)} N`; }
      case 'glide': return `sudut luncur ${f(A.gamma / M.DEG, 1)}°
${f(M.GLIDE.dist / 1000, 1)} km dari ketinggian ${f(M.GLIDE.h / 1000, 0)} km`;
      case 'turn': { const phi = M.bankAt(s.c), n = M.nOf(phi); return `kemiringan ${f(phi / M.DEG, 0)}°   n ${f(n, 2)}
stall ${f(A.Vs * Math.sqrt(n), 1)} m/s`; }
    }
    return '';
  },
});
