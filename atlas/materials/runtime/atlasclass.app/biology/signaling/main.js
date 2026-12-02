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
      case 'recv': { const t = M.local(s, M.RECV); return `membrane receptor ${M.recvBound(t) > 0.5 ? 'bound' : 'empty'}\nsteroid ${t < 2.6 ? 'crossing the membrane' : t < 5.2 ? 'bound to its receptor' : t < 7.3 ? 'at the DNA: gene on' : 'released'}`; }
      case 'path': { const t = M.local(s, M.PATH), n = M.TIER_N.map((k, i) => Math.round(M.tierOn(t, i) * k)); return `cAMP ${Math.round(100 * M.campOn(t))}% of peak\nactive  ${n[0]} → ${n[1]} → ${n[2]} kinases → ${n[3]} enzymes`; }
      case 'change': { const t = M.local(s, M.CHANGE); return `ligand ${on(M.ligandIn(t))}\nrelay: normal ${on(M.ligandIn(t))} · blocked off · stuck on`; }
      case 'neg': { const t = M.gluT(s); return `t ${Math.round(t)} min   glucose ${Math.round(M.glucose(t))} mg/dL\ninsulin ${Math.round(M.insulin(t))} µU/mL   without insulin ${Math.round(M.diabetic(t))} mg/dL`; }
      case 'pos': { const t = M.posT(s); return t < M.POS.n * M.POS.per ? `contraction ${M.pulseNo(t)} of ${M.POS.n}\nstrength ${f(M.POS.gain ** (M.pulseNo(t) - 1), 2)} × the first` : 'birth: the stretch ends, the loop stops'; }
      case 'cycle': { const h = M.cycleH(s); return `hour ${f(h % M.CYCLE_H)} of ${M.CYCLE_H}   phase ${M.PHASES[M.phaseAt(h)].plain}\nDNA ${f(M.dnaC(h), 2)}C`; }
      case 'mitosis': { const t = M.mitT(s), c = M.counts(t); return `${M.MIT.stages[Math.max(M.stageAt(t), 0)][0].replace(/<\/?sub>/g, '')}\ncells ${c.cells}   chromosomes ${c.chromosomes}   chromatids ${c.chromatids}`; }
      case 'reg': { const h = M.regH(s); return `hour ${f(h % M.CYCLE_H)}   phase ${M.PHASES[M.phaseAt(h)].plain}\ncyclin ${f(M.cyclin(h), 2)}   MPF activity ${f(M.mpf(h), 2)}`; }
      case 'cancer': return `cells in the tumor ${M.cloneSize(M.cloneT(s))}`;
      default: return '';
    }
  },
});
