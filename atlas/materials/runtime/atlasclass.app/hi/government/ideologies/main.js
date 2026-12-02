// Chapter 4: American political ideologies and beliefs, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1);
const poll = (s, key) => {
  const { k } = M.pollAt(M.clk(s, key)), p = M.PHAT[key][k];
  return `प्रतिदर्श ${k + 1} / ${M.POLL.k}: ${f1(p)}% ± ${f1(M.MOE)} (n = ${M.POLL.n})
वास्तविक हिस्सा ${f1(M.TRUE_P)}%   ${Math.abs(p - M.TRUE_P) <= M.MOE ? "त्रुटि-सीमा के भीतर" : "त्रुटि-सीमा के बाहर"}`;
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
${M.VALUES.length} मूल मूल्य (CED 4.1)`; }
      case 'market': { const a = M.mktAt(M.clk(s, 'market')); return `A $${a.pA.toFixed(2)}   B $${a.pB.toFixed(2)}
A पर खरीदार ${M.MKT.buyers} में से ${Math.round(a.nA)}`; }
      case 'social': { const age = M.socAge(M.clk(s, 'social')), top = M.AGENTS.reduce((a, b) => M.weight(b.key, age) > M.weight(a.key, age) ? b : a); return `आयु ${Math.round(age)}
अभी सबसे मजबूत प्रभाव: ${top.name.toLowerCase()}`; }
      case 'cohort': { const y = M.cohYear(M.clk(s, 'cohort')), a = y - M.COH.A, b = y - M.COH.B; return `वर्ष ${Math.round(y)}   जन्म ${M.COH.A}: आयु ${Math.round(a)}, ${f1(M.cohA(Math.min(a, 80)))}%
${b >= 18 ? `जन्म ${M.COH.B}: आयु ${Math.round(b)}, ${f1(M.cohB(b))}%` : `जन्म ${M.COH.B}: अभी 18 के नहीं`}`; }
      case 'trust': { const x = M.trustX(M.clk(s, 'trust')); return `${Math.floor(x)}: ${Math.round(M.trustAt(x))}% सरकार पर भरोसा करते हैं
शिखर ${M.TRUST_PEAK.v}% (${M.TRUST_PEAK.year})   नवीनतम ${M.TRUST_LAST.v}% (${M.TRUST_LAST.when})`; }
      case 'moe': { const n = M.moeN(M.clk(s, 'moe')); return `n = ${n}   त्रुटि-सीमा ±${f1(M.moe(n))} अंक
±1.96·√(0.25/n), 95% विश्वास स्तर`; }
      case 'wording': { const w = M.wordAt(M.clk(s, 'wording')); return `${w < 0.5 ? "“गरीबों को सहायता”" : '“welfare”'}: ${M.WORD.n} में से ${w < 0.5 ? M.WORD.yesA : M.WORD.yesB} कहते हैं बहुत कम
वही लोग, अलग शब्द (काल्पनिक)`; }
      case 'ideo': { const a = M.ideoAt(M.clk(s, 'ideo')); return `${M.ISSUES[a.k].q}
${M.ISSUES[a.k].kind}: ${Math.round(100 * M.yesShare(a.k))}% हाँ`; }
      case 'turnout': { const t = M.youngTurnout(M.clk(s, 'turnout')); return `30 से कम का मतदान ${Math.round(100 * t)}%   65+ का ${Math.round(100 * M.TO.old)}%
${M.policyAt(t).toFixed(2)} पर नीति (सभी नागरिक ${M.ALL_MEAN.toFixed(2)})`; }
      case 'fiscal': { const a = M.fisAt(M.clk(s, 'fiscal')); return `चरण ${a.lap + 1}: व्यय ${f1(M.ROUNDS[a.lap])}   कुल ${f1(M.spentBy(a.t))}
गुणक 1/(1 − ${M.FIS.mpc}) = ${M.MULT.toFixed(0)}`; }
      case 'fed': { const r = M.fedRate(M.clk(s, 'fed')); return `लक्ष्य दर ${r.toFixed(2)}%
अपनी सबसे तेज़ दर का ${Math.round(100 * M.flow(r))}% उधार`; }
      case 'levels': { const a = M.lvAt(M.clk(s, 'levels')), n = M.SPLIT[a.k].n; return `${M.SPLIT[a.k].name} (सरलीकृत)
राष्ट्रीय ${n[0]} · राज्य ${n[1]} · निजी ${n[2]}`; }
    }
    return '';
  },
});
