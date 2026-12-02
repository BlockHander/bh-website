// Chapter 4: cell communication and the cell cycle, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => x.toFixed(n);
const on = x => x > 0.5 ? 'on' : 'off';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'recv': { const t = M.local(s, M.RECV); return `receptor de membrana ${M.recvBound(t) > 0.5 ? 'bound' : 'empty'}
esteroide ${t < 2.6 ? "atravessando a membrana" : t < 5.2 ? "ligado ao seu receptor" : t < 7.3 ? "no DNA: gene ativado" : 'released'}`; }
      case 'path': { const t = M.local(s, M.PATH), n = M.TIER_N.map((k, i) => Math.round(M.tierOn(t, i) * k)); return `AMPc ${Math.round(100 * M.campOn(t))}% do pico
ativas  ${n[0]} → ${n[1]} → ${n[2]} quinases → ${n[3]} enzimas`; }
      case 'change': { const t = M.local(s, M.CHANGE); return `ligante ${on(M.ligandIn(t))}
relé: normal ${on(M.ligandIn(t))} · bloqueado · sempre ativo`; }
      case 'neg': { const t = M.gluT(s); return `t ${Math.round(t)} min   glicose ${Math.round(M.glucose(t))} mg/dL
insulina ${Math.round(M.insulin(t))} µU/mL   sem insulina ${Math.round(M.diabetic(t))} mg/dL`; }
      case 'pos': { const t = M.posT(s); return t < M.POS.n * M.POS.per ? `contração ${M.pulseNo(t)} de ${M.POS.n}
força ${f(M.POS.gain ** (M.pulseNo(t) - 1), 2)} × a primeira` : "nascimento: o estiramento termina, o ciclo para"; }
      case 'cycle': { const h = M.cycleH(s); return `hora ${f(h % M.CYCLE_H)} de ${M.CYCLE_H}   fase ${M.PHASES[M.phaseAt(h)].plain}
DNA ${f(M.dnaC(h), 2)}C`; }
      case 'mitosis': { const t = M.mitT(s), c = M.counts(t); return `${M.MIT.stages[Math.max(M.stageAt(t), 0)][0].replace(/<\/?sub>/g, '')}
células ${c.cells}   cromossomos ${c.chromosomes}   cromátides ${c.chromatids}`; }
      case 'reg': { const h = M.regH(s); return `hora ${f(h % M.CYCLE_H)}   fase ${M.PHASES[M.phaseAt(h)].plain}
ciclina ${f(M.cyclin(h), 2)}   atividade do MPF ${f(M.mpf(h), 2)}`; }
      case 'cancer': return `células no tumor ${M.cloneSize(M.cloneT(s))}`;
      default: return '';
    }
  },
});
