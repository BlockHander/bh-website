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
      case 'hash': { const k = M.hashAt(t(s, 'hash')).k; return `input ${M.bytesOf(M.INPUTS[k])} byte
digest ${M.DIGEST_BITS} bit`; }
      case 'aval': { const r = M.avAt(t(s, 'aval')).rows; return `${M.flippedIn(r)} dari ${r * M.AV_GRID} bit berbeda
semua: ${M.AV_FLIP} dari ${M.DIGEST_BITS}`; }
      case 'bday': { const n = M.bdayAt(t(s, 'bday')).n; return `n = ${n}
P(tabrakan) = ${(100 * M.pApprox(n)).toFixed(1)}%`; }
      case 'rounds': { const r = M.roundsAt(t(s, 'rounds')); return `blok ${r.blk + 1} dari ${M.LONG_BLOCKS}
putaran ${r.round} dari ${M.ROUNDS}`; }
      case 'chain': { const c = M.chainAt(t(s, 'chain')); return c.edit > 0.5 ? `catatan ${M.TAMPER.k + 1} diedit
penunjuk ${M.brokenLink + 1} putus` : "setiap penunjuk cocok"; }
      case 'merkle': { const u = M.merkleAt(t(s, 'merkle')).up; return `bukti: ${M.PROOF.length} hash
${u >= M.DEPTH ? "akar cocok" : `tingkat ${Math.floor(u)} dari ${M.DEPTH}`}`; }
      case 'commit': { const c = M.commitAt(t(s, 'commit')); return `commitment ${M.C_HASH.slice(0, 8)}\n${c.check >= 1 ? "dibuka: cocok" : c.send >= 1 ? "dipublikasikan, tersegel" : 'sealing'}`; }
    }
    return '';
  },
});
