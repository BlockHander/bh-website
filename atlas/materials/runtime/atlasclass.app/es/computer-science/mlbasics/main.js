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
      case 'title': return `ejemplos ${M.titleAt(M.U(s, 'title')).k} de ${M.ALL.length}
exactitud de entrenamiento ${M.TRAIN_OK}/${M.TRAIN.length}`;
      case 'rules': return "programa: datos + reglas → respuestas\nAA: datos + respuestas → reglas";
      case 'features': return `características: ancho, alto
etiqueta: manzana o pera`;
      case 'split': return `entrenamiento ${M.SPLIT.train}   prueba ${M.SPLIT.test}
exactitud de prueba ${pc(M.TEST_OK / M.TEST.length)}`;
      case 'knn': { const K = M.KNN; return `k = ${K.k}: ${K.vote.v[0]} manzana, ${K.vote.v[1]} peras
→ ${M.LABEL[K.vote.win]}`; }
      case 'regress': { const b = M.regAt(M.U(s, 'regress')).b; return `pendiente ${f3(b)}
error cuadrático ${f1(M.sseOf(b))}`; }
      case 'fit': { const m = M.FIT.models[M.fitAt(M.U(s, 'fit')).k]; return `grado ${m.d}
entrenamiento ${f3(m.train)}   prueba ${f3(m.test)}`; }
      case 'cluster': return `k = 2 grupos: ${M.CLU.size.join(' + ')}
coinciden con etiquetas ocultas ${M.CLU.agree}/${M.TRAIN.length}`;
      case 'rl': { const a = M.rlAt(M.U(s, 'rl')); return `episodio ${a.e + 1}
V(inicio) = ${f2(a.V[0])}`; }
      case 'hw': { const a = M.hwAt(M.U(s, 'hw')); return `CPU ${a.cpu}/${M.HW.cells}
GPU ${a.gpu}/${M.HW.cells}`; }
      case 'bias': return `grupo A ${pc(M.BIAS.accA)}
grupo B ${pc(M.BIAS.accB)}`;
      case 'cost': { const d = M.costAt(M.U(s, 'cost')).d; return `día ${f1(d)}
inferencia ${Math.round(M.COST.day * d).toLocaleString('en-US')} kWh`; }
    }
    return '';
  },
});
