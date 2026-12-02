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
      case 'water': { const T = M.waterT(c); return `water at ${F(T)} °C: ${M.rhoAt(T).toFixed(5)} g/cm³\nice: ${M.ICE} g/cm³, ${Math.round(100 * M.EXPAND)}% more volume`; }
      case 'frost': { const u = M.frostU(c); return `freeze–thaw cycle ${Math.min(M.FROST.cycles, Math.floor(u * M.FROST.cycles) + 1)} of ${M.FROST.cycles}\n${M.phaseOf(u)}`; }
      case 'stream': return 'fast water: every size carried\nslowing water drops gravel, then sand, silt, clay';
      case 'cycle': return `oceans ${(100 * M.share(M.STORES[0].km3)).toFixed(1)}% of Earth’s water   fresh ${(100 * M.FRESH).toFixed(1)}%\na molecule spends about ${Math.round(M.AIR_DAYS)} days in the air`;
      case 'feedback': { const f = M.iceFrac(c); return `ice cover ${Math.round(100 * f)}%\nabsorbed ${k(M.meanAbs(f))} W/m² of ${M.SUN_EX}`; }
    }
    return '';
  },
});
