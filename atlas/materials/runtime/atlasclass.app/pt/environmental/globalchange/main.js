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
      case 'green': return `luz solar entrando ${B.incoming} W/m²   refletida ${B.reflected}
infravermelho da superfície ${B.surfaceIR}   de volta para baixo ${B.backIR}`;
      case 'ozone': return `${M.ozStep(c)}
um Cl pode destruir mais de ${M.OZONE.perCl.toLocaleString('en-US')} O₃`;
      case 'swap': return `PAG (100 anos)  CFC-12 ${M.gwp('cfc12').toLocaleString('en-US')}   HFC-134a ${M.gwp('hfc').toLocaleString('en-US')}`;
      case 'keel': { const t = M.keelT(c); return `ano ${F(t, 1)}   CO₂ ${F(M.co2(t), 1)} ppm
média anual ${F(M.co2Trend(t), 1)} ppm`; }
      case 'temp': { const y = Math.min(Math.floor(M.tempT(c)), M.T_Y1); return `ano ${y}   ${sgn(M.tempYear(y))} °C em relação a 1951–1980`; }
      case 'reef': { const T = M.water(c); return `água ${F(T, 1)} °C   limite ${M.BLEACH_AT} °C
algas expulsas ${Math.round(100 * M.expelled(T))}%`; }
      case 'acid': return `${M.acStep(c)}
pH ${M.PH.pre} → ${M.PH.now}: H⁺ ×${F(M.H_FACTOR)}`;
      case 'inv': { const t = M.invT(c); return `ano ${F(t, 1)}   manchas invadidas ${M.invCells(t)} de ${M.INV_N}`; }
      case 'eagle': return M.EAGLE.map(([y, n]) => `${y}  ${n.toLocaleString('en-US')} pairs`).join('\n');
      case 'frag': { const k = M.cut(c); return `floresta ${M.AREA} km²   fragmentos ${k > 0.5 ? 4 : 1}
interior ${F(M.interiorNow(k), 0)} km²   borda ${F(M.AREA - M.interiorNow(k), 0)} km²`; }
    }
    return '';
  },
});
