// Chapter 4: inquiry and investigation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'path': { const k = M.pathK(M.U(s, 'path')); return `work ${k + 1} of ${M.PATH.length}: ${pc(M.removed(M.PATH[k].v))} opened\none inquiry through all of them`; }
      case 'doc': { const n = Math.min(Math.floor(M.docAt(M.U(s, 'doc')).n), M.FORMATS.length); return `documented ${n} of ${M.FORMATS.length} ways\n${n ? M.FORMATS[n - 1] : 'an experience'}`; }
      case 'theme': return `theme: ‘${M.THEME.name}’, no order\ninquiry: base ${M.INQ.contact.map(pc).join(' → ')}`;
      case 'rank': return `${M.rankStep(M.U(s, 'rank'))}\ntop: ${M.QS[M.TOP].pot} of 15, ‘${M.QS[M.TOP].short}’`;
      case 'cycle': { const c = M.cycleAt(s); return `station: ${M.STATIONS[c.k]}\ntime round ${c.lap + 1} of ${M.LAPS}`; }
      case 'context': { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return `same work, ×${c.scale}\nviewed ${c.where}`; }
      case 'trad': { const d = M.TRAD[M.turn(s, 'trad', M.TRAD.length).k]; return `compared with ${d.name}\n${d.rel}`; }
      case 'select': { const p = M.PICKS[M.turn(s, 'select', M.PICKS.length).k]; return `${M.SEL.materials[p.m]} → ${M.SEL.processes[p.p]} → ${M.SEL.ideas[p.i]}\none of ${M.COMBOS} combinations`; }
      case 'evaluate': return `${M.evalStep(M.U(s, 'evaluate'))}\n${M.COMP.length} components, ${M.LINKS} connections`;
    }
    return '';
  },
});
