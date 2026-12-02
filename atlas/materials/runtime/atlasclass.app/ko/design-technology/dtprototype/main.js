// Chapter 2 of Design Technology: design process and prototyping, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f, r0 = M.r0;
startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'stand': return `팔 ${f(M.ARM.angle, 1)}°
바닥 면적 ${M.SIDE[1][0]} × ${M.WIDTH} mm`;
      case 'fidelity': return `${["스케치: 몇 분", "종이 모형: 한 시간", "폼 모델: 한나절", "3D 프린트: 몇 시간, 그리고 CAD 모델"][M.cycle(s, 'fidelity', 4).k]}
낮은 충실도 → 높은 충실도`;
      case 'looks': return `팔 ${f(M.sweep(M.U(s, 'looks'), 50, 80), 0)}°
사용자 선호 60–70°`;
      case 'fea': { const w = M.sweep(M.U(s, 'fea'), 0, 1); return `F = ${f(M.FEA.F * w, 1)} N
뿌리의 σ ${f(M.FEA.sigma * w, 1)} MPa, 끝 ${f(M.FEA.defl * w, 2)} mm`; }
      case 'diamond': { const x = M.smooth(0.04, 0.92, M.U(s, 'diamond')), k = Math.min(3, Math.floor(x * 4)); return `${["발견", "정의", "개발", "전달"][k]}\n${k % 2 ? 'converging' : 'diverging'}`; }
      case 'spec': { const t = M.phoneT(M.U(s, 'spec')); return `휴대 전화 두께 ${f(t, 1)} mm
${t <= M.MAXT ? 'fits' : `맞지 않음: 한계 ${f(M.MAXT, 1)} mm`}`; }
      case 'matrix': return M.CONCEPTS.map(([n], j) => `${n} ${M.TOTALS[j]}`).join('   ') + `
${M.MAXTOTAL}점 만점`;
      case 'ortho': return "정면도, 평면도, 측면도\n제1각법";
      case 'explode': return "옆판 2개, 가로대 3개\n발 4개";
      case 'print': { const g = M.smooth(0.03, 0.85, M.U(s, 'print')); return `${M.PRINT.layers}층 중 ${Math.min(M.PRINT.layers, Math.floor(g * M.PRINT.layers) + 1)}층
${f(M.PRINT.time / 3600, 1)} h 중 ${f(g * M.PRINT.time / 3600, 1)} h`; }
      case 'laser': { const d = M.PERIM * M.smooth(0.04, 0.7, M.U(s, 'laser')); return `${r0(M.PERIM)} mm 중 ${r0(d)} mm 절단
${M.LASER.speed} mm/s로 ${f(d / M.LASER.speed, 1)} s`; }
      case 'testing': return `성공 ${M.DONE.length}/${M.TRIAL.length} = ${f(M.SUCCESS, 0)}%
평균 ${f(M.MEANT, 1)} s`;
    }
    return '';
  },
});
