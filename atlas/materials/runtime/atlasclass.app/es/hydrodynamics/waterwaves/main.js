// Chapter 2: water waves, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 2.5,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const W = M.SWELL;
    switch (page.scene) {
      case 'orbits': return `λ ${f(W.L, 0)} m   c ${f(W.c, 1)} m/s
rapidez de la partícula ${f(W.u)} m/s`;
      case 'anatomy': return `H ${W.H} m   λ ${f(W.L, 0)} m   T ${W.T} s
c = λ/T = ${f(W.c, 1)} m/s`;
      case 'disp': { const L = M.dispL(M.T(s, 'disp')); return `λ ${f(L, 0)} m   h ${M.DISP_H} m
c ${f(M.cOfLambda(L, M.DISP_H))} m/s`; }
      case 'shallow': return `c ${f(M.SHALLOW.c)} m/s
√(gh) ${f(M.SHALLOW.cs)} m/s`;
      case 'group': return `crestas ${f(M.GROUP.c)} m/s
envolvente ${f(M.GROUP.cg)} m/s`;
      case 'shoal': return `rompe con h ${f(M.SHOAL.hb)} m
H ${f(M.SHOAL.Hb)} m`;
    }
    return '';
  },
});
