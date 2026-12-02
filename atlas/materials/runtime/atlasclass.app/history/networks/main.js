// Chapter 2 of world history: networks of exchange, c. 1200–1450, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => x.toLocaleString('en-US');
// readout lines wrapped at about 40 characters, so a long one never runs under the hint at the figure's foot
const wrap = t => t.split('\n').map(l => l.length <= 42 ? l : l.split(' ').reduce((o, w) => { const k = o.length - 1; if ((o[k] + ' ' + w).length > 40 && o[k]) o.push(w); else o[k] = o[k] ? `${o[k]} ${w}` : w; return o; }, ['']).join('\n')).join('\n');

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['silk', 'trav', 'plague'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 25.5 : clock }),   // every run is 30 s: 0.85 of each, all drawn
  readout: (s, page) => wrap(read(s, page)),
});
function read({ c }, page) {
  switch (page.scene) {
    case 'net': return 'red: the Silk Roads\nblue: the Indian Ocean\ngrey: the trans-Saharan routes';
    case 'silk': return `a westbound caravan: ${n(Math.round(M.tripU(c, 0) * M.SILK_KM / 100) * 100)} of ${n(M.SILK_KM)} km\nwest: ${M.SILK_GOODS.west.join(', ')}`;
    case 'mon': { const y = M.monYear(c), r = M.monNow(y); return `${Math.round(y)}${r ? `\nlatest: ${r.name}` : ''}${y > M.MON.split + 3 ? '\nfour khanates' : ''}`; }
    case 'ind': { const z = M.zhMain(c) > 0.01 && M.zhWipe(c) < 0.5; return `${M.MONTHS[Math.floor(M.month(c))]}: ${M.windText(c)}${z ? `\nZheng He’s fleet, ${M.ZHENG.y0}–${M.ZHENG.y1}` : ''}`; }
    case 'sah': { const y = M.sahYear(c), h = M.musaU(c) > 0.01 && M.musaWipe(c) < 0.5; return `${Math.round(y)}${h ? `\nMansa Musa’s hajj, ${M.MUSA.hajj}–${M.MUSA.back}` : ''}\nnorth: gold · south: salt`; }
    case 'trav': { const { t, s } = M.travNow(c); return `${t.who}, ${t.years}\n${s[2]}: ${s[3]}`; }
    case 'plague': { const y = M.plagueYear(c), r = M.spreadNow(y); return `${Math.round(y)}${r ? `\nplague reaches ${r.name}` : ''}`; }
    case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
    default: return '';
  }
}
