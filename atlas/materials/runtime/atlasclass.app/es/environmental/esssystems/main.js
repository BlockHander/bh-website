// Chapter 10: systems and sustainability (IB ESS topic 1), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f, r0 = M.r0, k = M.k;
startBook({
  no: 10, PAGES, PLATES, equations: false, clock0: 3,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'evs': { const p = M.evsAt(M.U(s, 'evs')); return `${M.bandAt(p)}\nclosest: ${M.nearestEvs(p).name.toLowerCase()}`; }
      case 'kinds': return M.KINDS.map(x => `${x.name.toLowerCase().padEnd(16)} energía ${x.energy ? 'yes' : 'no '} · materia ${x.matter ? 'yes' : 'no'}`).join('\n');
      case 'flows': { const u = M.U(s, 'flows'), n = M.netAt(u); return `entra ${f(M.LAKE.river + M.rainAt(u), 1)} · sale ${M.LAKE.outputs} (miles de m³/día)
neto ${n > 0 ? '+' : ''}${f(n, 1)} · almacenado ${k(M.storeAt(u))}`; }
      case 'feedback': { const n = M.loopAt(M.U(s, 'feedback')); return `pasada ${n}
negativa ${+(M.LOOP.d0 * M.LOOP.neg ** n).toFixed(2)} · positiva ${+(M.LOOP.d0 * M.LOOP.pos ** n).toFixed(2)}`; }
      case 'tip': { const b = M.ballAt(M.U(s, 'tip')); return `carga ${r0(M.loadOf(b.p))}: ${b.turbid ? 'turbid' : 'clear'}
se vuelca en ${r0(M.TIP.up)} · regresa en ${r0(M.TIP.down)}`; }
      case 'models': { const t = M.yearAt(M.U(s, 'models')), i = Math.floor(t + 1e-6); return `año ${f(t, 1)}: modelo ${r0(M.logistic(t))}
conteo en el año ${i}: ${M.COUNTS[i][1]}`; }
      case 'capital': { const t = M.forestYear(M.U(s, 'capital')); return `año ${f(t, 1)}
${M.FOREST.low}/año: ${k(M.stockAt(M.FOREST.low, t))} m³ · ${M.FOREST.high}/año: ${k(M.stockAt(M.FOREST.high, t))} m³`; }
      case 'pillars': { const i = M.sdgAt(M.U(s, 'pillars')); return `pilar ambiental ${r0(100 * M.pillarAt(M.U(s, 'pillars')))}%
objetivo ${i + 1}: ${M.SDGS[i]}`; }
      case 'footprint': return `huella ${f(M.LAND.per, 1)} gha · biocapacidad ${f(M.LAND.bio, 1)} gha
déficit ${f(M.LAND.deficit, 1)} gha por persona · ${f(M.LAND.earths, 2)} Tierras`;
      case 'bounds': { const [n, v] = M.BOUNDS[M.boundAt(M.U(s, 'bounds'))]; return `${n}
${v > 1 ? 'crossed' : "dentro del límite"} · ${M.CROSSED} de 9 superados`; }
      case 'doughnut': { const i = M.ringAt(M.U(s, 'doughnut')), soc = i < M.SOCIAL.length; return `${soc ? 'shortfall' : 'overshoot'}: ${soc ? M.SOCIAL[i] : M.ECOLOGICAL[i - M.SOCIAL.length]}`; }
    }
    return '';
  },
});
