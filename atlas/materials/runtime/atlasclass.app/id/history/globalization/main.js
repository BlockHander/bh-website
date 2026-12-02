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
      case 'cover': { const y = M.coverYear(c), l = last(M.LINKS, y); return `${Y(y)}   penduduk dunia ${M.at(M.POP, y).toFixed(2)} miliar${l ? `
tautan terbaru: ${l.name}, ${l.y}` : ''}`; }
      case 'tech': { const y = M.yieldYear(c); return `melintasi Atlantik: ${M.CROSS.map(r => `${r.who.split(' ').pop()} ${r.h} h`).join(' · ')}
hasil serealia ${Y(y)}: ${M.at(M.YIELD, y).toFixed(2)} t per hektare`; }
      case 'health': { const y = M.healthYear(c); return `${Y(y)}   harapan hidup ${M.at(M.LIFE, y).toFixed(1)} tahun
anak meninggal sebelum usia lima tahun: ${M.at(M.CHILD, y).toFixed(1)}%`; }
      case 'env': { const y = M.envYear(c); return `${Y(y)}   CO₂ yang dilepaskan ${M.at(M.CO2, y).toFixed(1)} miliar t per tahun
di udara ${Math.round(M.at(M.PPM, y))} ppm (sekitar ${M.PREIND} sebelum industri)`; }
      case 'econ': { const y = M.econYear(c), l = last(M.LIBERAL, y); return `${Y(y)}   perdagangan ${M.at(M.TRADE, y).toFixed(0)}% dari produksi dunia${l ? `
beralih ke pasar: ${l.country === 'USA' ? "Amerika Serikat" : l.country}, ${l.y} (${l.who})` : ''}`; }
      case 'rights': { const y = M.sufYear(c); return `${Y(y)}   hak pilih universal: ${M.sufCount(y)} dari ${M.sufLands} negara dan wilayah di peta`; }
      case 'culture': { const y = M.cupYear(c), k = M.cupNow(y); return `${Y(y)}${k ? `   Piala Dunia ${k[0]}: ${M.CUP_HOST[k[0]] || k[1][0]}` : ''}`; }
      case 'resist': { const y = M.resYear(c), p = last(M.PROTESTS, y); return `${Y(y)}${p ? `   ${p.name}, ${p.y}\n${p.what}` : ''}`; }
      case 'inst': { const y = M.unYear(c); return `${Y(y)}   anggota Perserikatan Bangsa-Bangsa: ${M.unAt(y) || '—'}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Y(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
