// Chapter 2: regions of the United States, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'regions': { const r = M.REGIONS[M.regionAt(c)]; return `${r.name}: ${r.states.length} राज्य
${M.REGIONS.length} क्षेत्र, ${M.STATES} राज्य`; }
      case 'land': return page.lit === 'river' ? `मिसिसिपी नदी: ${Math.round(100 * M.flow(c))}% बनी
इटास्का झील → मेक्सिको की खाड़ी` : `${M.RANGES.length} पर्वतमालाएँ दिखाई गईं`;
      case 'res': return `नवीकरणीय ${M.RENEW}, अनवीकरणीय ${M.RESOURCES.length - M.RENEW}`;
      case 'caps': { const r = M.CAPITALS[M.capAt(c)]; return `${M.NAMES[r[0]]}: राजधानी ${r[1]}
सबसे बड़ा शहर ${r[4]}`; }
    }
    return '';
  },
});
