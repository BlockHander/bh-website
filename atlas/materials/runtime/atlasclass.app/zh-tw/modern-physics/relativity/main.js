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
      case 'clock': { const t = M.phase(c, M.LC.run); return `靜止:${M.restTicks(t)} 次滴答
在 0.6c:${M.moveTicks(t)} 次滴答   γ ${M.LC_G.toFixed(2)}`; }
      case 'mm': return `轉了 ${M.mmAngle(c).toFixed(0)}°
預期 ${M.mmExpected(M.mmAngle(c)).toFixed(2)}   實測 0.00`;
      case 'muon': { const t = M.muT(c); return `地面時鐘 ${(t * 1e6).toFixed(1)} μs   緲子時鐘 ${(t / M.MU_G * 1e6).toFixed(2)} μs
剩下:無膨脹 ${M.muLeft(t, false)},有膨脹 ${M.muLeft(t, true)}`; }
      case 'rod': { const b = M.lenBeta(c); return `v ${b.toFixed(2)}c   γ ${M.gamma(b).toFixed(3)}
L ${M.lenL(b).toFixed(1)} m(原長 ${M.LEN.L0} m)`; }
      case 'train': { const w = M.phase(c, M.TR.run) - M.TR.strike; return w < 0 ? "雷擊之前" : `雷擊之後 ${w.toFixed(1)} s
${w > M.TR_BACK ? "乘客:兩道閃光都已收到" : w > M.TR_FRONT ? "乘客:已收到前方的閃光" : "乘客:都還沒收到"}`; }
      default: return '';
    }
  },
});
