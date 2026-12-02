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
      case 'cover': { const y = M.coverYear(c), l = last(M.LINKS, y); return `${Y(y)}   penduduk dunia ${M.at(M.POP, y).toFixed(2)} bilion${l ? `
hubungan terkini: ${l.name}, ${l.y}` : ''}`; }
      case 'tech': { const y = M.yieldYear(c); return `merentas Atlantik: ${M.CROSS.map(r => `${r.who.split(' ').pop()} ${r.h} h`).join(' · ')}
hasil bijirin ${Y(y)}: ${M.at(M.YIELD, y).toFixed(2)} t sehektar`; }
      case 'health': { const y = M.healthYear(c); return `${Y(y)}   jangka hayat ${M.at(M.LIFE, y).toFixed(1)} tahun
kanak-kanak meninggal sebelum lima tahun: ${M.at(M.CHILD, y).toFixed(1)}%`; }
      case 'env': { const y = M.envYear(c); return `${Y(y)}   CO₂ dikeluarkan ${M.at(M.CO2, y).toFixed(1)} bilion t setahun
di udara ${Math.round(M.at(M.PPM, y))} ppm (kira-kira ${M.PREIND} sebelum perindustrian)`; }
      case 'econ': { const y = M.econYear(c), l = last(M.LIBERAL, y); return `${Y(y)}   perdagangan ${M.at(M.TRADE, y).toFixed(0)}% daripada output dunia${l ? `
beralih kepada pasaran: ${l.country === 'USA' ? "Amerika Syarikat" : l.country}, ${l.y} (${l.who})` : ''}`; }
      case 'rights': { const y = M.sufYear(c); return `${Y(y)}   hak mengundi sejagat: ${M.sufCount(y)} daripada ${M.sufLands} negara dan wilayah pada peta`; }
      case 'culture': { const y = M.cupYear(c), k = M.cupNow(y); return `${Y(y)}${k ? `   Piala Dunia ${k[0]}: ${M.CUP_HOST[k[0]] || k[1][0]}` : ''}`; }
      case 'resist': { const y = M.resYear(c), p = last(M.PROTESTS, y); return `${Y(y)}${p ? `   ${p.name}, ${p.y}\n${p.what}` : ''}`; }
      case 'inst': { const y = M.unYear(c); return `${Y(y)}   ahli Pertubuhan Bangsa-Bangsa Bersatu: ${M.unAt(y) || '—'}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Y(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
