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
      case 'helix': return `每圈 ${M.HELIX.turn} bp   每 bp ${M.HELIX.rise} nm
已轉動 ${Math.round(((M.helixTurn(c) * 180 / Math.PI) % 360 + 360) % 360)}°`;
      case 'phage': { const u = M.phase(c, M.PHAGE.run); return `${u < M.PHAGE.inject[0] ? 'attached' : u < M.PHAGE.blend[0] ? "注入 DNA" : "攪拌後:外殼脫落"}
³²P 在內 · ³⁵S 在外`; }
      case 'ms': { const n = M.genAt(c), r = M.semi(n); return `在 ¹⁴N 中的第 ${n} 代
重 ${pct(r.heavy)}   雜合 ${pct(r.hybrid)}   輕 ${pct(r.light)}`; }
      case 'fork': { const u = M.phase(c, M.FORK.run); return `已開始的岡崎片段 ${M.FRAGS.filter(x => u > x[2]).length} / ${M.FRAGS.length}
已接合 ${M.FRAGS.filter((x, j) => M.sealed(j, u)).length}`; }
      case 'ori': return `環已複製 ${Math.round(100 * M.circleDone(M.phase(c, M.ORI.run)))}%
大腸桿菌 ≈ ${Math.round(M.ECOLI_S / 60)} 分鐘(2 個複製叉)`;
      case 'telo': return `已加上的重複序列 ${Math.floor(M.teloAdded(M.phase(c, M.TELO.run)))} / ${M.TELO.adds}
5′-${M.TELO.repeat}-3′`;
    }
    return '';
  },
});
