// Chapter 4: American political ideologies and beliefs, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1);
const poll = (s, key) => {
  const { k } = M.pollAt(M.clk(s, key)), p = M.PHAT[key][k];
  return `muestra ${k + 1} de ${M.POLL.k}: ${f1(p)}% ± ${f1(M.MOE)} (n = ${M.POLL.n})
proporción real ${f1(M.TRUE_P)}%   ${Math.abs(p - M.TRUE_P) <= M.MOE ? "dentro del margen" : "fuera del margen"}`;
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
${M.VALUES.length} valores fundamentales (CED 4.1)`; }
      case 'market': { const a = M.mktAt(M.clk(s, 'market')); return `A $${a.pA.toFixed(2)}   B $${a.pB.toFixed(2)}
compradores en A ${Math.round(a.nA)} de ${M.MKT.buyers}`; }
      case 'social': { const age = M.socAge(M.clk(s, 'social')), top = M.AGENTS.reduce((a, b) => M.weight(b.key, age) > M.weight(a.key, age) ? b : a); return `edad ${Math.round(age)}
influencia más fuerte ahora: ${top.name.toLowerCase()}`; }
      case 'cohort': { const y = M.cohYear(M.clk(s, 'cohort')), a = y - M.COH.A, b = y - M.COH.B; return `año ${Math.round(y)}   nacidos en ${M.COH.A}: edad ${Math.round(a)}, ${f1(M.cohA(Math.min(a, 80)))}%
${b >= 18 ? `nacidos en ${M.COH.B}: edad ${Math.round(b)}, ${f1(M.cohB(b))}%` : `nacidos en ${M.COH.B}: aún no tienen 18`}`; }
      case 'trust': { const x = M.trustX(M.clk(s, 'trust')); return `${Math.floor(x)}: ${Math.round(M.trustAt(x))}% confía en el gobierno
máximo ${M.TRUST_PEAK.v}% (${M.TRUST_PEAK.year})   último ${M.TRUST_LAST.v}% (${M.TRUST_LAST.when})`; }
      case 'moe': { const n = M.moeN(M.clk(s, 'moe')); return `n = ${n}   margen ±${f1(M.moe(n))} puntos
±1.96·√(0.25/n), confianza de 95%`; }
      case 'wording': { const w = M.wordAt(M.clk(s, 'wording')); return `${w < 0.5 ? "“asistencia a los pobres”" : '“welfare”'}: ${w < 0.5 ? M.WORD.yesA : M.WORD.yesB} de ${M.WORD.n} dicen que muy poco
las mismas personas, distintas palabras (hipotético)`; }
      case 'ideo': { const a = M.ideoAt(M.clk(s, 'ideo')); return `${M.ISSUES[a.k].q}
${M.ISSUES[a.k].kind}: ${Math.round(100 * M.yesShare(a.k))}% sí`; }
      case 'turnout': { const t = M.youngTurnout(M.clk(s, 'turnout')); return `participación menores de 30 ${Math.round(100 * t)}%   mayores de 65 ${Math.round(100 * M.TO.old)}%
política en ${M.policyAt(t).toFixed(2)} (todos los ciudadanos ${M.ALL_MEAN.toFixed(2)})`; }
      case 'fiscal': { const a = M.fisAt(M.clk(s, 'fiscal')); return `ronda ${a.lap + 1}: gasto ${f1(M.ROUNDS[a.lap])}   total ${f1(M.spentBy(a.t))}
multiplicador 1/(1 − ${M.FIS.mpc}) = ${M.MULT.toFixed(0)}`; }
      case 'fed': { const r = M.fedRate(M.clk(s, 'fed')); return `tasa objetivo ${r.toFixed(2)}%
endeudamiento ${Math.round(100 * M.flow(r))}% de su máximo`; }
      case 'levels': { const a = M.lvAt(M.clk(s, 'levels')), n = M.SPLIT[a.k].n; return `${M.SPLIT[a.k].name} (estilizado)
nacional ${n[0]} · estados ${n[1]} · privado ${n[2]}`; }
    }
    return '';
  },
});
