// Chapter 4: American political ideologies and beliefs, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1);
const poll = (s, key) => {
  const { k } = M.pollAt(M.clk(s, key)), p = M.PHAT[key][k];
  return `第 ${k + 1} 个样本,共 ${M.POLL.k} 个:${f1(p)}% ± ${f1(M.MOE)}(n = ${M.POLL.n})
真实占比 ${f1(M.TRUE_P)}%   ${Math.abs(p - M.TRUE_P) <= M.MOE ? "在误差范围内" : "在误差范围外"}`;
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
${M.VALUES.length} 核心价值观(CED 4.1)`; }
      case 'market': { const a = M.mktAt(M.clk(s, 'market')); return `A $${a.pA.toFixed(2)}   B $${a.pB.toFixed(2)}
A 的买家 ${Math.round(a.nA)}/${M.MKT.buyers}`; }
      case 'social': { const age = M.socAge(M.clk(s, 'social')), top = M.AGENTS.reduce((a, b) => M.weight(b.key, age) > M.weight(a.key, age) ? b : a); return `年龄 ${Math.round(age)}
当前影响最大的因素:${top.name.toLowerCase()}`; }
      case 'cohort': { const y = M.cohYear(M.clk(s, 'cohort')), a = y - M.COH.A, b = y - M.COH.B; return `${Math.round(y)} 年   ${M.COH.A} 年出生:年龄 ${Math.round(a)},${f1(M.cohA(Math.min(a, 80)))}%
${b >= 18 ? `${M.COH.B} 年出生:年龄 ${Math.round(b)},${f1(M.cohB(b))}%` : `${M.COH.B} 年出生:尚未满 18 岁`}`; }
      case 'trust': { const x = M.trustX(M.clk(s, 'trust')); return `${Math.floor(x)}:${Math.round(M.trustAt(x))}% 的人信任政府
峰值 ${M.TRUST_PEAK.v}%(${M.TRUST_PEAK.year})   最新 ${M.TRUST_LAST.v}%(${M.TRUST_LAST.when})`; }
      case 'moe': { const n = M.moeN(M.clk(s, 'moe')); return `n = ${n}   误差范围 ±${f1(M.moe(n))} 个百分点
±1.96·√(0.25/n),95% 置信度`; }
      case 'wording': { const w = M.wordAt(M.clk(s, 'wording')); return `${w < 0.5 ? "“对穷人的援助”" : '“welfare”'}:${M.WORD.n} 人中有 ${w < 0.5 ? M.WORD.yesA : M.WORD.yesB} 人认为太少
同一批人,不同措辞(假设)`; }
      case 'ideo': { const a = M.ideoAt(M.clk(s, 'ideo')); return `${M.ISSUES[a.k].q}
${M.ISSUES[a.k].kind}:${Math.round(100 * M.yesShare(a.k))}% 赞成`; }
      case 'turnout': { const t = M.youngTurnout(M.clk(s, 'turnout')); return `30 岁以下投票率 ${Math.round(100 * t)}%   65 岁以上 ${Math.round(100 * M.TO.old)}%
政策位于 ${M.policyAt(t).toFixed(2)}(全体公民 ${M.ALL_MEAN.toFixed(2)})`; }
      case 'fiscal': { const a = M.fisAt(M.clk(s, 'fiscal')); return `第 ${a.lap + 1} 轮:支出 ${f1(M.ROUNDS[a.lap])}   总计 ${f1(M.spentBy(a.t))}
乘数 1/(1 − ${M.FIS.mpc}) = ${M.MULT.toFixed(0)}`; }
      case 'fed': { const r = M.fedRate(M.clk(s, 'fed')); return `目标利率 ${r.toFixed(2)}%
借贷量为最高水平的 ${Math.round(100 * M.flow(r))}%`; }
      case 'levels': { const a = M.lvAt(M.clk(s, 'levels')), n = M.SPLIT[a.k].n; return `${M.SPLIT[a.k].name}(示意)
联邦 ${n[0]} · 州 ${n[1]} · 私人 ${n[2]}`; }
    }
    return '';
  },
});
