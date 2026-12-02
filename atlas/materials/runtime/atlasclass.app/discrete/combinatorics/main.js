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
      case 'open': return `code ${M.openAt(t(s, 'open')).code}\none of ${M.CODES.toLocaleString('en-US')}`;
      case 'tree': return `outfits ${M.treeAt(t(s, 'tree')).leaves} of ${M.OUTFITS}`;
      case 'perm': return `P(${M.RUNNERS}, ${M.PODIUM}) = ${M.PODIUMS}`;
      case 'comb': return `handshakes ${M.combAt(t(s, 'comb')).k}\nC(${M.PEOPLE}, 2) = ${M.SHAKES}`;
      case 'pascal': { const n = M.pascalAt(t(s, 'pascal')).n; return `row ${n} sums to ${M.rowSum(n)}`; }
      case 'pigeon': return `${Math.min(M.pigeonAt(t(s, 'pigeon')).k, M.PIGEONS)} people, ${M.HOLES} months`;
      case 'incl': return `by 2 or 3: ${M.BY2} + ${M.BY3} − ${M.BY6}\n= ${M.BY2OR3}`;
      case 'hanoi': return `move ${M.hanoiAt(t(s, 'hanoi')).k} of ${M.MOVES.length}\nT(${M.DISCS}) = 2^${M.DISCS} − 1`;
    }
    return '';
  },
});
