// Chapter 3: waves, sound and physical optics, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : ' ') + Math.abs(x).toFixed(n);

startBook({
  no: 3, PAGES, PLATES,
  lookKeys: [],
  buildWorld,
  // the still moment: the pulse mid-string, the analyzer part-turned, the source moving right, the beats half drawn
  state: (clock, reduced) => ({ c: reduced ? 2.6 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'pulse': return `v = √(F_T/(m/ℓ)) =${f(M.V_STRING)} m/s
弦上的一小段:上下往复,从不沿弦移动`;
      case 'per': return `f${f(M.PER.f)} Hz   T${f(M.PER_T * 1000)} ms
λ = v/f =${f(M.PER_LAM, 2)} m   (慢放绘制)`;
      case 'bnd': return `轻弦${f(M.V_STRING)} m/s   重弦${f(M.V_HEAVY)} m/s
f 不变,λ 改变`;
      case 'pol': return `检偏器在${f(M.polAngle(c), 0)}°
通过的电场${f(100 * M.polPass(c), 0)}%`;
      case 'em': return `c =${f(M.C_LIGHT / 1e8, 2)} × 10⁸ m/s
E ⊥ B ⊥ 传播方向`;
      case 'dop': { const v = M.dopV(c) / M.DOP.v; return `波源速度${f(v, 2)} × 波速
${Math.abs(v) < 0.05 ? "瞬间静止" : v > 0 ? "右侧:音调较高,左侧:音调较低" : "左侧:音调较高,右侧:音调较低"}`; }
      case 'sup': return `${M.BEAT.f1} Hz + ${M.BEAT.f2} Hz   t${f(M.beatT(c), 2)} s
f_beat = |f₁ − f₂| = ${M.BEAT_F} Hz`;
      case 'stand': return `弦 f₃${f(M.standF(3), 0)} Hz   开管 f₁${f(M.OPEN_F(1), 0)} Hz
闭管 f₁${f(M.CLOSED_F(1))} Hz`;
      case 'slit': { const a = M.slitA(c) / M.SLIT.lamD; return `a =${f(a)}λ
第一暗纹:sin θ = λ/a =${f(1 / a, 2)}`; }
      case 'dbl': { const d = M.dblPath(M.dblProbe(c)) / M.DBL.lamD; return `ΔD = d sin θ =${f(d, 2)}λ
${Math.abs(d - Math.round(d)) < 0.12 ? 'bright' : Math.abs(d - Math.round(d)) > 0.38 ? 'dark' : 'between'}`; }
      case 'film': { const t = M.filmT(c); return `t${f(t, 0)} nm   2nt${f(2 * M.FILM.n * t, 0)} nm
λ = ${M.FILM.lam} nm:${M.filmAmp(t) > 0.8 ? 'bright' : M.filmAmp(t) < 0.25 ? 'dark' : 'dim'}`; }
      default: return '';
    }
  },
});
