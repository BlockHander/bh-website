// World History 6–7, chapter 13: the Scientific Revolution and the Enlightenment, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 13, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 17 : clock }),   // 17 s: every city on the map, the Sun at the center, the orbiting shot, the timeline near 1790
  readout({ c }, page) {
    switch (page.scene) {
      case 'eu': return `${Math.round(M.euYear(c))}
${M.PLACES.length} स्थानों में से ${M.PLACES.filter(p => M.placeOn(p, c) > 0.5).length}`;
      case 'sky': return M.helio(c) > 0.5 ? `केंद्र में सूर्य
कोपरनिकस, ${M.COPERNICUS}` : "केंद्र में पृथ्वी\nपुराना मत";
      case 'cannon': return `गोला ${M.shotOf(c) + 1} / ${M.CANNON.shots.length}: कक्षीय चाल का ${Math.round(100 * M.CANNON.shots[M.shotOf(c)])}%
${M.shotOf(c) === M.CANNON.shots.length - 1 ? "एक कक्षा" : "वापस पृथ्वी पर गिरता है"}`;
      case 'method': return `चरण ${M.METHOD.length} में से ${M.cycStep(c) + 1}
${M.METHOD[M.cycStep(c)]}`;
      case 'branches': { const [a, b] = M.CHECKS[M.chkI(c)]; return `${M.BRANCHES[a][0]} नियंत्रित करता है ${M.BRANCHES[b][0]} को
नियंत्रण ${M.chkI(c) + 1} / ${M.CHECKS.length}`; }
      case 'time': { const y = M.tlYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e[0]}: ${e[1]}` : ''}`; }
      default: return '';
    }
  },
});
