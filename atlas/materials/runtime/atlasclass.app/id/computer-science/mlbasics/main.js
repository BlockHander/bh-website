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
      case 'title': return `contoh ${M.titleAt(M.U(s, 'title')).k} dari ${M.ALL.length}
akurasi pelatihan ${M.TRAIN_OK}/${M.TRAIN.length}`;
      case 'rules': return "program: data + aturan → jawaban\nML: data + jawaban → aturan";
      case 'features': return `fitur: lebar, tinggi
label: apel atau pir`;
      case 'split': return `latih ${M.SPLIT.train}   uji ${M.SPLIT.test}
akurasi uji ${pc(M.TEST_OK / M.TEST.length)}`;
      case 'knn': { const K = M.KNN; return `k = ${K.k}: ${K.vote.v[0]} apel, ${K.vote.v[1]} pir
→ ${M.LABEL[K.vote.win]}`; }
      case 'regress': { const b = M.regAt(M.U(s, 'regress')).b; return `kemiringan ${f3(b)}
galat kuadrat ${f1(M.sseOf(b))}`; }
      case 'fit': { const m = M.FIT.models[M.fitAt(M.U(s, 'fit')).k]; return `derajat ${m.d}
latih ${f3(m.train)}   uji ${f3(m.test)}`; }
      case 'cluster': return `k = 2 klaster: ${M.CLU.size.join(' + ')}
cocok dengan label tersembunyi ${M.CLU.agree}/${M.TRAIN.length}`;
      case 'rl': { const a = M.rlAt(M.U(s, 'rl')); return `episode ${a.e + 1}
V(awal) = ${f2(a.V[0])}`; }
      case 'hw': { const a = M.hwAt(M.U(s, 'hw')); return `CPU ${a.cpu}/${M.HW.cells}
GPU ${a.gpu}/${M.HW.cells}`; }
      case 'bias': return `kelompok A ${pc(M.BIAS.accA)}
kelompok B ${pc(M.BIAS.accB)}`;
      case 'cost': { const d = M.costAt(M.U(s, 'cost')).d; return `hari ${f1(d)}
inferensi ${Math.round(M.COST.day * d).toLocaleString('en-US')} kWh`; }
    }
    return '';
  },
});
