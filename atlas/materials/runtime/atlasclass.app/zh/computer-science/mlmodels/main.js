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
      case 'title': { const t = M.titleAt(M.U(s, 'title')).t; return t < 1 ? "输入 → 隐藏层" : t < 2 ? "隐藏层:ReLU" : "隐藏层 → 输出"; }
      case 'clean': { const k = Math.min(4, Math.floor(M.cleanAt(M.U(s, 'clean')).k)); return `已应用规则 ${k} / 4
行数 ${M.RAW.length} → ${M.CLEAN.out.length}`; }
      case 'scale': return `均值 ${f2(M.SCL.mean)}  σ ${f3(M.SCL.sd)}
最小 ${M.SCL.min}  最大 ${M.SCL.max}`;
      case 'pca': return `PC1 位于 ${M.PCA.deg.toFixed(1)}°
保留方差 ${pc(M.PCA.kept)}`;
      case 'reg': return `r² = ${f3(M.REG.r2)}
MSE ${f3(M.REG.mse)}`;
      case 'knn': { const a = M.knnAt(M.U(s, 'knn')), K = M.KN; return `${a.s > 0.5 ? 'scaled' : 'raw'} 个特征
最近 ${K.names[a.near]} → ${K.lab[K.train[a.near][2]]}`; }
      case 'tree': { const T = M.TREE; return `基尼 ${f2(T.root)} → ${f3(T.splits[T.best].w)}
训练 ${T.right}/${T.rows.length}`; }
      case 'kmeans': { const a = M.kmAt(M.U(s, 'kmeans')), i = Math.min(M.KM.n - 1, a.k + (a.w > 0.75 ? 1 : 0)); return `第 ${i + 1} 次迭代
距离平方 ${f2(M.KM.it[i].sse)}`; }
      case 'conf': return `准确率 ${pc(M.CM.acc)}  精确率 ${pc(M.CM.prec)}
召回率 ${pc(M.CM.rec)}  F1 ${f3(M.CM.f1)}`;
      case 'perc': { const h = M.PER.hist[M.percAt(M.U(s, 'perc')).k]; return `w = (${h.w[0].toFixed(1)}, ${h.w[1].toFixed(1)})
b = ${mn(h.b.toFixed(1))}`; }
      case 'net': return `隐藏层 ${M.NET.h.join(', ')}
输出 ${f3(M.NET.y)}`;
      case 'gd': { const k = M.gdAt(M.U(s, 'gd')).k; return `第 ${k + 1} 步:w ${mn(M.GD.ws[k])} → ${M.GD.ws[k + 1]}
损失 ${M.GD.Ls[k + 1]}`; }
      case 'cnn': return `特征图 4 × 4
池化后 ${M.CNN.pool.flat().join(', ')}`;
      case 'rl': { const a = M.rlAt(M.U(s, 'rl')); return `第 ${a.e + 1} 回合，第 ${a.s + 1} 步
Q(右) ${M.qAfter(a.k + 1).slice(0, M.QL.goal).map(f2).join(', ')}`; }
      case 'ga': { const g = M.gaAt(M.U(s, 'ga')).g; return `第 ${g + 1} 代
最佳 ${M.GA.best[g]}  平均 ${f2(M.GA.mean[g])}`; }
    }
    return '';
  },
});
