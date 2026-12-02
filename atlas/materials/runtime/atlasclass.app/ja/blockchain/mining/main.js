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
      case 'pow': { const p = M.powAt(t(s, 'pow')); return `nonce ${M.TRIES[p.k].nonce}\n${p.k === M.SHOW - 1 ? "目標値より下" : "高すぎる"}`; }
      case 'tries': return `平均 ${n0(Math.round(M.MEAN_TRIES))} 回の試行
期待値 ${n0(M.EXPECT)}`;
      case 'expo': { const x = M.expoAt(t(s, 'expo')).x; return `P(待ち時間 > ${x.toFixed(0)} 分)
= ${(100 * M.pLonger(x)).toFixed(1)}%`; }
      case 'retarget': { const i = Math.min(M.POWER.length - 1, Math.floor(M.retargetAt(t(s, 'retarget')).x)); return `ウィンドウ ${i + 1}:ハッシュパワー ×${M.POWER[i]}
一ブロックあたり ${M.WINDOWS[i].interval.toFixed(1)} 分`; }
      case 'fork': { const f = M.forkAt(t(s, 'fork')); return f.settle > 0.5 ? "A が勝ち、B は無効" : f.split > 0.5 ? "同じ高さに二つのブロック" : "一本のチェーン"; }
      case 'race': { const z = Math.round(M.raceAt(t(s, 'race')).z); return `z = ${z}
q = 0.1:${M.catchUp(0.1, z).toFixed(5)}`; }
      case 'supply': { const e = Math.min(7, Math.floor(M.supplyAt(t(s, 'supply')).era)); return `期間 ${e + 1}:一ブロックあたり ${M.ERAS[e].sub / M.SAT}
上限 ${M.supplyStr}`; }
    }
    return '';
  },
});
