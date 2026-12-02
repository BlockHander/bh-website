// Chapter 9: origins of cells and viruses (HL), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 5.0 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return "một tế bào nguyên thủy lớn lên và phân chia";
      case 'earth': { const t = M.ageAt(c); return `${f(t, 2)} tỉ năm trước = ${M.hhmm(M.clockOf(t))}`; }
      case 'mu': return `ngày ${f(M.muDay(c), 1)} trên ${M.MU.days}`;
      case 'rna': return `đã sao chép ${M.copied(c)} trên ${M.RNA.seq.length} nucleotide`;
      case 'proto': return "các axit béo tự lắp ráp thành màng";
      case 'luca': return "LUCA → vi khuẩn, vi khuẩn cổ, sinh vật nhân thực";
      case 'strom': return `khoảng ${M.STROM.mm} mm mỗi năm`;
      case 'vstruct': return "capsid, bộ gene, và đôi khi có vỏ ngoài";
      case 'vdiv': return "xoắn · hai mươi mặt · đầu và đuôi";
      case 'lytic': return M.lyticStep(c);
      case 'lyso': return M.lysoStep(c);
      case 'vorig': return "thoát ra · thu gọn · virus có trước";
      case 'drift': { const g = M.driftGen(c); return `thế hệ ${f(g, 1)}   biến thể mới ${Math.round(M.share(g) * 100)}%`; }
      default: return '';
    }
  },
});
