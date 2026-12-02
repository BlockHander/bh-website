// Chapter 9: global change, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const sgn = x => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(2);

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 6.2 : clock }),
  readout({ c }, page) {
    const B = M.BUDGET;
    switch (page.scene) {
      case 'green': return `sinar matahari masuk ${B.incoming} W/m²   dipantulkan ${B.reflected}
inframerah permukaan ${B.surfaceIR}   kembali ke bawah ${B.backIR}`;
      case 'ozone': return `${M.ozStep(c)}
satu Cl dapat menghancurkan lebih dari ${M.OZONE.perCl.toLocaleString('en-US')} O₃`;
      case 'swap': return `GWP (100 thn)  CFC-12 ${M.gwp('cfc12').toLocaleString('en-US')}   HFC-134a ${M.gwp('hfc').toLocaleString('en-US')}`;
      case 'keel': { const t = M.keelT(c); return `tahun ${F(t, 1)}   CO₂ ${F(M.co2(t), 1)} ppm
rata-rata tahunan ${F(M.co2Trend(t), 1)} ppm`; }
      case 'temp': { const y = Math.min(Math.floor(M.tempT(c)), M.T_Y1); return `tahun ${y}   ${sgn(M.tempYear(y))} °C terhadap 1951–1980`; }
      case 'reef': { const T = M.water(c); return `air ${F(T, 1)} °C   ambang ${M.BLEACH_AT} °C
alga dikeluarkan ${Math.round(100 * M.expelled(T))}%`; }
      case 'acid': return `${M.acStep(c)}
pH ${M.PH.pre} → ${M.PH.now}: H⁺ ×${F(M.H_FACTOR)}`;
      case 'inv': { const t = M.invT(c); return `tahun ${F(t, 1)}   petak terinvasi ${M.invCells(t)} dari ${M.INV_N}`; }
      case 'eagle': return M.EAGLE.map(([y, n]) => `${y}  ${n.toLocaleString('en-US')} pairs`).join('\n');
      case 'frag': { const k = M.cut(c); return `hutan ${M.AREA} km²   petak ${k > 0.5 ? 4 : 1}
bagian dalam ${F(M.interiorNow(k), 0)} km²   tepi ${F(M.AREA - M.interiorNow(k), 0)} km²`; }
    }
    return '';
  },
});
