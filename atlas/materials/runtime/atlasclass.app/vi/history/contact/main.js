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
      case 'voy': { const v = M.voyNow(c); return `${v.years} · ${v.who}, cho ${v.pow}
${v.what}`; }
      case 'na': { const y = M.naYear(c), r = M.maizeNow(y); return `${M.yearText(y)}
nơi trồng ngô: ${r.length ? r.join(', ') : "chưa ở đâu"}`; }
      case 'ex': { const f = M.exInFlight(c), y = M.chartYear(c); return `${f ? `hành trình: ${f.name} → ${f.to === 'am' ? "châu Mỹ" : "châu Âu, châu Phi, châu Á"}` : ' '}
miền trung Mexico ${Math.round(y)}: ${M.mexPop(y).toFixed(1)} triệu (Borah và Cook)`; }
      case 'labor': return `người châu Phi bị đưa xuống tàu làm nô lệ, 1501–1600: ${n(M.embarkedSoFar(c))} trên ${n(M.EMBARKED_SUM)}`;
      case 'views': { const r = M.rowNow(c); return `${r.name}
Người châu Âu: ${r.eu}
Người Mỹ bản địa: ${r.na}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
