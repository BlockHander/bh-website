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
      case 'title': return `số mẫu ${M.titleAt(M.U(s, 'title')).k} trên ${M.ALL.length}
độ chính xác huấn luyện ${M.TRAIN_OK}/${M.TRAIN.length}`;
      case 'rules': return "chương trình: dữ liệu + quy tắc → đáp án\nML: dữ liệu + đáp án → quy tắc";
      case 'features': return `đặc trưng: chiều rộng, chiều cao
nhãn: táo hoặc lê`;
      case 'split': return `huấn luyện ${M.SPLIT.train}   kiểm tra ${M.SPLIT.test}
độ chính xác kiểm tra ${pc(M.TEST_OK / M.TEST.length)}`;
      case 'knn': { const K = M.KNN; return `k = ${K.k}: ${K.vote.v[0]} táo, ${K.vote.v[1]} lê
→ ${M.LABEL[K.vote.win]}`; }
      case 'regress': { const b = M.regAt(M.U(s, 'regress')).b; return `hệ số góc ${f3(b)}
sai số bình phương ${f1(M.sseOf(b))}`; }
      case 'fit': { const m = M.FIT.models[M.fitAt(M.U(s, 'fit')).k]; return `bậc ${m.d}
huấn luyện ${f3(m.train)}   kiểm tra ${f3(m.test)}`; }
      case 'cluster': return `k = 2 cụm: ${M.CLU.size.join(' + ')}
khớp nhãn ẩn ${M.CLU.agree}/${M.TRAIN.length}`;
      case 'rl': { const a = M.rlAt(M.U(s, 'rl')); return `lượt ${a.e + 1}
V(start) = ${f2(a.V[0])}`; }
      case 'hw': { const a = M.hwAt(M.U(s, 'hw')); return `CPU ${a.cpu}/${M.HW.cells}
GPU ${a.gpu}/${M.HW.cells}`; }
      case 'bias': return `nhóm A ${pc(M.BIAS.accA)}
nhóm B ${pc(M.BIAS.accB)}`;
      case 'cost': { const d = M.costAt(M.U(s, 'cost')).d; return `ngày ${f1(d)}
suy luận ${Math.round(M.COST.day * d).toLocaleString('en-US')} kWh`; }
    }
    return '';
  },
});
