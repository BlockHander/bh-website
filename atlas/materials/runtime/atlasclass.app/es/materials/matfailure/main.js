// Chapter 4 of Materials Science: strengthening and failure, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const r0 = x => x.toFixed(0);

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 7,
  lookKeys: ['angles'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'crack': return `σ_m = 2σ₀√(a/ρ_t)
K_t = ${r0(M.KT)} para a = ${M.GRIF.a} mm, ρ_t = ${M.GRIF.rho * 1000} µm`;
      case 'slip': return `τ_R = σ cos φ cos λ = ${M.TAU_R.toFixed(1)} MPa
φ = ${r0(M.PHI)}°, λ = ${M.LAM.toFixed(1)}°`;
      case 'hp': { const x = M.hpDinv(M.U(s, 'hp')); return `d = ${r0(1e6 / x ** 2)} µm
σ_y = ${r0(M.HP.s0 + M.HP.ky * x)} MPa`; }
      case 'cold': return `%CW = (A₀ − A_d)/A₀ × 100
ejemplo de la varilla: ${M.CW_PCT.toFixed(1)}%`;
      case 'anneal': { const a = M.annealAt(M.U(s, 'anneal')); return a.grow > 0.05 ? "crecimiento de grano" : a.recrys > 0.98 ? 'recrystallized' : a.recrys > 0.02 ? 'recrystallizing' : 'cold-worked'; }
      case 'kic': { const a = M.kicA(M.U(s, 'kic')); return `a = ${(a * 1000).toFixed(1)} mm   σ_c = ${r0(M.sigmaC(M.KX.Kic, M.KX.Y, a))} MPa
a_c = ${(M.KX_A * 1000).toFixed(1)} mm a ${r0(M.KX.s)} MPa`; }
      case 'charpy': { const tc = M.sweep(M.U(s, 'charpy'), -90, 90); return `T = ${r0(tc)} °C   ${r0(M.dbtt(tc))} J
ruptura de ejemplo: ${r0(M.CH_E)} J`; }
      case 'fatigue': return `σ_m ${M.FAT.sm}   σ_a ${M.FAT.sa} MPa   R ${M.FAT.R.toFixed(1)}
Al a 10⁸ ciclos: ${r0(M.AL_S)} MPa`;
      case 'creep': { const t = M.creepT(M.U(s, 'creep')); return `t = ${r0(t)} h   ε = ${M.creepE(t).toFixed(3)}
ruptura a las ${r0(M.CREEP_TF)} h`; }
    }
    return '';
  },
});
