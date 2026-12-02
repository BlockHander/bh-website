// Chapter 2: the Big Bang, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still: lines part-shifted, the sheet half stretched, the spectrum mid-cooling, helium just formed
  state: (clock, reduced) => ({ c: reduced ? 4 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'spectra': { const z = M.zAt(c); return `z = ${z.toFixed(3)}   Hα は ${F(M.shifted(M.LINES[0][1], z))} nm
遠ざかる速さ ≈ cz = ${k(z * M.C_KMS)} km/s`; }
      case 'hubble': { const d = M.hubD(c); return `d = ${k(d)} Mpc   v = H₀d = ${k(M.H0 * d)} km/s
1/H₀ = ${F(M.AGE_H)}十億年`; }
      case 'expand': { const a = M.scale(c); return `すべての距離が ${F(a, 2)} 倍
1歩離れていた銀河：${F(a - 1, 2)} 動いた   2歩離れていた銀河：${F(2 * (a - 1), 2)} 動いた`; }
      case 'cmb': { const T = M.tempAt(c), p = M.peakMM(T); return `T = ${T >= 10 ? k(T) : T.toFixed(2)} K   ピーク ${p < 0.01 ? `${F(p * 1000, 2)} μm` : `${F(p, 2)} mm`}
光が自由になってから ${k(M.T_REC / T)} 倍に引き伸ばされた`; }
      case 'abund': return `${M.NP.n} n + ${M.NP.p} p → 1 ⁴He + ${M.NP.p - M.NP.n} ¹H
質量比：H ${Math.round(100 * (1 - M.HE_MASS))}%、He ${Math.round(100 * M.HE_MASS)}%`;
    }
    return '';
  },
});
