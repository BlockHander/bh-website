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
      case 'title': { const t = M.titleAt(M.U(s, 'title')).t; return t < 1 ? "入力 → 隠れ層" : t < 2 ? "隠れ層：ReLU" : "隠れ層 → 出力"; }
      case 'clean': { const k = Math.min(4, Math.floor(M.cleanAt(M.U(s, 'clean')).k)); return `適用した規則 ${k}/4
行 ${M.RAW.length} → ${M.CLEAN.out.length}`; }
      case 'scale': return `平均 ${f2(M.SCL.mean)}  σ ${f3(M.SCL.sd)}
最小 ${M.SCL.min}  最大 ${M.SCL.max}`;
      case 'pca': return `PC1 の角度 ${M.PCA.deg.toFixed(1)}°
保たれた分散 ${pc(M.PCA.kept)}`;
      case 'reg': return `r² = ${f3(M.REG.r2)}
MSE ${f3(M.REG.mse)}`;
      case 'knn': { const a = M.knnAt(M.U(s, 'knn')), K = M.KN; return `特徴量 ${a.s > 0.5 ? 'scaled' : 'raw'} 個
最近傍 ${K.names[a.near]} → ${K.lab[K.train[a.near][2]]}`; }
      case 'tree': { const T = M.TREE; return `ジニ ${f2(T.root)} → ${f3(T.splits[T.best].w)}
訓練 ${T.right}/${T.rows.length}`; }
      case 'kmeans': { const a = M.kmAt(M.U(s, 'kmeans')), i = Math.min(M.KM.n - 1, a.k + (a.w > 0.75 ? 1 : 0)); return `反復 ${i + 1} 回目
距離の二乗 ${f2(M.KM.it[i].sse)}`; }
      case 'conf': return `正解率 ${pc(M.CM.acc)}  適合率 ${pc(M.CM.prec)}
再現率 ${pc(M.CM.rec)}  F1 ${f3(M.CM.f1)}`;
      case 'perc': { const h = M.PER.hist[M.percAt(M.U(s, 'perc')).k]; return `w = (${h.w[0].toFixed(1)}, ${h.w[1].toFixed(1)})
b = ${mn(h.b.toFixed(1))}`; }
      case 'net': return `隠れ層 ${M.NET.h.join(', ')}
出力 ${f3(M.NET.y)}`;
      case 'gd': { const k = M.gdAt(M.U(s, 'gd')).k; return `ステップ ${k + 1}: w ${mn(M.GD.ws[k])} → ${M.GD.ws[k + 1]}
損失 ${M.GD.Ls[k + 1]}`; }
      case 'cnn': return `特徴マップ 4 × 4
プーリング後 ${M.CNN.pool.flat().join(', ')}`;
      case 'rl': { const a = M.rlAt(M.U(s, 'rl')); return `エピソード ${a.e + 1}、ステップ ${a.s + 1}
Q(right) ${M.qAfter(a.k + 1).slice(0, M.QL.goal).map(f2).join(', ')}`; }
      case 'ga': { const g = M.gaAt(M.U(s, 'ga')).g; return `世代 ${g + 1}
最良 ${M.GA.best[g]}  平均 ${f2(M.GA.mean[g])}`; }
    }
    return '';
  },
});
