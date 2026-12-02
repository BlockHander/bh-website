// Chapter 4: American political ideologies and beliefs, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1);
const poll = (s, key) => {
  const { k } = M.pollAt(M.clk(s, key)), p = M.PHAT[key][k];
  return `樣本 ${k + 1}/${M.POLL.k}:${f1(p)}% ± ${f1(M.MOE)}(n = ${M.POLL.n})
真實比例 ${f1(M.TRUE_P)}%   ${Math.abs(p - M.TRUE_P) <= M.MOE ? "在誤差範圍內" : "在誤差範圍外"}`;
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
${M.VALUES.length} 核心價值(CED 4.1)`; }
      case 'market': { const a = M.mktAt(M.clk(s, 'market')); return `A $${a.pA.toFixed(2)}   B $${a.pB.toFixed(2)}
${M.MKT.buyers} 位買家中有 ${Math.round(a.nA)} 位選 A`; }
      case 'social': { const age = M.socAge(M.clk(s, 'social')), top = M.AGENTS.reduce((a, b) => M.weight(b.key, age) > M.weight(a.key, age) ? b : a); return `年齡 ${Math.round(age)}
目前影響最大者:${top.name.toLowerCase()}`; }
      case 'cohort': { const y = M.cohYear(M.clk(s, 'cohort')), a = y - M.COH.A, b = y - M.COH.B; return `年份 ${Math.round(y)}   出生於 ${M.COH.A}:年齡 ${Math.round(a)},${f1(M.cohA(Math.min(a, 80)))}%
${b >= 18 ? `出生於 ${M.COH.B}:年齡 ${Math.round(b)},${f1(M.cohB(b))}%` : `出生於 ${M.COH.B}:尚未滿 18 歲`}`; }
      case 'trust': { const x = M.trustX(M.clk(s, 'trust')); return `${Math.floor(x)}:${Math.round(M.trustAt(x))}% 信任政府
高峰 ${M.TRUST_PEAK.v}%(${M.TRUST_PEAK.year})   最新 ${M.TRUST_LAST.v}%(${M.TRUST_LAST.when})`; }
      case 'moe': { const n = M.moeN(M.clk(s, 'moe')); return `n = ${n}   誤差範圍 ±${f1(M.moe(n))} 個百分點
±1.96·√(0.25/n),95% 信賴水準`; }
      case 'wording': { const w = M.wordAt(M.clk(s, 'wording')); return `${w < 0.5 ? "「對貧困者的援助」" : '“welfare”'}:${M.WORD.n} 人中有 ${w < 0.5 ? M.WORD.yesA : M.WORD.yesB} 人認為太少
同樣的人,不同的措辭(假設情境)`; }
      case 'ideo': { const a = M.ideoAt(M.clk(s, 'ideo')); return `${M.ISSUES[a.k].q}
${M.ISSUES[a.k].kind}:${Math.round(100 * M.yesShare(a.k))}% 贊成`; }
      case 'turnout': { const t = M.youngTurnout(M.clk(s, 'turnout')); return `30 歲以下投票率 ${Math.round(100 * t)}%   65 歲以上 ${Math.round(100 * M.TO.old)}%
${M.policyAt(t).toFixed(2)} 處的政策(所有公民 ${M.ALL_MEAN.toFixed(2)})`; }
      case 'fiscal': { const a = M.fisAt(M.clk(s, 'fiscal')); return `第 ${a.lap + 1} 輪:支出 ${f1(M.ROUNDS[a.lap])}   總計 ${f1(M.spentBy(a.t))}
乘數 1/(1 − ${M.FIS.mpc}) = ${M.MULT.toFixed(0)}`; }
      case 'fed': { const r = M.fedRate(M.clk(s, 'fed')); return `目標利率 ${r.toFixed(2)}%
借款量為最快時的 ${Math.round(100 * M.flow(r))}%`; }
      case 'levels': { const a = M.lvAt(M.clk(s, 'levels')), n = M.SPLIT[a.k].n; return `${M.SPLIT[a.k].name}(簡化示意)
聯邦 ${n[0]} · 州 ${n[1]} · 民間 ${n[2]}`; }
    }
    return '';
  },
});
