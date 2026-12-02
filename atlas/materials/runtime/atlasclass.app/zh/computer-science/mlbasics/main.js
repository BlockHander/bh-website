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
      case 'title': return `样本 ${M.titleAt(M.U(s, 'title')).k} / ${M.ALL.length}
训练准确率 ${M.TRAIN_OK}/${M.TRAIN.length}`;
      case 'rules': return "程序：数据 + 规则 → 答案\n机器学习：数据 + 答案 → 规则";
      case 'features': return `特征：宽度、高度
标签：苹果或梨`;
      case 'split': return `训练 ${M.SPLIT.train}   测试 ${M.SPLIT.test}
测试准确率 ${pc(M.TEST_OK / M.TEST.length)}`;
      case 'knn': { const K = M.KNN; return `k = ${K.k}:${K.vote.v[0]} 个苹果,${K.vote.v[1]} 个梨
→ ${M.LABEL[K.vote.win]}`; }
      case 'regress': { const b = M.regAt(M.U(s, 'regress')).b; return `斜率 ${f3(b)}
平方误差 ${f1(M.sseOf(b))}`; }
      case 'fit': { const m = M.FIT.models[M.fitAt(M.U(s, 'fit')).k]; return `次数 ${m.d}
训练 ${f3(m.train)}   测试 ${f3(m.test)}`; }
      case 'cluster': return `k = 2 个簇:${M.CLU.size.join(' + ')}
与隐藏标签吻合 ${M.CLU.agree}/${M.TRAIN.length}`;
      case 'rl': { const a = M.rlAt(M.U(s, 'rl')); return `回合 ${a.e + 1}
V(start) = ${f2(a.V[0])}`; }
      case 'hw': { const a = M.hwAt(M.U(s, 'hw')); return `CPU ${a.cpu}/${M.HW.cells}
GPU ${a.gpu}/${M.HW.cells}`; }
      case 'bias': return `群体 A ${pc(M.BIAS.accA)}
群体 B ${pc(M.BIAS.accB)}`;
      case 'cost': { const d = M.costAt(M.U(s, 'cost')).d; return `第 ${f1(d)} 天
推理 ${Math.round(M.COST.day * d).toLocaleString('en-US')} kWh`; }
    }
    return '';
  },
});
