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
      case 'niche': { const d = M.dieOff(c); return `मृत्यु-ह्रास ${pct(d)}
भोजन मिला   विशिष्टज्ञ ${pct(M.food('spec', d))}   सामान्यज्ञ ${pct(M.food('gen', d))}`; }
      case 'rk': return `r-वरित बचे हुए बच्चे ${M.RK.r.young} में से ${M.rAlive(c)}
K-वरित बचे हुए बच्चे ${M.RK.K.young} में से ${M.RK.K.live}`;
      case 'surv': { const a = M.survAge(c); return `आयु जीवनकाल का ${Math.round(a)}%
` + M.SURV.types.map(T => `${T.name} ${r(M.survivors(T.k, a))}`).join('   '); }
      case 'over': { const t = M.overT(c); return `वर्ष ${F(t, 1)}   N ${r(M.overN(t))}   K ${r(M.OVER.K)}
भोजन भंडार अछूते का ${pct(M.overF(t))}`; }
      case 'grow': { const t = M.growT(c), N = M.sN(t); return `वर्ष ${F(t, 1)}   N ${r(N)}   K ${M.GROW.K}
प्रति जीव वृद्धि ${F(M.perCap(N), 3)} प्रति वर्ष`; }
      case 'ages': return M.AGES.pops.map((p, i) => `15 से कम ${p.name.toLowerCase().padEnd(15)} ${pct(M.YOUNG[i])}   65+ ${pct(M.OLD[i])}`).join('\n');
      case 'tfr': return `प्रति पीढ़ी महिलाएँ, ${M.TFR.start} से शुरू करके
` + M.TFR.cases.map(cs => `TFR ${cs.tfr}: ${Array.from({ length: M.TFR.gens }, (_, n) => Math.round(M.women(cs.tfr, n))).join(' → ')}`).join('   ');
      case 'rni': { const t = M.dblT(c); return `RNI (${M.NIGER.cbr} − ${M.NIGER.cdr}) / 10 = ${M.NIGER_RNI}%   दुगुना होना ≈ ${Math.round(M.NIGER_DBL)} वर्ष
वर्ष ${F(t, 1)}   जनसंख्या शुरुआत का ${F(M.dblN(t))} ×`; }
      case 'dtm': { const x = M.dtmX(c); return `अवस्था ${M.stageOf(x) + 1}   जन्म ${F(M.cbr(x), 1)}   मृत्यु ${F(M.cdr(x), 1)} प्रति 1,000
प्राकृतिक वृद्धि ${F(M.rni(M.cbr(x), M.cdr(x)))}%   जनसंख्या शुरुआत का ${F(M.dtmPop(x), 1)} ×`; }
    }
    return '';
  },
});
