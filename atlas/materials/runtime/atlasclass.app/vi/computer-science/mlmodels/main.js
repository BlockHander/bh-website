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
      case 'title': { const t = M.titleAt(M.U(s, 'title')).t; return t < 1 ? "đầu vào → lớp ẩn" : t < 2 ? "lớp ẩn: ReLU" : "lớp ẩn → đầu ra"; }
      case 'clean': { const k = Math.min(4, Math.floor(M.cleanAt(M.U(s, 'clean')).k)); return `đã áp dụng ${k} trên 4 quy tắc
số hàng ${M.RAW.length} → ${M.CLEAN.out.length}`; }
      case 'scale': return `trung bình ${f2(M.SCL.mean)}  σ ${f3(M.SCL.sd)}
min ${M.SCL.min}  max ${M.SCL.max}`;
      case 'pca': return `PC1 tại ${M.PCA.deg.toFixed(1)}°
phương sai giữ lại ${pc(M.PCA.kept)}`;
      case 'reg': return `r² = ${f3(M.REG.r2)}
MSE ${f3(M.REG.mse)}`;
      case 'knn': { const a = M.knnAt(M.U(s, 'knn')), K = M.KN; return `${a.s > 0.5 ? 'scaled' : 'raw'} đặc trưng
gần nhất ${K.names[a.near]} → ${K.lab[K.train[a.near][2]]}`; }
      case 'tree': { const T = M.TREE; return `Gini ${f2(T.root)} → ${f3(T.splits[T.best].w)}
huấn luyện ${T.right}/${T.rows.length}`; }
      case 'kmeans': { const a = M.kmAt(M.U(s, 'kmeans')), i = Math.min(M.KM.n - 1, a.k + (a.w > 0.75 ? 1 : 0)); return `lần lặp ${i + 1}
bình phương khoảng cách ${f2(M.KM.it[i].sse)}`; }
      case 'conf': return `độ chính xác ${pc(M.CM.acc)}  precision ${pc(M.CM.prec)}
recall ${pc(M.CM.rec)}  F1 ${f3(M.CM.f1)}`;
      case 'perc': { const h = M.PER.hist[M.percAt(M.U(s, 'perc')).k]; return `w = (${h.w[0].toFixed(1)}, ${h.w[1].toFixed(1)})
b = ${mn(h.b.toFixed(1))}`; }
      case 'net': return `lớp ẩn ${M.NET.h.join(', ')}
đầu ra ${f3(M.NET.y)}`;
      case 'gd': { const k = M.gdAt(M.U(s, 'gd')).k; return `bước ${k + 1}: w ${mn(M.GD.ws[k])} → ${M.GD.ws[k + 1]}
mất mát ${M.GD.Ls[k + 1]}`; }
      case 'cnn': return `bản đồ đặc trưng 4 × 4
gộp ${M.CNN.pool.flat().join(', ')}`;
      case 'rl': { const a = M.rlAt(M.U(s, 'rl')); return `lượt ${a.e + 1}, bước ${a.s + 1}
Q(right) ${M.qAfter(a.k + 1).slice(0, M.QL.goal).map(f2).join(', ')}`; }
      case 'ga': { const g = M.gaAt(M.U(s, 'ga')).g; return `thế hệ ${g + 1}
tốt nhất ${M.GA.best[g]}  trung bình ${f2(M.GA.mean[g])}`; }
    }
    return '';
  },
});
