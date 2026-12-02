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
      case 'water': { const T = M.waterT(c); return `air pada ${F(T)} °C: ${M.rhoAt(T).toFixed(5)} g/cm³
es: ${M.ICE} g/cm³, volume ${Math.round(100 * M.EXPAND)}% lebih besar`; }
      case 'frost': { const u = M.frostU(c); return `siklus beku–cair ${Math.min(M.FROST.cycles, Math.floor(u * M.FROST.cycles) + 1)} dari ${M.FROST.cycles}
${M.phaseOf(u)}`; }
      case 'stream': return "air deras: semua ukuran terbawa\nair yang melambat menjatuhkan kerikil, lalu pasir, lanau, lempung";
      case 'cycle': return `lautan ${(100 * M.share(M.STORES[0].km3)).toFixed(1)}% air Bumi   air tawar ${(100 * M.FRESH).toFixed(1)}%
satu molekul berada sekitar ${Math.round(M.AIR_DAYS)} hari di udara`;
      case 'feedback': { const f = M.iceFrac(c); return `tutupan es ${Math.round(100 * f)}%
menyerap ${k(M.meanAbs(f))} W/m² dari ${M.SUN_EX}`; }
    }
    return '';
  },
});
