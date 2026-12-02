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
      case 'hash': { const k = M.hashAt(t(s, 'hash')).k; return `इनपुट ${M.bytesOf(M.INPUTS[k])} बाइट
डाइजेस्ट ${M.DIGEST_BITS} बिट`; }
      case 'aval': { const r = M.avAt(t(s, 'aval')).rows; return `${M.flippedIn(r)} में से ${r * M.AV_GRID} बिट अलग
सभी: ${M.AV_FLIP} में से ${M.DIGEST_BITS}`; }
      case 'bday': { const n = M.bdayAt(t(s, 'bday')).n; return `n = ${n}
P(कोलिज़न) = ${(100 * M.pApprox(n)).toFixed(1)}%`; }
      case 'rounds': { const r = M.roundsAt(t(s, 'rounds')); return `ब्लॉक ${r.blk + 1} में से ${M.LONG_BLOCKS}
राउंड ${r.round} में से ${M.ROUNDS}`; }
      case 'chain': { const c = M.chainAt(t(s, 'chain')); return c.edit > 0.5 ? `रिकॉर्ड ${M.TAMPER.k + 1} संपादित
पॉइंटर ${M.brokenLink + 1} टूटा` : "हर पॉइंटर मेल खाता है"; }
      case 'merkle': { const u = M.merkleAt(t(s, 'merkle')).up; return `प्रमाण: ${M.PROOF.length} हैश
${u >= M.DEPTH ? "रूट मेल खाता है" : `स्तर ${Math.floor(u)} में से ${M.DEPTH}`}`; }
      case 'commit': { const c = M.commitAt(t(s, 'commit')); return `commitment ${M.C_HASH.slice(0, 8)}\n${c.check >= 1 ? "खोला गया: मेल खाता है" : c.send >= 1 ? "प्रकाशित, मुहरबंद" : 'sealing'}`; }
    }
    return '';
  },
});
