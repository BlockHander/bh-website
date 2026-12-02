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
      case 'voy': { const v = M.voyNow(c); return `${v.years} · ${v.who}、${v.pow} 向け
${v.what}`; }
      case 'na': { const y = M.naYear(c), r = M.maizeNow(y); return `${M.yearText(y)}
トウモロコシ栽培地：${r.length ? r.join(', ') : "まだどこにもない"}`; }
      case 'ex': { const f = M.exInFlight(c), y = M.chartYear(c); return `${f ? `航海：${f.name} → ${f.to === 'am' ? "アメリカ大陸" : "ヨーロッパ、アフリカ、アジア"}` : ' '}
中央メキシコ ${Math.round(y)}：${M.mexPop(y).toFixed(1)} 百万人（ボラーとクック）`; }
      case 'labor': return `船積みされた奴隷にされたアフリカ人、1501–1600 年：${n(M.embarkedSoFar(c))} / ${n(M.EMBARKED_SUM)}`;
      case 'views': { const r = M.rowNow(c); return `${r.name}
ヨーロッパ人：${r.eu}
アメリカ先住民：${r.na}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
