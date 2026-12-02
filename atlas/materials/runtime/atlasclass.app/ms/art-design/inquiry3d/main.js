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
      case 'path': { const k = M.pathK(M.U(s, 'path')); return `karya ${k + 1} daripada ${M.PATH.length}: ${pc(M.removed(M.PATH[k].v))} dibuka
satu inkuiri melalui kesemuanya`; }
      case 'doc': { const n = Math.min(Math.floor(M.docAt(M.U(s, 'doc')).n), M.FORMATS.length); return `didokumentasikan ${n} daripada ${M.FORMATS.length} cara
${n ? M.FORMATS[n - 1] : "satu pengalaman"}`; }
      case 'theme': return `tema: ‘${M.THEME.name}’, tanpa susunan
inkuiri: tapak ${M.INQ.contact.map(pc).join(' → ')}`;
      case 'rank': return `${M.rankStep(M.U(s, 'rank'))}
teratas: ${M.QS[M.TOP].pot} daripada 15, ‘${M.QS[M.TOP].short}’`;
      case 'cycle': { const c = M.cycleAt(s); return `stesen: ${M.STATIONS[c.k]}
pusingan ${c.lap + 1} daripada ${M.LAPS}`; }
      case 'context': { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return `karya sama, ×${c.scale}
dilihat ${c.where}`; }
      case 'trad': { const d = M.TRAD[M.turn(s, 'trad', M.TRAD.length).k]; return `dibandingkan dengan ${d.name}
${d.rel}`; }
      case 'select': { const p = M.PICKS[M.turn(s, 'select', M.PICKS.length).k]; return `${M.SEL.materials[p.m]} → ${M.SEL.processes[p.p]} → ${M.SEL.ideas[p.i]}
satu daripada ${M.COMBOS} kombinasi`; }
      case 'evaluate': return `${M.evalStep(M.U(s, 'evaluate'))}
${M.COMP.length} komponen, ${M.LINKS} sambungan`;
    }
    return '';
  },
});
