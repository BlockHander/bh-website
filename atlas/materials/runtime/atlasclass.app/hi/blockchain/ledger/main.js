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
      case 'ledger': return `${M.NODES} नोड, एक बही-खाता
प्रसारित ${Math.round(100 * M.ledgerAt(t(s, 'ledger')).spread)}%`;
      case 'utxo': return `अंदर ${M.coins(M.IN_SUM)} · बाहर ${M.coins(M.OUT_SUM)}
शुल्क ${M.coins(M.FEE)}`;
      case 'script': { const k = M.scriptAt(t(s, 'script')).step; return `चरण ${M.SCRIPT.length} में से ${k}
${k ? M.SCRIPT[k - 1] : 'start'}`; }
      case 'account': { const a = M.accountAt(t(s, 'account')); return `Alice ${M.coins(a.applied ? M.AFTER.alice : M.ACCT.alice)} · नॉन्स ${a.applied ? M.AFTER.nonce : M.ACCT.nonce}
${a.replay > 0.9 ? "दोहराव अस्वीकृत" : 'transfer'}`; }
      case 'header': { const h = M.headerAt(t(s, 'header')); return h.hash ? `हैश ${M.GENESIS_HASH.slice(0, 16)}…
${M.ZEROS} शुरुआती शून्य` : `${M.FIELDS[h.field][0]}\n${M.FIELDS[h.field][1]} bytes`; }
      case 'blocks': return M.blocksAt(t(s, 'blocks')).edit > 0.5 ? `ब्लॉक ${M.EDIT.b + 1} संपादित
ब्लॉक ${M.EDIT.b + 1}–${M.BLOCKS.length} बदलते हैं` : "हर पॉइंटर मेल खाता है";
      case 'mempool': { const m = M.mempoolAt(t(s, 'mempool')); return `ब्लॉक में: ${M.BLOCK.inBlock.length} में से ${m.pick}
${m.drop > 0.5 ? `${M.LOSER} dropped` : `${M.POOL.length} waiting`}`; }
    }
    return '';
  },
});
