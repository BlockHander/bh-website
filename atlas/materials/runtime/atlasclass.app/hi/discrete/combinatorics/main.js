// Chapter 4 of Discrete Math: counting, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 12,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': return `कोड ${M.openAt(t(s, 'open')).code}
${M.CODES.toLocaleString('en-US')} में से एक`;
      case 'tree': return `पोशाक ${M.treeAt(t(s, 'tree')).leaves} / ${M.OUTFITS}`;
      case 'perm': return `P(${M.RUNNERS}, ${M.PODIUM}) = ${M.PODIUMS}`;
      case 'comb': return `हाथ मिलाना ${M.combAt(t(s, 'comb')).k}
C(${M.PEOPLE}, 2) = ${M.SHAKES}`;
      case 'pascal': { const n = M.pascalAt(t(s, 'pascal')).n; return `पंक्ति ${n} का योग ${M.rowSum(n)}`; }
      case 'pigeon': return `${Math.min(M.pigeonAt(t(s, 'pigeon')).k, M.PIGEONS)} लोग, ${M.HOLES} महीने`;
      case 'incl': return `2 या 3 से: ${M.BY2} + ${M.BY3} − ${M.BY6}
= ${M.BY2OR3}`;
      case 'hanoi': return `चाल ${M.hanoiAt(t(s, 'hanoi')).k} / ${M.MOVES.length}
T(${M.DISCS}) = 2^${M.DISCS} − 1`;
    }
    return '';
  },
});
