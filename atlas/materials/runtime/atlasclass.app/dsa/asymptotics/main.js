// Chapter 1: analyzing algorithms, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, ORDER } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (+x.toFixed(n)).toLocaleString('en-US');
startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['p'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  // the films' own lines for this step (model.js); the graph scenes read their sweeping n
  readout(s, page) {
    if (page.scene === 'growth') { const n = M.growthN(s); return `n = ${f(n)}\nn² = ${f(n * n, 0)}   2ⁿ = ${f(2 ** n, 0)}`; }
    if (page.scene === 'bigo') { const n = M.bigN(s); return `n = ${f(n)}   f(n) = ${f(M.bigF(n), 0)}\n${M.BIG.hi}n² = ${f(M.BIG.hi * n * n, 0)}   ${M.bigF(n) <= M.BIG.hi * n * n ? 'f ≤ 4n²' : 'f > 4n²'}`; }
    return ORDER.includes(page.scene) && M.FILMS[page.scene] ? M.at(s, page.scene).cur.ro : '';
  },
});
