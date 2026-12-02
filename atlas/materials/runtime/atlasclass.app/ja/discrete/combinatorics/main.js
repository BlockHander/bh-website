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
      case 'open': return `暗証番号 ${M.openAt(t(s, 'open')).code}
${M.CODES.toLocaleString('en-US')} 通りのうち1つ`;
      case 'tree': return `服装 ${M.treeAt(t(s, 'tree')).leaves} / ${M.OUTFITS}`;
      case 'perm': return `P(${M.RUNNERS}, ${M.PODIUM}) = ${M.PODIUMS}`;
      case 'comb': return `握手 ${M.combAt(t(s, 'comb')).k}
C(${M.PEOPLE}, 2) = ${M.SHAKES}`;
      case 'pascal': { const n = M.pascalAt(t(s, 'pascal')).n; return `第${n}段の和は ${M.rowSum(n)}`; }
      case 'pigeon': return `${Math.min(M.pigeonAt(t(s, 'pigeon')).k, M.PIGEONS)}人、${M.HOLES}か月`;
      case 'incl': return `2または3の倍数: ${M.BY2} + ${M.BY3} − ${M.BY6}
= ${M.BY2OR3}`;
      case 'hanoi': return `${M.hanoiAt(t(s, 'hanoi')).k} 手目 / ${M.MOVES.length}
T(${M.DISCS}) = 2^${M.DISCS} − 1`;
    }
    return '';
  },
});
