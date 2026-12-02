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
      case 'checks': { const c = M.CHECKS[M.checkAt(s).k]; return `${c.name}: ${c.from === 'congress' ? 'Congress' : c.from === 'pres' ? 'president' : c.from === 'court' ? 'Court' : c.from === 'house' ? 'House' : 'Senate'} → ${c.to === 'congress' ? 'Congress' : c.to === 'pres' ? 'president' : 'Court'}\nneeds ${c.vote}`; }
      case 'contract': return M.contractStep(M.U(s, 'contract'));
      case 'models': return 'influence → policy\nfrom everyone · from groups · from a few';
      case 'fac': { const w = M.facW(M.U(s, 'fac')), sz = M.facSizes(w); return `${sz.reduce((a, b) => a + b)} people, ${sz.filter(n => n > 0).length} factions\nthe faction: ${M.FAC.large[0]} people, ${pc(M.facShare(w))}${M.facShare(w) > 0.5 ? ', a majority' : ''}`; }
      case 'articles': { const u = M.U(s, 'articles'); return `amendment: ${M.artYes(u)} of ${M.artVoted(u)} voting agree\nneeds all ${M.ART.need}`; }
      case 'compromise': return `House ${M.HOUSE0} seats, by population\nSenate ${M.SENATE0} seats, two per state`;
      case 'ratify': { const u = M.U(s, 'ratify'), k = M.ratCount(u); return `${k} of 13 ratified${k ? `: ${M.STATES[k - 1].name}, ${M.dateStr(M.STATES[k - 1].date)}` : ''}\n${k >= M.NEED ? 'in effect among them' : `${M.NEED} needed`}`; }
      case 'amend': { const a = M.amendU(M.U(s, 'amend')); return `proposed: ⅔ of both houses\nratified by ${a.states} of ${M.NEED_STATES} states needed (¾ of ${M.AMEND.states})`; }
      case 'levels': return `exclusive ${M.POWERS.exclusive.length} · concurrent ${M.POWERS.concurrent.length} · reserved ${M.POWERS.reserved.length}\n(examples, not complete lists)`;
      case 'grants': { const g = M.GRANTS[M.grantAt(s).k]; return `${g.name}\n${g.text}`; }
      case 'implied': return `McCulloch v. Maryland, ${M.MCC.year}, ${M.MCC.vote}\nbank upheld; state tax struck down`;
      case 'commerce': { const c = M.COM[M.comAt(s).k]; return `${c.case}, ${c.year}, ${c.vote}\n${c.holds ? 'upheld' : 'struck down'}`; }
      case 'cake': return M.cakeW(M.U(s, 'cake')) < 0.5 ? 'dual federalism: layer cake' : 'cooperative federalism: marble cake';
    }
    return '';
  },
});
