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
      case 'ledger': return `${M.NODES} nodes, one ledger\nrelayed ${Math.round(100 * M.ledgerAt(t(s, 'ledger')).spread)}%`;
      case 'utxo': return `in ${M.coins(M.IN_SUM)} · out ${M.coins(M.OUT_SUM)}\nfee ${M.coins(M.FEE)}`;
      case 'script': { const k = M.scriptAt(t(s, 'script')).step; return `step ${k} of ${M.SCRIPT.length}\n${k ? M.SCRIPT[k - 1] : 'start'}`; }
      case 'account': { const a = M.accountAt(t(s, 'account')); return `Alice ${M.coins(a.applied ? M.AFTER.alice : M.ACCT.alice)} · nonce ${a.applied ? M.AFTER.nonce : M.ACCT.nonce}\n${a.replay > 0.9 ? 'replay rejected' : 'transfer'}`; }
      case 'header': { const h = M.headerAt(t(s, 'header')); return h.hash ? `hash ${M.GENESIS_HASH.slice(0, 16)}…\n${M.ZEROS} leading zeros` : `${M.FIELDS[h.field][0]}\n${M.FIELDS[h.field][1]} bytes`; }
      case 'blocks': return M.blocksAt(t(s, 'blocks')).edit > 0.5 ? `block ${M.EDIT.b + 1} edited\nblocks ${M.EDIT.b + 1}–${M.BLOCKS.length} change` : 'every pointer matches';
      case 'mempool': { const m = M.mempoolAt(t(s, 'mempool')); return `in block: ${m.pick} of ${M.BLOCK.inBlock.length}\n${m.drop > 0.5 ? `${M.LOSER} dropped` : `${M.POOL.length} waiting`}`; }
    }
    return '';
  },
});
