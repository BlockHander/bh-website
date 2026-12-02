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
      case 'stand': return `brazo a ${f(M.ARM.angle, 1)}°
base de ${M.SIDE[1][0]} × ${M.WIDTH} mm`;
      case 'fidelity': return `${["boceto: minutos", "maqueta de cartulina: una hora", "modelo de espuma: una tarde", "impresión 3D: horas, y un modelo CAD"][M.cycle(s, 'fidelity', 4).k]}
fidelidad baja → alta`;
      case 'looks': return `brazo a ${f(M.sweep(M.U(s, 'looks'), 50, 80), 0)}°
los usuarios prefieren 60–70°`;
      case 'fea': { const w = M.sweep(M.U(s, 'fea'), 0, 1); return `F = ${f(M.FEA.F * w, 1)} N
σ en la base ${f(M.FEA.sigma * w, 1)} MPa, punta ${f(M.FEA.defl * w, 2)} mm`; }
      case 'diamond': { const x = M.smooth(0.04, 0.92, M.U(s, 'diamond')), k = Math.min(3, Math.floor(x * 4)); return `${["Descubrir", "Definir", "Desarrollar", "Entregar"][k]}\n${k % 2 ? 'converging' : 'diverging'}`; }
      case 'spec': { const t = M.phoneT(M.U(s, 'spec')); return `teléfono de ${f(t, 1)} mm de grosor
${t <= M.MAXT ? 'fits' : `no cabe: límite ${f(M.MAXT, 1)} mm`}`; }
      case 'matrix': return M.CONCEPTS.map(([n], j) => `${n} ${M.TOTALS[j]}`).join('   ') + `
de ${M.MAXTOTAL}`;
      case 'ortho': return "vista frontal, planta, vista lateral\nproyección en primer ángulo";
      case 'explode': return "2 placas laterales, 3 travesaños\n4 patas";
      case 'print': { const g = M.smooth(0.03, 0.85, M.U(s, 'print')); return `capa ${Math.min(M.PRINT.layers, Math.floor(g * M.PRINT.layers) + 1)} de ${M.PRINT.layers}
${f(g * M.PRINT.time / 3600, 1)} de ${f(M.PRINT.time / 3600, 1)} h`; }
      case 'laser': { const d = M.PERIM * M.smooth(0.04, 0.7, M.U(s, 'laser')); return `${r0(d)} de ${r0(M.PERIM)} mm cortados
${f(d / M.LASER.speed, 1)} s a ${M.LASER.speed} mm/s`; }
      case 'testing': return `éxito ${M.DONE.length}/${M.TRIAL.length} = ${f(M.SUCCESS, 0)}%
promedio ${f(M.MEANT, 1)} s`;
    }
    return '';
  },
});
