// Unit 3 of AP World History: land-based empires, c. 1450–1750, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const who = k => k === 'na' ? "नादिर शाह" : M.EMP[k].name;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 20.5 : clock }),   // 20.5 s: the cover near 1700, every empire at full stretch; the Taj built
  readout({ c }, page) {
    switch (page.scene) {
      case 'emp': { const y = M.coverYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'guns': { const y = M.gunYear(c), b = M.battleAt(y); return `${Math.round(y)}${b ? `\n${b.name}, ${b.y}: ${b.win ? `${who(b.win)} over ${b.lose}` : `${b.lose} को पीछे हटना पड़ा`}` : ''}`; }
      case 'admin': return `देवशिर्मे: लगभग ${M.DEVSHIRME.ages[0]}–${M.DEVSHIRME.ages[1]} वर्ष के लड़के
मुग़ल राजस्व: फ़सल का ⅓ · ताज ${Math.round(M.tajYear(c))}`;
      case 'faith': { const y = M.faithYear(c), r = M.FAITH_NOW(y); return `${Math.round(y)}\n${r.length ? `latest: ${r[r.length - 1]}` : "पश्चिमी ईसाई जगत अब भी एक चर्च"}`; }
      case 'comp': { const y = M.compYear(c); return `${Math.round(y)}: 5 में से ${M.rulingNow(y).length} साम्राज्य मौजूद`; }
      default: return '';
    }
  },
});
