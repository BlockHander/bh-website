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
      case 'path': { const k = M.pathK(M.U(s, 'path')); return `obra ${k + 1} de ${M.PATH.length}: ${pc(M.removed(M.PATH[k].v))} abierto
una indagación a través de todas`; }
      case 'doc': { const n = Math.min(Math.floor(M.docAt(M.U(s, 'doc')).n), M.FORMATS.length); return `documentada de ${n} de ${M.FORMATS.length} maneras
${n ? M.FORMATS[n - 1] : "una experiencia"}`; }
      case 'theme': return `tema: ‘${M.THEME.name}’, sin orden
indagación: base ${M.INQ.contact.map(pc).join(' → ')}`;
      case 'rank': return `${M.rankStep(M.U(s, 'rank'))}
primera: ${M.QS[M.TOP].pot} de 15, ‘${M.QS[M.TOP].short}’`;
      case 'cycle': { const c = M.cycleAt(s); return `estación: ${M.STATIONS[c.k]}
vuelta ${c.lap + 1} de ${M.LAPS}`; }
      case 'context': { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return `la misma obra, ×${c.scale}
vista ${c.where}`; }
      case 'trad': { const d = M.TRAD[M.turn(s, 'trad', M.TRAD.length).k]; return `comparada con ${d.name}
${d.rel}`; }
      case 'select': { const p = M.PICKS[M.turn(s, 'select', M.PICKS.length).k]; return `${M.SEL.materials[p.m]} → ${M.SEL.processes[p.p]} → ${M.SEL.ideas[p.i]}
una de ${M.COMBOS} combinaciones`; }
      case 'evaluate': return `${M.evalStep(M.U(s, 'evaluate'))}
${M.COMP.length} componentes, ${M.LINKS} conexiones`;
    }
    return '';
  },
});
