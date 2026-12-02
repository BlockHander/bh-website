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
      case 'hash': { const k = M.hashAt(t(s, 'hash')).k; return `input ${M.bytesOf(M.INPUTS[k])} bait
digest ${M.DIGEST_BITS} bit`; }
      case 'aval': { const r = M.avAt(t(s, 'aval')).rows; return `${M.flippedIn(r)} daripada ${r * M.AV_GRID} bit berbeza
semua: ${M.AV_FLIP} daripada ${M.DIGEST_BITS}`; }
      case 'bday': { const n = M.bdayAt(t(s, 'bday')).n; return `n = ${n}
P(perlanggaran) = ${(100 * M.pApprox(n)).toFixed(1)}%`; }
      case 'rounds': { const r = M.roundsAt(t(s, 'rounds')); return `blok ${r.blk + 1} daripada ${M.LONG_BLOCKS}
pusingan ${r.round} daripada ${M.ROUNDS}`; }
      case 'chain': { const c = M.chainAt(t(s, 'chain')); return c.edit > 0.5 ? `rekod ${M.TAMPER.k + 1} disunting
penuding ${M.brokenLink + 1} terputus` : "setiap penuding sepadan"; }
      case 'merkle': { const u = M.merkleAt(t(s, 'merkle')).up; return `bukti: ${M.PROOF.length} hash
${u >= M.DEPTH ? "akar sepadan" : `aras ${Math.floor(u)} daripada ${M.DEPTH}`}`; }
      case 'commit': { const c = M.commitAt(t(s, 'commit')); return `commitment ${M.C_HASH.slice(0, 8)}\n${c.check >= 1 ? "dibuka: sepadan" : c.send >= 1 ? "diterbitkan, dimeterai" : 'sealing'}`; }
    }
    return '';
  },
});
