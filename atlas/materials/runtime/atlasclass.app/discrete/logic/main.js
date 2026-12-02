// Chapter 1 of Discrete Math: logic, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const TV = M.TV;
const row = (s, k) => M.ROWS2[M.rowAt(t(s, k), k)];

startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 5,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': { const [p, q] = row(s, 'open'); return `p = ${TV(p)}, q = ${TV(q)}\np ∧ q = ${TV(M.AND(p, q))}, p ∨ q = ${TV(M.OR(p, q))}`; }
      case 'table': { const [p, q] = row(s, 'table'); return `p = ${TV(p)}, q = ${TV(q)}\np ⊕ q = ${TV(M.XOR(p, q))}`; }
      case 'cond': { const [p, q] = row(s, 'cond'); return `p = ${TV(p)}, q = ${TV(q)}\np → q = ${TV(M.IMP(p, q))}, ¬q → ¬p = ${TV(M.IMP(!q, !p))}`; }
      case 'equiv': { const [p, q] = M.ROWS2[M.equivAt(t(s, 'equiv')).row]; return `p = ${TV(p)}, q = ${TV(q)}\n¬(p ∧ q) = ${TV(!(p && q))}, ¬p ∨ ¬q = ${TV(!p || !q)}`; }
      case 'quant': { const q = M.quantAt(t(s, 'quant')), x = M.DOMAIN[q.at]; return q.at < 0 ? 'domain {1, …, 8}' : `x = ${x}\n${M.PREDS[q.k][0].split(':')[0].replace('(x)', `(${x})`)} = ${TV(M.PREDS[q.k][1](x))}`; }
      case 'infer': { const r = M.RULES[M.inferAt(t(s, 'infer')).k]; return `${r[0]}\n${M.valid(r) ? 'valid' : 'invalid'}`; }
    }
    return '';
  },
});
