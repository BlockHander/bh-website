// Chapter 3: functions of several variables and partial derivatives, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);

// every scene's state at this moment; each runs its own loop, closing on itself
export function stateOf(clock, reduced) {
  const sw = k => reduced ? 0.35 : M.sweep(clock, M.RUNS[k]), lp = k => reduced ? 0.15 : M.loop(clock, M.RUNS[k]);
  const a = 2 * Math.PI * lp('tplane'), r = 0.15 + 0.85 * sw('tplane');
  return {
    graph: lp('graph'),
    level: 0.25 + 2.65 * sw('level'),
    limit: 2 - 1.85 * sw('limit'),
    partial: reduced ? M.X0 : -1.8 + 3.6 * sw('partial'),
    tplane: [M.X0 + r * Math.cos(a), M.Y0 + r * Math.sin(a)],
    chain: reduced ? M.TC : 2 * Math.PI * lp('chain'),
  };
}

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: stateOf,
  readout(s, page) {
    switch (page.scene) {
      case 'level': return `nivel c ${f(s.level)}
x²/4 + y²/2 − xy/4 = ${f(3 - s.level)}`;
      case 'limit': return `r ${f(s.limit)}
las alturas se mantienen en sen 2θ`;
      case 'partial': return `y 1   x ${f(s.partial)}
∂f/∂x ${f(M.FX(s.partial, M.Y0))}`;
      case 'tplane': { const [x, y] = s.tplane; return `(${f(x)}, ${f(y)})   f ${f(M.F(x, y), 3)}
L ${f(M.L(x, y), 3)}   diferencia ${f(M.L(x, y) - M.F(x, y), 3)}`; }
      case 'chain': { const t = s.chain; return `t ${f(t)}   z ${f(M.PZ(t))}
dz/dt ${f(M.dzdt(t))}`; }
    }
    const u = s.graph, x = 1.6 * Math.sin(2 * Math.PI * u), y = 1.4 * Math.sin(4 * Math.PI * u);
    return `(x, y) (${f(x)}, ${f(y)})
f(x, y) ${f(M.F(x, y))}`;
  },
});
