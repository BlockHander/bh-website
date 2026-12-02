// Chapter 4: proof of work, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const n0 = v => v.toLocaleString('en-US');

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 13,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pow': { const p = M.powAt(t(s, 'pow')); return `nonce ${M.TRIES[p.k].nonce}\n${p.k === M.SHOW - 1 ? "低于目标值" : "太高"}`; }
      case 'tries': return `平均 ${n0(Math.round(M.MEAN_TRIES))} 次尝试
期望 ${n0(M.EXPECT)}`;
      case 'expo': { const x = M.expoAt(t(s, 'expo')).x; return `P(等待 > ${x.toFixed(0)} 分钟)
= ${(100 * M.pLonger(x)).toFixed(1)}%`; }
      case 'retarget': { const i = Math.min(M.POWER.length - 1, Math.floor(M.retargetAt(t(s, 'retarget')).x)); return `窗口 ${i + 1}:算力 ×${M.POWER[i]}
每个区块 ${M.WINDOWS[i].interval.toFixed(1)} 分钟`; }
      case 'fork': { const f = M.forkAt(t(s, 'fork')); return f.settle > 0.5 ? "A 获胜;B 过期" : f.split > 0.5 ? "同一高度的两个区块" : "一条链"; }
      case 'race': { const z = Math.round(M.raceAt(t(s, 'race')).z); return `z = ${z}
q = 0.1:${M.catchUp(0.1, z).toFixed(5)}`; }
      case 'supply': { const e = Math.min(7, Math.floor(M.supplyAt(t(s, 'supply')).era)); return `时期 ${e + 1}:每个区块 ${M.ERAS[e].sub / M.SAT}
上限 ${M.supplyStr}`; }
    }
    return '';
  },
});
