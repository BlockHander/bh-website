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
      case 'clock': { const t = M.phase(c, M.LC.run); return `at rest: ${M.restTicks(t)} ticks\nat 0.6c: ${M.moveTicks(t)} ticks   γ ${M.LC_G.toFixed(2)}`; }
      case 'mm': return `turned ${M.mmAngle(c).toFixed(0)}°\nexpected ${M.mmExpected(M.mmAngle(c)).toFixed(2)}   seen 0.00`;
      case 'muon': { const t = M.muT(c); return `ground clock ${(t * 1e6).toFixed(1)} μs   muon clock ${(t / M.MU_G * 1e6).toFixed(2)} μs\nleft: ${M.muLeft(t, false)} without, ${M.muLeft(t, true)} with dilation`; }
      case 'rod': { const b = M.lenBeta(c); return `v ${b.toFixed(2)}c   γ ${M.gamma(b).toFixed(3)}\nL ${M.lenL(b).toFixed(1)} m of ${M.LEN.L0}`; }
      case 'train': { const w = M.phase(c, M.TR.run) - M.TR.strike; return w < 0 ? 'before the strikes' : `after the strikes ${w.toFixed(1)} s\n${w > M.TR_BACK ? 'passenger: both flashes in' : w > M.TR_FRONT ? 'passenger: front flash in' : 'passenger: none yet'}`; }
      default: return '';
    }
  },
});
