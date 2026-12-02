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
      case 'open': return `코드 ${M.openAt(t(s, 'open')).code}
${M.CODES.toLocaleString('en-US')}개 중 하나`;
      case 'tree': return `옷차림 ${M.treeAt(t(s, 'tree')).leaves} / ${M.OUTFITS}`;
      case 'perm': return `P(${M.RUNNERS}, ${M.PODIUM}) = ${M.PODIUMS}`;
      case 'comb': return `악수 ${M.combAt(t(s, 'comb')).k}번
C(${M.PEOPLE}, 2) = ${M.SHAKES}`;
      case 'pascal': { const n = M.pascalAt(t(s, 'pascal')).n; return `${n}번째 줄의 합은 ${M.rowSum(n)}`; }
      case 'pigeon': return `${Math.min(M.pigeonAt(t(s, 'pigeon')).k, M.PIGEONS)}명, ${M.HOLES}개월`;
      case 'incl': return `2 또는 3의 배수: ${M.BY2} + ${M.BY3} − ${M.BY6}
= ${M.BY2OR3}`;
      case 'hanoi': return `${M.hanoiAt(t(s, 'hanoi')).k} / ${M.MOVES.length}번째 이동
T(${M.DISCS}) = 2^${M.DISCS} − 1`;
    }
    return '';
  },
});
