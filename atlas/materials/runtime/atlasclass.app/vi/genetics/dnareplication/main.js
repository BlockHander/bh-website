// Chapter 3: DNA and its replication, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pct = x => `${Math.round(x * 100)}%`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: phage DNA inside, the second generation's bands, the fork half made
  state: (clock, reduced) => ({ c: reduced ? 6.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'helix': return `${M.HELIX.turn} bp mỗi vòng xoắn   ${M.HELIX.rise} nm mỗi bp
đã xoay ${Math.round(((M.helixTurn(c) * 180 / Math.PI) % 360 + 360) % 360)}°`;
      case 'phage': { const u = M.phase(c, M.PHAGE.run); return `${u < M.PHAGE.inject[0] ? 'attached' : u < M.PHAGE.blend[0] ? "đang tiêm DNA" : "đã khuấy tách: vỏ rời ra"}
³²P bên trong · ³⁵S bên ngoài`; }
      case 'ms': { const n = M.genAt(c), r = M.semi(n); return `thế hệ ${n} trong ¹⁴N
nặng ${pct(r.heavy)}   lai ${pct(r.hybrid)}   nhẹ ${pct(r.light)}`; }
      case 'fork': { const u = M.phase(c, M.FORK.run); return `Đoạn Okazaki đã bắt đầu ${M.FRAGS.filter(x => u > x[2]).length} trên ${M.FRAGS.length}
đã nối kín ${M.FRAGS.filter((x, j) => M.sealed(j, u)).length}`; }
      case 'ori': return `vòng đã sao chép ${Math.round(100 * M.circleDone(M.phase(c, M.ORI.run)))}%
E. coli ≈ ${Math.round(M.ECOLI_S / 60)} phút với 2 chạc`;
      case 'telo': return `đã thêm ${Math.floor(M.teloAdded(M.phase(c, M.TELO.run)))} trên ${M.TELO.adds} đoạn lặp
5′-${M.TELO.repeat}-3′`;
    }
    return '';
  },
});
