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
正味の力：${Math.abs(r - M.H2.re) < 3 ? 'balanced' : r > M.H2.re ? 'attraction' : 'repulsion'}`; }
      case 'ionic': { const h = M.shearAt(t); return `Na–Cl ${M.NACL_D} pm   隣接イオン各6個
ずれ ${h.s.toFixed(2)} イオン${h.s > 0.95 ? "：同符号の電荷が向かい合う" : ''}`; }
      case 'metal': return `押し出された列 ${M.slideAt(t).toFixed(2)} 原子
銅・黄銅はすべる · 鋼は ${M.slideAt(t, 0.16).toFixed(2)} で動かなくなる`;
      case 'lewis': { const { i, u } = M.lewisAt(t); return u > 0.05 ? '' : `手順 ${i + 1} / ${M.LEWIS.steps}
価電子 ${M.CO2_E}`; }
      case 'res': { const k = [0, 1, 2].map(b => (1 + M.piWeight(t, b)).toFixed(2)); return `N–O 結合次数 ${k.join(' · ')}
N の形式電荷 +1`; }
      case 'vsepr': { const S = M.vseprNow(t); return `${M.plain(S.f)}   ${S.n} 領域：結合 ${S.n - S.lone.length}、非共有電子対 ${S.lone.length}
${S.shape} · ${S.angle}${S.hyb ? ' · ' + S.hyb : ''}`; }
      case 'polar': return `H₂O 電場からの傾き ${(M.waterTilt(t) * 180 / Math.PI).toFixed(0)}°
CO₂ 正味の双極子なし：自由に回転`;
      case 'sigma': { const tw = M.etheneTwist(t); return `エタン 回転 ${((M.ethaneTurn(t) * 180 / Math.PI) % 360).toFixed(0)}°
エテン ねじれ ${(tw * 180 / Math.PI).toFixed(0)}°  π 結合の重なり ${Math.cos(tw).toFixed(2)}`; }
    }
    return '';
  },
});
