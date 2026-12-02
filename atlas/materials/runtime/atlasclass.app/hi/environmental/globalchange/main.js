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
      case 'green': return `आने वाला सूर्य का प्रकाश ${B.incoming} W/m²   परावर्तित ${B.reflected}
सतही अवरक्त ${B.surfaceIR}   नीचे लौटा ${B.backIR}`;
      case 'ozone': return `${M.ozStep(c)}
एक Cl ${M.OZONE.perCl.toLocaleString('en-US')} से अधिक O₃ को नष्ट कर सकता है`;
      case 'swap': return `GWP (100 वर्ष)  CFC-12 ${M.gwp('cfc12').toLocaleString('en-US')}   HFC-134a ${M.gwp('hfc').toLocaleString('en-US')}`;
      case 'keel': { const t = M.keelT(c); return `वर्ष ${F(t, 1)}   CO₂ ${F(M.co2(t), 1)} ppm
वार्षिक माध्य ${F(M.co2Trend(t), 1)} ppm`; }
      case 'temp': { const y = Math.min(Math.floor(M.tempT(c)), M.T_Y1); return `वर्ष ${y}   1951–1980 की तुलना में ${sgn(M.tempYear(y))} °C`; }
      case 'reef': { const T = M.water(c); return `जल ${F(T, 1)} °C   देहली ${M.BLEACH_AT} °C
निष्कासित शैवाल ${Math.round(100 * M.expelled(T))}%`; }
      case 'acid': return `${M.acStep(c)}
pH ${M.PH.pre} → ${M.PH.now}: H⁺ ×${F(M.H_FACTOR)}`;
      case 'inv': { const t = M.invT(c); return `वर्ष ${F(t, 1)}   आक्रांत टुकड़े ${M.INV_N} में से ${M.invCells(t)}`; }
      case 'eagle': return M.EAGLE.map(([y, n]) => `${y}  ${n.toLocaleString('en-US')} pairs`).join('\n');
      case 'frag': { const k = M.cut(c); return `वन ${M.AREA} km²   टुकड़े ${k > 0.5 ? 4 : 1}
आंतरिक ${F(M.interiorNow(k), 0)} km²   किनारा ${F(M.AREA - M.interiorNow(k), 0)} km²`; }
    }
    return '';
  },
});
