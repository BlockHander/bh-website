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
      case 'clock': { const t = M.phase(c, M.LC.run); return `pegun: ${M.restTicks(t)} detik
pada 0.6c: ${M.moveTicks(t)} detik   γ ${M.LC_G.toFixed(2)}`; }
      case 'mm': return `diputar ${M.mmAngle(c).toFixed(0)}°
dijangka ${M.mmExpected(M.mmAngle(c)).toFixed(2)}   dilihat 0.00`;
      case 'muon': { const t = M.muT(c); return `jam darat ${(t * 1e6).toFixed(1)} μs   jam muon ${(t / M.MU_G * 1e6).toFixed(2)} μs
tinggal: ${M.muLeft(t, false)} tanpa, ${M.muLeft(t, true)} dengan pemanjangan`; }
      case 'rod': { const b = M.lenBeta(c); return `v ${b.toFixed(2)}c   γ ${M.gamma(b).toFixed(3)}
L ${M.lenL(b).toFixed(1)} m daripada ${M.LEN.L0}`; }
      case 'train': { const w = M.phase(c, M.TR.run) - M.TR.strike; return w < 0 ? "sebelum sambaran" : `selepas sambaran ${w.toFixed(1)} s
${w > M.TR_BACK ? "penumpang: kedua-dua kilatan sampai" : w > M.TR_FRONT ? "penumpang: kilatan hadapan sampai" : "penumpang: belum ada"}`; }
      default: return '';
    }
  },
});
