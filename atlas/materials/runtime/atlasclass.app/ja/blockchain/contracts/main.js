// Chapter 6: smart contracts and scaling, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 6, PAGES, PLATES, equations: false, clock0: 13,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'counter': return `count = ${M.counterAt(t(s, 'counter')).count}`;
      case 'evm': { const r = M.TRACE[M.evmAt(t(s, 'evm')).k]; return `${r.op}\ngas ${r.gas}`; }
      case 'fee': { const n = M.feeAt(t(s, 'fee')).n; return `ブロック ${n}:ベースフィー ${M.BASES[n - 1].toFixed(2)} gwei
送金:${(M.TX_COST(M.BASES[n - 1]) / 1e9).toFixed(6)} ETH`; }
      case 'reenter': { const k = M.reenterAt(t(s, 'reenter')).k; return `呼び出し ${k}
金庫 ${k ? M.DRAIN[k - 1] : M.VAULT} ETH`; }
      case 'token': { const k = M.tokenAt(t(s, 'token')).k; return `送金 ${k} 回
総供給量 ${M.SUPPLY}`; }
      case 'rollup': { const n = Math.floor(M.rollupAt(t(s, 'rollup')).n); return `トランザクション ${n} 件
投稿されたバッチ ${Math.floor(n / M.BATCH)} 個`; }
      case 'channel': { const k = M.channelAt(t(s, 'channel')).k; return `支払い ${k} 回
オンチェーン:2`; }
    }
    return '';
  },
});
