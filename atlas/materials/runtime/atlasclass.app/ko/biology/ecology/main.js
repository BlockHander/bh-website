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
      case 'bugs': { const n = M.onMoist(c); return `젖은 쪽 ${n}   마른 쪽 ${M.CHAMBER.n - n}
분류별 개체 수 ${M.COUNT.moist} : ${M.COUNT.dry}   χ² ${F(M.CHI2, 1)} > ${M.CRIT.df1}`; }
      case 'meta': { const m = 10 ** M.metaLog(c); return `체질량 ${+m.toPrecision(2)} kg
몸 전체 ${+M.bmr(m).toPrecision(2)} W   kg당 ${F(M.perKg(m))} W/kg`; }
      case 'pyr': return M.LEVELS.map((v, i) => `${v.name.toLowerCase().padEnd(20)} ${r(M.levelEnergy(i)).padStart(6)} kcal/m²/yr`).reverse().join('\n');
      case 'expo': { const t = M.expT(c), N = M.expN(t); return `t ${F(t, 1)} yr   N ${r(N)}
dN/dt = r_max N = ${r(M.EXPO.r * N)} /yr`; }
      case 'logi': { const t = M.logT(c), N = M.logN(t); return `t ${F(t, 1)} yr   N ${r(N)}   K ${M.LOGI.K}
dN/dt = r_max N (K − N)/K = ${F(M.logRate(N), 1)} /yr`; }
      case 'pp': { const t = M.ppT(c); return `연도 ${F(t, 1)}
피식자 ${r(M.prey(t))}   포식자 ${r(M.pred(t))}`; }
      case 'div': { const b = M.blight(c), Q = M.QUADS; return `심프슨 지수  A ${F(M.SDI_EVEN)}   B ${F(M.SDI_UNEVEN)}
식물 점유율  A ${Math.round(100 * M.standing(Q.even, b))}%   B ${Math.round(100 * M.standing(Q.uneven, b))}%`; }
      case 'web': { const s = M.invasion(c), z = k => Math.round(100 * M.size(M.NODES.find(n => n.key === k), s)); return `얼룩말담치 최대치의 ${Math.round(100 * s)}%
식물성 플랑크톤 ${z('phyto')}%   토착 홍합 ${z('native')}%   월아이 ${z('bigfish')}%`; }
    }
    return '';
  },
});
