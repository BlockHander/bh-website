// Chapter 4: American political ideologies and beliefs, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1);
const poll = (s, key) => {
  const { k } = M.pollAt(M.clk(s, key)), p = M.PHAT[key][k];
  return `標本 ${k + 1} / ${M.POLL.k}：${f1(p)}% ± ${f1(M.MOE)}（n = ${M.POLL.n}）
真の割合 ${f1(M.TRUE_P)}%   ${Math.abs(p - M.TRUE_P) <= M.MOE ? "誤差の範囲内" : "誤差の範囲外"}`;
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
${M.VALUES.length}の中核的価値観（CED 4.1）`; }
      case 'market': { const a = M.mktAt(M.clk(s, 'market')); return `A $${a.pA.toFixed(2)}   B $${a.pB.toFixed(2)}
Aの買い手 ${M.MKT.buyers} 人中 ${Math.round(a.nA)} 人`; }
      case 'social': { const age = M.socAge(M.clk(s, 'social')), top = M.AGENTS.reduce((a, b) => M.weight(b.key, age) > M.weight(a.key, age) ? b : a); return `年齢 ${Math.round(age)}
現在もっとも強い影響：${top.name.toLowerCase()}`; }
      case 'cohort': { const y = M.cohYear(M.clk(s, 'cohort')), a = y - M.COH.A, b = y - M.COH.B; return `${Math.round(y)}年   ${M.COH.A}年生まれ：年齢 ${Math.round(a)}、${f1(M.cohA(Math.min(a, 80)))}%
${b >= 18 ? `${M.COH.B}年生まれ：年齢 ${Math.round(b)}、${f1(M.cohB(b))}%` : `${M.COH.B}年生まれ：まだ18歳未満`}`; }
      case 'trust': { const x = M.trustX(M.clk(s, 'trust')); return `${Math.floor(x)}：${Math.round(M.trustAt(x))}%が政府を信頼している
ピーク ${M.TRUST_PEAK.v}%（${M.TRUST_PEAK.year}）　最新 ${M.TRUST_LAST.v}%（${M.TRUST_LAST.when}）`; }
      case 'moe': { const n = M.moeN(M.clk(s, 'moe')); return `n = ${n}　誤差の幅 ±${f1(M.moe(n))} ポイント
±1.96·√(0.25/n)、95%信頼`; }
      case 'wording': { const w = M.wordAt(M.clk(s, 'wording')); return `${w < 0.5 ? "「貧困層への支援」" : '“welfare”'}：${M.WORD.n}人中${w < 0.5 ? M.WORD.yesA : M.WORD.yesB}人が「少なすぎる」と回答
同じ人々でも言葉が違うと結果が変わる（仮想例）`; }
      case 'ideo': { const a = M.ideoAt(M.clk(s, 'ideo')); return `${M.ISSUES[a.k].q}
${M.ISSUES[a.k].kind}：${Math.round(100 * M.yesShare(a.k))}%が賛成`; }
      case 'turnout': { const t = M.youngTurnout(M.clk(s, 'turnout')); return `投票率　30歳未満 ${Math.round(100 * t)}%　65歳以上 ${Math.round(100 * M.TO.old)}%
政策は ${M.policyAt(t).toFixed(2)}（全市民では ${M.ALL_MEAN.toFixed(2)}）`; }
      case 'fiscal': { const a = M.fisAt(M.clk(s, 'fiscal')); return `第${a.lap + 1}回：支出 ${f1(M.ROUNDS[a.lap])}　合計 ${f1(M.spentBy(a.t))}
乗数 1/(1 − ${M.FIS.mpc}) = ${M.MULT.toFixed(0)}`; }
      case 'fed': { const r = M.fedRate(M.clk(s, 'fed')); return `目標金利 ${r.toFixed(2)}%
借入は最速時の ${Math.round(100 * M.flow(r))}%`; }
      case 'levels': { const a = M.lvAt(M.clk(s, 'levels')), n = M.SPLIT[a.k].n; return `${M.SPLIT[a.k].name}（模式図）
連邦 ${n[0]} · 州 ${n[1]} · 民間 ${n[2]}`; }
    }
    return '';
  },
});
