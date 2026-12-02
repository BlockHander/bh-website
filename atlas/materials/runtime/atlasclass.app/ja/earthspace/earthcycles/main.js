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
      case 'water': { const T = M.waterT(c); return `${F(T)} °Cの水：${M.rhoAt(T).toFixed(5)} g/cm³
氷：${M.ICE} g/cm³、体積は${Math.round(100 * M.EXPAND)}%増える`; }
      case 'frost': { const u = M.frostU(c); return `凍結・融解の繰り返し ${Math.min(M.FROST.cycles, Math.floor(u * M.FROST.cycles) + 1)}/${M.FROST.cycles}
${M.phaseOf(u)}`; }
      case 'stream': return "速い水：あらゆる大きさを運ぶ\n遅くなる水は、礫、砂、シルト、粘土の順に落とす";
      case 'cycle': return `海洋は地球の水の${(100 * M.share(M.STORES[0].km3)).toFixed(1)}%   淡水は${(100 * M.FRESH).toFixed(1)}%
水分子は約${Math.round(M.AIR_DAYS)}日、大気中にとどまる`;
      case 'feedback': { const f = M.iceFrac(c); return `氷の被覆率 ${Math.round(100 * f)}%
${M.SUN_EX} W/m²のうち${k(M.meanAbs(f))} W/m²を吸収`; }
    }
    return '';
  },
});
