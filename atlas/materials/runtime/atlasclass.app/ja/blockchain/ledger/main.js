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
      case 'ledger': return `${M.NODES} 個のノード、一つの台帳
中継 ${Math.round(100 * M.ledgerAt(t(s, 'ledger')).spread)}%`;
      case 'utxo': return `入力 ${M.coins(M.IN_SUM)} · 出力 ${M.coins(M.OUT_SUM)}
手数料 ${M.coins(M.FEE)}`;
      case 'script': { const k = M.scriptAt(t(s, 'script')).step; return `手順 ${M.SCRIPT.length} 中 ${k}
${k ? M.SCRIPT[k - 1] : 'start'}`; }
      case 'account': { const a = M.accountAt(t(s, 'account')); return `Alice ${M.coins(a.applied ? M.AFTER.alice : M.ACCT.alice)} · ナンス ${a.applied ? M.AFTER.nonce : M.ACCT.nonce}
${a.replay > 0.9 ? "再送を拒否" : 'transfer'}`; }
      case 'header': { const h = M.headerAt(t(s, 'header')); return h.hash ? `ハッシュ ${M.GENESIS_HASH.slice(0, 16)}…
先頭のゼロ ${M.ZEROS} 個` : `${M.FIELDS[h.field][0]}\n${M.FIELDS[h.field][1]} bytes`; }
      case 'blocks': return M.blocksAt(t(s, 'blocks')).edit > 0.5 ? `ブロック ${M.EDIT.b + 1} が編集された
ブロック ${M.EDIT.b + 1}–${M.BLOCKS.length} が変わる` : "すべてのポインタが一致";
      case 'mempool': { const m = M.mempoolAt(t(s, 'mempool')); return `ブロック内:${M.BLOCK.inBlock.length} 中 ${m.pick}
${m.drop > 0.5 ? `${M.LOSER} dropped` : `${M.POOL.length} waiting`}`; }
    }
    return '';
  },
});
