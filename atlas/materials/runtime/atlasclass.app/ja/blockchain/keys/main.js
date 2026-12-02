// Chapter 2: keys and signatures, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 11,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pair': { const p = M.pairAt(t(s, 'pair')); return p.check > 0.9 ? "署名は有効" : p.sign > 0.5 ? "署名を送信" : 'signing'; }
      case 'real': { const r = M.realAt(t(s, 'real')); return `Q = (${r.Q[0].toFixed(2)}, ${r.Q[1].toFixed(2)})
P + Q = (${r.sum[0].toFixed(2)}, ${r.sum[1].toFixed(2)})`; }
      case 'field': { const k = M.fieldAt(t(s, 'field')).k; return `${k}·G = ${M.ptText(M.MULTS[k])}
Q = ${M.PRIV}·G = ${M.ptText(M.PUB)}`; }
      case 'ecdsa': return `(r, s) = (${M.SIG.r}, ${M.SIG.s})
${M.ecdsaAt(t(s, 'ecdsa')).lines >= M.ECDSA_LINES.length ? 'verified' : 'working'}`;
      case 'reuse': return `同じ r = ${M.SIG.r}
${M.reuseAt(t(s, 'reuse')).lines >= M.REUSE_LINES.length ? `d = ${M.D_REC} を復元` : 'solving'}`;
      case 'addr': { const i = Math.round(M.addrAt(t(s, 'addr')).step); return `${M.BTC_STEPS[i][0]}\n${M.BTC_STEPS[i][1]} ${i === M.BTC_STEPS.length - 1 ? 'characters' : 'bytes'}`; }
      case 'seed': return `${M.WORDS} 語中 ${M.seedAt(t(s, 'seed')).words} 語
${M.ENT} + ${M.CS} ビット`;
    }
    return '';
  },
});
