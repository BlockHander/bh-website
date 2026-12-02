// Chapter 11: machine learning basics (IB Computer Science A4.1 and A4.4), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2), f3 = v => v.toFixed(3), pc = v => `${Math.round(v * 100)}%`;
startBook({
  no: 11, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'title': return `예시 ${M.ALL.length}개 중 ${M.titleAt(M.U(s, 'title')).k}개
학습 정확도 ${M.TRAIN_OK}/${M.TRAIN.length}`;
      case 'rules': return "프로그램: 데이터 + 규칙 → 답\nML: 데이터 + 답 → 규칙";
      case 'features': return `특징: 너비, 높이
레이블: 사과 또는 배`;
      case 'split': return `학습 ${M.SPLIT.train}   테스트 ${M.SPLIT.test}
테스트 정확도 ${pc(M.TEST_OK / M.TEST.length)}`;
      case 'knn': { const K = M.KNN; return `k = ${K.k}: 사과 ${K.vote.v[0]}, 배 ${K.vote.v[1]}
→ ${M.LABEL[K.vote.win]}`; }
      case 'regress': { const b = M.regAt(M.U(s, 'regress')).b; return `기울기 ${f3(b)}
제곱 오차 ${f1(M.sseOf(b))}`; }
      case 'fit': { const m = M.FIT.models[M.fitAt(M.U(s, 'fit')).k]; return `차수 ${m.d}
학습 ${f3(m.train)}   테스트 ${f3(m.test)}`; }
      case 'cluster': return `k = 2 군집: ${M.CLU.size.join(' + ')}
숨긴 레이블과 일치 ${M.CLU.agree}/${M.TRAIN.length}`;
      case 'rl': { const a = M.rlAt(M.U(s, 'rl')); return `에피소드 ${a.e + 1}
V(start) = ${f2(a.V[0])}`; }
      case 'hw': { const a = M.hwAt(M.U(s, 'hw')); return `CPU ${a.cpu}/${M.HW.cells}
GPU ${a.gpu}/${M.HW.cells}`; }
      case 'bias': return `집단 A ${pc(M.BIAS.accA)}
집단 B ${pc(M.BIAS.accB)}`;
      case 'cost': { const d = M.costAt(M.U(s, 'cost')).d; return `${f1(d)}일째
추론 ${Math.round(M.COST.day * d).toLocaleString('en-US')} kWh`; }
    }
    return '';
  },
});
