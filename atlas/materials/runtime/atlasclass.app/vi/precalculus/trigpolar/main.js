// Chapter 3: trigonometric and polar functions, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { if (!Number.isFinite(x) || Math.abs(x) > 1e4) return 'undefined'; const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => M.stateOf(clock, reduced),
  // two short lines: the corner is narrow
  readout(s, page) {
    switch (page.scene) {
      case 'open': { const th = s.open; return `θ ${f(th)} rad
cos θ ${f(Math.cos(th), 3)}   sin θ ${f(Math.sin(th), 3)}`; }
      case 'per': { const x = s.per; return `x ${f(x)}   g(x) ${f(M.g1(x), 3)}
x + 4 ${f(x + M.PER.P)}   g(x + 4) ${f(M.g1(x + M.PER.P), 3)}`; }
      case 'rad': { const th = s.rad; return `θ ${f(th)} rad = ${f(M.deg(th), 1)}°
cung trên r = ${M.RAD.R}: ${f(M.arc(M.RAD.R, th))}`; }
      case 'val': { const th = s.val; return `θ ${f(th)}   góc tham chiếu ${f(M.refAngle(th))}
cos θ ${f(Math.cos(th), 3)}   sin θ ${f(Math.sin(th), 3)}`; }
      case 'graph': { const x = s.graph; return `x ${f(x)}
sin x ${f(Math.sin(x), 3)}   cos x ${f(Math.cos(x), 3)}`; }
      case 'sinu': { const x = s.sinu; return `x ${f(x)}   y ${f(M.s5(x), 3)}
hệ số góc ${f(M.ds5(x), 3)}`; }
      case 'trans': { const q = M.trans6(s.trans); return `a ${f(q.a)}   b ${f(q.b)}   h ${f(q.c)}   d ${f(q.d)}
chu kì ${f(2 * M.PI / q.b)}`; }
      case 'model': { const t = s.model; return `t ${f(t)} min
h ${f(M.h7(t), 1)} m`; }
      case 'tan': { const th = s.tan; return `θ ${f(th)}
tan θ ${f(Math.tan(th), 3)}`; }
      case 'inv': { const th = s.inv; return `θ ${f(th, 3)}   sin θ ${f(Math.sin(th), 3)}
arcsin ${f(Math.sin(th), 3)} = ${f(Math.asin(Math.sin(th)), 3)}`; }
      case 'eqn': { const k = s.eqn, [a, b] = M.solve10(k); return `k ${f(k, 3)}
sin x = k tại x ${f(a, 3)}, ${f(b, 3)}`; }
      case 'recip': { const x = s.recip; return `x ${f(x)}   cos x ${f(Math.cos(x), 3)}
sec x ${f(M.sec(x), 3)}`; }
      case 'ident': { const x = s.ident, a = Math.sin(x) ** 2, b = Math.cos(x) ** 2; return `sin² ${f(a, 3)} + cos² ${f(b, 3)}
= ${f(a + b, 3)}`; }
      case 'coord': { const th = s.coord, [x, y] = M.toXY(M.POL.R, th); return `(3, ${f(th)}) → (${f(x)}, ${f(y)})\n(−2, ${f(th)}) → (${f(-2 * Math.cos(th))}, ${f(-2 * Math.sin(th))})`; }
      case 'rose': { const th = s.rose, r = M.rRose(th); return `θ ${f(th)}   r ${f(r, 3)}
(${f(r * Math.cos(th))}, ${f(r * Math.sin(th))})`; }
      case 'prate': { const th = s.prate; return `θ ${f(th)}   r ${f(M.rLim(th), 3)}
khoảng cách ${M.away(th) > 0 ? 'increasing' : 'decreasing'}`; }
    }
    return '';
  },
});
