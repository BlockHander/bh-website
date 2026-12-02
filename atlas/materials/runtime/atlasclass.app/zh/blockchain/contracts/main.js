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
      case 'fee': { const n = M.feeAt(t(s, 'fee')).n; return `区块 ${n}:基础费用 ${M.BASES[n - 1].toFixed(2)} gwei
转账:${(M.TX_COST(M.BASES[n - 1]) / 1e9).toFixed(6)} ETH`; }
      case 'reenter': { const k = M.reenterAt(t(s, 'reenter')).k; return `调用 ${k} 次
金库 ${k ? M.DRAIN[k - 1] : M.VAULT} ETH`; }
      case 'token': { const k = M.tokenAt(t(s, 'token')).k; return `${k} 次转账
总供应量 ${M.SUPPLY}`; }
      case 'rollup': { const n = Math.floor(M.rollupAt(t(s, 'rollup')).n); return `${n} 笔交易
已发布 ${Math.floor(n / M.BATCH)} 个批次`; }
      case 'channel': { const k = M.channelAt(t(s, 'channel')).k; return `${k} 笔支付
链上:2`; }
    }
    return '';
  },
});
