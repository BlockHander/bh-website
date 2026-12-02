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
      case 'pow': { const p = M.powAt(t(s, 'pow')); return `nonce ${M.TRIES[p.k].nonce}\n${p.k === M.SHOW - 1 ? "목표값 아래" : "너무 높음"}`; }
      case 'tries': return `평균 ${n0(Math.round(M.MEAN_TRIES))}번 시도
기대값 ${n0(M.EXPECT)}`;
      case 'expo': { const x = M.expoAt(t(s, 'expo')).x; return `P(대기 > ${x.toFixed(0)}분)
= ${(100 * M.pLonger(x)).toFixed(1)}%`; }
      case 'retarget': { const i = Math.min(M.POWER.length - 1, Math.floor(M.retargetAt(t(s, 'retarget')).x)); return `구간 ${i + 1}: 해시 파워 ×${M.POWER[i]}
블록당 ${M.WINDOWS[i].interval.toFixed(1)}분`; }
      case 'fork': { const f = M.forkAt(t(s, 'fork')); return f.settle > 0.5 ? "A가 이기고, B는 스테일" : f.split > 0.5 ? "같은 높이의 블록 두 개" : "체인 하나"; }
      case 'race': { const z = Math.round(M.raceAt(t(s, 'race')).z); return `z = ${z}
q = 0.1: ${M.catchUp(0.1, z).toFixed(5)}`; }
      case 'supply': { const e = Math.min(7, Math.floor(M.supplyAt(t(s, 'supply')).era)); return `시대 ${e + 1}: 블록당 ${M.ERAS[e].sub / M.SAT}
한도 ${M.supplyStr}`; }
    }
    return '';
  },
});
