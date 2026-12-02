// World History 6–7, chapter 12: Renaissance, Reformation and exploration, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 12, PAGES, PLATES, equations: false,
  lookKeys: ['reform', 'ex'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 15 : clock }),   // 15 s: the dome half built, the churches spread, Columbus at sea
  readout({ c }, page) {
    switch (page.scene) {
      case 'eu': return `Ý, khoảng năm 1450
Florence, Venice, Milan, Genoa, Roma`;
      case 'dome': return `${Math.floor(M.domeYear(c))}: đã xây ${Math.floor(M.ringsUp(c) + 1e-6)} trên ${M.DOME.rings} vòng`;
      case 'press': return `Mainz, khoảng ${M.PRESS.year}
số tờ trong lượt in này: ${M.sheetsDone(c)}`;
      case 'reform': { const e = M.refEvent(c); return `${Math.round(M.refYear(c))}${e ? `\n${e[0]}: ${e[1]}` : ''}`; }
      case 'world': { const v = M.VOY[M.voyNow(c)]; return `${v.who}, ${v.years}\n${v.what}`; }
      case 'exchange': return `tây: ${M.TO_AMERICAS.slice(0, 4).join(', ')} …
đông: ${M.TO_EUROPE.join(', ')}`;
      case 'sky': return `Mặt Trời ở trung tâm (Copernicus, ${M.COPERNICUS})
không theo tỉ lệ`;
      default: return '';
    }
  },
});
