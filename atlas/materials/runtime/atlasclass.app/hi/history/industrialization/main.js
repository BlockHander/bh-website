// Chapter 6 of AP European History: industrialization and its effects, c. 1815–1914, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => x.toLocaleString('en-US');
const yr = y => Math.floor(y + 1e-6);

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['coal', 'rev'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 25.5 : clock }),   // every run is 30 s: 0.85 of each, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'ind': { const y = M.indYear(c), r = M.railYearNow(y);
        return `${Math.round(y)}${r ? ` · रेलमार्ग खुले, ${r}: ब्रिटेन ${n(M.railAt('gb', r))} किमी
जर्मनी ${n(M.railAt('de', r))} किमी, फ़्रांस ${n(M.railAt('fr', r))} किमी` : `\n${M.districtNow(y)?.name || ''}`}`; }
      case 'coal': { const y = M.indYear(c, 1), k = M.coalPeriod(y);
        return k < 0 ? `${Math.round(y)}` : `कोयला, ${M.COAL_PERIODS[k]}, प्रति वर्ष मिलियन टन
${M.COAL.filter(r => r.mt[k] != null).sort((a, b) => b.mt[k] - a.mt[k]).slice(0, 3).map(r => `${r.name === 'United Kingdom' ? 'UK' : r.name} ${r.mt[k]}`).join(', ')}`; }
      case 'engine': return `${M.strokeUp(c) ? "ऊपर की ओर गति: पिस्टन के नीचे भाप" : "नीचे की ओर गति: पिस्टन के ऊपर भाप"}
खर्च हुई भाप संघनित्र में · ${M.ENGINE.turns} एक चक्र में घूमता है`;
      case 'steel': return `${M.steelPhase(c)}
बेसेमर ${M.STEEL.bessemer} · थॉमस ${M.STEEL.thomas}`;
      case 'town': { const h = M.hourOf(c), at = h >= M.SHIFT.in && h < M.SHIFT.out; return `${at ? "काम करती मिल" : h < M.SHIFT.in ? "घंटी से पहले" : "पाली के बाद"}: सुबह ${M.SHIFT.in} बजे से शाम ${M.SHIFT.out - 12} बजे तक
1833 का अधिनियम: 13–18 वर्ष के लिए दिन में ${M.FACTORY_ACT.under18} घंटे, 9–13 के लिए ${M.FACTORY_ACT.under13}`; }
      case 'concert': { const y = M.concertYear(c), e = M.concertEvent(y); return `${yr(y)}${e ? `\n${e.text}` : ''}`; }
      case 'rev': { const y = M.revYear(c), r = M.revNow(y); return `${yr(y)}${r ? `  ${r.name}${r.won && y >= r.won ? `\n${r.by}` : r.end && y >= r.end ? `\ncrushed: ${r.by}` : ''}` : ''}`; }
      case 'ideas': { const m = M.ideaNow(c); return `${m.name}\n${m.who}`; }
      case 'spd': { const k = M.spdNow(c); return k < 0 ? "राइखस्टाग चुनाव, 1877–1912" : `${M.SPD[k][0]}: SPD को ${M.SPD[k][1]}% वोट${M.SPD[k][0] > M.ANTISOC.from && M.SPD[k][0] <= M.ANTISOC.to ? "\nसमाजवादी-विरोधी कानूनों के अंतर्गत" : ''}`; }
      case 'city': return `${M.cityPhase(c)}
ओसमान का पेरिस, ${M.CITY.haussmannFrom}–${M.CITY.haussmannTo}`;
      case 'cause': { const y = M.causeYear(c), last = M.EVENTS.filter(e => e.y <= y).pop(); return `${Math.floor(y)}${last ? `   नवीनतम: ${last.name} (${last.y})` : ''}`; }
      default: return '';
    }
  },
});
