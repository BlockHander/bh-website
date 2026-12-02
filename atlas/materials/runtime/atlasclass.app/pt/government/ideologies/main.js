// Chapter 4: American political ideologies and beliefs, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1);
const poll = (s, key) => {
  const { k } = M.pollAt(M.clk(s, key)), p = M.PHAT[key][k];
  return `amostra ${k + 1} de ${M.POLL.k}: ${f1(p)}% ± ${f1(M.MOE)} (n = ${M.POLL.n})
proporção real ${f1(M.TRUE_P)}%   ${Math.abs(p - M.TRUE_P) <= M.MOE ? "dentro da margem" : "fora da margem"}`;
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
${M.VALUES.length} valores centrais (CED 4.1)`; }
      case 'market': { const a = M.mktAt(M.clk(s, 'market')); return `A US$ ${a.pA.toFixed(2)}   B US$ ${a.pB.toFixed(2)}
compradores em A: ${Math.round(a.nA)} de ${M.MKT.buyers}`; }
      case 'social': { const age = M.socAge(M.clk(s, 'social')), top = M.AGENTS.reduce((a, b) => M.weight(b.key, age) > M.weight(a.key, age) ? b : a); return `idade ${Math.round(age)}
influência mais forte agora: ${top.name.toLowerCase()}`; }
      case 'cohort': { const y = M.cohYear(M.clk(s, 'cohort')), a = y - M.COH.A, b = y - M.COH.B; return `ano ${Math.round(y)}   nascidos em ${M.COH.A}: idade ${Math.round(a)}, ${f1(M.cohA(Math.min(a, 80)))}%
${b >= 18 ? `nascidos em ${M.COH.B}: idade ${Math.round(b)}, ${f1(M.cohB(b))}%` : `nascidos em ${M.COH.B}: ainda não têm 18 anos`}`; }
      case 'trust': { const x = M.trustX(M.clk(s, 'trust')); return `${Math.floor(x)}: ${Math.round(M.trustAt(x))}% confiam no governo
pico ${M.TRUST_PEAK.v}% (${M.TRUST_PEAK.year})   mais recente ${M.TRUST_LAST.v}% (${M.TRUST_LAST.when})`; }
      case 'moe': { const n = M.moeN(M.clk(s, 'moe')); return `n = ${n}   margem ±${f1(M.moe(n))} pontos
±1.96·√(0.25/n), confiança de 95%`; }
      case 'wording': { const w = M.wordAt(M.clk(s, 'wording')); return `${w < 0.5 ? "“assistência aos pobres”" : '“welfare”'}: ${w < 0.5 ? M.WORD.yesA : M.WORD.yesB} de ${M.WORD.n} dizem que é pouco
as mesmas pessoas, palavras diferentes (hipotético)`; }
      case 'ideo': { const a = M.ideoAt(M.clk(s, 'ideo')); return `${M.ISSUES[a.k].q}
${M.ISSUES[a.k].kind}: ${Math.round(100 * M.yesShare(a.k))}% sim`; }
      case 'turnout': { const t = M.youngTurnout(M.clk(s, 'turnout')); return `comparecimento abaixo de 30 anos ${Math.round(100 * t)}%   65+ ${Math.round(100 * M.TO.old)}%
política em ${M.policyAt(t).toFixed(2)} (todos os cidadãos ${M.ALL_MEAN.toFixed(2)})`; }
      case 'fiscal': { const a = M.fisAt(M.clk(s, 'fiscal')); return `rodada ${a.lap + 1}: gastos ${f1(M.ROUNDS[a.lap])}   total ${f1(M.spentBy(a.t))}
multiplicador 1/(1 − ${M.FIS.mpc}) = ${M.MULT.toFixed(0)}`; }
      case 'fed': { const r = M.fedRate(M.clk(s, 'fed')); return `taxa-alvo ${r.toFixed(2)}%
empréstimos a ${Math.round(100 * M.flow(r))}% do seu ritmo mais rápido`; }
      case 'levels': { const a = M.lvAt(M.clk(s, 'levels')), n = M.SPLIT[a.k].n; return `${M.SPLIT[a.k].name} (estilizado)
nacional ${n[0]} · estados ${n[1]} · privado ${n[2]}`; }
    }
    return '';
  },
});
