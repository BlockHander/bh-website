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
      case 'fee': { const n = M.feeAt(t(s, 'fee')).n; return `bloque ${n}: tarifa base ${M.BASES[n - 1].toFixed(2)} gwei
transferencia: ${(M.TX_COST(M.BASES[n - 1]) / 1e9).toFixed(6)} ETH`; }
      case 'reenter': { const k = M.reenterAt(t(s, 'reenter')).k; return `llamadas ${k}
bóveda ${k ? M.DRAIN[k - 1] : M.VAULT} ETH`; }
      case 'token': { const k = M.tokenAt(t(s, 'token')).k; return `${k} transferencias
suministro ${M.SUPPLY}`; }
      case 'rollup': { const n = Math.floor(M.rollupAt(t(s, 'rollup')).n); return `${n} transacciones
${Math.floor(n / M.BATCH)} lotes publicados`; }
      case 'channel': { const k = M.channelAt(t(s, 'channel')).k; return `${k} pagos
en la cadena: 2`; }
    }
    return '';
  },
});
