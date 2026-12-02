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
      case 'island': return M.ISLANDS.map(I => `${I.name.toLowerCase().padEnd(19)} ${String(M.onIsland(I, c)).padStart(2)} 种(平衡值 ${I.S})`).join('\n');
      case 'plots': { const n = M.counted(c); return `每块样地已数 ${n} 株,共 20 株
${M.PLOTS.list.map(L => `${L.name.slice(-1)} ${M.tally(L.counts, n).slice(0, M.richness(L.counts)).join('·')}`).join('   ')}`; }
      case 'bottle': { const s = M.botStage(c), after = s.hit >= 1; return `种群 ${M.botAlive(c)}
等位基因 ${after ? M.ALLELES_AFTER : M.ALLELES_BEFORE}/${M.ALLELES_BEFORE}`; }
      case 'services': return `径流   森林 ${pct(M.RAIN.runoff.forest)}   清除后 ${pct(M.RAIN.runoff.cleared)}
渗入   森林 ${pct(1 - M.RAIN.runoff.forest)}   清除后 ${pct(1 - M.RAIN.runoff.cleared)}`;
      case 'tol': { const t = M.probeT(c); return `水温 ${F(t, 1)} °C   相对多度 ${pct(M.perf(t))}
${M.zone(t)}`; }
      case 'sea': { const L = M.seaLevel(c); return `海平面 ${F(L, 0)} m   冰川冰 ${pct(M.iceShare(c))}
白令陆桥 ${M.bridgeOpen(c) ? 'dry' : 'flooded'}`; }
      case 'select': { const s = M.selStage(c), g = s.swap > 0.5 ? s.g + 1 : s.g; return `第 ${g} 代
平均喙深 ${F(M.meanAt(g))} mm`; }
      case 'succ': { const sec = page.look.sec ? 1 : 0, t = M.succT(c, sec); return `${sec ? 'secondary' : 'primary'}演替,约第 ${Math.round(M.years(c, sec) / 10) * 10} 年
${M.stageName(t, sec).toLowerCase()}   生物量 ${pct(M.biomass(t, sec))}`; }
    }
    return '';
  },
});
