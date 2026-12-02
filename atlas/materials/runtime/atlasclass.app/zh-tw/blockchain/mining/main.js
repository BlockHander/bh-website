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
      case 'pow': { const p = M.powAt(t(s, 'pow')); return `nonce ${M.TRIES[p.k].nonce}\n${p.k === M.SHOW - 1 ? "低於目標值" : "太高"}`; }
      case 'tries': return `平均 ${n0(Math.round(M.MEAN_TRIES))} 次嘗試
預期 ${n0(M.EXPECT)}`;
      case 'expo': { const x = M.expoAt(t(s, 'expo')).x; return `P(等待 > ${x.toFixed(0)} 分鐘)
= ${(100 * M.pLonger(x)).toFixed(1)}%`; }
      case 'retarget': { const i = Math.min(M.POWER.length - 1, Math.floor(M.retargetAt(t(s, 'retarget')).x)); return `第 ${i + 1} 個區間：算力 ×${M.POWER[i]}
每個區塊 ${M.WINDOWS[i].interval.toFixed(1)} 分鐘`; }
      case 'fork': { const f = M.forkAt(t(s, 'fork')); return f.settle > 0.5 ? "A 勝出；B 成為過時區塊" : f.split > 0.5 ? "同一高度的兩個區塊" : "一條鏈"; }
      case 'race': { const z = Math.round(M.raceAt(t(s, 'race')).z); return `z = ${z}
q = 0.1：${M.catchUp(0.1, z).toFixed(5)}`; }
      case 'supply': { const e = Math.min(7, Math.floor(M.supplyAt(t(s, 'supply')).era)); return `第 ${e + 1} 個時期：每個區塊 ${M.ERAS[e].sub / M.SAT}
上限 ${M.supplyStr}`; }
    }
    return '';
  },
});
