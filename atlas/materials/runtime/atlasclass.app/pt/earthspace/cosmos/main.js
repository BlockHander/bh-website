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
      case 'spectra': { const z = M.zAt(c); return `z = ${z.toFixed(3)}   Hα em ${F(M.shifted(M.LINES[0][1], z))} nm
velocidade de afastamento ≈ cz = ${k(z * M.C_KMS)} km/s`; }
      case 'hubble': { const d = M.hubD(c); return `d = ${k(d)} Mpc   v = H₀d = ${k(M.H0 * d)} km/s
1/H₀ = ${F(M.AGE_H)} bilhões de anos`; }
      case 'expand': { const a = M.scale(c); return `toda distância × ${F(a, 2)}
um passo de distância: moveu-se ${F(a - 1, 2)}   dois passos: moveu-se ${F(2 * (a - 1), 2)}`; }
      case 'cmb': { const T = M.tempAt(c), p = M.peakMM(T); return `T = ${T >= 10 ? k(T) : T.toFixed(2)} K   pico ${p < 0.01 ? `${F(p * 1000, 2)} μm` : `${F(p, 2)} mm`}
esticada ×${k(M.T_REC / T)} desde que a luz ficou livre`; }
      case 'abund': return `${M.NP.n} n + ${M.NP.p} p → 1 ⁴He + ${M.NP.p - M.NP.n} ¹H
em massa: ${Math.round(100 * (1 - M.HE_MASS))}% H, ${Math.round(100 * M.HE_MASS)}% He`;
    }
    return '';
  },
});
