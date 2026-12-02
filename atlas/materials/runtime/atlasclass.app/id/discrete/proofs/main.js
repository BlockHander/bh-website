// Chapter 2 of Discrete Math: proofs and induction, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 18,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': { const k = M.openAt(t(s, 'open')).k, v = M.euler(k); return `n = ${k}: ${v}
${M.isPrime(v) ? 'prime' : `= ${M.factor(v).join(' × ')}`}`; }
      case 'direct': return `${M.ODD.join(' + ')} = ${M.SUM}\n= 2 × ${M.SUM / 2}`;
      case 'contra': { const [k, N, f] = M.EUCLID[M.contraAt(t(s, 'contra')).k - 1]; const head = k > 1 ? `${k} bilangan prima pertama: N = ${N}` : `bilangan prima pertama: N = ${N}`, tail = f.length > 1 ? `= ${f.join(' × ')}` : "N adalah bilangan prima"; return `${head}\n${tail}`; }
      case 'induct': { const n = M.inductAt(t(s, 'induct')).n; return `n = ${n}
1 + … + n = ${M.tri(n)}`; }
      case 'strong': { const r = Math.min(M.strongAt(t(s, 'strong')).rows, M.SROWS.length), n = M.SROWS[r - 1]; return `${n}¢ = ${M.strongRow(n).join(' + ')}`; }
      case 'horses': { const n1 = M.horsesAt(t(s, 'horses')).n1; return `${n1} kuda
kelompok berbagi ${M.overlap(n1)}`; }
    }
    return '';
  },
});
