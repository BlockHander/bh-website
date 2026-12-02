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
      case 'voy': { const v = M.voyNow(c); return `${v.years} · ${v.who}, untuk ${v.pow}
${v.what}`; }
      case 'na': { const y = M.naYear(c), r = M.maizeNow(y); return `${M.yearText(y)}
jagung ditanam di: ${r.length ? r.join(', ') : "belum di mana pun"}`; }
      case 'ex': { const f = M.exInFlight(c), y = M.chartYear(c); return `${f ? `penyeberangan: ${f.name} → ${f.to === 'am' ? "Benua Amerika" : "Eropa, Afrika, Asia"}` : ' '}
Meksiko tengah ${Math.round(y)}: ${M.mexPop(y).toFixed(1)} juta (Borah dan Cook)`; }
      case 'labor': return `orang Afrika yang diperbudak diberangkatkan, 1501–1600: ${n(M.embarkedSoFar(c))} dari ${n(M.EMBARKED_SUM)}`;
      case 'views': { const r = M.rowNow(c); return `${r.name}
Bangsa Eropa: ${r.eu}
Bangsa Pribumi Amerika: ${r.na}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
