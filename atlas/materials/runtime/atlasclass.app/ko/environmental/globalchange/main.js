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
      case 'green': return `입사 햇빛 ${B.incoming} W/m²   반사 ${B.reflected}
지표 적외선 ${B.surfaceIR}   다시 아래로 ${B.backIR}`;
      case 'ozone': return `${M.ozStep(c)}
Cl 하나가 ${M.OZONE.perCl.toLocaleString('en-US')}개가 넘는 O₃를 파괴할 수 있음`;
      case 'swap': return `GWP (100년)  CFC-12 ${M.gwp('cfc12').toLocaleString('en-US')}   HFC-134a ${M.gwp('hfc').toLocaleString('en-US')}`;
      case 'keel': { const t = M.keelT(c); return `${F(t, 1)}년   CO₂ ${F(M.co2(t), 1)} ppm
연평균 ${F(M.co2Trend(t), 1)} ppm`; }
      case 'temp': { const y = Math.min(Math.floor(M.tempT(c)), M.T_Y1); return `${y}년   1951–1980 대비 ${sgn(M.tempYear(y))} °C`; }
      case 'reef': { const T = M.water(c); return `수온 ${F(T, 1)} °C   한계 ${M.BLEACH_AT} °C
조류 방출 ${Math.round(100 * M.expelled(T))}%`; }
      case 'acid': return `${M.acStep(c)}
pH ${M.PH.pre} → ${M.PH.now}: H⁺ ×${F(M.H_FACTOR)}`;
      case 'inv': { const t = M.invT(c); return `${F(t, 1)}년   침입당한 구역 ${M.invCells(t)} / ${M.INV_N}`; }
      case 'eagle': return M.EAGLE.map(([y, n]) => `${y}  ${n.toLocaleString('en-US')} pairs`).join('\n');
      case 'frag': { const k = M.cut(c); return `숲 ${M.AREA} km²   조각 ${k > 0.5 ? 4 : 1}
내부 ${F(M.interiorNow(k), 0)} km²   가장자리 ${F(M.AREA - M.interiorNow(k), 0)} km²`; }
    }
    return '';
  },
});
