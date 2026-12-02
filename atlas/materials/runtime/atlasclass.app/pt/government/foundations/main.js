// Chapter 1: foundations of American democracy, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'checks': { const c = M.CHECKS[M.checkAt(s).k]; return `${c.name}: ${c.from === 'congress' ? "Congresso" : c.from === 'pres' ? 'president' : c.from === 'court' ? "Corte" : c.from === 'house' ? "Câmara" : "Senado"} → ${c.to === 'congress' ? "Congresso" : c.to === 'pres' ? 'president' : "Corte"}
precisa de ${c.vote}`; }
      case 'contract': return M.contractStep(M.U(s, 'contract'));
      case 'models': return "influência → política pública\nde todos · de grupos · de poucos";
      case 'fac': { const w = M.facW(M.U(s, 'fac')), sz = M.facSizes(w); return `${sz.reduce((a, b) => a + b)} pessoas, ${sz.filter(n => n > 0).length} facções
a facção: ${M.FAC.large[0]} pessoas, ${pc(M.facShare(w))}${M.facShare(w) > 0.5 ? ", por maioria" : ''}`; }
      case 'articles': { const u = M.U(s, 'articles'); return `emenda: ${M.artYes(u)} de ${M.artVoted(u)} votantes concordam
precisa de todos os ${M.ART.need}`; }
      case 'compromise': return `Câmara: ${M.HOUSE0} cadeiras, por população
Senado: ${M.SENATE0} cadeiras, duas por estado`;
      case 'ratify': { const u = M.U(s, 'ratify'), k = M.ratCount(u); return `${k} de 13 ratificaram${k ? `: ${M.STATES[k - 1].name}, ${M.dateStr(M.STATES[k - 1].date)}` : ''}
${k >= M.NEED ? "em vigor entre eles" : `${M.NEED} needed`}`; }
      case 'amend': { const a = M.amendU(M.U(s, 'amend')); return `proposta: ⅔ das duas casas
ratificada por ${a.states} de ${M.NEED_STATES} estados necessários (¾ de ${M.AMEND.states})`; }
      case 'levels': return `exclusivos ${M.POWERS.exclusive.length} · concorrentes ${M.POWERS.concurrent.length} · reservados ${M.POWERS.reserved.length}
(exemplos, não listas completas)`;
      case 'grants': { const g = M.GRANTS[M.grantAt(s).k]; return `${g.name}\n${g.text}`; }
      case 'implied': return `McCulloch v. Maryland, ${M.MCC.year}, ${M.MCC.vote}
banco considerado válido; imposto estadual derrubado`;
      case 'commerce': { const c = M.COM[M.comAt(s).k]; return `${c.case}, ${c.year}, ${c.vote}\n${c.holds ? 'upheld' : "anulada"}`; }
      case 'cake': return M.cakeW(M.U(s, 'cake')) < 0.5 ? "federalismo dual: bolo em camadas" : "federalismo cooperativo: bolo mármore";
    }
    return '';
  },
});
