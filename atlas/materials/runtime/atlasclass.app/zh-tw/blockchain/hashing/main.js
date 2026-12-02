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
      case 'hash': { const k = M.hashAt(t(s, 'hash')).k; return `輸入 ${M.bytesOf(M.INPUTS[k])} 位元組
摘要 ${M.DIGEST_BITS} 位元`; }
      case 'aval': { const r = M.avAt(t(s, 'aval')).rows; return `${r * M.AV_GRID} 位元中有 ${M.flippedIn(r)} 位元不同
全部：${M.DIGEST_BITS} 中有 ${M.AV_FLIP}`; }
      case 'bday': { const n = M.bdayAt(t(s, 'bday')).n; return `n = ${n}
P(碰撞) = ${(100 * M.pApprox(n)).toFixed(1)}%`; }
      case 'rounds': { const r = M.roundsAt(t(s, 'rounds')); return `區塊 ${r.blk + 1}／${M.LONG_BLOCKS}
回合 ${r.round}／${M.ROUNDS}`; }
      case 'chain': { const c = M.chainAt(t(s, 'chain')); return c.edit > 0.5 ? `紀錄 ${M.TAMPER.k + 1} 已被修改
指標 ${M.brokenLink + 1} 斷裂` : "每個指標都吻合"; }
      case 'merkle': { const u = M.merkleAt(t(s, 'merkle')).up; return `證明：${M.PROOF.length} 個雜湊
${u >= M.DEPTH ? "根吻合" : `第 ${Math.floor(u)} 層，共 ${M.DEPTH} 層`}`; }
      case 'commit': { const c = M.commitAt(t(s, 'commit')); return `commitment ${M.C_HASH.slice(0, 8)}\n${c.check >= 1 ? "已打開：吻合" : c.send >= 1 ? "已公布，已密封" : 'sealing'}`; }
    }
    return '';
  },
});
