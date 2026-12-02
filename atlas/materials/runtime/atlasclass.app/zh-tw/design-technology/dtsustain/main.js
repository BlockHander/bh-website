// Chapter 4 of Design Technology: sustainability, the circular economy and evaluation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f, r0 = M.r0;
startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'life': return `${M.STAGES[M.cycle(s, 'life', 5).k]}
第 ${M.cycle(s, 'life', 5).k + 1} 階段，共 5 個`;
      case 'obsolete': return `第 ${f(M.OBS.years * M.smooth(0.03, 0.85, M.U(s, 'obsolete')), 1)} 年
${M.OBS.years} 年內 ${M.OBS.cShort} 對 ${M.OBS.cLong} kg CO₂e`;
      case 'repair': return `可維修性 A ${f(M.RIX.A, 1)},B ${f(M.RIX.B, 1)}
滿分 10`;
      case 'pillars': return "環境、社會、經濟\n三者交匯處才是可持續";
      case 'energy': return `滿壺 ${r0(M.KET.Qfull / 1000)} kJ，一杯 ${r0(M.KET.Qcup / 1000)} kJ
Q = mcΔT`;
      case 'flow': return `${M.FLOW.n} 件產品的新材料
線性 ${M.FLOW.n}，循環 ${f(M.FLOW.virgin, 2)}`;
      case 'butterfly': return "技術循環，生物循環\n內圈保留更多價值";
      case 'disasm': return `取出電池：A ${M.DIS.tA} s,B ${M.DIS.tB} s
螺釘、卡扣、連接器`;
      case 'analysis': return `總分 X ${f(M.OVERALL.X, 2)},Y ${f(M.OVERALL.Y, 2)}
各評審的平均得分，1–5`;
      case 'stages': return `PET 瓶：${f(M.LCA.petEach, 2)} MJ
從搖籃到墳墓`;
      case 'compare': return `在 ${f(M.LCA.even, 1)} 次使用時損益平衡
能量，MJ`;
      case 'eco': return `在 ${f(M.ECO.even, 1)} 次使用時損益平衡
生態指標，mPt`;
    }
    return '';
  },
});
