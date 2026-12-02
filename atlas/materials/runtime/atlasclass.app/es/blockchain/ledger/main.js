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
      case 'ledger': return `${M.NODES} nodos, un libro contable
retransmitido ${Math.round(100 * M.ledgerAt(t(s, 'ledger')).spread)}%`;
      case 'utxo': return `entrada ${M.coins(M.IN_SUM)} · salida ${M.coins(M.OUT_SUM)}
comisión ${M.coins(M.FEE)}`;
      case 'script': { const k = M.scriptAt(t(s, 'script')).step; return `paso ${k} de ${M.SCRIPT.length}
${k ? M.SCRIPT[k - 1] : 'start'}`; }
      case 'account': { const a = M.accountAt(t(s, 'account')); return `Alice ${M.coins(a.applied ? M.AFTER.alice : M.ACCT.alice)} · nonce ${a.applied ? M.AFTER.nonce : M.ACCT.nonce}
${a.replay > 0.9 ? "repetición rechazada" : 'transfer'}`; }
      case 'header': { const h = M.headerAt(t(s, 'header')); return h.hash ? `hash ${M.GENESIS_HASH.slice(0, 16)}…
${M.ZEROS} ceros iniciales` : `${M.FIELDS[h.field][0]}\n${M.FIELDS[h.field][1]} bytes`; }
      case 'blocks': return M.blocksAt(t(s, 'blocks')).edit > 0.5 ? `bloque ${M.EDIT.b + 1} editado
los bloques ${M.EDIT.b + 1}–${M.BLOCKS.length} cambian` : "todos los punteros coinciden";
      case 'mempool': { const m = M.mempoolAt(t(s, 'mempool')); return `en el bloque: ${m.pick} de ${M.BLOCK.inBlock.length}
${m.drop > 0.5 ? `${M.LOSER} dropped` : `${M.POOL.length} waiting`}`; }
    }
    return '';
  },
});
