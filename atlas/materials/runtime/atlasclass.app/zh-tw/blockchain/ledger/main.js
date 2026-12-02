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
      case 'ledger': return `${M.NODES} 個節點，一本帳本
已轉發 ${Math.round(100 * M.ledgerAt(t(s, 'ledger')).spread)}%`;
      case 'utxo': return `輸入 ${M.coins(M.IN_SUM)} · 輸出 ${M.coins(M.OUT_SUM)}
手續費 ${M.coins(M.FEE)}`;
      case 'script': { const k = M.scriptAt(t(s, 'script')).step; return `第 ${k} 步,共 ${M.SCRIPT.length} 步
${k ? M.SCRIPT[k - 1] : 'start'}`; }
      case 'account': { const a = M.accountAt(t(s, 'account')); return `Alice ${M.coins(a.applied ? M.AFTER.alice : M.ACCT.alice)} · nonce ${a.applied ? M.AFTER.nonce : M.ACCT.nonce}
${a.replay > 0.9 ? "重播被拒絕" : 'transfer'}`; }
      case 'header': { const h = M.headerAt(t(s, 'header')); return h.hash ? `雜湊 ${M.GENESIS_HASH.slice(0, 16)}…
${M.ZEROS} 個前導零` : `${M.FIELDS[h.field][0]}\n${M.FIELDS[h.field][1]} bytes`; }
      case 'blocks': return M.blocksAt(t(s, 'blocks')).edit > 0.5 ? `區塊 ${M.EDIT.b + 1} 被修改
區塊 ${M.EDIT.b + 1}–${M.BLOCKS.length} 改變` : "每個指標都吻合";
      case 'mempool': { const m = M.mempoolAt(t(s, 'mempool')); return `在區塊中：${M.BLOCK.inBlock.length} 中的 ${m.pick}
${m.drop > 0.5 ? `${M.LOSER} dropped` : `${M.POOL.length} waiting`}`; }
    }
    return '';
  },
});
