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
第 ${M.cycle(s, 'life', 5).k + 1} 阶段，共 5 个`;
      case 'obsolete': return `第 ${f(M.OBS.years * M.smooth(0.03, 0.85, M.U(s, 'obsolete')), 1)} 年
${M.OBS.years} 年内 ${M.OBS.cShort} 对 ${M.OBS.cLong} kg CO₂e`;
      case 'repair': return `可维修性 A ${f(M.RIX.A, 1)},B ${f(M.RIX.B, 1)}
满分 10`;
      case 'pillars': return "环境、社会、经济\n三者交汇处才是可持续";
      case 'energy': return `满壶 ${r0(M.KET.Qfull / 1000)} kJ,一杯 ${r0(M.KET.Qcup / 1000)} kJ
Q = mcΔT`;
      case 'flow': return `${M.FLOW.n} 件产品的新材料
线性 ${M.FLOW.n},循环 ${f(M.FLOW.virgin, 2)}`;
      case 'butterfly': return "技术循环，生物循环\n内圈保留更多价值";
      case 'disasm': return `取出电池:A ${M.DIS.tA} s,B ${M.DIS.tB} s
螺钉、卡扣、连接器`;
      case 'analysis': return `总分 X ${f(M.OVERALL.X, 2)},Y ${f(M.OVERALL.Y, 2)}
各评审的平均得分,1–5`;
      case 'stages': return `PET 瓶:${f(M.LCA.petEach, 2)} MJ
从摇篮到坟墓`;
      case 'compare': return `在 ${f(M.LCA.even, 1)} 次使用时盈亏平衡
能量,MJ`;
      case 'eco': return `在 ${f(M.ECO.even, 1)} 次使用时盈亏平衡
生态指标,mPt`;
    }
    return '';
  },
});
