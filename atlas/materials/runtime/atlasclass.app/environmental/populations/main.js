// AP Environmental Science, chapter 3: populations, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const r = x => Math.round(x).toLocaleString('en-US');
const pct = x => `${Math.round(100 * x)}%`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 5.6 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'niche': { const d = M.dieOff(c); return `die-off ${pct(d)}\nfood found   specialist ${pct(M.food('spec', d))}   generalist ${pct(M.food('gen', d))}`; }
      case 'rk': return `r-selected young alive ${M.rAlive(c)} of ${M.RK.r.young}\nK-selected young alive ${M.RK.K.live} of ${M.RK.K.young}`;
      case 'surv': { const a = M.survAge(c); return `age ${Math.round(a)}% of lifespan\n` + M.SURV.types.map(T => `${T.name} ${r(M.survivors(T.k, a))}`).join('   '); }
      case 'over': { const t = M.overT(c); return `year ${F(t, 1)}   N ${r(M.overN(t))}   K ${r(M.OVER.K)}\nfood stock ${pct(M.overF(t))} of untouched`; }
      case 'grow': { const t = M.growT(c), N = M.sN(t); return `year ${F(t, 1)}   N ${r(N)}   K ${M.GROW.K}\ngrowth per individual ${F(M.perCap(N), 3)} per yr`; }
      case 'ages': return M.AGES.pops.map((p, i) => `${p.name.toLowerCase().padEnd(15)} under 15 ${pct(M.YOUNG[i])}   65+ ${pct(M.OLD[i])}`).join('\n');
      case 'tfr': return `women per generation, starting from ${M.TFR.start}\n` + M.TFR.cases.map(cs => `TFR ${cs.tfr}: ${Array.from({ length: M.TFR.gens }, (_, n) => Math.round(M.women(cs.tfr, n))).join(' → ')}`).join('   ');
      case 'rni': { const t = M.dblT(c); return `RNI (${M.NIGER.cbr} − ${M.NIGER.cdr}) / 10 = ${M.NIGER_RNI}%   doubling ≈ ${Math.round(M.NIGER_DBL)} yr\nyear ${F(t, 1)}   population ${F(M.dblN(t))} × start`; }
      case 'dtm': { const x = M.dtmX(c); return `stage ${M.stageOf(x) + 1}   birth ${F(M.cbr(x), 1)}   death ${F(M.cdr(x), 1)} per 1,000\nnatural increase ${F(M.rni(M.cbr(x), M.cdr(x)))}%   population ${F(M.dtmPop(x), 1)} × start`; }
    }
    return '';
  },
});
