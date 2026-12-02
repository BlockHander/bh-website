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
      case 'evid': { const p = M.evid(c); return `băng đã tan ${pc(p)}   vẫn là H₂O
Mg đã phản ứng ${pc(p)}   H₂ ${(1000 * M.GAS_nH2 * p).toFixed(1)} mmol${again}`; }
      case 'ionic': return `AgCl đã tạo thành ${M.paired(c)} trên ${M.IONIC.pairs}
Na⁺ ${M.IONIC.pairs}, NO₃⁻ ${M.IONIC.pairs}: không đổi${again}`;
      case 'mix': return `CO₂ đã tạo thành ${M.formed(c, M.MIX_CO2)} trên ${M.MIX_CO2}
Nguyên tử C ${M.MIX.co}   nguyên tử O ${M.MIX.co + 2 * M.MIX.o2}, không đổi trong suốt quá trình${again}`;
      case 'phase': return `sôi: ${M.formed(c, M.PHASE.boil)} trên ${M.PHASE.boil} H₂O ở dạng hơi
phân hủy: đã tạo thành ${M.formed(c, 6)} trên 6 H₂ và O₂${again}`;
      case 'limit': { const k = M.formed(c, M.LIMIT_NH3); return `NH₃ ${k}   N₂ ${M.LIMIT.n2 - Math.ceil(k / 2)}   H₂ ${M.LIMIT.h2 - 3 * Math.ceil(k / 2)}
chất hạn chế H₂ · chất dư N₂${again}`; }
      case 'titr': { const v = M.titrV(c); return `NaOH ${v.toFixed(2)} mL   OH⁻ ${(M.TITR.cB * v).toFixed(3)} mmol
H⁺ còn lại ${M.acidLeft(v).toFixed(3)} mmol${v >= M.TITR.Veq ? '   pink' : ''}${again}`; }
      case 'types': return `sản phẩm ${M.formed(c, M.TYPES_N)} trên ${M.TYPES_N}
C −4 → +4   O 0 → −2${again}`;
      case 'proton': return M.hop(c) < 0.5 ? "H⁺ trên nước\naxit H₂O · bazơ NH₃" : "H⁺ gắn vào nitrogen\nacid liên hợp NH₄⁺ · base liên hợp OH⁻";
      case 'redox': { const n = M.redoxDone(c); return `electron đã chuyển ${2 * n}
Zn²⁺ đã tạo thành ${n}   Cu đã bám vào ${n}${again}`; }
    }
    return '';
  },
});
