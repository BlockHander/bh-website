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
      case 'cover': { const y = M.coverYear(c), l = last(M.LINKS, y); return `${Y(y)}   world population ${M.at(M.POP, y).toFixed(2)} billion${l ? `\nlatest link: ${l.name}, ${l.y}` : ''}`; }
      case 'tech': { const y = M.yieldYear(c); return `across the Atlantic: ${M.CROSS.map(r => `${r.who.split(' ').pop()} ${r.h} h`).join(' · ')}\ncereal yield ${Y(y)}: ${M.at(M.YIELD, y).toFixed(2)} t per hectare`; }
      case 'health': { const y = M.healthYear(c); return `${Y(y)}   life expectancy ${M.at(M.LIFE, y).toFixed(1)} years\nchildren dying before five: ${M.at(M.CHILD, y).toFixed(1)}%`; }
      case 'env': { const y = M.envYear(c); return `${Y(y)}   CO₂ emitted ${M.at(M.CO2, y).toFixed(1)} billion t a year\nin the air ${Math.round(M.at(M.PPM, y))} ppm (about ${M.PREIND} before industry)`; }
      case 'econ': { const y = M.econYear(c), l = last(M.LIBERAL, y); return `${Y(y)}   trade ${M.at(M.TRADE, y).toFixed(0)}% of world output${l ? `\nturned to the market: ${l.country === 'USA' ? 'United States' : l.country}, ${l.y} (${l.who})` : ''}`; }
      case 'rights': { const y = M.sufYear(c); return `${Y(y)}   universal suffrage: ${M.sufCount(y)} of ${M.sufLands} countries and territories on the map`; }
      case 'culture': { const y = M.cupYear(c), k = M.cupNow(y); return `${Y(y)}${k ? `   World Cup ${k[0]}: ${M.CUP_HOST[k[0]] || k[1][0]}` : ''}`; }
      case 'resist': { const y = M.resYear(c), p = last(M.PROTESTS, y); return `${Y(y)}${p ? `   ${p.name}, ${p.y}\n${p.what}` : ''}`; }
      case 'inst': { const y = M.unYear(c); return `${Y(y)}   United Nations members: ${M.unAt(y) || '—'}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Y(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
