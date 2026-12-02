// Chapter 9 of AP World History: globalization, c. 1900–present (Unit 9), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const Y = y => Math.floor(y);
const last = (list, y) => { let k = null; for (const r of list) if (r.y <= y) k = r; return k; };

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 25 : clock }),   // every run is 30 s; at 25 every scene holds at its last year
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c), l = last(M.LINKS, y); return `${Y(y)}   विश्व जनसंख्या ${M.at(M.POP, y).toFixed(2)} अरब${l ? `
नवीनतम कड़ी: ${l.name}, ${l.y}` : ''}`; }
      case 'tech': { const y = M.yieldYear(c); return `अटलांटिक पार: ${M.CROSS.map(r => `${r.who.split(' ').pop()} ${r.h} h`).join(' · ')}
अनाज की उपज ${Y(y)}: ${M.at(M.YIELD, y).toFixed(2)} टन प्रति हेक्टेयर`; }
      case 'health': { const y = M.healthYear(c); return `${Y(y)}   जीवन-प्रत्याशा ${M.at(M.LIFE, y).toFixed(1)} वर्ष
पाँच वर्ष से पहले मरने वाले बच्चे: ${M.at(M.CHILD, y).toFixed(1)}%`; }
      case 'env': { const y = M.envYear(c); return `${Y(y)}   CO₂ उत्सर्जन ${M.at(M.CO2, y).toFixed(1)} अरब टन प्रति वर्ष
हवा में ${Math.round(M.at(M.PPM, y))} ppm (उद्योग से पहले लगभग ${M.PREIND})`; }
      case 'econ': { const y = M.econYear(c), l = last(M.LIBERAL, y); return `${Y(y)}   व्यापार विश्व उत्पादन का ${M.at(M.TRADE, y).toFixed(0)}%${l ? `
बाज़ार की ओर मुड़े: ${l.country === 'USA' ? "संयुक्त राज्य अमेरिका" : l.country}, ${l.y} (${l.who})` : ''}`; }
      case 'rights': { const y = M.sufYear(c); return `${Y(y)}   सार्वभौमिक मताधिकार: नक़्शे के ${M.sufLands} देशों और क्षेत्रों में से ${M.sufCount(y)}`; }
      case 'culture': { const y = M.cupYear(c), k = M.cupNow(y); return `${Y(y)}${k ? `   विश्व कप ${k[0]}: ${M.CUP_HOST[k[0]] || k[1][0]}` : ''}`; }
      case 'resist': { const y = M.resYear(c), p = last(M.PROTESTS, y); return `${Y(y)}${p ? `   ${p.name}, ${p.y}\n${p.what}` : ''}`; }
      case 'inst': { const y = M.unYear(c); return `${Y(y)}   संयुक्त राष्ट्र के सदस्य: ${M.unAt(y) || '—'}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Y(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
