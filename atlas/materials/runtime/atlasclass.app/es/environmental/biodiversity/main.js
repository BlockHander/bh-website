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
      case 'island': return M.ISLANDS.map(I => `${I.name.toLowerCase().padEnd(19)} ${String(M.onIsland(I, c)).padStart(2)} especies (equilibrio ${I.S})`).join('\n');
      case 'plots': { const n = M.counted(c); return `contadas ${n} de 20 en cada parcela
${M.PLOTS.list.map(L => `${L.name.slice(-1)} ${M.tally(L.counts, n).slice(0, M.richness(L.counts)).join('·')}`).join('   ')}`; }
      case 'bottle': { const s = M.botStage(c), after = s.hit >= 1; return `población ${M.botAlive(c)}
alelos ${after ? M.ALLELES_AFTER : M.ALLELES_BEFORE} de ${M.ALLELES_BEFORE}`; }
      case 'services': return `escorrentía   bosque ${pct(M.RAIN.runoff.forest)}   despejada ${pct(M.RAIN.runoff.cleared)}
infiltración   bosque ${pct(1 - M.RAIN.runoff.forest)}   despejada ${pct(1 - M.RAIN.runoff.cleared)}`;
      case 'tol': { const t = M.probeT(c); return `agua ${F(t, 1)} °C   abundancia relativa ${pct(M.perf(t))}
${M.zone(t)}`; }
      case 'sea': { const L = M.seaLevel(c); return `nivel del mar ${F(L, 0)} m   hielo glaciar ${pct(M.iceShare(c))}
puente terrestre de Beringia ${M.bridgeOpen(c) ? 'dry' : 'flooded'}`; }
      case 'select': { const s = M.selStage(c), g = s.swap > 0.5 ? s.g + 1 : s.g; return `generación ${g}
profundidad media del pico ${F(M.meanAt(g))} mm`; }
      case 'succ': { const sec = page.look.sec ? 1 : 0, t = M.succT(c, sec); return `sucesión ${sec ? 'secondary' : 'primary'}, año ~${Math.round(M.years(c, sec) / 10) * 10}
${M.stageName(t, sec).toLowerCase()}   biomasa ${pct(M.biomass(t, sec))}`; }
    }
    return '';
  },
});
