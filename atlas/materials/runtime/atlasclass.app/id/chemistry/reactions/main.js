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
      case 'evid': { const p = M.evid(c); return `es mencair ${pc(p)}   tetap H₂O
Mg bereaksi ${pc(p)}   H₂ ${(1000 * M.GAS_nH2 * p).toFixed(1)} mmol${again}`; }
      case 'ionic': return `AgCl terbentuk ${M.paired(c)} dari ${M.IONIC.pairs}
Na⁺ ${M.IONIC.pairs}, NO₃⁻ ${M.IONIC.pairs}: tidak berubah${again}`;
      case 'mix': return `CO₂ terbentuk ${M.formed(c, M.MIX_CO2)} dari ${M.MIX_CO2}
Atom C ${M.MIX.co}   atom O ${M.MIX.co + 2 * M.MIX.o2}, sepanjang reaksi${again}`;
      case 'phase': return `mendidih: ${M.formed(c, M.PHASE.boil)} dari ${M.PHASE.boil} H₂O dalam uap
terurai: ${M.formed(c, 6)} dari 6 H₂ dan O₂ terbentuk${again}`;
      case 'limit': { const k = M.formed(c, M.LIMIT_NH3); return `NH₃ ${k}   N₂ ${M.LIMIT.n2 - Math.ceil(k / 2)}   H₂ ${M.LIMIT.h2 - 3 * Math.ceil(k / 2)}
pereaksi pembatas H₂ · N₂ berlebih${again}`; }
      case 'titr': { const v = M.titrV(c); return `NaOH ${v.toFixed(2)} mL   OH⁻ ${(M.TITR.cB * v).toFixed(3)} mmol
H⁺ tersisa ${M.acidLeft(v).toFixed(3)} mmol${v >= M.TITR.Veq ? '   pink' : ''}${again}`; }
      case 'types': return `produk ${M.formed(c, M.TYPES_N)} dari ${M.TYPES_N}
C −4 → +4   O 0 → −2${again}`;
      case 'proton': return M.hop(c) < 0.5 ? "H⁺ pada air\nasam H₂O · basa NH₃" : "H⁺ pada nitrogen\nasam konjugasi NH₄⁺ · basa konjugasi OH⁻";
      case 'redox': { const n = M.redoxDone(c); return `elektron yang berpindah ${2 * n}
Zn²⁺ terbentuk ${n}   Cu mengendap ${n}${again}`; }
    }
    return '';
  },
});
