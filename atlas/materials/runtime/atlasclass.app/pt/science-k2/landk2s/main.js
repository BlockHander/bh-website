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
      case 'open': return "areia: morro → lago";
      case 'speed': return `relógio lento: ${M.years1(c).toFixed(1)} milhões de anos`;
      case 'sand': return `${M.POUR2} copos de água
areia movida ${Math.round(100 * M.flow2(c))}%`;
      case 'slow': { const b = Math.round(M.wash3(c) * M.BARE3), p = Math.round(M.wash3(c) * M.PLANTED3); return `sem plantas: ${b} copo${b === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}
com plantas: ${p} copo${p === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`; }
      case 'map': return M.FEATURES4[M.named4(c)];
      case 'water': return `gotas ${M.fill5(c)} de ${M.DROPS5}`;
    }
    return '';
  },
});
