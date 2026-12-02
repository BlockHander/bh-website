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
      case 'kinds': return M.KINDS.map(x => `${x.name.toLowerCase().padEnd(16)} energy ${x.energy ? 'yes' : 'no '} · matter ${x.matter ? 'yes' : 'no'}`).join('\n');
      case 'flows': { const u = M.U(s, 'flows'), n = M.netAt(u); return `in ${f(M.LAKE.river + M.rainAt(u), 1)} · out ${M.LAKE.outputs} (thousand m³/day)\nnet ${n > 0 ? '+' : ''}${f(n, 1)} · stored ${k(M.storeAt(u))}`; }
      case 'feedback': { const n = M.loopAt(M.U(s, 'feedback')); return `pass ${n}\nnegative ${+(M.LOOP.d0 * M.LOOP.neg ** n).toFixed(2)} · positive ${+(M.LOOP.d0 * M.LOOP.pos ** n).toFixed(2)}`; }
      case 'tip': { const b = M.ballAt(M.U(s, 'tip')); return `load ${r0(M.loadOf(b.p))}: ${b.turbid ? 'turbid' : 'clear'}\ntips at ${r0(M.TIP.up)} · back at ${r0(M.TIP.down)}`; }
      case 'models': { const t = M.yearAt(M.U(s, 'models')), i = Math.floor(t + 1e-6); return `year ${f(t, 1)}: model ${r0(M.logistic(t))}\ncount in year ${i}: ${M.COUNTS[i][1]}`; }
      case 'capital': { const t = M.forestYear(M.U(s, 'capital')); return `year ${f(t, 1)}\n${M.FOREST.low}/yr: ${k(M.stockAt(M.FOREST.low, t))} m³ · ${M.FOREST.high}/yr: ${k(M.stockAt(M.FOREST.high, t))} m³`; }
      case 'pillars': { const i = M.sdgAt(M.U(s, 'pillars')); return `environmental pillar ${r0(100 * M.pillarAt(M.U(s, 'pillars')))}%\ngoal ${i + 1}: ${M.SDGS[i]}`; }
      case 'footprint': return `footprint ${f(M.LAND.per, 1)} gha · biocapacity ${f(M.LAND.bio, 1)} gha\ndeficit ${f(M.LAND.deficit, 1)} gha a person · ${f(M.LAND.earths, 2)} Earths`;
      case 'bounds': { const [n, v] = M.BOUNDS[M.boundAt(M.U(s, 'bounds'))]; return `${n}\n${v > 1 ? 'crossed' : 'within the boundary'} · ${M.CROSSED} of 9 crossed`; }
      case 'doughnut': { const i = M.ringAt(M.U(s, 'doughnut')), soc = i < M.SOCIAL.length; return `${soc ? 'shortfall' : 'overshoot'}: ${soc ? M.SOCIAL[i] : M.ECOLOGICAL[i - M.SOCIAL.length]}`; }
    }
    return '';
  },
});
