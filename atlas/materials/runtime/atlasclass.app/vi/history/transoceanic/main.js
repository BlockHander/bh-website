// Chapter 4 of AP World History: transoceanic interconnections, c. 1450–1750, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => x.toLocaleString('en-US');

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: ['voy', 'ex', 'trade'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 33.5 : clock }),   // every run is 40 s: most of each is drawn by 33.5
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'tech': { const l = M.techLat(c); return `vĩ độ ${M.latText(l)}
Mặt Trời giữa trưa vào ngày phân: cao ${M.sunAlt(l).toFixed(1)}°`; }
      case 'voy': { const v = M.voyNow(c); return `${v.years} · ${v.who}, cho ${v.pow}
${v.what}`; }
      case 'ex': { const e = M.exNow(c); return e ? `${e.to === 'ow' ? "ra khỏi châu Mỹ" : "vào châu Mỹ"}: ${e.name}\n${e.when}` : ' '; }
      case 'posts': { const y = M.postYear(c), p = M.postNow(y); return `${Math.round(y)}${p ? `
mới nhất: ${p.name}, ${p.y}` : ''}
thương điếm nắm giữ: Iberia ${M.postsHeld(y, ['pt', 'es'])}, phương bắc ${M.postsHeld(y, ['nl', 'en', 'fr'])}`; }
      case 'trade': return `Thuyền galleon Manila: ${M.legOf('galleon', c)}
Đại Tây Dương: ${M.legOf('triangle', c)}`;
      case 'chal': { const y = M.chalYear(c), on = M.chalNow(y); return `${Math.round(y)}${on.length ? `\n${on.map(e => e.name).join(' · ')}` : ''}`; }
      case 'hier': { const p = M.PYRAMIDS[Math.floor(3 * M.frac(c / M.RUN))]; return `${p.name}
trên: ${p.tiers[2].short} · dưới: ${p.tiers[1].short}`; }
      case 'cc': { const y = M.ccYear(c), r = M.embarkedIn(y); return `${Math.round(y)}${r ? `
lên tàu ${r[0]}–${r[1]}: ${n(r[2])}` : ''}`; }
      default: return '';
    }
  },
});
