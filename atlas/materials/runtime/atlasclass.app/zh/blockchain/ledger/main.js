// Chapter 3: transactions and blocks, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 3, PAGES, PLATES, equations: false, clock0: 9,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ledger': return `${M.NODES} 个节点,一本账本
已中继 ${Math.round(100 * M.ledgerAt(t(s, 'ledger')).spread)}%`;
      case 'utxo': return `输入 ${M.coins(M.IN_SUM)} · 输出 ${M.coins(M.OUT_SUM)}
手续费 ${M.coins(M.FEE)}`;
      case 'script': { const k = M.scriptAt(t(s, 'script')).step; return `第 ${k} 步，共 ${M.SCRIPT.length} 步
${k ? M.SCRIPT[k - 1] : 'start'}`; }
      case 'account': { const a = M.accountAt(t(s, 'account')); return `Alice ${M.coins(a.applied ? M.AFTER.alice : M.ACCT.alice)} · nonce ${a.applied ? M.AFTER.nonce : M.ACCT.nonce}
${a.replay > 0.9 ? "重放被拒绝" : 'transfer'}`; }
      case 'header': { const h = M.headerAt(t(s, 'header')); return h.hash ? `哈希 ${M.GENESIS_HASH.slice(0, 16)}…
${M.ZEROS} 个前导零` : `${M.FIELDS[h.field][0]}\n${M.FIELDS[h.field][1]} bytes`; }
      case 'blocks': return M.blocksAt(t(s, 'blocks')).edit > 0.5 ? `区块 ${M.EDIT.b + 1} 被修改
区块 ${M.EDIT.b + 1}–${M.BLOCKS.length} 随之改变` : "所有指针都匹配";
      case 'mempool': { const m = M.mempoolAt(t(s, 'mempool')); return `区块内:${m.pick}/${M.BLOCK.inBlock.length}
${m.drop > 0.5 ? `${M.LOSER} dropped` : `${M.POOL.length} waiting`}`; }
    }
    return '';
  },
});
