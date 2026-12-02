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
      case 'hash': { const k = M.hashAt(t(s, 'hash')).k; return `entrada de ${M.bytesOf(M.INPUTS[k])} bytes
resumo de ${M.DIGEST_BITS} bits`; }
      case 'aval': { const r = M.avAt(t(s, 'aval')).rows; return `${M.flippedIn(r)} de ${r * M.AV_GRID} bits diferem
total: ${M.AV_FLIP} de ${M.DIGEST_BITS}`; }
      case 'bday': { const n = M.bdayAt(t(s, 'bday')).n; return `n = ${n}
P(colisão) = ${(100 * M.pApprox(n)).toFixed(1)}%`; }
      case 'rounds': { const r = M.roundsAt(t(s, 'rounds')); return `bloco ${r.blk + 1} de ${M.LONG_BLOCKS}
rodada ${r.round} de ${M.ROUNDS}`; }
      case 'chain': { const c = M.chainAt(t(s, 'chain')); return c.edit > 0.5 ? `registro ${M.TAMPER.k + 1} editado
ponteiro ${M.brokenLink + 1} quebrado` : "todos os ponteiros conferem"; }
      case 'merkle': { const u = M.merkleAt(t(s, 'merkle')).up; return `prova: ${M.PROOF.length} hashes
${u >= M.DEPTH ? "a raiz confere" : `nível ${Math.floor(u)} de ${M.DEPTH}`}`; }
      case 'commit': { const c = M.commitAt(t(s, 'commit')); return `commitment ${M.C_HASH.slice(0, 8)}\n${c.check >= 1 ? "aberto: confere" : c.send >= 1 ? "publicado, selado" : 'sealing'}`; }
    }
    return '';
  },
});
