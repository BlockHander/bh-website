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
      case 'niche': { const d = M.dieOff(c); return `mortandad ${pct(d)}
alimento encontrado   especialista ${pct(M.food('spec', d))}   generalista ${pct(M.food('gen', d))}`; }
      case 'rk': return `descendientes de estrategia r vivos ${M.rAlive(c)} de ${M.RK.r.young}
descendientes de estrategia K vivos ${M.RK.K.live} de ${M.RK.K.young}`;
      case 'surv': { const a = M.survAge(c); return `edad ${Math.round(a)}% de la vida
` + M.SURV.types.map(T => `${T.name} ${r(M.survivors(T.k, a))}`).join('   '); }
      case 'over': { const t = M.overT(c); return `año ${F(t, 1)}   N ${r(M.overN(t))}   K ${r(M.OVER.K)}
reserva de alimento ${pct(M.overF(t))} de lo intacto`; }
      case 'grow': { const t = M.growT(c), N = M.sN(t); return `año ${F(t, 1)}   N ${r(N)}   K ${M.GROW.K}
crecimiento por individuo ${F(M.perCap(N), 3)} por año`; }
      case 'ages': return M.AGES.pops.map((p, i) => `${p.name.toLowerCase().padEnd(15)} menores de 15 ${pct(M.YOUNG[i])}   65+ ${pct(M.OLD[i])}`).join('\n');
      case 'tfr': return `mujeres por generación, a partir de ${M.TFR.start}
` + M.TFR.cases.map(cs => `TGF ${cs.tfr}: ${Array.from({ length: M.TFR.gens }, (_, n) => Math.round(M.women(cs.tfr, n))).join(' → ')}`).join('   ');
      case 'rni': { const t = M.dblT(c); return `TIN (${M.NIGER.cbr} − ${M.NIGER.cdr}) / 10 = ${M.NIGER_RNI}%   duplicación ≈ ${Math.round(M.NIGER_DBL)} años
año ${F(t, 1)}   población ${F(M.dblN(t))} × inicial`; }
      case 'dtm': { const x = M.dtmX(c); return `etapa ${M.stageOf(x) + 1}   natalidad ${F(M.cbr(x), 1)}   mortalidad ${F(M.cdr(x), 1)} por 1,000
incremento natural ${F(M.rni(M.cbr(x), M.cdr(x)))}%   población ${F(M.dtmPop(x), 1)} × inicial`; }
    }
    return '';
  },
});
