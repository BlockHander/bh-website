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
      case 'evid': { const p = M.evid(c); return `冰已融化 ${pc(p)}   仍是 H₂O
Mg 已反應 ${pc(p)}   H₂ ${(1000 * M.GAS_nH2 * p).toFixed(1)} mmol${again}`; }
      case 'ionic': return `AgCl 已生成 ${M.paired(c)} / ${M.IONIC.pairs}
Na⁺ ${M.IONIC.pairs},NO₃⁻ ${M.IONIC.pairs}:不變${again}`;
      case 'mix': return `CO₂ 已生成 ${M.formed(c, M.MIX_CO2)} / ${M.MIX_CO2}
C 原子 ${M.MIX.co}   O 原子 ${M.MIX.co + 2 * M.MIX.o2},始終不變${again}`;
      case 'phase': return `沸騰:蒸氣中有 ${M.formed(c, M.PHASE.boil)} / ${M.PHASE.boil} 個 H₂O
分解:已生成 ${M.formed(c, 6)} / 6 個 H₂ 與 O₂${again}`;
      case 'limit': { const k = M.formed(c, M.LIMIT_NH3); return `NH₃ ${k}   N₂ ${M.LIMIT.n2 - Math.ceil(k / 2)}   H₂ ${M.LIMIT.h2 - 3 * Math.ceil(k / 2)}
限量試劑 H₂ · 過量 N₂${again}`; }
      case 'titr': { const v = M.titrV(c); return `NaOH ${v.toFixed(2)} mL   OH⁻ ${(M.TITR.cB * v).toFixed(3)} mmol
剩餘 H⁺ ${M.acidLeft(v).toFixed(3)} mmol${v >= M.TITR.Veq ? '   pink' : ''}${again}`; }
      case 'types': return `產物 ${M.formed(c, M.TYPES_N)} / ${M.TYPES_N}
C −4 → +4   O 0 → −2${again}`;
      case 'proton': return M.hop(c) < 0.5 ? "H⁺ 與水\n酸 H₂O · 鹼 NH₃" : "H⁺ 轉移到氮上\n共軛酸 NH₄⁺ · 共軛鹼 OH⁻";
      case 'redox': { const n = M.redoxDone(c); return `已轉移電子 ${2 * n}
Zn²⁺ 已生成 ${n}   Cu 已沉積 ${n}${again}`; }
    }
    return '';
  },
});
