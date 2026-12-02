// Chapter 1 of AP World History: the global tapestry, c. 1200–1450, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const at = (r, y) => { const e = M.eventIn(r, y); return `${Math.round(y)}${e ? `\n${e.c ? 'c. ' : ''}${e.y}: ${e.text}` : ''}`; };

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 22.5 : clock }),   // every run is 30 s; 22.5 s is late in each period, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'faith': return at(null, M.yearOf(c));
      case 'china': { const y = M.yearOf(c); return `${at(['ea'], y)}\nChina: ${M.dynNow(y)}`; }
      case 'islam': return at(['di'], M.yearOf(c));
      case 'south': return at(['sa'], M.yearOf(c));
      case 'am': return at(['am'], M.yearOf(c, M.AM.from, M.AM.to));
      case 'af': return at(['af'], M.yearOf(c));
      case 'manor': { const m = M.manorNow(c); return `tahun ${m.k + 1} daripada 3
${M.FIELDS.map((f, i) => `${f[0].toUpperCase()}: ${M.ROLES[m.roles[i]].short}`).join(' · ')}`; }
      case 'time': return at(null, M.yearOf(c, M.TIME.from, M.TIME.to));
      default: return '';
    }
  },
});
