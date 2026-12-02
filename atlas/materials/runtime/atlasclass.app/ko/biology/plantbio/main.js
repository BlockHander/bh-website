// Chapter 10: plant transport and water potential, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const sg = (x, n = 0) => (x > 5e-4 ? '+' : '') + f(x, n);

startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 3.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'plant': return "물관: 물이 위로   체관: 수크로스가 저장 기관으로";
      case 'xylem': return `도관 요소 ${M.XYL.elements}   흐름: 위쪽으로만`;
      case 'leaf': return `빠져나가는 수증기: ${M.vaporOut(c)}
증산계: ${f(M.POTO_RATE)} µL/min`;
      case 'coh': return `Ψ 토양 ${f(M.PATH[0][1], 1)} → 잎 ${f(M.PATH[M.PATH.length - 1][1], 1)} MPa
공기 ${f(M.PSI_AIR, 0)} MPa`;
      case 'stem': return `관다발: ${M.STEM.bundles}개, 고리 모양`;
      case 'root': return `${M.rootStep(c)}
뿌리압 ≈ ${M.ROOT.pressure} MPa`;
      case 'phloem': return "체관 + 반세포";
      case 'flow': return `${M.flowStep(c)}
Ψp ${sg(M.SRC.psiP, 1)} → ${sg(M.SNK.psiP, 1)} MPa`;
      case 'ton': { const C = M.bathC(c); return `용액 ${f(C)} M(${M.tonicity(C)})   세포 ${M.TON.C0} M
식물 세포 ${M.plantState(c)}, Ψp ${f(M.plantPsiP(c), 0)} kPa
적혈구 ${f(M.rbcVol(c))} × 부피`; }
      case 'potato': return `수크로스 ${f(M.POT_X0)} M에서 등장`;
      case 'osm': return `Ψs ${f(M.OSM_PSIS, 0)}   Ψp ${sg(M.osmPsiP(c))}   Ψ ${sg(M.osmPsi(c))} kPa`;
      default: return '';
    }
  },
});
