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
      case 'evid': { const p = M.evid(c); return `融けた氷 ${pc(p)}   まだ H₂O
Mg の反応量 ${pc(p)}   H₂ ${(1000 * M.GAS_nH2 * p).toFixed(1)} mmol${again}`; }
      case 'ionic': return `AgCl の生成量 ${M.paired(c)} / ${M.IONIC.pairs}
Na⁺ ${M.IONIC.pairs}、NO₃⁻ ${M.IONIC.pairs}：変化なし${again}`;
      case 'mix': return `CO₂ の生成量 ${M.formed(c, M.MIX_CO2)} / ${M.MIX_CO2}
C 原子 ${M.MIX.co}   O 原子 ${M.MIX.co + 2 * M.MIX.o2}、常に一定${again}`;
      case 'phase': return `沸騰：蒸気中の H₂O は ${M.PHASE.boil} 個のうち ${M.formed(c, M.PHASE.boil)} 個
分解：6 個の H₂ と O₂ のうち ${M.formed(c, 6)} 個が生成${again}`;
      case 'limit': { const k = M.formed(c, M.LIMIT_NH3); return `NH₃ ${k}   N₂ ${M.LIMIT.n2 - Math.ceil(k / 2)}   H₂ ${M.LIMIT.h2 - 3 * Math.ceil(k / 2)}
限定試薬 H₂ · 過剰な N₂${again}`; }
      case 'titr': { const v = M.titrV(c); return `NaOH ${v.toFixed(2)} mL   OH⁻ ${(M.TITR.cB * v).toFixed(3)} mmol
残った H⁺ ${M.acidLeft(v).toFixed(3)} mmol${v >= M.TITR.Veq ? '   pink' : ''}${again}`; }
      case 'types': return `生成物 ${M.formed(c, M.TYPES_N)} / ${M.TYPES_N}
C −4 → +4   O 0 → −2${again}`;
      case 'proton': return M.hop(c) < 0.5 ? "水の H⁺\n酸 H₂O · 塩基 NH₃" : "窒素に H⁺ が付く\n共役酸 NH₄⁺ · 共役塩基 OH⁻";
      case 'redox': { const n = M.redoxDone(c); return `移動した電子 ${2 * n}
生成した Zn²⁺ ${n}   析出した Cu ${n}${again}`; }
    }
    return '';
  },
});
