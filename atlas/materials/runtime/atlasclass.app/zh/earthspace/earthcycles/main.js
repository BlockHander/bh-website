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
      case 'water': { const T = M.waterT(c); return `${F(T)} °C 的水:${M.rhoAt(T).toFixed(5)} g/cm³
冰:${M.ICE} g/cm³,体积多 ${Math.round(100 * M.EXPAND)}%`; }
      case 'frost': { const u = M.frostU(c); return `冻融循环 第 ${Math.min(M.FROST.cycles, Math.floor(u * M.FROST.cycles) + 1)} 次,共 ${M.FROST.cycles} 次
${M.phaseOf(u)}`; }
      case 'stream': return "快速的水:各种大小的颗粒都能搬运\n水流变慢后,先沉下砾石,再沉下沙、粉砂、黏土";
      case 'cycle': return `海洋占地球水的 ${(100 * M.share(M.STORES[0].km3)).toFixed(1)}%   淡水占 ${(100 * M.FRESH).toFixed(1)}%
一个水分子在空气中停留约 ${Math.round(M.AIR_DAYS)} 天`;
      case 'feedback': { const f = M.iceFrac(c); return `冰盖 ${Math.round(100 * f)}%
在 ${M.SUN_EX} 中吸收 ${k(M.meanAbs(f))} W/m²`; }
    }
    return '';
  },
});
