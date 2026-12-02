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
      case 'title': { const t = M.titleAt(M.U(s, 'title')).t; return t < 1 ? "輸入 → 隱藏層" : t < 2 ? "隱藏層：ReLU" : "隱藏層 → 輸出"; }
      case 'clean': { const k = Math.min(4, Math.floor(M.cleanAt(M.U(s, 'clean')).k)); return `已應用規則 ${k} / 4
列數 ${M.RAW.length} → ${M.CLEAN.out.length}`; }
      case 'scale': return `均值 ${f2(M.SCL.mean)}  σ ${f3(M.SCL.sd)}
最小 ${M.SCL.min}  最大 ${M.SCL.max}`;
      case 'pca': return `PC1 位於 ${M.PCA.deg.toFixed(1)}°
保留變異數 ${pc(M.PCA.kept)}`;
      case 'reg': return `r² = ${f3(M.REG.r2)}
MSE ${f3(M.REG.mse)}`;
      case 'knn': { const a = M.knnAt(M.U(s, 'knn')), K = M.KN; return `${a.s > 0.5 ? 'scaled' : 'raw'} 個特徵
最近 ${K.names[a.near]} → ${K.lab[K.train[a.near][2]]}`; }
      case 'tree': { const T = M.TREE; return `基尼 ${f2(T.root)} → ${f3(T.splits[T.best].w)}
訓練 ${T.right}/${T.rows.length}`; }
      case 'kmeans': { const a = M.kmAt(M.U(s, 'kmeans')), i = Math.min(M.KM.n - 1, a.k + (a.w > 0.75 ? 1 : 0)); return `第 ${i + 1} 次迭代
距離平方 ${f2(M.KM.it[i].sse)}`; }
      case 'conf': return `準確率 ${pc(M.CM.acc)}  精確率 ${pc(M.CM.prec)}
召回率 ${pc(M.CM.rec)}  F1 ${f3(M.CM.f1)}`;
      case 'perc': { const h = M.PER.hist[M.percAt(M.U(s, 'perc')).k]; return `w = (${h.w[0].toFixed(1)}, ${h.w[1].toFixed(1)})
b = ${mn(h.b.toFixed(1))}`; }
      case 'net': return `隱藏層 ${M.NET.h.join(', ')}
輸出 ${f3(M.NET.y)}`;
      case 'gd': { const k = M.gdAt(M.U(s, 'gd')).k; return `第 ${k + 1} 步：w ${mn(M.GD.ws[k])} → ${M.GD.ws[k + 1]}
損失 ${M.GD.Ls[k + 1]}`; }
      case 'cnn': return `特徵圖 4 × 4
池化後 ${M.CNN.pool.flat().join(', ')}`;
      case 'rl': { const a = M.rlAt(M.U(s, 'rl')); return `第 ${a.e + 1} 回合，第 ${a.s + 1} 步
Q（右） ${M.qAfter(a.k + 1).slice(0, M.QL.goal).map(f2).join(', ')}`; }
      case 'ga': { const g = M.gaAt(M.U(s, 'ga')).g; return `第 ${g + 1} 代
最佳 ${M.GA.best[g]}  平均 ${f2(M.GA.mean[g])}`; }
    }
    return '';
  },
});
