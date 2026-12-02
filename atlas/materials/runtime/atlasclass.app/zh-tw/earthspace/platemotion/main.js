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
      case 'layers': return `平均密度 ${F(M.RHO_AVG, 2)} g/cm³   地殼 ${M.RHO_CRUST} g/cm³
核半徑 ${k(M.CMB_R)} km，總共 ${k(M.R_E)} km`;
      case 'seismic': return `S 波：超過 ${M.SHADOW.s}° 之後沒有
P 波：從 ${M.SHADOW.p0}° 到 ${M.SHADOW.p1}° 為陰影`;
      case 'convect': return `地球的熱流：約 ${M.HEAT_TW} TW
板塊每年移動 ${M.CONV_RATE[0]}–${M.CONV_RATE[1]} cm`;
      case 'bounds': return "張裂：分離   聚合：碰撞\n錯動：互相滑過";
      case 'hotspot': return `板塊速度 ${F(M.RATE)} cm/yr（假設的島鏈）
${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} 百萬年移動 ${M.CHAIN.at(-1)[0]} km`;
    }
    return '';
  },
});
