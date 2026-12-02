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
      case 'tech': { const l = M.techLat(c); return `अक्षांश ${M.latText(l)}
विषुव पर दोपहर का सूर्य: ${M.sunAlt(l).toFixed(1)}° ऊँचा`; }
      case 'voy': { const v = M.voyNow(c); return `${v.years} · ${v.who}, ${v.pow} के लिए
${v.what}`; }
      case 'ex': { const e = M.exNow(c); return e ? `${e.to === 'ow' ? "अमेरिका महाद्वीपों से बाहर" : "अमेरिका महाद्वीपों के भीतर"}: ${e.name}\n${e.when}` : ' '; }
      case 'posts': { const y = M.postYear(c), p = M.postNow(y); return `${Math.round(y)}${p ? `
नवीनतम: ${p.name}, ${p.y}` : ''}
अधिकृत चौकियाँ: इबेरियाई ${M.postsHeld(y, ['pt', 'es'])}, उत्तरी ${M.postsHeld(y, ['nl', 'en', 'fr'])}`; }
      case 'trade': return `मनीला गैलियन: ${M.legOf('galleon', c)}
अटलांटिक: ${M.legOf('triangle', c)}`;
      case 'chal': { const y = M.chalYear(c), on = M.chalNow(y); return `${Math.round(y)}${on.length ? `\n${on.map(e => e.name).join(' · ')}` : ''}`; }
      case 'hier': { const p = M.PYRAMIDS[Math.floor(3 * M.frac(c / M.RUN))]; return `${p.name}
ऊपर: ${p.tiers[2].short} · नीचे: ${p.tiers[1].short}`; }
      case 'cc': { const y = M.ccYear(c), r = M.embarkedIn(y); return `${Math.round(y)}${r ? `
सवार हुए ${r[0]}–${r[1]}: ${n(r[2])}` : ''}`; }
      default: return '';
    }
  },
});
