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
      case 'stand': return `lengan pada ${f(M.ARM.angle, 1)}°
      tapak ${M.SIDE[1][0]} × ${M.WIDTH} mm`;
      case 'fidelity': return `${["lakaran: beberapa minit", "model kad: satu jam", "model busa: satu petang", "cetakan 3D: beberapa jam, dan satu model CAD"][M.cycle(s, 'fidelity', 4).k]}
      kesetiaan rendah → tinggi`;
      case 'looks': return `lengan pada ${f(M.sweep(M.U(s, 'looks'), 50, 80), 0)}°
      pengguna memilih 60–70°`;
      case 'fea': { const w = M.sweep(M.U(s, 'fea'), 0, 1); return `F = ${f(M.FEA.F * w, 1)} N
      σ pada pangkal ${f(M.FEA.sigma * w, 1)} MPa, hujung ${f(M.FEA.defl * w, 2)} mm`; }
      case 'diamond': { const x = M.smooth(0.04, 0.92, M.U(s, 'diamond')), k = Math.min(3, Math.floor(x * 4)); return `${["Terokai", "Takrif", "Bangunkan", "Serahkan"][k]}\n${k % 2 ? 'converging' : 'diverging'}`; }
      case 'spec': { const t = M.phoneT(M.U(s, 'spec')); return `telefon setebal ${f(t, 1)} mm
      ${t <= M.MAXT ? 'fits' : `tidak muat: had ${f(M.MAXT, 1)} mm`}`; }
      case 'matrix': return M.CONCEPTS.map(([n], j) => `${n} ${M.TOTALS[j]}`).join('   ') + `
      daripada ${M.MAXTOTAL}`;
      case 'ortho': return "pandangan hadapan, pelan, pandangan hujung\n      unjuran sudut pertama";
      case 'explode': return "2 plat sisi, 3 palang rentas\n4 kaki";
      case 'print': { const g = M.smooth(0.03, 0.85, M.U(s, 'print')); return `lapisan ${Math.min(M.PRINT.layers, Math.floor(g * M.PRINT.layers) + 1)} daripada ${M.PRINT.layers}
      ${f(g * M.PRINT.time / 3600, 1)} daripada ${f(M.PRINT.time / 3600, 1)} j`; }
      case 'laser': { const d = M.PERIM * M.smooth(0.04, 0.7, M.U(s, 'laser')); return `${r0(d)} daripada ${r0(M.PERIM)} mm dipotong
      ${f(d / M.LASER.speed, 1)} s pada ${M.LASER.speed} mm/s`; }
      case 'testing': return `kejayaan ${M.DONE.length}/${M.TRIAL.length} = ${f(M.SUCCESS, 0)}%
      min ${f(M.MEANT, 1)} s`;
    }
    return '';
  },
});
