// Chapter 2: compound structure and properties, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const t = M.tOf(s, page.scene);
    switch (page.scene) {
      case 'types': { const B = M.typesNow(t); return `${B.a}–${B.b}   ΔEN = ${f(M.dEN(B.a, B.b))}
${B.kind}`; }
      case 'pe': { const r = M.peR(t); return `r ${r.toFixed(0)} pm   E ${f(M.EH2(r), 0)} kJ/mol
合力:${Math.abs(r - M.H2.re) < 3 ? 'balanced' : r > M.H2.re ? 'attraction' : 'repulsion'}`; }
      case 'ionic': { const h = M.shearAt(t); return `Na–Cl ${M.NACL_D} pm   各有 6 个近邻
滑移 ${h.s.toFixed(2)} 个离子${h.s > 0.95 ? ":同种电荷相对" : ''}`; }
      case 'metal': return `推动了 ${M.slideAt(t).toFixed(2)} 个原子的原子层
铜、黄铜可滑动 · 钢在 ${M.slideAt(t, 0.16).toFixed(2)} 处卡住`;
      case 'lewis': { const { i, u } = M.lewisAt(t); return u > 0.05 ? '' : `第 ${i + 1} 步,共 ${M.LEWIS.steps} 步
价电子 ${M.CO2_E}`; }
      case 'res': { const k = [0, 1, 2].map(b => (1 + M.piWeight(t, b)).toFixed(2)); return `N–O 键级 ${k.join(' · ')}
N 的形式电荷 +1`; }
      case 'vsepr': { const S = M.vseprNow(t); return `${M.plain(S.f)}   ${S.n} 个电子域:${S.n - S.lone.length} 个成键,${S.lone.length} 个孤对
${S.shape} · ${S.angle}${S.hyb ? ' · ' + S.hyb : ''}`; }
      case 'polar': return `H₂O 与电场方向倾斜 ${(M.waterTilt(t) * 180 / Math.PI).toFixed(0)}°
CO₂ 无净偶极矩:可自由转动`;
      case 'sigma': { const tw = M.etheneTwist(t); return `乙烷转过 ${((M.ethaneTurn(t) * 180 / Math.PI) % 360).toFixed(0)}°
乙烯扭转 ${(tw * 180 / Math.PI).toFixed(0)}°  π 重叠 ${Math.cos(tw).toFixed(2)}`; }
    }
    return '';
  },
});
