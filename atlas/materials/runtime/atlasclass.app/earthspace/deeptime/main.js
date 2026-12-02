// Chapter 4: Earth's history, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still: about one half-life gone, the clock's hand in the afternoon, oxygen just rising
  state: (clock, reduced) => ({ c: reduced ? 4 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'decay': { const n = M.halvesAt(c), p = M.parentsAt(n); return `${F(n, 2)} half-lives   parent ${p}   daughter ${M.DECAY.n - p}\nexpected parent: ${F(100 * M.left(n), 1)}`; }
      case 'age': return `Earth: ${M.EARTH_AGE} ± ${M.EARTH_ERR} billion years\noldest ocean floor: about ${M.OLDEST_FLOOR} million years`;
      case 'seafloor': { const km = M.probeKm(c); return `drill core ${k(km)} km from the ridge\nage = distance ÷ ${M.FLOOR.halfRate} cm/yr = ${F(M.ageAt(km))} million years`; }
      case 'clock': { const h = M.clockNow(c); return `${M.hm(h)} on the clock\n${F(M.EARTH_AGE * (1 - h / 24), 3)} billion years ago`; }
      case 'oxygen': { const g = M.oxyGa(c); return `${F(g, 2)} billion years ago\noxygen ${M.o2At(g) < 0.01 && M.o2At(g) > 0 ? '< 1' : Math.round(100 * M.o2At(g))}% of today’s level (schematic)`; }
    }
    return '';
  },
});
