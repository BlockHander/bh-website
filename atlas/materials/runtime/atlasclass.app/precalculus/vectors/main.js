// Chapter 4: parameters, vectors and matrices, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const pt = (x, y, n = 2) => `(${f(x, n)}, ${f(y, n)})`, vc = ([x, y], n = 2) => `⟨${f(x, n)}, ${f(y, n)}⟩`;
const row = (A, i) => `${f(A[i][0])} ${f(A[i][1])}`;
const TAU = 2 * Math.PI;

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // one clock; each scene takes its own fraction of its own run (model.js phase), or its chosen still when reduced
  state: (clock, reduced) => ({ c: clock, reduced }),
  // two short lines: the corner is narrow
  readout(s, page) {
    const u = M.phase(page.scene, s);
    switch (page.scene) {
      case 'open': { const t = TAU * u, [a, b] = M.odir(t); return `t ${f(t)}   ${pt(M.ox(t), M.oy(t))}\nheading ${vc([a, b], 1)}`; }
      case 'param': { const t = M.PT0 + (M.PT1 - M.PT0) * M.head(u); return `t ${f(t)}\nx ${f(M.px(t))}   y ${f(M.py(t))}`; }
      case 'motion': { const t = 4 * M.head(u); return `t ${f(t)}   ${pt(M.mx(t), M.my(t))}\nmoving ${M.goesX(t)}, ${M.goesY(t)}`; }
      case 'rates': { const a = M.slide3(u), b = a + M.R_DT, dx = M.avg(M.mx, a, b), dy = M.avg(M.my, a, b); return `[${f(a)}, ${f(b)}]   Δx/Δt ${f(dx)}   Δy/Δt ${f(dy)}\nΔy/Δx ${Math.abs(dx) < 1e-3 ? 'undefined' : f(dy / dx)}`; }
      case 'circ': { const t = TAU * u, ts = M.smooth(0.04, 0.92, u); return `circle  t ${f(t)}   ${pt(M.cx(t), M.cy(t))}\nsegment t ${f(ts)}   ${pt(M.sx(ts), M.sy(ts))}`; }
      case 'impl': { const a = M.impA(u); return `x = ${f(a)}\ny ${f(M.yUp(a))} or ${f(M.yDn(a))}`; }
      case 'conic': { const t = TAU * u, p = [M.ex(t), M.ey(t)], d1 = M.dist(p, [-M.ELL_C, 0]), d2 = M.dist(p, [M.ELL_C, 0]); return `ellipse  d₁ ${f(d1)}   d₂ ${f(d2)}\nd₁ + d₂ = ${f(d1 + d2)}`; }
      case 'eparam': { const t = TAU * u; return `t ${f(t)}\nx = 3 cos t ${f(M.ex(t))}   y = 2 sin t ${f(M.ey(t))}`; }
      case 'vec': return `u ${vc(M.VU, 0)}   v ${vc(M.VV, 0)}\nu + v ${vc(M.VW, 0)}   |u + v| ${M.len(M.VW)}`;
      case 'vfun': { const t = M.slide9(u), p = M.vp(t), q = M.vp(t + M.V_DT); return `t ${f(t)}   p ${vc(p)}\np(t + 1) − p(t) ${vc([q[0] - p[0], q[1] - p[1]])}`; }
      case 'mat': { const A = M.sheared(M.shear(u)); return `[${row(A, 0)}]\n[${row(A, 1)}]   det ${f(M.det(A))}`; }
      case 'inv': { const A = M.lerpM(M.I2, M.MA, M.invU(u)); return `[${row(A, 0)}]\n[${row(A, 1)}]   det ${f(M.det(A))}`; }
      case 'lin': { const d = M.rotDeg(u), A = M.rot(d); return `θ ${f(d, 1)}°   [${row(A, 0)}]\n${vc(M.LP, 0)} → ${vc(M.app(A, M.LP))}`; }
      case 'comp': { const A = M.compM(u); return `${M.compStage(u)}\n${vc(M.CP, 0)} → ${vc(M.app(A, M.CP))}`; }
      case 'markov': { const d = M.nightOf(u), [a, b] = M.stateN(d); return `night ${d}   A ${f(a, 1)}   B ${f(b, 1)}\nsteady ${vc(M.STEADY, 0)}`; }
    }
    return '';
  },
});
