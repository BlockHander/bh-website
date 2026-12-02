// Chapter 2 of Design Technology: design process and prototyping, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f, r0 = M.r0;
startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'stand': return `arm at ${f(M.ARM.angle, 1)}°\n${M.SIDE[1][0]} × ${M.WIDTH} mm footprint`;
      case 'fidelity': return `${['sketch: minutes', 'card mock-up: an hour', 'foam model: an afternoon', '3D print: hours, and a CAD model'][M.cycle(s, 'fidelity', 4).k]}\nlow → high fidelity`;
      case 'looks': return `arm at ${f(M.sweep(M.U(s, 'looks'), 50, 80), 0)}°\nusers prefer 60–70°`;
      case 'fea': { const w = M.sweep(M.U(s, 'fea'), 0, 1); return `F = ${f(M.FEA.F * w, 1)} N\nσ at root ${f(M.FEA.sigma * w, 1)} MPa, tip ${f(M.FEA.defl * w, 2)} mm`; }
      case 'diamond': { const x = M.smooth(0.04, 0.92, M.U(s, 'diamond')), k = Math.min(3, Math.floor(x * 4)); return `${['Discover', 'Define', 'Develop', 'Deliver'][k]}\n${k % 2 ? 'converging' : 'diverging'}`; }
      case 'spec': { const t = M.phoneT(M.U(s, 'spec')); return `phone ${f(t, 1)} mm thick\n${t <= M.MAXT ? 'fits' : `won’t fit: limit ${f(M.MAXT, 1)} mm`}`; }
      case 'matrix': return M.CONCEPTS.map(([n], j) => `${n} ${M.TOTALS[j]}`).join('   ') + `\nout of ${M.MAXTOTAL}`;
      case 'ortho': return 'front view, plan, end view\nfirst-angle projection';
      case 'explode': return '2 side plates, 3 crossbars\n4 feet';
      case 'print': { const g = M.smooth(0.03, 0.85, M.U(s, 'print')); return `layer ${Math.min(M.PRINT.layers, Math.floor(g * M.PRINT.layers) + 1)} of ${M.PRINT.layers}\n${f(g * M.PRINT.time / 3600, 1)} of ${f(M.PRINT.time / 3600, 1)} h`; }
      case 'laser': { const d = M.PERIM * M.smooth(0.04, 0.7, M.U(s, 'laser')); return `${r0(d)} of ${r0(M.PERIM)} mm cut\n${f(d / M.LASER.speed, 1)} s at ${M.LASER.speed} mm/s`; }
      case 'testing': return `success ${M.DONE.length}/${M.TRIAL.length} = ${f(M.SUCCESS, 0)}%\nmean ${f(M.MEANT, 1)} s`;
    }
    return '';
  },
});
