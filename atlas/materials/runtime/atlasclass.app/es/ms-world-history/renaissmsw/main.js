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
      case 'eu': return `Italia, alrededor de 1450
Florencia, Venecia, Milán, Génova, Roma`;
      case 'dome': return `${Math.floor(M.domeYear(c))}: anillos colocados ${Math.floor(M.ringsUp(c) + 1e-6)} de ${M.DOME.rings}`;
      case 'press': return `Maguncia, alrededor de ${M.PRESS.year}
hojas de esta tirada: ${M.sheetsDone(c)}`;
      case 'reform': { const e = M.refEvent(c); return `${Math.round(M.refYear(c))}${e ? `\n${e[0]}: ${e[1]}` : ''}`; }
      case 'world': { const v = M.VOY[M.voyNow(c)]; return `${v.who}, ${v.years}\n${v.what}`; }
      case 'exchange': return `oeste: ${M.TO_AMERICAS.slice(0, 4).join(', ')} …
este: ${M.TO_EUROPE.join(', ')}`;
      case 'sky': return `el Sol en el centro (Copérnico, ${M.COPERNICUS})
sin escala`;
      default: return '';
    }
  },
});
