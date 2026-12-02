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
      case 'voy': { const v = M.voyNow(c); return `${v.years} · ${v.who}, ${v.pow} के लिए
${v.what}`; }
      case 'na': { const y = M.naYear(c), r = M.maizeNow(y); return `${M.yearText(y)}
मक्का उगाई गई: ${r.length ? r.join(', ') : "अभी कहीं नहीं"}`; }
      case 'ex': { const f = M.exInFlight(c), y = M.chartYear(c); return `${f ? `यात्रा: ${f.name} → ${f.to === 'am' ? "अमेरिका" : "यूरोप, अफ़्रीका, एशिया"}` : ' '}
मध्य मेक्सिको ${Math.round(y)}: ${M.mexPop(y).toFixed(1)} मिलियन (बोरा और कुक)`; }
      case 'labor': return `जहाज़ों में भेजे गए ग़ुलाम बनाए गए अफ़्रीकी, 1501–1600: ${n(M.EMBARKED_SUM)} में से ${n(M.embarkedSoFar(c))}`;
      case 'views': { const r = M.rowNow(c); return `${r.name}
यूरोपीय: ${r.eu}
मूल निवासी अमेरिकी: ${r.na}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
