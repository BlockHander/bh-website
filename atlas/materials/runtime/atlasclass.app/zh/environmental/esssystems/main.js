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
      case 'kinds': return M.KINDS.map(x => `${x.name.toLowerCase().padEnd(16)} 能量 ${x.energy ? 'yes' : 'no '} · 物质 ${x.matter ? 'yes' : 'no'}`).join('\n');
      case 'flows': { const u = M.U(s, 'flows'), n = M.netAt(u); return `流入 ${f(M.LAKE.river + M.rainAt(u), 1)} · 流出 ${M.LAKE.outputs}(千 m³/天)
净 ${n > 0 ? '+' : ''}${f(n, 1)} · 蓄积 ${k(M.storeAt(u))}`; }
      case 'feedback': { const n = M.loopAt(M.U(s, 'feedback')); return `第 ${n} 次通过
负 ${+(M.LOOP.d0 * M.LOOP.neg ** n).toFixed(2)} · 正 ${+(M.LOOP.d0 * M.LOOP.pos ** n).toFixed(2)}`; }
      case 'tip': { const b = M.ballAt(M.U(s, 'tip')); return `负荷 ${r0(M.loadOf(b.p))}:${b.turbid ? 'turbid' : 'clear'}
在 ${r0(M.TIP.up)} 时翻转 · 在 ${r0(M.TIP.down)} 时翻回`; }
      case 'models': { const t = M.yearAt(M.U(s, 'models')), i = Math.floor(t + 1e-6); return `第 ${f(t, 1)} 年：模型 ${r0(M.logistic(t))}
第 ${i} 年的计数:${M.COUNTS[i][1]}`; }
      case 'capital': { const t = M.forestYear(M.U(s, 'capital')); return `第 ${f(t, 1)} 年
${M.FOREST.low}/年:${k(M.stockAt(M.FOREST.low, t))} m³ · ${M.FOREST.high}/年:${k(M.stockAt(M.FOREST.high, t))} m³`; }
      case 'pillars': { const i = M.sdgAt(M.U(s, 'pillars')); return `环境支柱 ${r0(100 * M.pillarAt(M.U(s, 'pillars')))}%
目标 ${i + 1}:${M.SDGS[i]}`; }
      case 'footprint': return `足迹 ${f(M.LAND.per, 1)} gha · 生物承载力 ${f(M.LAND.bio, 1)} gha
人均赤字 ${f(M.LAND.deficit, 1)} gha · ${f(M.LAND.earths, 2)} 个地球`;
      case 'bounds': { const [n, v] = M.BOUNDS[M.boundAt(M.U(s, 'bounds'))]; return `${n}
${v > 1 ? 'crossed' : "在边界之内"} · 已越过 ${M.CROSSED} / 9`; }
      case 'doughnut': { const i = M.ringAt(M.U(s, 'doughnut')), soc = i < M.SOCIAL.length; return `${soc ? 'shortfall' : 'overshoot'}: ${soc ? M.SOCIAL[i] : M.ECOLOGICAL[i - M.SOCIAL.length]}`; }
    }
    return '';
  },
});
