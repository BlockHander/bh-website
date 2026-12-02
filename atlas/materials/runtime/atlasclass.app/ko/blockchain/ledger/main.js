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
      case 'ledger': return `노드 ${M.NODES}개, 장부 하나
전파 ${Math.round(100 * M.ledgerAt(t(s, 'ledger')).spread)}%`;
      case 'utxo': return `입력 ${M.coins(M.IN_SUM)} · 출력 ${M.coins(M.OUT_SUM)}
수수료 ${M.coins(M.FEE)}`;
      case 'script': { const k = M.scriptAt(t(s, 'script')).step; return `${M.SCRIPT.length}단계 중 ${k}단계
${k ? M.SCRIPT[k - 1] : 'start'}`; }
      case 'account': { const a = M.accountAt(t(s, 'account')); return `앨리스 ${M.coins(a.applied ? M.AFTER.alice : M.ACCT.alice)} · 논스 ${a.applied ? M.AFTER.nonce : M.ACCT.nonce}
${a.replay > 0.9 ? "재전송 거부됨" : 'transfer'}`; }
      case 'header': { const h = M.headerAt(t(s, 'header')); return h.hash ? `해시 ${M.GENESIS_HASH.slice(0, 16)}…
선행 제로 ${M.ZEROS}개` : `${M.FIELDS[h.field][0]}\n${M.FIELDS[h.field][1]} bytes`; }
      case 'blocks': return M.blocksAt(t(s, 'blocks')).edit > 0.5 ? `블록 ${M.EDIT.b + 1} 수정됨
블록 ${M.EDIT.b + 1}–${M.BLOCKS.length} 변경` : "모든 포인터가 일치한다";
      case 'mempool': { const m = M.mempoolAt(t(s, 'mempool')); return `블록에 포함: ${M.BLOCK.inBlock.length}개 중 ${m.pick}개
${m.drop > 0.5 ? `${M.LOSER} dropped` : `${M.POOL.length} waiting`}`; }
    }
    return '';
  },
});
