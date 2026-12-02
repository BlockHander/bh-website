// US History and Civics, chapter 1: the thirteen colonies, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const ROUTE = { 1: "चरण 1: रम और लोहे का सामान पश्चिम अफ़्रीका को", 2: "चरण 2: मध्य मार्ग (मिडिल पैसेज) से वेस्ट इंडीज़ तक", 3: "चरण 3: चीनी और शीरा न्यू इंग्लैंड को" };

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['ne', 'mid', 'ches', 'south'],
  buildWorld,
  // reduced motion: all thirteen colonies up, a ship mid-ocean
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { const y = M.foundYear(c); return `${Math.floor(y)} · 13 में से ${M.foundedBy(y)} उपनिवेश स्थापित`; }
      case 'trade': return ROUTE[M.legOn(c)];
      default: return '';
    }
  },
});
