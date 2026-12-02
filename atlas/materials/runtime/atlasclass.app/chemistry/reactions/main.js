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
      case 'evid': { const p = M.evid(c); return `ice melted ${pc(p)}   still H₂O\nMg reacted ${pc(p)}   H₂ ${(1000 * M.GAS_nH2 * p).toFixed(1)} mmol${again}`; }
      case 'ionic': return `AgCl formed ${M.paired(c)} of ${M.IONIC.pairs}\nNa⁺ ${M.IONIC.pairs}, NO₃⁻ ${M.IONIC.pairs}: unchanged${again}`;
      case 'mix': return `CO₂ formed ${M.formed(c, M.MIX_CO2)} of ${M.MIX_CO2}\nC atoms ${M.MIX.co}   O atoms ${M.MIX.co + 2 * M.MIX.o2}, throughout${again}`;
      case 'phase': return `boiling: ${M.formed(c, M.PHASE.boil)} of ${M.PHASE.boil} H₂O in the vapor\ndecomposing: ${M.formed(c, 6)} of 6 H₂ and O₂ formed${again}`;
      case 'limit': { const k = M.formed(c, M.LIMIT_NH3); return `NH₃ ${k}   N₂ ${M.LIMIT.n2 - Math.ceil(k / 2)}   H₂ ${M.LIMIT.h2 - 3 * Math.ceil(k / 2)}\nlimiting H₂ · excess N₂${again}`; }
      case 'titr': { const v = M.titrV(c); return `NaOH ${v.toFixed(2)} mL   OH⁻ ${(M.TITR.cB * v).toFixed(3)} mmol\nH⁺ left ${M.acidLeft(v).toFixed(3)} mmol${v >= M.TITR.Veq ? '   pink' : ''}${again}`; }
      case 'types': return `products ${M.formed(c, M.TYPES_N)} of ${M.TYPES_N}\nC −4 → +4   O 0 → −2${again}`;
      case 'proton': return M.hop(c) < 0.5 ? 'H⁺ on water\nacid H₂O · base NH₃' : 'H⁺ on nitrogen\nconjugate acid NH₄⁺ · conjugate base OH⁻';
      case 'redox': { const n = M.redoxDone(c); return `electrons transferred ${2 * n}\nZn²⁺ formed ${n}   Cu deposited ${n}${again}`; }
    }
    return '';
  },
});
