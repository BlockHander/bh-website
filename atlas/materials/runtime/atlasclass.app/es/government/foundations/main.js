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
      case 'checks': { const c = M.CHECKS[M.checkAt(s).k]; return `${c.name}: ${c.from === 'congress' ? "Congreso" : c.from === 'pres' ? 'president' : c.from === 'court' ? "Corte" : c.from === 'house' ? "Cámara de Representantes" : "Senado"} → ${c.to === 'congress' ? "Congreso" : c.to === 'pres' ? 'president' : "Corte"}
requiere ${c.vote}`; }
      case 'contract': return M.contractStep(M.U(s, 'contract'));
      case 'models': return "influencia → política\nde todos · de grupos · de unos pocos";
      case 'fac': { const w = M.facW(M.U(s, 'fac')), sz = M.facSizes(w); return `${sz.reduce((a, b) => a + b)} personas, ${sz.filter(n => n > 0).length} facciones
la facción: ${M.FAC.large[0]} personas, ${pc(M.facShare(w))}${M.facShare(w) > 0.5 ? ", una mayoría" : ''}`; }
      case 'articles': { const u = M.U(s, 'articles'); return `enmienda: ${M.artYes(u)} de ${M.artVoted(u)} votantes están de acuerdo
requiere a los ${M.ART.need}`; }
      case 'compromise': return `Cámara: ${M.HOUSE0} escaños, por población
Senado: ${M.SENATE0} escaños, dos por estado`;
      case 'ratify': { const u = M.U(s, 'ratify'), k = M.ratCount(u); return `${k} de 13 ratificaron${k ? `: ${M.STATES[k - 1].name}, ${M.dateStr(M.STATES[k - 1].date)}` : ''}
${k >= M.NEED ? "vigente entre ellos" : `${M.NEED} needed`}`; }
      case 'amend': { const a = M.amendU(M.U(s, 'amend')); return `propuesta: ⅔ de ambas cámaras
ratificada por ${a.states} de ${M.NEED_STATES} estados necesarios (¾ de ${M.AMEND.states})`; }
      case 'levels': return `exclusivos ${M.POWERS.exclusive.length} · concurrentes ${M.POWERS.concurrent.length} · reservados ${M.POWERS.reserved.length}
(ejemplos, no listas completas)`;
      case 'grants': { const g = M.GRANTS[M.grantAt(s).k]; return `${g.name}\n${g.text}`; }
      case 'implied': return `McCulloch v. Maryland, ${M.MCC.year}, ${M.MCC.vote}
banco confirmado; impuesto estatal anulado`;
      case 'commerce': { const c = M.COM[M.comAt(s).k]; return `${c.case}, ${c.year}, ${c.vote}\n${c.holds ? 'upheld' : "invalidada"}`; }
      case 'cake': return M.cakeW(M.U(s, 'cake')) < 0.5 ? "federalismo dual: pastel de capas" : "federalismo cooperativo: pastel mármol";
    }
    return '';
  },
});
