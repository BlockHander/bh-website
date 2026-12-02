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
      case 'path': { const k = M.pathK(M.U(s, 'path')); return `कृति ${M.PATH.length} में से ${k + 1}: ${pc(M.removed(M.PATH[k].v))} खुला
सबमें एक ही जिज्ञासा`; }
      case 'doc': { const n = Math.min(Math.floor(M.docAt(M.U(s, 'doc')).n), M.FORMATS.length); return `${M.FORMATS.length} तरीकों में से ${n} दर्ज
${n ? M.FORMATS[n - 1] : "एक अनुभव"}`; }
      case 'theme': return `विषय: ‘${M.THEME.name}’, कोई क्रम नहीं
जिज्ञासा: आधार ${M.INQ.contact.map(pc).join(' → ')}`;
      case 'rank': return `${M.rankStep(M.U(s, 'rank'))}
शीर्ष: 15 में से ${M.QS[M.TOP].pot}, ‘${M.QS[M.TOP].short}’`;
      case 'cycle': { const c = M.cycleAt(s); return `पड़ाव: ${M.STATIONS[c.k]}
${M.LAPS} में से चक्कर ${c.lap + 1}`; }
      case 'context': { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return `वही कृति, ×${c.scale}
देखा गया ${c.where}`; }
      case 'trad': { const d = M.TRAD[M.turn(s, 'trad', M.TRAD.length).k]; return `${d.name} से तुलना
${d.rel}`; }
      case 'select': { const p = M.PICKS[M.turn(s, 'select', M.PICKS.length).k]; return `${M.SEL.materials[p.m]} → ${M.SEL.processes[p.p]} → ${M.SEL.ideas[p.i]}
${M.COMBOS} संयोजनों में से एक`; }
      case 'evaluate': return `${M.evalStep(M.U(s, 'evaluate'))}
${M.COMP.length} घटक, ${M.LINKS} जुड़ाव`;
    }
    return '';
  },
});
