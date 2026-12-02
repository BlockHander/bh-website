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
      case 'clock': { const t = M.phase(c, M.LC.run); return `विरामावस्था में: ${M.restTicks(t)} टिक
0.6c पर: ${M.moveTicks(t)} टिक   γ ${M.LC_G.toFixed(2)}`; }
      case 'mm': return `${M.mmAngle(c).toFixed(0)}° घुमाया
अपेक्षित ${M.mmExpected(M.mmAngle(c)).toFixed(2)}   देखा 0.00`;
      case 'muon': { const t = M.muT(c); return `ज़मीनी घड़ी ${(t * 1e6).toFixed(1)} μs   म्यूऑन घड़ी ${(t / M.MU_G * 1e6).toFixed(2)} μs
बचे: समय विस्तार के बिना ${M.muLeft(t, false)}, उसके साथ ${M.muLeft(t, true)}`; }
      case 'rod': { const b = M.lenBeta(c); return `v ${b.toFixed(2)}c   γ ${M.gamma(b).toFixed(3)}
L ${M.lenL(b).toFixed(1)} m, ${M.LEN.L0} में से`; }
      case 'train': { const w = M.phase(c, M.TR.run) - M.TR.strike; return w < 0 ? "बिजली गिरने से पहले" : `बिजली गिरने के ${w.toFixed(1)} s बाद
${w > M.TR_BACK ? "यात्री: दोनों चमकें पहुँचीं" : w > M.TR_FRONT ? "यात्री: सामने की चमक पहुँची" : "यात्री: अभी कोई नहीं"}`; }
      default: return '';
    }
  },
});
