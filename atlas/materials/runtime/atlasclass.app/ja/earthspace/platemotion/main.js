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
      case 'layers': return `平均密度 ${F(M.RHO_AVG, 2)} g/cm³   地殻 ${M.RHO_CRUST} g/cm³
核の半径 ${k(M.CMB_R)} km（全体は${k(M.R_E)} km）`;
      case 'seismic': return `S波：${M.SHADOW.s}°より先は届かない
P波：${M.SHADOW.p0}°から${M.SHADOW.p1}°まで影になる`;
      case 'convect': return `地球の熱流量：約${M.HEAT_TW} TW
プレートは年に${M.CONV_RATE[0]}–${M.CONV_RATE[1]} cm動く`;
      case 'bounds': return "発散：離れる   収束：近づく\nトランスフォーム：すれ違う";
      case 'hotspot': return `プレートの速さ ${F(M.RATE)} cm/年（仮想の列）
${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])}百万年で${M.CHAIN.at(-1)[0]} km`;
    }
    return '';
  },
});
