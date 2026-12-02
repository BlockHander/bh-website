// Chapter 1: hash functions, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 4.6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'hash': { const k = M.hashAt(t(s, 'hash')).k; return `đầu vào ${M.bytesOf(M.INPUTS[k])} byte
giá trị băm ${M.DIGEST_BITS} bit`; }
      case 'aval': { const r = M.avAt(t(s, 'aval')).rows; return `${M.flippedIn(r)} trên ${r * M.AV_GRID} bit khác nhau
tất cả: ${M.AV_FLIP} trên ${M.DIGEST_BITS}`; }
      case 'bday': { const n = M.bdayAt(t(s, 'bday')).n; return `n = ${n}
P(va chạm) = ${(100 * M.pApprox(n)).toFixed(1)}%`; }
      case 'rounds': { const r = M.roundsAt(t(s, 'rounds')); return `khối ${r.blk + 1} trên ${M.LONG_BLOCKS}
vòng ${r.round} trên ${M.ROUNDS}`; }
      case 'chain': { const c = M.chainAt(t(s, 'chain')); return c.edit > 0.5 ? `bản ghi ${M.TAMPER.k + 1} bị sửa
con trỏ ${M.brokenLink + 1} bị đứt` : "mọi con trỏ đều khớp"; }
      case 'merkle': { const u = M.merkleAt(t(s, 'merkle')).up; return `bằng chứng: ${M.PROOF.length} giá trị băm
${u >= M.DEPTH ? "gốc khớp" : `tầng ${Math.floor(u)} trên ${M.DEPTH}`}`; }
      case 'commit': { const c = M.commitAt(t(s, 'commit')); return `commitment ${M.C_HASH.slice(0, 8)}\n${c.check >= 1 ? "đã mở: khớp" : c.send >= 1 ? "đã công bố, được niêm phong" : 'sealing'}`; }
    }
    return '';
  },
});
