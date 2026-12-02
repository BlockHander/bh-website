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
      case 'title': return `उदाहरण ${M.titleAt(M.U(s, 'title')).k} में से ${M.ALL.length}
प्रशिक्षण सटीकता ${M.TRAIN_OK}/${M.TRAIN.length}`;
      case 'rules': return "प्रोग्राम: डेटा + नियम → उत्तर\nML: डेटा + उत्तर → नियम";
      case 'features': return `फ़ीचर: चौड़ाई, ऊँचाई
लेबल: सेब या नाशपाती`;
      case 'split': return `प्रशिक्षण ${M.SPLIT.train}   परीक्षण ${M.SPLIT.test}
परीक्षण सटीकता ${pc(M.TEST_OK / M.TEST.length)}`;
      case 'knn': { const K = M.KNN; return `k = ${K.k}: ${K.vote.v[0]} सेब, ${K.vote.v[1]} नाशपाती
→ ${M.LABEL[K.vote.win]}`; }
      case 'regress': { const b = M.regAt(M.U(s, 'regress')).b; return `ढलान ${f3(b)}
वर्ग त्रुटि ${f1(M.sseOf(b))}`; }
      case 'fit': { const m = M.FIT.models[M.fitAt(M.U(s, 'fit')).k]; return `घात ${m.d}
प्रशिक्षण ${f3(m.train)}   परीक्षण ${f3(m.test)}`; }
      case 'cluster': return `k = 2 क्लस्टर: ${M.CLU.size.join(' + ')}
छिपे लेबलों से मेल ${M.CLU.agree}/${M.TRAIN.length}`;
      case 'rl': { const a = M.rlAt(M.U(s, 'rl')); return `एपिसोड ${a.e + 1}
V(start) = ${f2(a.V[0])}`; }
      case 'hw': { const a = M.hwAt(M.U(s, 'hw')); return `CPU ${a.cpu}/${M.HW.cells}
GPU ${a.gpu}/${M.HW.cells}`; }
      case 'bias': return `समूह A ${pc(M.BIAS.accA)}
समूह B ${pc(M.BIAS.accB)}`;
      case 'cost': { const d = M.costAt(M.U(s, 'cost')).d; return `दिन ${f1(d)}
अनुमान (inference) ${Math.round(M.COST.day * d).toLocaleString('en-US')} kWh`; }
    }
    return '';
  },
});
