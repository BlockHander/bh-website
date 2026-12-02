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
      case 'title': return `例 ${M.titleAt(M.U(s, 'title')).k} 件中 ${M.ALL.length} 件
訓練精度 ${M.TRAIN_OK}/${M.TRAIN.length}`;
      case 'rules': return "プログラム：データ + 規則 → 答え\n機械学習：データ + 答え → 規則";
      case 'features': return `特徴量：幅、高さ
ラベル：リンゴかナシか`;
      case 'split': return `訓練 ${M.SPLIT.train}   テスト ${M.SPLIT.test}
テスト精度 ${pc(M.TEST_OK / M.TEST.length)}`;
      case 'knn': { const K = M.KNN; return `k = ${K.k}: リンゴ ${K.vote.v[0]}、ナシ ${K.vote.v[1]}
→ ${M.LABEL[K.vote.win]}`; }
      case 'regress': { const b = M.regAt(M.U(s, 'regress')).b; return `傾き ${f3(b)}
二乗誤差 ${f1(M.sseOf(b))}`; }
      case 'fit': { const m = M.FIT.models[M.fitAt(M.U(s, 'fit')).k]; return `次数 ${m.d}
訓練 ${f3(m.train)}   テスト ${f3(m.test)}`; }
      case 'cluster': return `k = 2 クラスタ：${M.CLU.size.join(' + ')}
隠しラベルとの一致 ${M.CLU.agree}/${M.TRAIN.length}`;
      case 'rl': { const a = M.rlAt(M.U(s, 'rl')); return `エピソード ${a.e + 1}
V(start) = ${f2(a.V[0])}`; }
      case 'hw': { const a = M.hwAt(M.U(s, 'hw')); return `CPU ${a.cpu}/${M.HW.cells}
GPU ${a.gpu}/${M.HW.cells}`; }
      case 'bias': return `グループ A ${pc(M.BIAS.accA)}
グループ B ${pc(M.BIAS.accB)}`;
      case 'cost': { const d = M.costAt(M.U(s, 'cost')).d; return `${f1(d)} 日目
推論 ${Math.round(M.COST.day * d).toLocaleString('en-US')} kWh`; }
    }
    return '';
  },
});
