// Chapter 9 of Science K–2: land and water, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return "pasir: bukit → tasik";
      case 'speed': return `jam perlahan: ${M.years1(c).toFixed(1)} juta tahun`;
      case 'sand': return `${M.POUR2} cawan air
pasir berpindah ${Math.round(100 * M.flow2(c))}%`;
      case 'slow': { const b = Math.round(M.wash3(c) * M.BARE3), p = Math.round(M.wash3(c) * M.PLANTED3); return `gondol: ${b} cawan${b === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}
ditanam: ${p} cawan${p === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`; }
      case 'map': return M.FEATURES4[M.named4(c)];
      case 'water': return `titis ${M.fill5(c)} daripada ${M.DROPS5}`;
    }
    return '';
  },
});
