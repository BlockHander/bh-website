// Chapter 7: equilibrium, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 3) => (x < -5e-4 ? '−' : ' ') + Math.abs(x).toFixed(n);
const dir = (q, K) => Math.abs(q / K - 1) < 0.01 ? "Q = K" : q < K ? "Q < K, directa" : "Q > K, sentido inverso";

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 14 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'box': { const t = M.boxT(c), [a, b] = M.abConc(M.AB.total, 0, t), nb = M.countB(t);
        return `t ${f(t, 1)} s   en la caja: ${M.AB.N - nb} A, ${nb} B
[A] ${f(a)} M   [B] ${f(b)} M
directa ${f(M.rateF(a))}   inversa ${f(M.rateR(b))} M/s`; }
      case 'dir': case 'q': { const t = M.dirT(c), r = M.DIR.starts.map(s => M.abConc(...s, t));
        return page.scene === 'dir'
          ? `t ${f(t, 1)} s
experimento 1: directa ${f(M.rateF(r[0][0]))}   inversa ${f(M.rateR(r[0][1]))} M/s
experimento 2: directa ${f(M.rateF(r[1][0]))}   inversa ${f(M.rateR(r[1][1]))} M/s`
          : `t ${f(t, 1)} s   K = ${M.K_AB}
experimento 1: Q ${f(M.Qab(r[0]))}   ${dir(M.Qab(r[0]), M.K_AB)}
experimento 2: Q ${f(M.Qab(r[1]))}   ${dir(M.Qab(r[1]), M.K_AB)}`; }
      case 'hi': { const t = M.hiT(c), q = M.HI_RUNS.map(fn => { const y = fn(t); return y[0] * y[1] > 1e-9 ? f(M.kFrom(y), 1) : ' ∞'; });
        return `t ${f(t, 1)} s   Kc = ${M.HI.K}
Qc: exp. 1 ${q[0]}   exp. 2 ${q[1]}   exp. 3 ${q[2]}`; }
      case 'ice': { const t = M.hiT(c), y = M.HI_RUNS[0](t), x = M.HI.exps[0][0] - y[0];
        return `t ${f(t, 1)} s   x hasta ahora ${f(x, 4)} M
[H₂] = [I₂] ${f(y[0], 4)}   [HI] ${f(y[2], 4)} M`; }
      case 'mag': return M.MAG.Ks.map((K, k) => `K = ${['9  ', '1  ', '1/9'][k]}  ${M.magB(K)} B : ${M.MAG.N - M.magB(K)} A`).join('\n');
      case 'props': { const ph = M.propPhase(c);
        return [`suma (1) y (2):  K = K₁K₂ = ${+M.K_SUM.toPrecision(2)}`, `invierte (1):  K = 1/K₁ = ${+M.K_REV.toPrecision(2)}`, `duplica (1):  K = K₁² = ${+M.K_POW.toPrecision(2)}`][ph]; }
      case 'part': return `Q = [AB]²/([A₂][B₂])
inicio 0   equilibrio ${M.K_PART}   otro ${M.qPart(M.PART.boxes[2])}`;
      case 'stress': case 'qk': { const t = M.noT(c), [n, d, K] = M.noAt(t), q = M.Qno(n, d);
        return page.scene === 'stress'
          ? `t ${f(t, 1)} s
[N₂O₄] ${f(n)} M   [NO₂] ${f(d)} M`
          : `t ${f(t, 1)} s   Q ${f(q)}   K ${f(K, 2)}
${dir(q, K)}`; }
      case 'sat': return `Kps = [Ag⁺][Cl⁻] = ${(M.KSP.AgCl * 1e10).toFixed(1)} × 10⁻¹⁰
solubilidad s = √Kps = ${(M.S_AGCL * 1e5).toFixed(2)} × 10⁻⁵ M`;
      case 'common': return `en agua  s = ${(M.S_AGCL * 1e5).toFixed(2)} × 10⁻⁵ M
en NaCl 0.10 M  s = ${(M.S_COMMON * 1e9).toFixed(1)} × 10⁻⁹ M`;
    }
    return '';
  },
});
