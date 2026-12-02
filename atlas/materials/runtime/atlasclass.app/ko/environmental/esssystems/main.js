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
      case 'kinds': return M.KINDS.map(x => `${x.name.toLowerCase().padEnd(16)} 에너지 ${x.energy ? 'yes' : 'no '} · 물질 ${x.matter ? 'yes' : 'no'}`).join('\n');
      case 'flows': { const u = M.U(s, 'flows'), n = M.netAt(u); return `유입 ${f(M.LAKE.river + M.rainAt(u), 1)} · 유출 ${M.LAKE.outputs} (천 m³/일)
순 ${n > 0 ? '+' : ''}${f(n, 1)} · 저장 ${k(M.storeAt(u))}`; }
      case 'feedback': { const n = M.loopAt(M.U(s, 'feedback')); return `통과 ${n}
음 ${+(M.LOOP.d0 * M.LOOP.neg ** n).toFixed(2)} · 양 ${+(M.LOOP.d0 * M.LOOP.pos ** n).toFixed(2)}`; }
      case 'tip': { const b = M.ballAt(M.U(s, 'tip')); return `부하 ${r0(M.loadOf(b.p))}: ${b.turbid ? 'turbid' : 'clear'}
${r0(M.TIP.up)}에서 뒤집힘 · ${r0(M.TIP.down)}에서 복귀`; }
      case 'models': { const t = M.yearAt(M.U(s, 'models')), i = Math.floor(t + 1e-6); return `${f(t, 1)}년: 모형 ${r0(M.logistic(t))}
${i}년 개체 수: ${M.COUNTS[i][1]}`; }
      case 'capital': { const t = M.forestYear(M.U(s, 'capital')); return `${f(t, 1)}년
연 ${M.FOREST.low}: ${k(M.stockAt(M.FOREST.low, t))} m³ · 연 ${M.FOREST.high}: ${k(M.stockAt(M.FOREST.high, t))} m³`; }
      case 'pillars': { const i = M.sdgAt(M.U(s, 'pillars')); return `환경 기둥 ${r0(100 * M.pillarAt(M.U(s, 'pillars')))}%
목표 ${i + 1}: ${M.SDGS[i]}`; }
      case 'footprint': return `발자국 ${f(M.LAND.per, 1)} gha · 생물 용량 ${f(M.LAND.bio, 1)} gha
1인당 부족 ${f(M.LAND.deficit, 1)} gha · 지구 ${f(M.LAND.earths, 2)}개`;
      case 'bounds': { const [n, v] = M.BOUNDS[M.boundAt(M.U(s, 'bounds'))]; return `${n}
${v > 1 ? 'crossed' : "경계 안"} · 9개 중 ${M.CROSSED}개 넘음`; }
      case 'doughnut': { const i = M.ringAt(M.U(s, 'doughnut')), soc = i < M.SOCIAL.length; return `${soc ? 'shortfall' : 'overshoot'}: ${soc ? M.SOCIAL[i] : M.ECOLOGICAL[i - M.SOCIAL.length]}`; }
    }
    return '';
  },
});
