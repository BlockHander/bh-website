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
      case 'eu': return `이탈리아, 약 1450년
피렌체, 베네치아, 밀라노, 제노바, 로마`;
      case 'dome': return `${Math.floor(M.domeYear(c))}: 고리 ${M.DOME.rings}개 중 ${Math.floor(M.ringsUp(c) + 1e-6)}개를 쌓음`;
      case 'press': return `마인츠, 약 ${M.PRESS.year}
이번에 찍은 종이: ${M.sheetsDone(c)}`;
      case 'reform': { const e = M.refEvent(c); return `${Math.round(M.refYear(c))}${e ? `\n${e[0]}: ${e[1]}` : ''}`; }
      case 'world': { const v = M.VOY[M.voyNow(c)]; return `${v.who}, ${v.years}\n${v.what}`; }
      case 'exchange': return `서쪽: ${M.TO_AMERICAS.slice(0, 4).join(', ')} …
동쪽: ${M.TO_EUROPE.join(', ')}`;
      case 'sky': return `태양이 중심에 있다(코페르니쿠스, ${M.COPERNICUS})
축척은 실제와 다름`;
      default: return '';
    }
  },
});
