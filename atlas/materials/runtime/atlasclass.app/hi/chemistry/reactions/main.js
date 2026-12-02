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
      case 'evid': { const p = M.evid(c); return `बर्फ़ पिघली ${pc(p)}   अब भी H₂O
Mg अभिक्रिया कर चुका ${pc(p)}   H₂ ${(1000 * M.GAS_nH2 * p).toFixed(1)} mmol${again}`; }
      case 'ionic': return `AgCl बना ${M.paired(c)} में से ${M.IONIC.pairs}
Na⁺ ${M.IONIC.pairs}, NO₃⁻ ${M.IONIC.pairs}: अपरिवर्तित${again}`;
      case 'mix': return `CO₂ बना ${M.formed(c, M.MIX_CO2)} में से ${M.MIX_CO2}
C परमाणु ${M.MIX.co}   O परमाणु ${M.MIX.co + 2 * M.MIX.o2}, पूरे समय${again}`;
      case 'phase': return `उबलना: वाष्प में ${M.PHASE.boil} में से ${M.formed(c, M.PHASE.boil)} H₂O
विघटन: 6 में से ${M.formed(c, 6)} H₂ और O₂ बने${again}`;
      case 'limit': { const k = M.formed(c, M.LIMIT_NH3); return `NH₃ ${k}   N₂ ${M.LIMIT.n2 - Math.ceil(k / 2)}   H₂ ${M.LIMIT.h2 - 3 * Math.ceil(k / 2)}
सीमांत H₂ · आधिक्य N₂${again}`; }
      case 'titr': { const v = M.titrV(c); return `NaOH ${v.toFixed(2)} mL   OH⁻ ${(M.TITR.cB * v).toFixed(3)} mmol
बचा H⁺ ${M.acidLeft(v).toFixed(3)} mmol${v >= M.TITR.Veq ? '   pink' : ''}${again}`; }
      case 'types': return `उत्पाद ${M.TYPES_N} में से ${M.formed(c, M.TYPES_N)}
C −4 → +4   O 0 → −2${again}`;
      case 'proton': return M.hop(c) < 0.5 ? "जल पर H⁺\nअम्ल H₂O · क्षार NH₃" : "नाइट्रोजन पर H⁺\nसंयुग्मी अम्ल NH₄⁺ · संयुग्मी क्षार OH⁻";
      case 'redox': { const n = M.redoxDone(c); return `स्थानांतरित इलेक्ट्रॉन ${2 * n}
Zn²⁺ बना ${n}   Cu जमा हुआ ${n}${again}`; }
    }
    return '';
  },
});
