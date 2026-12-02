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
      case 'ledger': return `${M.NODES} nút, một sổ cái
đã chuyển tiếp ${Math.round(100 * M.ledgerAt(t(s, 'ledger')).spread)}%`;
      case 'utxo': return `vào ${M.coins(M.IN_SUM)} · ra ${M.coins(M.OUT_SUM)}
phí ${M.coins(M.FEE)}`;
      case 'script': { const k = M.scriptAt(t(s, 'script')).step; return `bước ${k} trên ${M.SCRIPT.length}
${k ? M.SCRIPT[k - 1] : 'start'}`; }
      case 'account': { const a = M.accountAt(t(s, 'account')); return `Alice ${M.coins(a.applied ? M.AFTER.alice : M.ACCT.alice)} · nonce ${a.applied ? M.AFTER.nonce : M.ACCT.nonce}
${a.replay > 0.9 ? "lần phát lại bị từ chối" : 'transfer'}`; }
      case 'header': { const h = M.headerAt(t(s, 'header')); return h.hash ? `giá trị băm ${M.GENESIS_HASH.slice(0, 16)}…
${M.ZEROS} số không đứng đầu` : `${M.FIELDS[h.field][0]}\n${M.FIELDS[h.field][1]} bytes`; }
      case 'blocks': return M.blocksAt(t(s, 'blocks')).edit > 0.5 ? `khối ${M.EDIT.b + 1} bị sửa
các khối ${M.EDIT.b + 1}–${M.BLOCKS.length} thay đổi` : "mọi con trỏ đều khớp";
      case 'mempool': { const m = M.mempoolAt(t(s, 'mempool')); return `trong khối: ${m.pick} trên ${M.BLOCK.inBlock.length}
${m.drop > 0.5 ? `${M.LOSER} dropped` : `${M.POOL.length} waiting`}`; }
    }
    return '';
  },
});
