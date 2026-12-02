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
      case 'recv': { const t = M.local(s, M.RECV); return `reseptor membran ${M.recvBound(t) > 0.5 ? 'bound' : 'empty'}
steroid ${t < 2.6 ? "melintasi membran" : t < 5.2 ? "terikat pada reseptornya" : t < 7.3 ? "pada DNA: gen aktif" : 'released'}`; }
      case 'path': { const t = M.local(s, M.PATH), n = M.TIER_N.map((k, i) => Math.round(M.tierOn(t, i) * k)); return `cAMP ${Math.round(100 * M.campOn(t))}% dari puncak
aktif  ${n[0]} → ${n[1]} → ${n[2]} kinase → ${n[3]} enzim`; }
      case 'change': { const t = M.local(s, M.CHANGE); return `ligan ${on(M.ligandIn(t))}
relai: normal ${on(M.ligandIn(t))} · terblokir · selalu aktif`; }
      case 'neg': { const t = M.gluT(s); return `t ${Math.round(t)} menit   glukosa ${Math.round(M.glucose(t))} mg/dL
insulin ${Math.round(M.insulin(t))} µU/mL   tanpa insulin ${Math.round(M.diabetic(t))} mg/dL`; }
      case 'pos': { const t = M.posT(s); return t < M.POS.n * M.POS.per ? `kontraksi ${M.pulseNo(t)} dari ${M.POS.n}
kekuatan ${f(M.POS.gain ** (M.pulseNo(t) - 1), 2)} × kontraksi pertama` : "kelahiran: regangan berakhir, lingkaran berhenti"; }
      case 'cycle': { const h = M.cycleH(s); return `jam ke-${f(h % M.CYCLE_H)} dari ${M.CYCLE_H}   fase ${M.PHASES[M.phaseAt(h)].plain}
DNA ${f(M.dnaC(h), 2)}C`; }
      case 'mitosis': { const t = M.mitT(s), c = M.counts(t); return `${M.MIT.stages[Math.max(M.stageAt(t), 0)][0].replace(/<\/?sub>/g, '')}
sel ${c.cells}   kromosom ${c.chromosomes}   kromatid ${c.chromatids}`; }
      case 'reg': { const h = M.regH(s); return `jam ke-${f(h % M.CYCLE_H)}   fase ${M.PHASES[M.phaseAt(h)].plain}
siklin ${f(M.cyclin(h), 2)}   aktivitas MPF ${f(M.mpf(h), 2)}`; }
      case 'cancer': return `sel dalam tumor ${M.cloneSize(M.cloneT(s))}`;
      default: return '';
    }
  },
});
