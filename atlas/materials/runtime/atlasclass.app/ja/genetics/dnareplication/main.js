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
      case 'helix': return `1回転あたり ${M.HELIX.turn} bp   1 bp あたり ${M.HELIX.rise} nm
${Math.round(((M.helixTurn(c) * 180 / Math.PI) % 360 + 360) % 360)}° 回転`;
      case 'phage': { const u = M.phase(c, M.PHAGE.run); return `${u < M.PHAGE.inject[0] ? 'attached' : u < M.PHAGE.blend[0] ? "DNAを注入中" : "ブレンダーで外殻を除去"}
³²P は内側 · ³⁵S は外側`; }
      case 'ms': { const n = M.genAt(c), r = M.semi(n); return `¹⁴N 中の第${n}世代
重い ${pct(r.heavy)}   中間 ${pct(r.hybrid)}   軽い ${pct(r.light)}`; }
      case 'fork': { const u = M.phase(c, M.FORK.run); return `岡崎フラグメント：${M.FRAGS.length}個中${M.FRAGS.filter(x => u > x[2]).length}個が開始
連結済み ${M.FRAGS.filter((x, j) => M.sealed(j, u)).length}`; }
      case 'ori': return `環状DNAの複製済み ${Math.round(100 * M.circleDone(M.phase(c, M.ORI.run)))}%
大腸菌 ≈ ${Math.round(M.ECOLI_S / 60)} 分（フォーク2つ）`;
      case 'telo': return `追加された繰り返し ${M.TELO.adds}個中${Math.floor(M.teloAdded(M.phase(c, M.TELO.run)))}個
5′-${M.TELO.repeat}-3′`;
    }
    return '';
  },
});
