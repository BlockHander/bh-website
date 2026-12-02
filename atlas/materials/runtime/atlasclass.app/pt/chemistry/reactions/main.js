// Chapter 4: chemical reactions, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    const again = M.replaying(c) ? '   (replaying)' : '';
    switch (page.scene) {
      case 'evid': { const p = M.evid(c); return `gelo derretido ${pc(p)}   ainda H₂O
Mg reagiu ${pc(p)}   H₂ ${(1000 * M.GAS_nH2 * p).toFixed(1)} mmol${again}`; }
      case 'ionic': return `AgCl formado ${M.paired(c)} de ${M.IONIC.pairs}
Na⁺ ${M.IONIC.pairs}, NO₃⁻ ${M.IONIC.pairs}: inalterados${again}`;
      case 'mix': return `CO₂ formado ${M.formed(c, M.MIX_CO2)} de ${M.MIX_CO2}
átomos de C ${M.MIX.co}   átomos de O ${M.MIX.co + 2 * M.MIX.o2}, o tempo todo${again}`;
      case 'phase': return `ebulição: ${M.formed(c, M.PHASE.boil)} de ${M.PHASE.boil} H₂O no vapor
decomposição: ${M.formed(c, 6)} de 6 H₂ e O₂ formados${again}`;
      case 'limit': { const k = M.formed(c, M.LIMIT_NH3); return `NH₃ ${k}   N₂ ${M.LIMIT.n2 - Math.ceil(k / 2)}   H₂ ${M.LIMIT.h2 - 3 * Math.ceil(k / 2)}
reagente limitante H₂ · em excesso N₂${again}`; }
      case 'titr': { const v = M.titrV(c); return `NaOH ${v.toFixed(2)} mL   OH⁻ ${(M.TITR.cB * v).toFixed(3)} mmol
H⁺ restante ${M.acidLeft(v).toFixed(3)} mmol${v >= M.TITR.Veq ? '   pink' : ''}${again}`; }
      case 'types': return `produtos ${M.formed(c, M.TYPES_N)} de ${M.TYPES_N}
C −4 → +4   O 0 → −2${again}`;
      case 'proton': return M.hop(c) < 0.5 ? "H⁺ na água\nácido H₂O · base NH₃" : "H⁺ no nitrogênio\nácido conjugado NH₄⁺ · base conjugada OH⁻";
      case 'redox': { const n = M.redoxDone(c); return `elétrons transferidos ${2 * n}
Zn²⁺ formado ${n}   Cu depositado ${n}${again}`; }
    }
    return '';
  },
});
