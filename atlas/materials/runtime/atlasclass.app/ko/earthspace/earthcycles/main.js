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
      case 'water': { const T = M.waterT(c); return `${F(T)} °C의 물: ${M.rhoAt(T).toFixed(5)} g/cm³
얼음: ${M.ICE} g/cm³, 부피 ${Math.round(100 * M.EXPAND)}% 더 큼`; }
      case 'frost': { const u = M.frostU(c); return `얼고 녹는 주기 ${Math.min(M.FROST.cycles, Math.floor(u * M.FROST.cycles) + 1)} / ${M.FROST.cycles}
${M.phaseOf(u)}`; }
      case 'stream': return "빠른 물: 모든 크기를 운반함\n느려지는 물은 자갈, 모래, 실트, 점토 순으로 내려놓음";
      case 'cycle': return `해양은 지구 물의 ${(100 * M.share(M.STORES[0].km3)).toFixed(1)}%   담수 ${(100 * M.FRESH).toFixed(1)}%
물 분자는 대기 중에 약 ${Math.round(M.AIR_DAYS)}일 머문다`;
      case 'feedback': { const f = M.iceFrac(c); return `얼음 덮개 ${Math.round(100 * f)}%
${M.SUN_EX} W/m² 중 ${k(M.meanAbs(f))} W/m² 흡수`; }
    }
    return '';
  },
});
