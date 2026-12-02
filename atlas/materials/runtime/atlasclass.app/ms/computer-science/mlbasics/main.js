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
      case 'title': return `contoh ${M.titleAt(M.U(s, 'title')).k} daripada ${M.ALL.length}
      ketepatan latihan ${M.TRAIN_OK}/${M.TRAIN.length}`;
      case 'rules': return "atur cara: data + peraturan → jawapan\n      ML: data + jawapan → peraturan";
      case 'features': return `ciri: lebar, tinggi
      label: epal atau pear`;
      case 'split': return `latihan ${M.SPLIT.train}   ujian ${M.SPLIT.test}
      ketepatan ujian ${pc(M.TEST_OK / M.TEST.length)}`;
      case 'knn': { const K = M.KNN; return `k = ${K.k}: ${K.vote.v[0]} epal, ${K.vote.v[1]} pear
      → ${M.LABEL[K.vote.win]}`; }
      case 'regress': { const b = M.regAt(M.U(s, 'regress')).b; return `kecerunan ${f3(b)}
      ralat kuasa dua ${f1(M.sseOf(b))}`; }
      case 'fit': { const m = M.FIT.models[M.fitAt(M.U(s, 'fit')).k]; return `darjah ${m.d}
      latihan ${f3(m.train)}   ujian ${f3(m.test)}`; }
      case 'cluster': return `k = 2 kelompok: ${M.CLU.size.join(' + ')}
      padan dengan label tersembunyi ${M.CLU.agree}/${M.TRAIN.length}`;
      case 'rl': { const a = M.rlAt(M.U(s, 'rl')); return `episod ${a.e + 1}
      V(mula) = ${f2(a.V[0])}`; }
      case 'hw': { const a = M.hwAt(M.U(s, 'hw')); return `CPU ${a.cpu}/${M.HW.cells}
      GPU ${a.gpu}/${M.HW.cells}`; }
      case 'bias': return `kumpulan A ${pc(M.BIAS.accA)}
      kumpulan B ${pc(M.BIAS.accB)}`;
      case 'cost': { const d = M.costAt(M.U(s, 'cost')).d; return `hari ${f1(d)}
      inferens ${Math.round(M.COST.day * d).toLocaleString('en-US')} kWj`; }
    }
    return '';
  },
});
