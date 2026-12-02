// Chapter 1 of Modern Physics: time and length, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the moving clock partway across with its zigzag drawn, muons partway down, the train's flashes out
  state: (clock, reduced) => ({ c: reduced ? 6.0 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'clock': { const t = M.phase(c, M.LC.run); return `静止：${M.restTicks(t)} 回
0.6c：${M.moveTicks(t)} 回   γ ${M.LC_G.toFixed(2)}`; }
      case 'mm': return `${M.mmAngle(c).toFixed(0)}° 回転
期待値 ${M.mmExpected(M.mmAngle(c)).toFixed(2)}   観測 0.00`;
      case 'muon': { const t = M.muT(c); return `地上の時計 ${(t * 1e6).toFixed(1)} μs   ミュー粒子の時計 ${(t / M.MU_G * 1e6).toFixed(2)} μs
残り：時間の遅れなし ${M.muLeft(t, false)}、あり ${M.muLeft(t, true)}`; }
      case 'rod': { const b = M.lenBeta(c); return `v ${b.toFixed(2)}c   γ ${M.gamma(b).toFixed(3)}
L ${M.lenL(b).toFixed(1)} m (全長 ${M.LEN.L0} m)`; }
      case 'train': { const w = M.phase(c, M.TR.run) - M.TR.strike; return w < 0 ? "落雷の前" : `落雷の ${w.toFixed(1)} s 後
${w > M.TR_BACK ? "乗客：両方の閃光が到着" : w > M.TR_FRONT ? "乗客：先頭の閃光が到着" : "乗客：まだ何も届いていない"}`; }
      default: return '';
    }
  },
});
