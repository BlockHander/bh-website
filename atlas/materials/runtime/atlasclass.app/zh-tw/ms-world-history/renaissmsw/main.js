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
      case 'eu': return `義大利,約 1450
佛羅倫斯、威尼斯、米蘭、熱那亞、羅馬`;
      case 'dome': return `${Math.floor(M.domeYear(c))}:第 ${Math.floor(M.ringsUp(c) + 1e-6)} 圈,共 ${M.DOME.rings} 圈`;
      case 'press': return `美因茨,約 ${M.PRESS.year}
這一批的紙張數:${M.sheetsDone(c)}`;
      case 'reform': { const e = M.refEvent(c); return `${Math.round(M.refYear(c))}${e ? `\n${e[0]}: ${e[1]}` : ''}`; }
      case 'world': { const v = M.VOY[M.voyNow(c)]; return `${v.who}, ${v.years}\n${v.what}`; }
      case 'exchange': return `西:${M.TO_AMERICAS.slice(0, 4).join(', ')} …
東:${M.TO_EUROPE.join(', ')}`;
      case 'sky': return `太陽在中心(哥白尼,${M.COPERNICUS})
未依比例`;
      default: return '';
    }
  },
});
