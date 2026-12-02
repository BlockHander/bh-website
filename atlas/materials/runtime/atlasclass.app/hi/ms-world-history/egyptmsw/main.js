// World History 6–7, chapter 3: ancient Egypt and Kush, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['unite', 'kush'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 14 : clock }),   // 14 s: the crops up, the pyramid half built, Egypt united, Kush's army in Egypt
  readout({ c }, page) {
    switch (page.scene) {
      case 'map':
        if (page.look.kush > 0.5) return `कुश मिस्र को जीतता है: लगभग ${M.bce(M.KUSH.piye)}
25वाँ राजवंश`;
        if (page.look.unite > 0.5) return M.united(c) > 0.5 ? `लगभग ${M.bce(M.UNITE)}
ऊपरी और निचला मिस्र एक हुए` : "ऊपरी मिस्र और निचला मिस्र\nदो राज्य";
        return `नील नदी: लगभग ${M.k(M.NILE_KM)} किमी
उत्तर की ओर बहती है`;
      case 'nile': return M.season(c);
      case 'pyr': return page.lit === 'heart' ? "हृदय का तौला जाना\nहृदय बनाम पंख" : `${M.BUILD.courses} में से परत ${Math.min(M.BUILD.courses, Math.floor(M.laid(c)) + 1)} (बनाई गई)
असली: लगभग ${M.KHUFU.h} मीटर ऊँचा`;
      case 'time': { const y = M.tlYear(c), K = M.kingdomAt(y); return `${M.bce(Math.round(y / 10) * 10)}\n${K ? K.name : "राज्यों के बीच"}`; }
      default: return '';
    }
  },
});
