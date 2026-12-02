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
      case 'tech': { const l = M.techLat(c); return `위도 ${M.latText(l)}
춘분 정오의 태양: 고도 ${M.sunAlt(l).toFixed(1)}°`; }
      case 'voy': { const v = M.voyNow(c); return `${v.years} · ${v.who}, ${v.pow}
${v.what}`; }
      case 'ex': { const e = M.exNow(c); return e ? `${e.to === 'ow' ? "아메리카에서 밖으로" : "아메리카로 들어옴"}: ${e.name}\n${e.when}` : ' '; }
      case 'posts': { const y = M.postYear(c), p = M.postNow(y); return `${Math.round(y)}${p ? `
최근: ${p.name}, ${p.y}` : ''}
보유 거점: 이베리아 ${M.postsHeld(y, ['pt', 'es'])}, 북유럽 ${M.postsHeld(y, ['nl', 'en', 'fr'])}`; }
      case 'trade': return `마닐라 갈레온: ${M.legOf('galleon', c)}
대서양: ${M.legOf('triangle', c)}`;
      case 'chal': { const y = M.chalYear(c), on = M.chalNow(y); return `${Math.round(y)}${on.length ? `\n${on.map(e => e.name).join(' · ')}` : ''}`; }
      case 'hier': { const p = M.PYRAMIDS[Math.floor(3 * M.frac(c / M.RUN))]; return `${p.name}
위: ${p.tiers[2].short} · 아래: ${p.tiers[1].short}`; }
      case 'cc': { const y = M.ccYear(c), r = M.embarkedIn(y); return `${Math.round(y)}${r ? `
승선 ${r[0]}–${r[1]}: ${n(r[2])}` : ''}`; }
      default: return '';
    }
  },
});
