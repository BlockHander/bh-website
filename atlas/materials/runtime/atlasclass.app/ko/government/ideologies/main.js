// Chapter 4: American political ideologies and beliefs, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1);
const poll = (s, key) => {
  const { k } = M.pollAt(M.clk(s, key)), p = M.PHAT[key][k];
  return `표본 ${k + 1}/${M.POLL.k}: ${f1(p)}% ± ${f1(M.MOE)} (n = ${M.POLL.n})
실제 비율 ${f1(M.TRUE_P)}%   ${Math.abs(p - M.TRUE_P) <= M.MOE ? "오차 범위 안" : "오차 범위 밖"}`;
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
${M.VALUES.length} 핵심 가치 (CED 4.1)`; }
      case 'market': { const a = M.mktAt(M.clk(s, 'market')); return `A $${a.pA.toFixed(2)}   B $${a.pB.toFixed(2)}
A의 구매자 ${M.MKT.buyers}명 중 ${Math.round(a.nA)}명`; }
      case 'social': { const age = M.socAge(M.clk(s, 'social')), top = M.AGENTS.reduce((a, b) => M.weight(b.key, age) > M.weight(a.key, age) ? b : a); return `나이 ${Math.round(age)}
지금 가장 큰 영향: ${top.name.toLowerCase()}`; }
      case 'cohort': { const y = M.cohYear(M.clk(s, 'cohort')), a = y - M.COH.A, b = y - M.COH.B; return `${Math.round(y)}년   ${M.COH.A}년생: 나이 ${Math.round(a)}, ${f1(M.cohA(Math.min(a, 80)))}%
${b >= 18 ? `${M.COH.B}년생: 나이 ${Math.round(b)}, ${f1(M.cohB(b))}%` : `${M.COH.B}년생: 아직 18세 미만`}`; }
      case 'trust': { const x = M.trustX(M.clk(s, 'trust')); return `${Math.floor(x)}: ${Math.round(M.trustAt(x))}%가 정부를 신뢰함
최고 ${M.TRUST_PEAK.v}% (${M.TRUST_PEAK.year})   최근 ${M.TRUST_LAST.v}% (${M.TRUST_LAST.when})`; }
      case 'moe': { const n = M.moeN(M.clk(s, 'moe')); return `n = ${n}   오차 한계 ±${f1(M.moe(n))}%p
±1.96·√(0.25/n), 신뢰수준 95%`; }
      case 'wording': { const w = M.wordAt(M.clk(s, 'wording')); return `${w < 0.5 ? "“빈곤층 지원”" : '“welfare”'}: ${M.WORD.n}명 중 ${w < 0.5 ? M.WORD.yesA : M.WORD.yesB}명이 너무 적다고 답함
같은 사람들, 다른 표현(가상)`; }
      case 'ideo': { const a = M.ideoAt(M.clk(s, 'ideo')); return `${M.ISSUES[a.k].q}
${M.ISSUES[a.k].kind}: ${Math.round(100 * M.yesShare(a.k))}% 찬성`; }
      case 'turnout': { const t = M.youngTurnout(M.clk(s, 'turnout')); return `30세 미만 투표율 ${Math.round(100 * t)}%   65세 이상 ${Math.round(100 * M.TO.old)}%
정책 위치 ${M.policyAt(t).toFixed(2)} (전체 시민 ${M.ALL_MEAN.toFixed(2)})`; }
      case 'fiscal': { const a = M.fisAt(M.clk(s, 'fiscal')); return `${a.lap + 1}회차: 지출 ${f1(M.ROUNDS[a.lap])}   합계 ${f1(M.spentBy(a.t))}
승수 1/(1 − ${M.FIS.mpc}) = ${M.MULT.toFixed(0)}`; }
      case 'fed': { const r = M.fedRate(M.clk(s, 'fed')); return `목표 금리 ${r.toFixed(2)}%
차입이 가장 빠를 때의 ${Math.round(100 * M.flow(r))}%`; }
      case 'levels': { const a = M.lvAt(M.clk(s, 'levels')), n = M.SPLIT[a.k].n; return `${M.SPLIT[a.k].name} (단순화)
연방 ${n[0]} · 주 ${n[1]} · 민간 ${n[2]}`; }
    }
    return '';
  },
});
