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
      case 'hash': { const k = M.hashAt(t(s, 'hash')).k; return `入力 ${M.bytesOf(M.INPUTS[k])} バイト
ダイジェスト ${M.DIGEST_BITS} ビット`; }
      case 'aval': { const r = M.avAt(t(s, 'aval')).rows; return `${r * M.AV_GRID} ビット中 ${M.flippedIn(r)} ビットが異なる
全体:${M.DIGEST_BITS} 中 ${M.AV_FLIP}`; }
      case 'bday': { const n = M.bdayAt(t(s, 'bday')).n; return `n = ${n}
P(衝突) = ${(100 * M.pApprox(n)).toFixed(1)}%`; }
      case 'rounds': { const r = M.roundsAt(t(s, 'rounds')); return `ブロック ${r.blk + 1} / ${M.LONG_BLOCKS}
ラウンド ${r.round} / ${M.ROUNDS}`; }
      case 'chain': { const c = M.chainAt(t(s, 'chain')); return c.edit > 0.5 ? `レコード ${M.TAMPER.k + 1} が編集された
ポインタ ${M.brokenLink + 1} が壊れた` : "すべてのポインタが一致"; }
      case 'merkle': { const u = M.merkleAt(t(s, 'merkle')).up; return `証明:ハッシュ ${M.PROOF.length} 個
${u >= M.DEPTH ? "ルートが一致" : `レベル ${Math.floor(u)} / ${M.DEPTH}`}`; }
      case 'commit': { const c = M.commitAt(t(s, 'commit')); return `commitment ${M.C_HASH.slice(0, 8)}\n${c.check >= 1 ? "開示:一致" : c.send >= 1 ? "公開済み、封印中" : 'sealing'}`; }
    }
    return '';
  },
});
