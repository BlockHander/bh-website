// Chapter 6: cell cycle, death and cancer, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: mid-S on the clock, the spindle waiting on its last pair
  state: (clock, reduced) => ({ c: reduced ? 10 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'clock': { const h = M.hourAt(c); return `hora ${f(h)}   ${M.phaseAtHour(h)}
ADN ${f(M.dnaAt(h), 2)} C`; }
      case 'cyclin': { const h = M.hourAt(c); const [e, a, b] = M.levelsAt(h); return `hora ${f(h)}   ${M.phaseAtHour(h)}
E ${f(e, 2)}   A ${f(a, 2)}   B ${f(b, 2)}`; }
      case 'spindle': return M.mitStep(c);
      case 'apop': return M.apoStep(c);
      case 'hits': { const a = M.ageAt(c); return `edad ${Math.round(a)}
incidencia ${f(M.incidence(a), 2)}× la de los 50 años`; }
    }
    return '';
  },
});
