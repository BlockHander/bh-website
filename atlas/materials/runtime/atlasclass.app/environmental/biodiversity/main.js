// Chapter 2: biodiversity (AP Environmental Science, Unit 2), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${Math.round(x * 100)}%`;

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['sec'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 9.3 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'island': return M.ISLANDS.map(I => `${I.name.toLowerCase().padEnd(19)} ${String(M.onIsland(I, c)).padStart(2)} species (equilibrium ${I.S})`).join('\n');
      case 'plots': { const n = M.counted(c); return `counted ${n} of 20 in each plot\n${M.PLOTS.list.map(L => `${L.name.slice(-1)} ${M.tally(L.counts, n).slice(0, M.richness(L.counts)).join('·')}`).join('   ')}`; }
      case 'bottle': { const s = M.botStage(c), after = s.hit >= 1; return `population ${M.botAlive(c)}\nalleles ${after ? M.ALLELES_AFTER : M.ALLELES_BEFORE} of ${M.ALLELES_BEFORE}`; }
      case 'services': return `runoff   forest ${pct(M.RAIN.runoff.forest)}   cleared ${pct(M.RAIN.runoff.cleared)}\nsoaking in   forest ${pct(1 - M.RAIN.runoff.forest)}   cleared ${pct(1 - M.RAIN.runoff.cleared)}`;
      case 'tol': { const t = M.probeT(c); return `water ${F(t, 1)} °C   relative abundance ${pct(M.perf(t))}\n${M.zone(t)}`; }
      case 'sea': { const L = M.seaLevel(c); return `sea level ${F(L, 0)} m   glacial ice ${pct(M.iceShare(c))}\nBering land bridge ${M.bridgeOpen(c) ? 'dry' : 'flooded'}`; }
      case 'select': { const s = M.selStage(c), g = s.swap > 0.5 ? s.g + 1 : s.g; return `generation ${g}\nmean beak depth ${F(M.meanAt(g))} mm`; }
      case 'succ': { const sec = page.look.sec ? 1 : 0, t = M.succT(c, sec); return `${sec ? 'secondary' : 'primary'} succession, year ~${Math.round(M.years(c, sec) / 10) * 10}\n${M.stageName(t, sec).toLowerCase()}   biomass ${pct(M.biomass(t, sec))}`; }
    }
    return '';
  },
});
