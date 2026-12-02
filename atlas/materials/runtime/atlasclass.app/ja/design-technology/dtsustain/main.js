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
5 段階中 ${M.cycle(s, 'life', 5).k + 1} 段階目`;
      case 'obsolete': return `${f(M.OBS.years * M.smooth(0.03, 0.85, M.U(s, 'obsolete')), 1)} 年目
${M.OBS.years} 年間で ${M.OBS.cShort} 対 ${M.OBS.cLong} kg CO₂e`;
      case 'repair': return `修理しやすさ A ${f(M.RIX.A, 1)}、B ${f(M.RIX.B, 1)}
10 点満点`;
      case 'pillars': return "環境、社会、経済\n三つが重なるところが持続可能";
      case 'energy': return `満杯 ${r0(M.KET.Qfull / 1000)} kJ、マグカップ 1 杯 ${r0(M.KET.Qcup / 1000)} kJ
Q = mcΔT`;
      case 'flow': return `新しい材料を ${M.FLOW.n} 個の製品に
直線型 ${M.FLOW.n}、循環型 ${f(M.FLOW.virgin, 2)}`;
      case 'butterfly': return "技術的循環、生物的循環\n内側の輪ほど価値を保つ";
      case 'disasm': return `電池を外す：A ${M.DIS.tA} 秒、B ${M.DIS.tB} 秒
ねじ、スナップフィット、コネクタ`;
      case 'analysis': return `総合 X ${f(M.OVERALL.X, 2)}、Y ${f(M.OVERALL.Y, 2)}
パネル評価の平均、1–5`;
      case 'stages': return `PET ボトル：${f(M.LCA.petEach, 2)} MJ
ゆりかごから墓場まで`;
      case 'compare': return `${f(M.LCA.even, 1)} 回の使用で損益分岐
エネルギー、MJ`;
      case 'eco': return `${f(M.ECO.even, 1)} 回の使用で損益分岐
エコインジケーター、mPt`;
    }
    return '';
  },
});
