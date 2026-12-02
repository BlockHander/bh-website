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
      case 'hash': { const k = M.hashAt(t(s, 'hash')).k; return `input ${M.bytesOf(M.INPUTS[k])} bytes\ndigest ${M.DIGEST_BITS} bits`; }
      case 'aval': { const r = M.avAt(t(s, 'aval')).rows; return `${M.flippedIn(r)} of ${r * M.AV_GRID} bits differ\nall: ${M.AV_FLIP} of ${M.DIGEST_BITS}`; }
      case 'bday': { const n = M.bdayAt(t(s, 'bday')).n; return `n = ${n}\nP(collision) = ${(100 * M.pApprox(n)).toFixed(1)}%`; }
      case 'rounds': { const r = M.roundsAt(t(s, 'rounds')); return `block ${r.blk + 1} of ${M.LONG_BLOCKS}\nround ${r.round} of ${M.ROUNDS}`; }
      case 'chain': { const c = M.chainAt(t(s, 'chain')); return c.edit > 0.5 ? `record ${M.TAMPER.k + 1} edited\npointer ${M.brokenLink + 1} broken` : 'every pointer matches'; }
      case 'merkle': { const u = M.merkleAt(t(s, 'merkle')).up; return `proof: ${M.PROOF.length} hashes\n${u >= M.DEPTH ? 'root matches' : `level ${Math.floor(u)} of ${M.DEPTH}`}`; }
      case 'commit': { const c = M.commitAt(t(s, 'commit')); return `commitment ${M.C_HASH.slice(0, 8)}\n${c.check >= 1 ? 'opened: matches' : c.send >= 1 ? 'published, sealed' : 'sealing'}`; }
    }
    return '';
  },
});
