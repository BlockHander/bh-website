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
      case 'bugs': { const n = M.onMoist(c); return `潮湿一侧 ${n}   干燥一侧 ${M.CHAMBER.n - n}
类别计数 ${M.COUNT.moist} : ${M.COUNT.dry}   χ² ${F(M.CHI2, 1)} > ${M.CRIT.df1}`; }
      case 'meta': { const m = 10 ** M.metaLog(c); return `体重 ${+m.toPrecision(2)} kg
整个身体 ${+M.bmr(m).toPrecision(2)} W   每 kg ${F(M.perKg(m))} W/kg`; }
      case 'pyr': return M.LEVELS.map((v, i) => `${v.name.toLowerCase().padEnd(20)} ${r(M.levelEnergy(i)).padStart(6)} kcal/m²/yr`).reverse().join('\n');
      case 'expo': { const t = M.expT(c), N = M.expN(t); return `t ${F(t, 1)} yr   N ${r(N)}
dN/dt = r_max N = ${r(M.EXPO.r * N)} 每年`; }
      case 'logi': { const t = M.logT(c), N = M.logN(t); return `t ${F(t, 1)} yr   N ${r(N)}   K ${M.LOGI.K}
dN/dt = r_max N (K − N)/K = ${F(M.logRate(N), 1)} 每年`; }
      case 'pp': { const t = M.ppT(c); return `第 ${F(t, 1)} 年
猎物 ${r(M.prey(t))}   捕食者 ${r(M.pred(t))}`; }
      case 'div': { const b = M.blight(c), Q = M.QUADS; return `辛普森指数  A ${F(M.SDI_EVEN)}   B ${F(M.SDI_UNEVEN)}
植物覆盖  A ${Math.round(100 * M.standing(Q.even, b))}%   B ${Math.round(100 * M.standing(Q.uneven, b))}%`; }
      case 'web': { const s = M.invasion(c), z = k => Math.round(100 * M.size(M.NODES.find(n => n.key === k), s)); return `斑马贻贝 为峰值的 ${Math.round(100 * s)}%
浮游植物 ${z('phyto')}%   本地贻贝 ${z('native')}%   walleye(玻璃梭鲈)${z('bigfish')}%`; }
    }
    return '';
  },
});
