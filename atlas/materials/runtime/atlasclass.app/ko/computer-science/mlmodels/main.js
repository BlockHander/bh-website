// Chapter 13: machine learning models (IB Computer Science A4.2–A4.3, HL), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f2 = v => v.toFixed(2), f3 = v => v.toFixed(3), pc = v => `${Math.round(v * 100)}%`, mn = v => String(v).replace('-', '−');
startBook({
  no: 13, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'title': { const t = M.titleAt(M.U(s, 'title')).t; return t < 1 ? "입력 → 은닉" : t < 2 ? "은닉: ReLU" : "은닉 → 출력"; }
      case 'clean': { const k = Math.min(4, Math.floor(M.cleanAt(M.U(s, 'clean')).k)); return `적용한 규칙 ${k} / 4
행 ${M.RAW.length} → ${M.CLEAN.out.length}`; }
      case 'scale': return `평균 ${f2(M.SCL.mean)}  σ ${f3(M.SCL.sd)}
최소 ${M.SCL.min}  최대 ${M.SCL.max}`;
      case 'pca': return `PC1 ${M.PCA.deg.toFixed(1)}°
보존된 분산 ${pc(M.PCA.kept)}`;
      case 'reg': return `r² = ${f3(M.REG.r2)}
MSE ${f3(M.REG.mse)}`;
      case 'knn': { const a = M.knnAt(M.U(s, 'knn')), K = M.KN; return `특징 ${a.s > 0.5 ? 'scaled' : 'raw'}개
가장 가까운 것 ${K.names[a.near]} → ${K.lab[K.train[a.near][2]]}`; }
      case 'tree': { const T = M.TREE; return `지니 ${f2(T.root)} → ${f3(T.splits[T.best].w)}
학습 ${T.right}/${T.rows.length}`; }
      case 'kmeans': { const a = M.kmAt(M.U(s, 'kmeans')), i = Math.min(M.KM.n - 1, a.k + (a.w > 0.75 ? 1 : 0)); return `반복 ${i + 1}
제곱 거리 ${f2(M.KM.it[i].sse)}`; }
      case 'conf': return `정확도 ${pc(M.CM.acc)}  정밀도 ${pc(M.CM.prec)}
재현율 ${pc(M.CM.rec)}  F1 ${f3(M.CM.f1)}`;
      case 'perc': { const h = M.PER.hist[M.percAt(M.U(s, 'perc')).k]; return `w = (${h.w[0].toFixed(1)}, ${h.w[1].toFixed(1)})
b = ${mn(h.b.toFixed(1))}`; }
      case 'net': return `은닉 ${M.NET.h.join(', ')}
출력 ${f3(M.NET.y)}`;
      case 'gd': { const k = M.gdAt(M.U(s, 'gd')).k; return `${k + 1}단계: w ${mn(M.GD.ws[k])} → ${M.GD.ws[k + 1]}
손실 ${M.GD.Ls[k + 1]}`; }
      case 'cnn': return `특징 맵 4 × 4
풀링 ${M.CNN.pool.flat().join(', ')}`;
      case 'rl': { const a = M.rlAt(M.U(s, 'rl')); return `에피소드 ${a.e + 1}, ${a.s + 1}단계
Q(오른쪽) ${M.qAfter(a.k + 1).slice(0, M.QL.goal).map(f2).join(', ')}`; }
      case 'ga': { const g = M.gaAt(M.U(s, 'ga')).g; return `세대 ${g + 1}
최고 ${M.GA.best[g]}  평균 ${f2(M.GA.mean[g])}`; }
    }
    return '';
  },
});
