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
      case 'clock': { const h = M.hourAt(c); return `घंटा ${f(h)}   ${M.phaseAtHour(h)}
DNA ${f(M.dnaAt(h), 2)} C`; }
      case 'cyclin': { const h = M.hourAt(c); const [e, a, b] = M.levelsAt(h); return `घंटा ${f(h)}   ${M.phaseAtHour(h)}
E ${f(e, 2)}   A ${f(a, 2)}   B ${f(b, 2)}`; }
      case 'spindle': return M.mitStep(c);
      case 'apop': return M.apoStep(c);
      case 'hits': { const a = M.ageAt(c); return `आयु ${Math.round(a)}
घटना ${f(M.incidence(a), 2)}× आयु 50 की तुलना में`; }
    }
    return '';
  },
});
