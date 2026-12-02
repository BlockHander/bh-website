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
      case 'clock': { const t = M.phase(c, M.LC.run); return `정지: 똑딱 ${M.restTicks(t)}번
0.6c: 똑딱 ${M.moveTicks(t)}번   γ ${M.LC_G.toFixed(2)}`; }
      case 'mm': return `${M.mmAngle(c).toFixed(0)}° 회전
기대 무늬 이동 ${M.mmExpected(M.mmAngle(c)).toFixed(2)}   관측 0.00`;
      case 'muon': { const t = M.muT(c); return `지상 시계 ${(t * 1e6).toFixed(1)} μs   뮤온 시계 ${(t / M.MU_G * 1e6).toFixed(2)} μs
남은 수: 시간 지연 없이 ${M.muLeft(t, false)}, 있으면 ${M.muLeft(t, true)}`; }
      case 'rod': { const b = M.lenBeta(c); return `v ${b.toFixed(2)}c   γ ${M.gamma(b).toFixed(3)}
L ${M.lenL(b).toFixed(1)} m / ${M.LEN.L0} m`; }
      case 'train': { const w = M.phase(c, M.TR.run) - M.TR.strike; return w < 0 ? "번개가 치기 전" : `번개가 친 뒤 ${w.toFixed(1)} s
${w > M.TR_BACK ? "승객: 두 섬광 모두 도착" : w > M.TR_FRONT ? "승객: 앞쪽 섬광 도착" : "승객: 아직 없음"}`; }
      default: return '';
    }
  },
});
