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
      case 'title': return `exemplos ${M.titleAt(M.U(s, 'title')).k} de ${M.ALL.length}
acurácia de treino ${M.TRAIN_OK}/${M.TRAIN.length}`;
      case 'rules': return "programa: dados + regras → respostas\nAM: dados + respostas → regras";
      case 'features': return `atributos: largura, altura
rótulo: maçã ou pera`;
      case 'split': return `treino ${M.SPLIT.train}   teste ${M.SPLIT.test}
acurácia de teste ${pc(M.TEST_OK / M.TEST.length)}`;
      case 'knn': { const K = M.KNN; return `k = ${K.k}: ${K.vote.v[0]} maçã, ${K.vote.v[1]} peras
→ ${M.LABEL[K.vote.win]}`; }
      case 'regress': { const b = M.regAt(M.U(s, 'regress')).b; return `inclinação ${f3(b)}
erro quadrático ${f1(M.sseOf(b))}`; }
      case 'fit': { const m = M.FIT.models[M.fitAt(M.U(s, 'fit')).k]; return `grau ${m.d}
treino ${f3(m.train)}   teste ${f3(m.test)}`; }
      case 'cluster': return `k = 2 grupos: ${M.CLU.size.join(' + ')}
concordância com os rótulos ocultos ${M.CLU.agree}/${M.TRAIN.length}`;
      case 'rl': { const a = M.rlAt(M.U(s, 'rl')); return `episódio ${a.e + 1}
V(início) = ${f2(a.V[0])}`; }
      case 'hw': { const a = M.hwAt(M.U(s, 'hw')); return `CPU ${a.cpu}/${M.HW.cells}
GPU ${a.gpu}/${M.HW.cells}`; }
      case 'bias': return `grupo A ${pc(M.BIAS.accA)}
grupo B ${pc(M.BIAS.accB)}`;
      case 'cost': { const d = M.costAt(M.U(s, 'cost')).d; return `dia ${f1(d)}
inferência ${Math.round(M.COST.day * d).toLocaleString('en-US')} kWh`; }
    }
    return '';
  },
});
