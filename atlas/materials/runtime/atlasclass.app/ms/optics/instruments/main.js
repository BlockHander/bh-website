// Chapter 4 of Optics: optical instruments, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'eye': { const V = M.eyeV(t(s, 'eye')), so = M.eyeS(V); return `objek ${Number.isFinite(so) && so < 1e4 ? `${so.toFixed(0)} cm` : "jauh"}
kuasa mata ${(M.P_RELAXED + V).toFixed(1)} D`; }
      case 'magnifier': { const so = M.magSo(t(s, 'magnifier')), si = M.imageAt(M.MAG.f, so), inf = Math.abs(si) > 1e4; return `s_o ${so.toFixed(2)} cm   s_i ${inf ? '∞' : `${f(si)} cm`}
pembesaran sudut ${(M.NEAR / M.MAG.f + (inf ? 0 : M.NEAR / Math.abs(si))).toFixed(2)}×`; }
      case 'microscope': return `kanta objek ${f(M.MIC_MO, 0)}×   kanta mata ${M.MIC_ME}×
jumlah ${f(M.MIC_M, 0)}×`;
      case 'telescope': { const a = M.telA(t(s, 'telescope')); return `bintang ${f(a, 2)}°   keluar ${f(-M.telOut(a), 2)}°
M = −f_o/f_e = ${f(M.TEL_M, 0)}`; }
      case 'aperture': { const D = M.apD(t(s, 'aperture')), N = M.fNumber(D); return `D ${D.toFixed(2)} cm   f/${N.toFixed(1)}
cahaya ×${(M.lightRatio(N, M.fNumber(M.AP.lo))).toFixed(2)} daripada f/${M.fNumber(M.AP.lo).toFixed(1)}`; }
    }
    return '';
  },
});
