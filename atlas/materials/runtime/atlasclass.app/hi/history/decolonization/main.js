// Chapter 8 of AP World History: Cold War and decolonization, c. 1900–present, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, NOW } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const k = x => Math.round(x * 1000).toLocaleString('en-US');

startBook({
  no: 8, PAGES, PLATES, equations: false, clock0: 13,   // open mid-run: Asia and most of Africa independent, Portugal's colonies not yet
  lookKeys: ['emp', 'bloc', 'end', 'salt'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 22 : clock }),   // every run is 30 s; at 22 s each scene's clock is near its end, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'world': { const y = M.coverYear(c); return `${Math.floor(y)} · ${M.latest(M.MILESTONES, y)}
इस नक्शे पर 1945 से स्वतंत्र राज्य: ${NOW.free}`; }
      case 'emp': return `1945 · साम्राज्य अपने सबसे विस्तृत रूप में, युद्ध से थके हुए उनके शासक
संयुक्त राष्ट्र के संस्थापक सदस्य: ${M.WW2.unFounding}`;
      case 'bloc': { const y = M.blocYear(c); return `${Math.floor(y)} · ${M.blocNote(y)}`; }
      case 'arms': { const y = M.armsYear(c); return `${Math.floor(y)} · परमाणु हथियार (अनुमान): अमेरिका ${k(M.interp(M.WARHEADS.us, y))} · सोवियत संघ ${k(M.interp(M.WARHEADS.su, y))}
${M.latest(M.FIRSTS, y)}`; }
      case 'china': { const y = M.chinaYear(c); return `${M.monthOf(y)} · ${M.latest(M.CHINA_NOTES, y)}`; }
      case 'africa': { const y = M.afYear(c), e = M.afNow(y); return `${Math.floor(y)} · स्वतंत्र अफ्रीकी राज्य: ${M.afStates(y)}${e ? ` (नवीनतम: ${e.c}, ${e.y})` : ''}
संयुक्त राष्ट्र सदस्य: ${M.unAt(y)}`; }
      case 'part': { const y = M.partYear(c); return `${M.monthOf(y)} · ${M.latest(M.PART_NOTES, y)}`; }
      case 'salt': { const d = M.saltDay(c); return `${M.dateOf(Math.min(d, M.SALT.salt))} · ${d < M.SALT.arrive ? `मार्च, दिन ${Math.floor((d - M.SALT.start) * 365.25) + 1} / 24` : "गांधी जी दांडी में नमक उठाते हैं"}
${M.SALT.km} किमी में से ${Math.round(M.SALT.km * M.saltU(d))}`; }
      case 'end': { const y = M.endYear(c); return `${M.monthOf(y)} · ${M.latest(M.END_NOTES, y)}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
