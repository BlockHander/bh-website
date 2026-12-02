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
    case 'net': return "빨강: 비단길\n파랑: 인도양\n회색: 사하라 종단 교역로";
    case 'silk': return `서쪽으로 가는 대상: ${n(M.SILK_KM)} km 중 ${n(Math.round(M.tripU(c, 0) * M.SILK_KM / 100) * 100)}
서쪽: ${M.SILK_GOODS.west.join(', ')}`;
    case 'mon': { const y = M.monYear(c), r = M.monNow(y); return `${Math.round(y)}${r ? `\nlatest: ${r.name}` : ''}${y > M.MON.split + 3 ? "\n네 칸국" : ''}`; }
    case 'ind': { const z = M.zhMain(c) > 0.01 && M.zhWipe(c) < 0.5; return `${M.MONTHS[Math.floor(M.month(c))]}: ${M.windText(c)}${z ? `
정화의 함대, ${M.ZHENG.y0}–${M.ZHENG.y1}` : ''}`; }
    case 'sah': { const y = M.sahYear(c), h = M.musaU(c) > 0.01 && M.musaWipe(c) < 0.5; return `${Math.round(y)}${h ? `
만사 무사의 하지, ${M.MUSA.hajj}–${M.MUSA.back}` : ''}
북쪽: 금 · 남쪽: 소금`; }
    case 'trav': { const { t, s } = M.travNow(c); return `${t.who}, ${t.years}\n${s[2]}: ${s[3]}`; }
    case 'plague': { const y = M.plagueYear(c), r = M.spreadNow(y); return `${Math.round(y)}${r ? `
흑사병이 ${r.name}에 이르다` : ''}`; }
    case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
    default: return '';
  }
}
