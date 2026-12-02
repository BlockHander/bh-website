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
      case 'island': return M.ISLANDS.map(I => `${I.name.toLowerCase().padEnd(19)} ${String(M.onIsland(I, c)).padStart(2)} espécies (equilíbrio ${I.S})`).join('\n');
      case 'plots': { const n = M.counted(c); return `contadas ${n} de 20 em cada parcela
${M.PLOTS.list.map(L => `${L.name.slice(-1)} ${M.tally(L.counts, n).slice(0, M.richness(L.counts)).join('·')}`).join('   ')}`; }
      case 'bottle': { const s = M.botStage(c), after = s.hit >= 1; return `população ${M.botAlive(c)}
alelos ${after ? M.ALLELES_AFTER : M.ALLELES_BEFORE} de ${M.ALLELES_BEFORE}`; }
      case 'services': return `escoamento   floresta ${pct(M.RAIN.runoff.forest)}   desmatada ${pct(M.RAIN.runoff.cleared)}
infiltração   floresta ${pct(1 - M.RAIN.runoff.forest)}   desmatada ${pct(1 - M.RAIN.runoff.cleared)}`;
      case 'tol': { const t = M.probeT(c); return `água ${F(t, 1)} °C   abundância relativa ${pct(M.perf(t))}
${M.zone(t)}`; }
      case 'sea': { const L = M.seaLevel(c); return `nível do mar ${F(L, 0)} m   gelo glacial ${pct(M.iceShare(c))}
ponte terrestre de Bering ${M.bridgeOpen(c) ? 'dry' : 'flooded'}`; }
      case 'select': { const s = M.selStage(c), g = s.swap > 0.5 ? s.g + 1 : s.g; return `geração ${g}
profundidade média do bico ${F(M.meanAt(g))} mm`; }
      case 'succ': { const sec = page.look.sec ? 1 : 0, t = M.succT(c, sec); return `sucessão ${sec ? 'secondary' : 'primary'}, ano ~${Math.round(M.years(c, sec) / 10) * 10}
${M.stageName(t, sec).toLowerCase()}   biomassa ${pct(M.biomass(t, sec))}`; }
    }
    return '';
  },
});
