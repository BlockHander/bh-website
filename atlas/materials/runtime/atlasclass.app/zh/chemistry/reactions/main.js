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
Mg 已反应 ${pc(p)}   H₂ ${(1000 * M.GAS_nH2 * p).toFixed(1)} mmol${again}`; }
      case 'ionic': return `AgCl 已生成 ${M.paired(c)} / ${M.IONIC.pairs}
Na⁺ ${M.IONIC.pairs},NO₃⁻ ${M.IONIC.pairs}:不变${again}`;
      case 'mix': return `CO₂ 已生成 ${M.formed(c, M.MIX_CO2)} / ${M.MIX_CO2}
C 原子 ${M.MIX.co}   O 原子 ${M.MIX.co + 2 * M.MIX.o2},始终不变${again}`;
      case 'phase': return `沸腾:蒸气中有 ${M.formed(c, M.PHASE.boil)} / ${M.PHASE.boil} 个 H₂O
分解:已生成 ${M.formed(c, 6)} / 6 个 H₂ 和 O₂${again}`;
      case 'limit': { const k = M.formed(c, M.LIMIT_NH3); return `NH₃ ${k}   N₂ ${M.LIMIT.n2 - Math.ceil(k / 2)}   H₂ ${M.LIMIT.h2 - 3 * Math.ceil(k / 2)}
限量反应物 H₂ · 过量 N₂${again}`; }
      case 'titr': { const v = M.titrV(c); return `NaOH ${v.toFixed(2)} mL   OH⁻ ${(M.TITR.cB * v).toFixed(3)} mmol
剩余 H⁺ ${M.acidLeft(v).toFixed(3)} mmol${v >= M.TITR.Veq ? '   pink' : ''}${again}`; }
      case 'types': return `产物 ${M.formed(c, M.TYPES_N)} / ${M.TYPES_N}
C −4 → +4   O 0 → −2${again}`;
      case 'proton': return M.hop(c) < 0.5 ? "H⁺ 与水\n酸 H₂O · 碱 NH₃" : "H⁺ 加到氮上\n共轭酸 NH₄⁺ · 共轭碱 OH⁻";
      case 'redox': { const n = M.redoxDone(c); return `已转移电子 ${2 * n}
已生成 Zn²⁺ ${n}   已沉积 Cu ${n}${again}`; }
    }
    return '';
  },
});
