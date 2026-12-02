// Chapter 3 of Discrete Math: sets, functions and relations, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 3, PAGES, PLATES, equations: false, clock0: 12,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': return `|A| = ${M.A.length}, |B| = ${M.B.length}\n|A ∩ B| = ${M.INTER.length}`;
      case 'ops': { const o = M.OPS[M.opsAt(t(s, 'ops')).k]; return `${o[1]}\n|${o[0]}| = ${M.members(o[2]).length}`; }
      case 'funcs': { const f = M.FUNCS[M.funcsAt(t(s, 'funcs')).k]; return `|X| = ${f[1].length}, |Y| = ${f[2].length}\n${f[0]}`; }
      case 'diag': return `diagonal ${M.DIAG.join('')}…\nflipped ${M.FLIP}…`;
      case 'equiv': { const k = Math.min(M.equivAt(t(s, 'equiv')).k, M.EQ_SET.length - 1); return `${k} mod ${M.MOD} = ${k % M.MOD}\nclass [${k % M.MOD}]`; }
      case 'poset': { const p = M.posetAt(t(s, 'poset')); return `chain ${M.CHAINS[p.c].slice(0, p.k + 1).join(' | ')}`; }
    }
    return '';
  },
});
