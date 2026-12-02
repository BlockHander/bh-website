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
      case 'decay': { const n = M.halvesAt(c), p = M.parentsAt(n); return `${F(n, 2)} अर्ध-आयु   जनक ${p}   संतति ${M.DECAY.n - p}
अपेक्षित जनक: ${F(100 * M.left(n), 1)}`; }
      case 'age': return `पृथ्वी: ${M.EARTH_AGE} ± ${M.EARTH_ERR} अरब वर्ष
सबसे पुराना समुद्र-तल: लगभग ${M.OLDEST_FLOOR} मिलियन वर्ष`;
      case 'seafloor': { const km = M.probeKm(c); return `कटक से ${k(km)} km दूर ड्रिल क्रोड
आयु = दूरी ÷ ${M.FLOOR.halfRate} cm/वर्ष = ${F(M.ageAt(km))} मिलियन वर्ष`; }
      case 'clock': { const h = M.clockNow(c); return `घड़ी पर ${M.hm(h)}
${F(M.EARTH_AGE * (1 - h / 24), 3)} अरब वर्ष पहले`; }
      case 'oxygen': { const g = M.oxyGa(c); return `${F(g, 2)} अरब वर्ष पहले
ऑक्सीजन आज के स्तर की ${M.o2At(g) < 0.01 && M.o2At(g) > 0 ? '< 1' : Math.round(100 * M.o2At(g))}% (योजनाबद्ध)`; }
    }
    return '';
  },
});
