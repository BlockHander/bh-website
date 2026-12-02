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
      case 'kinds': return M.KINDS.map(x => `${x.name.toLowerCase().padEnd(16)} tenaga ${x.energy ? 'yes' : 'no '} · jirim ${x.matter ? 'yes' : 'no'}`).join('\n');
      case 'flows': { const u = M.U(s, 'flows'), n = M.netAt(u); return `masuk ${f(M.LAKE.river + M.rainAt(u), 1)} · keluar ${M.LAKE.outputs} (ribu m³/hari)
      bersih ${n > 0 ? '+' : ''}${f(n, 1)} · disimpan ${k(M.storeAt(u))}`; }
      case 'feedback': { const n = M.loopAt(M.U(s, 'feedback')); return `laluan ${n}
      negatif ${+(M.LOOP.d0 * M.LOOP.neg ** n).toFixed(2)} · positif ${+(M.LOOP.d0 * M.LOOP.pos ** n).toFixed(2)}`; }
      case 'tip': { const b = M.ballAt(M.U(s, 'tip')); return `beban ${r0(M.loadOf(b.p))}: ${b.turbid ? 'turbid' : 'clear'}
      beralih pada ${r0(M.TIP.up)} · kembali pada ${r0(M.TIP.down)}`; }
      case 'models': { const t = M.yearAt(M.U(s, 'models')), i = Math.floor(t + 1e-6); return `tahun ${f(t, 1)}: model ${r0(M.logistic(t))}
      bilangan pada tahun ${i}: ${M.COUNTS[i][1]}`; }
      case 'capital': { const t = M.forestYear(M.U(s, 'capital')); return `tahun ${f(t, 1)}
      ${M.FOREST.low}/thn: ${k(M.stockAt(M.FOREST.low, t))} m³ · ${M.FOREST.high}/thn: ${k(M.stockAt(M.FOREST.high, t))} m³`; }
      case 'pillars': { const i = M.sdgAt(M.U(s, 'pillars')); return `tonggak alam sekitar ${r0(100 * M.pillarAt(M.U(s, 'pillars')))}%
      matlamat ${i + 1}: ${M.SDGS[i]}`; }
      case 'footprint': return `jejak ${f(M.LAND.per, 1)} gha · kapasiti biologi ${f(M.LAND.bio, 1)} gha
      defisit ${f(M.LAND.deficit, 1)} gha seorang · ${f(M.LAND.earths, 2)} Bumi`;
      case 'bounds': { const [n, v] = M.BOUNDS[M.boundAt(M.U(s, 'bounds'))]; return `${n}
      ${v > 1 ? 'crossed' : "dalam sempadan"} · ${M.CROSSED} daripada 9 dilepasi`; }
      case 'doughnut': { const i = M.ringAt(M.U(s, 'doughnut')), soc = i < M.SOCIAL.length; return `${soc ? 'shortfall' : 'overshoot'}: ${soc ? M.SOCIAL[i] : M.ECOLOGICAL[i - M.SOCIAL.length]}`; }
    }
    return '';
  },
});
