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
      case 'kinds': return M.KINDS.map(x => `${x.name.toLowerCase().padEnd(16)} năng lượng ${x.energy ? 'yes' : 'no '} · vật chất ${x.matter ? 'yes' : 'no'}`).join('\n');
      case 'flows': { const u = M.U(s, 'flows'), n = M.netAt(u); return `vào ${f(M.LAKE.river + M.rainAt(u), 1)} · ra ${M.LAKE.outputs} (nghìn m³/ngày)
ròng ${n > 0 ? '+' : ''}${f(n, 1)} · được tích trữ ${k(M.storeAt(u))}`; }
      case 'feedback': { const n = M.loopAt(M.U(s, 'feedback')); return `lượt ${n}
âm ${+(M.LOOP.d0 * M.LOOP.neg ** n).toFixed(2)} · dương ${+(M.LOOP.d0 * M.LOOP.pos ** n).toFixed(2)}`; }
      case 'tip': { const b = M.ballAt(M.U(s, 'tip')); return `tải ${r0(M.loadOf(b.p))}: ${b.turbid ? 'turbid' : 'clear'}
chuyển pha ở ${r0(M.TIP.up)} · quay lại ở ${r0(M.TIP.down)}`; }
      case 'models': { const t = M.yearAt(M.U(s, 'models')), i = Math.floor(t + 1e-6); return `năm ${f(t, 1)}: mô hình ${r0(M.logistic(t))}
số đếm năm ${i}: ${M.COUNTS[i][1]}`; }
      case 'capital': { const t = M.forestYear(M.U(s, 'capital')); return `năm ${f(t, 1)}
${M.FOREST.low}/năm: ${k(M.stockAt(M.FOREST.low, t))} m³ · ${M.FOREST.high}/năm: ${k(M.stockAt(M.FOREST.high, t))} m³`; }
      case 'pillars': { const i = M.sdgAt(M.U(s, 'pillars')); return `trụ cột môi trường ${r0(100 * M.pillarAt(M.U(s, 'pillars')))}%
mục tiêu ${i + 1}: ${M.SDGS[i]}`; }
      case 'footprint': return `dấu chân ${f(M.LAND.per, 1)} gha · sức tải sinh học ${f(M.LAND.bio, 1)} gha
thâm hụt ${f(M.LAND.deficit, 1)} gha mỗi người · ${f(M.LAND.earths, 2)} Trái Đất`;
      case 'bounds': { const [n, v] = M.BOUNDS[M.boundAt(M.U(s, 'bounds'))]; return `${n}
${v > 1 ? 'crossed' : "bên trong ranh giới"} · đã vượt ${M.CROSSED} trên 9`; }
      case 'doughnut': { const i = M.ringAt(M.U(s, 'doughnut')), soc = i < M.SOCIAL.length; return `${soc ? 'shortfall' : 'overshoot'}: ${soc ? M.SOCIAL[i] : M.ECOLOGICAL[i - M.SOCIAL.length]}`; }
    }
    return '';
  },
});
