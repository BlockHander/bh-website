// Chapter 4: American political ideologies and beliefs, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1);
const poll = (s, key) => {
  const { k } = M.pollAt(M.clk(s, key)), p = M.PHAT[key][k];
  return `mẫu ${k + 1} trên ${M.POLL.k}: ${f1(p)}% ± ${f1(M.MOE)} (n = ${M.POLL.n})
tỉ lệ thực ${f1(M.TRUE_P)}%   ${Math.abs(p - M.TRUE_P) <= M.MOE ? "nằm trong sai số" : "nằm ngoài sai số"}`;
};

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sample': case 'bias': return poll(s, page.scene);
      case 'values': { const a = M.valAt(M.clk(s, 'values')); return `${M.VALUES[a.lit].name}
${M.VALUES.length} giá trị cốt lõi (CED 4.1)`; }
      case 'market': { const a = M.mktAt(M.clk(s, 'market')); return `A $${a.pA.toFixed(2)}   B $${a.pB.toFixed(2)}
người mua ở A ${Math.round(a.nA)} trên ${M.MKT.buyers}`; }
      case 'social': { const age = M.socAge(M.clk(s, 'social')), top = M.AGENTS.reduce((a, b) => M.weight(b.key, age) > M.weight(a.key, age) ? b : a); return `tuổi ${Math.round(age)}
ảnh hưởng mạnh nhất hiện nay: ${top.name.toLowerCase()}`; }
      case 'cohort': { const y = M.cohYear(M.clk(s, 'cohort')), a = y - M.COH.A, b = y - M.COH.B; return `năm ${Math.round(y)}   sinh năm ${M.COH.A}: tuổi ${Math.round(a)}, ${f1(M.cohA(Math.min(a, 80)))}%
${b >= 18 ? `sinh năm ${M.COH.B}: tuổi ${Math.round(b)}, ${f1(M.cohB(b))}%` : `sinh năm ${M.COH.B}: chưa đủ 18 tuổi`}`; }
      case 'trust': { const x = M.trustX(M.clk(s, 'trust')); return `${Math.floor(x)}: ${Math.round(M.trustAt(x))}% tin tưởng chính phủ
đỉnh ${M.TRUST_PEAK.v}% (${M.TRUST_PEAK.year})   mới nhất ${M.TRUST_LAST.v}% (${M.TRUST_LAST.when})`; }
      case 'moe': { const n = M.moeN(M.clk(s, 'moe')); return `n = ${n}   sai số cho phép ±${f1(M.moe(n))} điểm
±1.96·√(0.25/n), độ tin cậy 95%`; }
      case 'wording': { const w = M.wordAt(M.clk(s, 'wording')); return `${w < 0.5 ? "“hỗ trợ người nghèo”" : '“welfare”'}: ${w < 0.5 ? M.WORD.yesA : M.WORD.yesB} trên ${M.WORD.n} nói là quá ít
cùng những người ấy, khác cách diễn đạt (giả định)`; }
      case 'ideo': { const a = M.ideoAt(M.clk(s, 'ideo')); return `${M.ISSUES[a.k].q}
${M.ISSUES[a.k].kind}: ${Math.round(100 * M.yesShare(a.k))}% đồng ý`; }
      case 'turnout': { const t = M.youngTurnout(M.clk(s, 'turnout')); return `tỉ lệ đi bầu dưới 30 tuổi ${Math.round(100 * t)}%   từ 65 tuổi trở lên ${Math.round(100 * M.TO.old)}%
chính sách ở mức ${M.policyAt(t).toFixed(2)} (toàn bộ công dân ${M.ALL_MEAN.toFixed(2)})`; }
      case 'fiscal': { const a = M.fisAt(M.clk(s, 'fiscal')); return `vòng ${a.lap + 1}: chi tiêu ${f1(M.ROUNDS[a.lap])}   tổng ${f1(M.spentBy(a.t))}
số nhân 1/(1 − ${M.FIS.mpc}) = ${M.MULT.toFixed(0)}`; }
      case 'fed': { const r = M.fedRate(M.clk(s, 'fed')); return `lãi suất mục tiêu ${r.toFixed(2)}%
vay ở mức ${Math.round(100 * M.flow(r))}% so với nhanh nhất`; }
      case 'levels': { const a = M.lvAt(M.clk(s, 'levels')), n = M.SPLIT[a.k].n; return `${M.SPLIT[a.k].name} (mô phỏng giản lược)
quốc gia ${n[0]} · các bang ${n[1]} · tư nhân ${n[2]}`; }
    }
    return '';
  },
});
