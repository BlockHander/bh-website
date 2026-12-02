// Chapter 5: opinion writing, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'pillars': { const b = M.build2(c); return b < 1 / 3 ? "तथ्य बिछाना" : b < 2 / 3 ? "उन पर कारण खड़े करना" : "ऊपर राय रखना"; }
      case 'sort': { const n = M.SORT.filter((_, i) => M.drop1(c, i) > 0.98); return `तथ्य ${n.filter(s => s[1] === 'fact').length} · राय ${n.filter(s => s[1] === 'opinion').length}`; }
      case 'stack': { const n = M.PARTS.filter((_, i) => M.stack3(c, i) > 0.95).length; return `${M.PARTS.length} में से ${n} भाग अपनी जगह पर`; }
      case 'links': return M.link4(c) > 0.9 ? "because: कारण बताता है\nfor example: उदाहरण देता है" : "तीन विचार, अभी जुड़े नहीं";
      case 'revise': { const n = [1, 2, 3].filter(i => M.swap5(c, i) > 0.98).length; return `3 में से ${n} वाक्य सुधारे गए`; }
    }
    return '';
  },
});
