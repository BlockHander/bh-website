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
      case 'voy': { const v = M.voyNow(c); return `${v.years} · ${v.who}, for ${v.pow}\n${v.what}`; }
      case 'na': { const y = M.naYear(c), r = M.maizeNow(y); return `${M.yearText(y)}\nmaize farmed in: ${r.length ? r.join(', ') : 'nowhere yet'}`; }
      case 'ex': { const f = M.exInFlight(c), y = M.chartYear(c); return `${f ? `crossing: ${f.name} → ${f.to === 'am' ? 'the Americas' : 'Europe, Africa, Asia'}` : ' '}\ncentral Mexico ${Math.round(y)}: ${M.mexPop(y).toFixed(1)} million (Borah and Cook)`; }
      case 'labor': return `enslaved Africans embarked, 1501–1600: ${n(M.embarkedSoFar(c))} of ${n(M.EMBARKED_SUM)}`;
      case 'views': { const r = M.rowNow(c); return `${r.name}\nEuropeans: ${r.eu}\nNative Americans: ${r.na}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
