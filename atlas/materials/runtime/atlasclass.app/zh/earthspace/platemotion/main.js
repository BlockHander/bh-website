// Chapter 5: Earth's interior and plate tectonics, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still: waves partway round, plates partway apart
  state: (clock, reduced) => ({ c: reduced ? 4.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'layers': return `平均密度 ${F(M.RHO_AVG, 2)} g/cm³   地壳 ${M.RHO_CRUST} g/cm³
地核半径 ${k(M.CMB_R)} km,地球半径 ${k(M.R_E)} km`;
      case 'seismic': return `S 波:超过 ${M.SHADOW.s}° 就没有
P 波:阴影区从 ${M.SHADOW.p0}° 到 ${M.SHADOW.p1}°`;
      case 'convect': return `地球的热流:约 ${M.HEAT_TW} TW
板块每年移动 ${M.CONV_RATE[0]}–${M.CONV_RATE[1]} cm`;
      case 'bounds': return "离散型:分离   汇聚型:靠拢\n转换型:相互滑过";
      case 'hotspot': return `板块速度 ${F(M.RATE)} cm/yr(假想的链)
${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} 百万年移动 ${M.CHAIN.at(-1)[0]} km`;
    }
    return '';
  },
});
