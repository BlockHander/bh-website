// Chapter 4: American political ideologies and beliefs, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1);
const poll = (s, key) => {
  const { k } = M.pollAt(M.clk(s, key)), p = M.PHAT[key][k];
  return `sample ${k + 1} of ${M.POLL.k}: ${f1(p)}% ± ${f1(M.MOE)} (n = ${M.POLL.n})\ntrue share ${f1(M.TRUE_P)}%   ${Math.abs(p - M.TRUE_P) <= M.MOE ? 'within the margin' : 'outside the margin'}`;
};

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sample': case 'bias': return poll(s, page.scene);
      case 'values': { const a = M.valAt(M.clk(s, 'values')); return `${M.VALUES[a.lit].name}\n${M.VALUES.length} core values (CED 4.1)`; }
      case 'market': { const a = M.mktAt(M.clk(s, 'market')); return `A $${a.pA.toFixed(2)}   B $${a.pB.toFixed(2)}\nbuyers at A ${Math.round(a.nA)} of ${M.MKT.buyers}`; }
      case 'social': { const age = M.socAge(M.clk(s, 'social')), top = M.AGENTS.reduce((a, b) => M.weight(b.key, age) > M.weight(a.key, age) ? b : a); return `age ${Math.round(age)}\nstrongest influence now: ${top.name.toLowerCase()}`; }
      case 'cohort': { const y = M.cohYear(M.clk(s, 'cohort')), a = y - M.COH.A, b = y - M.COH.B; return `year ${Math.round(y)}   born ${M.COH.A}: age ${Math.round(a)}, ${f1(M.cohA(Math.min(a, 80)))}%\n${b >= 18 ? `born ${M.COH.B}: age ${Math.round(b)}, ${f1(M.cohB(b))}%` : `born ${M.COH.B}: not yet 18`}`; }
      case 'trust': { const x = M.trustX(M.clk(s, 'trust')); return `${Math.floor(x)}: ${Math.round(M.trustAt(x))}% trust the government\npeak ${M.TRUST_PEAK.v}% (${M.TRUST_PEAK.year})   latest ${M.TRUST_LAST.v}% (${M.TRUST_LAST.when})`; }
      case 'moe': { const n = M.moeN(M.clk(s, 'moe')); return `n = ${n}   margin ±${f1(M.moe(n))} points\n±1.96·√(0.25/n), 95% confidence`; }
      case 'wording': { const w = M.wordAt(M.clk(s, 'wording')); return `${w < 0.5 ? '“assistance to the poor”' : '“welfare”'}: ${w < 0.5 ? M.WORD.yesA : M.WORD.yesB} of ${M.WORD.n} say too little\nsame people, different words (hypothetical)`; }
      case 'ideo': { const a = M.ideoAt(M.clk(s, 'ideo')); return `${M.ISSUES[a.k].q}\n${M.ISSUES[a.k].kind}: ${Math.round(100 * M.yesShare(a.k))}% yes`; }
      case 'turnout': { const t = M.youngTurnout(M.clk(s, 'turnout')); return `turnout under 30 ${Math.round(100 * t)}%   65+ ${Math.round(100 * M.TO.old)}%\npolicy at ${M.policyAt(t).toFixed(2)} (all citizens ${M.ALL_MEAN.toFixed(2)})`; }
      case 'fiscal': { const a = M.fisAt(M.clk(s, 'fiscal')); return `round ${a.lap + 1}: spending ${f1(M.ROUNDS[a.lap])}   total ${f1(M.spentBy(a.t))}\nmultiplier 1/(1 − ${M.FIS.mpc}) = ${M.MULT.toFixed(0)}`; }
      case 'fed': { const r = M.fedRate(M.clk(s, 'fed')); return `target rate ${r.toFixed(2)}%\nborrowing ${Math.round(100 * M.flow(r))}% of its fastest`; }
      case 'levels': { const a = M.lvAt(M.clk(s, 'levels')), n = M.SPLIT[a.k].n; return `${M.SPLIT[a.k].name} (stylized)\nnational ${n[0]} · states ${n[1]} · private ${n[2]}`; }
    }
    return '';
  },
});
