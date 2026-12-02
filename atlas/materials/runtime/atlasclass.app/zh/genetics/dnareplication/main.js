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
      case 'helix': return `每圈 ${M.HELIX.turn} 个碱基对   每个碱基对 ${M.HELIX.rise} nm
已转动 ${Math.round(((M.helixTurn(c) * 180 / Math.PI) % 360 + 360) % 360)}°`;
      case 'phage': { const u = M.phase(c, M.PHAGE.run); return `${u < M.PHAGE.inject[0] ? 'attached' : u < M.PHAGE.blend[0] ? "注入 DNA" : "搅拌后:外壳脱落"}
内含 ³²P · 外部 ³⁵S`; }
      case 'ms': { const n = M.genAt(c), r = M.semi(n); return `第 ${n} 代,在 ¹⁴N 中
重 ${pct(r.heavy)}   杂种 ${pct(r.hybrid)}   轻 ${pct(r.light)}`; }
      case 'fork': { const u = M.phase(c, M.FORK.run); return `冈崎片段已起始 ${M.FRAGS.filter(x => u > x[2]).length} / ${M.FRAGS.length}
已封接 ${M.FRAGS.filter((x, j) => M.sealed(j, u)).length}`; }
      case 'ori': return `环已复制 ${Math.round(100 * M.circleDone(M.phase(c, M.ORI.run)))}%
大肠杆菌 E. coli ≈ ${Math.round(M.ECOLI_S / 60)} 分钟,有 2 个复制叉`;
      case 'telo': return `已添加重复序列 ${Math.floor(M.teloAdded(M.phase(c, M.TELO.run)))} / ${M.TELO.adds}
5′-${M.TELO.repeat}-3′`;
    }
    return '';
  },
});
