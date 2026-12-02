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
      case 'hash': { const k = M.hashAt(t(s, 'hash')).k; return `输入 ${M.bytesOf(M.INPUTS[k])} 字节
摘要 ${M.DIGEST_BITS} 位`; }
      case 'aval': { const r = M.avAt(t(s, 'aval')).rows; return `${M.flippedIn(r)}/${r * M.AV_GRID} 位不同
全部:${M.AV_FLIP}/${M.DIGEST_BITS}`; }
      case 'bday': { const n = M.bdayAt(t(s, 'bday')).n; return `n = ${n}
P(碰撞) = ${(100 * M.pApprox(n)).toFixed(1)}%`; }
      case 'rounds': { const r = M.roundsAt(t(s, 'rounds')); return `第 ${r.blk + 1}/${M.LONG_BLOCKS} 块
第 ${r.round}/${M.ROUNDS} 轮`; }
      case 'chain': { const c = M.chainAt(t(s, 'chain')); return c.edit > 0.5 ? `记录 ${M.TAMPER.k + 1} 已被修改
指针 ${M.brokenLink + 1} 已断裂` : "所有指针都匹配"; }
      case 'merkle': { const u = M.merkleAt(t(s, 'merkle')).up; return `证明:${M.PROOF.length} 个哈希
${u >= M.DEPTH ? "根匹配" : `第 ${Math.floor(u)}/${M.DEPTH} 层`}`; }
      case 'commit': { const c = M.commitAt(t(s, 'commit')); return `commitment ${M.C_HASH.slice(0, 8)}\n${c.check >= 1 ? "已打开:匹配" : c.send >= 1 ? "已发布,已封存" : 'sealing'}`; }
    }
    return '';
  },
});
