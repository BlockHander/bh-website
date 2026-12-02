// Chapter 6: water, rock and feedbacks, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still: the crack frozen and pushing, the ice half gone
  state: (clock, reduced) => ({ c: reduced ? 4.4 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'water': { const T = M.waterT(c); return `${F(T)} °C 的水：${M.rhoAt(T).toFixed(5)} g/cm³
冰：${M.ICE} g/cm³，體積多 ${Math.round(100 * M.EXPAND)}%`; }
      case 'frost': { const u = M.frostU(c); return `凍融循環 第 ${Math.min(M.FROST.cycles, Math.floor(u * M.FROST.cycles) + 1)} 次，共 ${M.FROST.cycles} 次
${M.phaseOf(u)}`; }
      case 'stream': return "快速的水：每種大小都能搬運\n變慢的水依序沉積礫石、沙、粉砂、黏土";
      case 'cycle': return `海洋占地球水量的 ${(100 * M.share(M.STORES[0].km3)).toFixed(1)}%   淡水 ${(100 * M.FRESH).toFixed(1)}%
一個水分子在空氣中停留約 ${Math.round(M.AIR_DAYS)} 天`;
      case 'feedback': { const f = M.iceFrac(c); return `冰覆蓋率 ${Math.round(100 * f)}%
在 ${M.SUN_EX} W/m² 中吸收 ${k(M.meanAbs(f))} W/m²`; }
    }
    return '';
  },
});
