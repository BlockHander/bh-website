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
      case 'niche': { const d = M.dieOff(c); return `mortandade ${pct(d)}
alimento encontrado   especialista ${pct(M.food('spec', d))}   generalista ${pct(M.food('gen', d))}`; }
      case 'rk': return `filhotes r vivos ${M.rAlive(c)} de ${M.RK.r.young}
filhotes K vivos ${M.RK.K.live} de ${M.RK.K.young}`;
      case 'surv': { const a = M.survAge(c); return `idade ${Math.round(a)}% da vida
` + M.SURV.types.map(T => `${T.name} ${r(M.survivors(T.k, a))}`).join('   '); }
      case 'over': { const t = M.overT(c); return `ano ${F(t, 1)}   N ${r(M.overN(t))}   K ${r(M.OVER.K)}
estoque de alimento ${pct(M.overF(t))} do intocado`; }
      case 'grow': { const t = M.growT(c), N = M.sN(t); return `ano ${F(t, 1)}   N ${r(N)}   K ${M.GROW.K}
crescimento por indivíduo ${F(M.perCap(N), 3)} por ano`; }
      case 'ages': return M.AGES.pops.map((p, i) => `${p.name.toLowerCase().padEnd(15)} abaixo de 15 anos ${pct(M.YOUNG[i])}   65+ ${pct(M.OLD[i])}`).join('\n');
      case 'tfr': return `mulheres por geração, a partir de ${M.TFR.start}
` + M.TFR.cases.map(cs => `TFR ${cs.tfr}: ${Array.from({ length: M.TFR.gens }, (_, n) => Math.round(M.women(cs.tfr, n))).join(' → ')}`).join('   ');
      case 'rni': { const t = M.dblT(c); return `RNI (${M.NIGER.cbr} − ${M.NIGER.cdr}) / 10 = ${M.NIGER_RNI}%   dobra em ≈ ${Math.round(M.NIGER_DBL)} anos
ano ${F(t, 1)}   população ${F(M.dblN(t))} × o início`; }
      case 'dtm': { const x = M.dtmX(c); return `estágio ${M.stageOf(x) + 1}   natalidade ${F(M.cbr(x), 1)}   mortalidade ${F(M.cdr(x), 1)} por 1,000
crescimento natural ${F(M.rni(M.cbr(x), M.cdr(x)))}%   população ${F(M.dtmPop(x), 1)} × o início`; }
    }
    return '';
  },
});
