// Chapter 1 of US history: contact and conquest, 1491–1607, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => x.toLocaleString('en-US');

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['voy'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 25.5 : clock }),   // every run is 30 s: 0.85 of each, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'atl': { const y = M.coverYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'voy': { const v = M.voyNow(c); return `${v.years} · ${v.who}, ${v.pow}
${v.what}`; }
      case 'na': { const y = M.naYear(c), r = M.maizeNow(y); return `${M.yearText(y)}
옥수수 재배 지역: ${r.length ? r.join(', ') : "아직 없음"}`; }
      case 'ex': { const f = M.exInFlight(c), y = M.chartYear(c); return `${f ? `횡단: ${f.name} → ${f.to === 'am' ? "아메리카" : "유럽, 아프리카, 아시아"}` : ' '}
중부 멕시코 ${Math.round(y)}: ${M.mexPop(y).toFixed(1)}백만 명(보라와 쿡)`; }
      case 'labor': return `승선한 노예 아프리카인, 1501–1600: ${n(M.EMBARKED_SUM)}명 중 ${n(M.embarkedSoFar(c))}명`;
      case 'views': { const r = M.rowNow(c); return `${r.name}
유럽인: ${r.eu}
아메리카 원주민: ${r.na}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
