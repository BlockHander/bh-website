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
      case 'title': return `樣本 ${M.titleAt(M.U(s, 'title')).k} / ${M.ALL.length}
訓練準確率 ${M.TRAIN_OK}/${M.TRAIN.length}`;
      case 'rules': return "程式：資料 + 規則 → 答案\n機器學習：資料 + 答案 → 規則";
      case 'features': return `特徵：寬度、高度
標籤：蘋果或梨`;
      case 'split': return `訓練 ${M.SPLIT.train}   測試 ${M.SPLIT.test}
測試準確率 ${pc(M.TEST_OK / M.TEST.length)}`;
      case 'knn': { const K = M.KNN; return `k = ${K.k}：${K.vote.v[0]} 個蘋果，${K.vote.v[1]} 個梨
→ ${M.LABEL[K.vote.win]}`; }
      case 'regress': { const b = M.regAt(M.U(s, 'regress')).b; return `斜率 ${f3(b)}
平方誤差 ${f1(M.sseOf(b))}`; }
      case 'fit': { const m = M.FIT.models[M.fitAt(M.U(s, 'fit')).k]; return `次數 ${m.d}
訓練 ${f3(m.train)}   測試 ${f3(m.test)}`; }
      case 'cluster': return `k = 2 個簇：${M.CLU.size.join(' + ')}
與隱藏標籤吻合 ${M.CLU.agree}/${M.TRAIN.length}`;
      case 'rl': { const a = M.rlAt(M.U(s, 'rl')); return `回合 ${a.e + 1}
V(start) = ${f2(a.V[0])}`; }
      case 'hw': { const a = M.hwAt(M.U(s, 'hw')); return `CPU ${a.cpu}/${M.HW.cells}
GPU ${a.gpu}/${M.HW.cells}`; }
      case 'bias': return `群體 A ${pc(M.BIAS.accA)}
群體 B ${pc(M.BIAS.accB)}`;
      case 'cost': { const d = M.costAt(M.U(s, 'cost')).d; return `第 ${f1(d)} 天
推理 ${Math.round(M.COST.day * d).toLocaleString('en-US')} kWh`; }
    }
    return '';
  },
});
