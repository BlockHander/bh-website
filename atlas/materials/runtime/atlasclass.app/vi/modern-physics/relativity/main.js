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
      case 'clock': { const t = M.phase(c, M.LC.run); return `đứng yên: ${M.restTicks(t)} nhịp
ở 0.6c: ${M.moveTicks(t)} nhịp   γ ${M.LC_G.toFixed(2)}`; }
      case 'mm': return `đã quay ${M.mmAngle(c).toFixed(0)}°
kì vọng ${M.mmExpected(M.mmAngle(c)).toFixed(2)}   thấy 0.00`;
      case 'muon': { const t = M.muT(c); return `đồng hồ mặt đất ${(t * 1e6).toFixed(1)} μs   đồng hồ muon ${(t / M.MU_G * 1e6).toFixed(2)} μs
còn lại: ${M.muLeft(t, false)} khi không có, ${M.muLeft(t, true)} khi có giãn nở`; }
      case 'rod': { const b = M.lenBeta(c); return `v ${b.toFixed(2)}c   γ ${M.gamma(b).toFixed(3)}
L ${M.lenL(b).toFixed(1)} m trên ${M.LEN.L0}`; }
      case 'train': { const w = M.phase(c, M.TR.run) - M.TR.strike; return w < 0 ? "trước khi sét đánh" : `sau khi sét đánh ${w.toFixed(1)} s
${w > M.TR_BACK ? "hành khách: đã thấy cả hai tia chớp" : w > M.TR_FRONT ? "hành khách: đã thấy tia chớp phía trước" : "hành khách: chưa thấy tia nào"}`; }
      default: return '';
    }
  },
});
