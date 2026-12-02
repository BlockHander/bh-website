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
      case 'open': return `密碼 ${M.openAt(t(s, 'open')).code}
共 ${M.CODES.toLocaleString('en-US')} 種之一`;
      case 'tree': return `穿搭 ${M.treeAt(t(s, 'tree')).leaves} / ${M.OUTFITS}`;
      case 'perm': return `P(${M.RUNNERS}, ${M.PODIUM}) = ${M.PODIUMS}`;
      case 'comb': return `握手 ${M.combAt(t(s, 'comb')).k} 次
C(${M.PEOPLE}, 2) = ${M.SHAKES}`;
      case 'pascal': { const n = M.pascalAt(t(s, 'pascal')).n; return `第 ${n} 列總和為 ${M.rowSum(n)}`; }
      case 'pigeon': return `${Math.min(M.pigeonAt(t(s, 'pigeon')).k, M.PIGEONS)} 個人，${M.HOLES} 個月份`;
      case 'incl': return `2 或 3 的倍數：${M.BY2} + ${M.BY3} − ${M.BY6}
= ${M.BY2OR3}`;
      case 'hanoi': return `第 ${M.hanoiAt(t(s, 'hanoi')).k} 步，共 ${M.MOVES.length} 步
T(${M.DISCS}) = 2^${M.DISCS} − 1`;
    }
    return '';
  },
});
