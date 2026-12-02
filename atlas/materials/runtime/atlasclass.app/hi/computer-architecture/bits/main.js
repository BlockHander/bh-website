// Chapter 1 of Computer Architecture: bits and numbers, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const minus = x => String(x).replace('-', '−');

startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 6.2,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'byte': return `${M.bin(M.BYTE)}
${M.READINGS[M.byteAt(t(s, 'byte')).k][0]} के रूप में पढ़ा गया`;
      case 'place': { const p = M.placeAt(t(s, 'place')); return `${M.N} में से ${Math.min(p.k, M.N)} बिट पढ़े गए
कुल ${p.sum}`; }
      case 'hex': return `${M.bin(M.PLACE)}\n= ${M.hex(M.PLACE)} = ${M.PLACE}`;
      case 'add': { const a = M.addAt(t(s, 'add')); return `${M.N} में से ${Math.min(a.k, M.N)} कॉलम जोड़े गए
${M.ADD.a} + ${M.ADD.b} = ${M.ADD.sum}`; }
      case 'wrap': { const w = M.wrapAt(t(s, 'wrap')); return `मान ${w.v}
बाहर कैरी ${w.passed ? 1 : 0}`; }
      case 'twos': { const k = M.twosAt(t(s, 'twos')).stage, v = [M.NEG, M.NEG_INV, M.NEG_OUT][k]; return `${M.bin(v)}\nsigned ${minus(M.signed(v))}`; }
      case 'sovf': { const v = M.sovfAt(t(s, 'sovf')).v; return `${M.bin(v)}\nsigned ${minus(M.signed(v))}${v >= 128 ? ' (overflow)' : ''}`; }
      case 'shift': return `${M.SHL.x} << ${M.SHL.k} = ${M.SHL.out}\n−${M.NEG} >> ${M.SRA.k} = ${minus(M.signed(M.SRA.out))}`;
      case 'float': return `${M.hex(M.FLT_BITS, 8)}\n= ${minus(M.FLT)}`;
      case 'gaps': { const x = M.gapsAt(t(s, 'gaps')).x; return `माँगा गया ${x.toFixed(3)}
यहाँ अंतराल ${M.GAP(Math.min(3, Math.floor(Math.log2(x))))}`; }
    }
    return '';
  },
});
