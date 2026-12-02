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
      case 'green': return `入射陽光 ${B.incoming} W/m²   反射 ${B.reflected}
地表紅外線 ${B.surfaceIR}   送回地面 ${B.backIR}`;
      case 'ozone': return `${M.ozStep(c)}
一個 Cl 可以破壞超過 ${M.OZONE.perCl.toLocaleString('en-US')} 個 O₃`;
      case 'swap': return `GWP(100 年)  CFC-12 ${M.gwp('cfc12').toLocaleString('en-US')}   HFC-134a ${M.gwp('hfc').toLocaleString('en-US')}`;
      case 'keel': { const t = M.keelT(c); return `${F(t, 1)}年   CO₂ ${F(M.co2(t), 1)} ppm
年平均 ${F(M.co2Trend(t), 1)} ppm`; }
      case 'temp': { const y = Math.min(Math.floor(M.tempT(c)), M.T_Y1); return `${y}年   ${sgn(M.tempYear(y))} °C,相對於 1951–1980`; }
      case 'reef': { const T = M.water(c); return `水溫 ${F(T, 1)} °C   臨界值 ${M.BLEACH_AT} °C
藻類被排出 ${Math.round(100 * M.expelled(T))}%`; }
      case 'acid': return `${M.acStep(c)}
pH ${M.PH.pre} → ${M.PH.now}:H⁺ ×${F(M.H_FACTOR)}`;
      case 'inv': { const t = M.invT(c); return `${F(t, 1)}年   被入侵的斑塊 ${M.invCells(t)} / ${M.INV_N}`; }
      case 'eagle': return M.EAGLE.map(([y, n]) => `${y}  ${n.toLocaleString('en-US')} pairs`).join('\n');
      case 'frag': { const k = M.cut(c); return `森林 ${M.AREA} km²   斑塊 ${k > 0.5 ? 4 : 1}
內部 ${F(M.interiorNow(k), 0)} km²   邊緣 ${F(M.AREA - M.interiorNow(k), 0)} km²`; }
    }
    return '';
  },
});
