// Chapter 4: forced oscillations, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 8,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'res': { const t = M.grow(c, M.RES_T); return `t ${f(t, 1)}   y ${f(M.res(t))}   envolvente ±${f(t / 2)}`; }
      case 'undet': { const [a, b] = M.undC(c), g = M.undet(a, b); return `c₁ ${f(a)}  c₂ ${f(b)}   y(5) ${f(g(5), 3)}   Y(5) 5`; }
      case 'varpar': { const t = M.vpT(c); return `t ${f(t)}   Y ${f(M.Yv(t), 3)}   sec t ${f(1 / Math.cos(t))}`; }
      case 'beats': { const t = M.grow(c, 63); return `t ${f(t, 1)}   y ${f(M.beats(t))}   envolvente ±${f(Math.abs(M.beatEnv(t)))}`; }
      case 'steady': { const w = M.steadyW(c); return `ω ${f(w)}   A ${f(M.amp(w), 3)}   φ ${f(M.phase(w), 3)} rad`; }
    }
    return '';
  },
});
