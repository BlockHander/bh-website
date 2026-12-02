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
      case 'green': return `入射する日光 ${B.incoming} W/m²   反射 ${B.reflected}
地表の赤外線 ${B.surfaceIR}   地表へ戻る分 ${B.backIR}`;
      case 'ozone': return `${M.ozStep(c)}
Cl 1個で ${M.OZONE.perCl.toLocaleString('en-US')} 個を超えるO₃を壊せる`;
      case 'swap': return `GWP（100年）  CFC-12 ${M.gwp('cfc12').toLocaleString('en-US')}   HFC-134a ${M.gwp('hfc').toLocaleString('en-US')}`;
      case 'keel': { const t = M.keelT(c); return `${F(t, 1)} 年   CO₂ ${F(M.co2(t), 1)} ppm
年平均 ${F(M.co2Trend(t), 1)} ppm`; }
      case 'temp': { const y = Math.min(Math.floor(M.tempT(c)), M.T_Y1); return `${y} 年   1951–1980年比 ${sgn(M.tempYear(y))} °C`; }
      case 'reef': { const T = M.water(c); return `水温 ${F(T, 1)} °C   しきい値 ${M.BLEACH_AT} °C
藻類の放出 ${Math.round(100 * M.expelled(T))}%`; }
      case 'acid': return `${M.acStep(c)}
pH ${M.PH.pre} → ${M.PH.now}：H⁺ ×${F(M.H_FACTOR)}`;
      case 'inv': { const t = M.invT(c); return `${F(t, 1)} 年   侵入された区画 ${M.INV_N} 中 ${M.invCells(t)}`; }
      case 'eagle': return M.EAGLE.map(([y, n]) => `${y}  ${n.toLocaleString('en-US')} pairs`).join('\n');
      case 'frag': { const k = M.cut(c); return `森林 ${M.AREA} km²   区画 ${k > 0.5 ? 4 : 1}
内部 ${F(M.interiorNow(k), 0)} km²   縁 ${F(M.AREA - M.interiorNow(k), 0)} km`; }
    }
    return '';
  },
});
