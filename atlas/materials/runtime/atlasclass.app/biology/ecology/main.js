// Chapter 8: ecology, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const r = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 6.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'bugs': { const n = M.onMoist(c); return `moist side ${n}   dry side ${M.CHAMBER.n - n}\nclass count ${M.COUNT.moist} : ${M.COUNT.dry}   χ² ${F(M.CHI2, 1)} > ${M.CRIT.df1}`; }
      case 'meta': { const m = 10 ** M.metaLog(c); return `body mass ${+m.toPrecision(2)} kg\nwhole body ${+M.bmr(m).toPrecision(2)} W   per kg ${F(M.perKg(m))} W/kg`; }
      case 'pyr': return M.LEVELS.map((v, i) => `${v.name.toLowerCase().padEnd(20)} ${r(M.levelEnergy(i)).padStart(6)} kcal/m²/yr`).reverse().join('\n');
      case 'expo': { const t = M.expT(c), N = M.expN(t); return `t ${F(t, 1)} yr   N ${r(N)}\ndN/dt = r_max N = ${r(M.EXPO.r * N)} per yr`; }
      case 'logi': { const t = M.logT(c), N = M.logN(t); return `t ${F(t, 1)} yr   N ${r(N)}   K ${M.LOGI.K}\ndN/dt = r_max N (K − N)/K = ${F(M.logRate(N), 1)} per yr`; }
      case 'pp': { const t = M.ppT(c); return `year ${F(t, 1)}\nprey ${r(M.prey(t))}   predators ${r(M.pred(t))}`; }
      case 'div': { const b = M.blight(c), Q = M.QUADS; return `Simpson’s index  A ${F(M.SDI_EVEN)}   B ${F(M.SDI_UNEVEN)}\nplants standing  A ${Math.round(100 * M.standing(Q.even, b))}%   B ${Math.round(100 * M.standing(Q.uneven, b))}%`; }
      case 'web': { const s = M.invasion(c), z = k => Math.round(100 * M.size(M.NODES.find(n => n.key === k), s)); return `zebra mussels ${Math.round(100 * s)}% of peak\nphytoplankton ${z('phyto')}%   native mussels ${z('native')}%   walleye ${z('bigfish')}%`; }
    }
    return '';
  },
});
