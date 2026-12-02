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
      case 'eye': { const V = M.eyeV(t(s, 'eye')), so = M.eyeS(V); return `物体 ${Number.isFinite(so) && so < 1e4 ? `${so.toFixed(0)} cm` : "很远"}
眼睛的光焦度 ${(M.P_RELAXED + V).toFixed(1)} D`; }
      case 'magnifier': { const so = M.magSo(t(s, 'magnifier')), si = M.imageAt(M.MAG.f, so), inf = Math.abs(si) > 1e4; return `s_o ${so.toFixed(2)} cm   s_i ${inf ? '∞' : `${f(si)} cm`}
角放大率 ${(M.NEAR / M.MAG.f + (inf ? 0 : M.NEAR / Math.abs(si))).toFixed(2)}×`; }
      case 'microscope': return `物镜 ${f(M.MIC_MO, 0)}×   目镜 ${M.MIC_ME}×
总计 ${f(M.MIC_M, 0)}×`;
      case 'telescope': { const a = M.telA(t(s, 'telescope')); return `恒星 ${f(a, 2)}°   出射 ${f(-M.telOut(a), 2)}°
M = −f_o/f_e = ${f(M.TEL_M, 0)}`; }
      case 'aperture': { const D = M.apD(t(s, 'aperture')), N = M.fNumber(D); return `D ${D.toFixed(2)} cm   f/${N.toFixed(1)}
进光量是 f/${M.fNumber(M.AP.lo).toFixed(1)} 的 ${(M.lightRatio(N, M.fNumber(M.AP.lo))).toFixed(2)} 倍`; }
    }
    return '';
  },
});
