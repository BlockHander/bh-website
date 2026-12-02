// Chapter 2: derivatives, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 3) => (x < -5e-4 ? '−' : ' ') + Math.abs(x).toFixed(n);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 1.7 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'pair': { const x = M.pairX(c); return `x ${f(x)}   f(x) ${f(M.g(x))}
pendiente f′(x) ${f(M.dg(x))}`; }
      case 'sec': { const h = M.secH(c); return `h ${f(h)} s   pendiente de la secante ${f(M.secSlope(h))} m/s
pendiente de la tangente en t = 1:  2.000 m/s`; }
      case 'cool': { const h = M.coolH(c); return `h ${f(h, 2)} min   cociente simétrico ${f(M.symDiff(M.T, M.COOL.at, h))}
estimación con la tabla ${f(M.ESTIMATE, 2)}   T′(7) ${f(M.dT(M.COOL.at))} °C/min`; }
      case 'diff': { const h = M.diffH(c), s = k => { const F = M.FAILS.find(x => x.key === k).f, q = v => Math.abs(v) > 99 ? (v < 0 ? '−' : ' ') + '>99' : f(v, 2); return `${q(M.leftSlope(F, h))} | ${q(M.rightSlope(F, h))}`; };
        return `h ${f(h)}   pendientes de la secante izquierda | derecha
esquina ${s('corner')}   cúspide ${s('cusp')}
vertical ${s('vert')}   salto ${s('jump')}`; }
      case 'cube': { const dx = M.cubeDx(c); return `x 2   Δx ${f(dx)}
ΔV/Δx ${f(M.cubeRate(dx))}   3x² ${M.cubeSlope}`; }
      case 'sum': { const x = M.sumX(c); return `x ${f(x, 2)}   u′ ${f(M.du(x), 2)}   v′ ${f(M.dv(x), 2)}
(u + v)′ ${f(M.du(x) + M.dv(x), 2)}`; }
      case 'trig': { const x = M.sinX(c), a = M.expA(c); return `x ${f(x, 2)}   pendiente de sen ${f(Math.cos(x))} = cos x
eˣ ${f(Math.exp(a))}   pendiente ${f(Math.exp(a))}`; }
      case 'prod': { const dx = M.prodDx(c); return `Δx ${f(dx)}   ΔA/Δx ${f(M.prodRate(dx))}
f′g + fg′ = ${M.PROD_RATE}`; }
      case 'quot': { const x = M.quotX(c); return `x ${f(x, 2)}   q ${f(M.q(x))}
pendiente q′ ${f(M.dq(x))}`; }
      case 'tan': { const x = M.tanX(c); return `x ${f(x, 2)}   tan x ${f(Math.tan(x))}
pendiente sec² x ${f(M.sec2(x))}`; }
    }
    return '';
  },
});
