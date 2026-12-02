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
      case 'open': return `kode ${M.openAt(t(s, 'open')).code}
salah satu dari ${M.CODES.toLocaleString('en-US')}`;
      case 'tree': return `pakaian ${M.treeAt(t(s, 'tree')).leaves} dari ${M.OUTFITS}`;
      case 'perm': return `P(${M.RUNNERS}, ${M.PODIUM}) = ${M.PODIUMS}`;
      case 'comb': return `jabat tangan ${M.combAt(t(s, 'comb')).k}
C(${M.PEOPLE}, 2) = ${M.SHAKES}`;
      case 'pascal': { const n = M.pascalAt(t(s, 'pascal')).n; return `baris ${n} berjumlah ${M.rowSum(n)}`; }
      case 'pigeon': return `${Math.min(M.pigeonAt(t(s, 'pigeon')).k, M.PIGEONS)} orang, ${M.HOLES} bulan`;
      case 'incl': return `kelipatan 2 atau 3: ${M.BY2} + ${M.BY3} − ${M.BY6}
= ${M.BY2OR3}`;
      case 'hanoi': return `langkah ${M.hanoiAt(t(s, 'hanoi')).k} dari ${M.MOVES.length}
T(${M.DISCS}) = 2^${M.DISCS} − 1`;
    }
    return '';
  },
});
