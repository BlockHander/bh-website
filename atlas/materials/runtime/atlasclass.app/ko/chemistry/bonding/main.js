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
알짜 힘: ${Math.abs(r - M.H2.re) < 3 ? 'balanced' : r > M.H2.re ? 'attraction' : 'repulsion'}`; }
      case 'ionic': { const h = M.shearAt(t); return `Na–Cl ${M.NACL_D} pm   각각 이웃 6개
어긋남 ${h.s.toFixed(2)} 이온${h.s > 0.95 ? ": 같은 전하끼리 마주 본다" : ''}`; }
      case 'metal': return `밀린 원자층 ${M.slideAt(t).toFixed(2)} 원자
구리, 황동은 미끄러짐 · 강철은 ${M.slideAt(t, 0.16).toFixed(2)}에서 걸림`;
      case 'lewis': { const { i, u } = M.lewisAt(t); return u > 0.05 ? '' : `${M.LEWIS.steps}단계 중 ${i + 1}단계
원자가 전자 ${M.CO2_E}`; }
      case 'res': { const k = [0, 1, 2].map(b => (1 + M.piWeight(t, b)).toFixed(2)); return `N–O 결합 차수 ${k.join(' · ')}
형식 전하 N +1`; }
      case 'vsepr': { const S = M.vseprNow(t); return `${M.plain(S.f)}   ${S.n}개 영역: 결합 ${S.n - S.lone.length}개, 비공유 ${S.lone.length}개
${S.shape} · ${S.angle}${S.hyb ? ' · ' + S.hyb : ''}`; }
      case 'polar': return `H₂O는 전기장에서 ${(M.waterTilt(t) * 180 / Math.PI).toFixed(0)}° 기울어짐
CO₂는 알짜 쌍극자가 없어 자유롭게 회전`;
      case 'sigma': { const tw = M.etheneTwist(t); return `에탄 ${((M.ethaneTurn(t) * 180 / Math.PI) % 360).toFixed(0)}° 회전
에텐 비틀림 ${(tw * 180 / Math.PI).toFixed(0)}°  π 겹침 ${Math.cos(tw).toFixed(2)}`; }
    }
    return '';
  },
});
