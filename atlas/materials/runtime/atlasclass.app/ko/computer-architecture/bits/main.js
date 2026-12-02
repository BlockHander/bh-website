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
${M.READINGS[M.byteAt(t(s, 'byte')).k][0]}(으)로 읽음`;
      case 'place': { const p = M.placeAt(t(s, 'place')); return `비트 ${M.N}개 중 ${Math.min(p.k, M.N)}개 읽음
합계 ${p.sum}`; }
      case 'hex': return `${M.bin(M.PLACE)}\n= ${M.hex(M.PLACE)} = ${M.PLACE}`;
      case 'add': { const a = M.addAt(t(s, 'add')); return `열 ${M.N}개 중 ${Math.min(a.k, M.N)}개 더함
${M.ADD.a} + ${M.ADD.b} = ${M.ADD.sum}`; }
      case 'wrap': { const w = M.wrapAt(t(s, 'wrap')); return `값 ${w.v}
올림수 출력 ${w.passed ? 1 : 0}`; }
      case 'twos': { const k = M.twosAt(t(s, 'twos')).stage, v = [M.NEG, M.NEG_INV, M.NEG_OUT][k]; return `${M.bin(v)}\nsigned ${minus(M.signed(v))}`; }
      case 'sovf': { const v = M.sovfAt(t(s, 'sovf')).v; return `${M.bin(v)}\nsigned ${minus(M.signed(v))}${v >= 128 ? ' (overflow)' : ''}`; }
      case 'shift': return `${M.SHL.x} << ${M.SHL.k} = ${M.SHL.out}\n−${M.NEG} >> ${M.SRA.k} = ${minus(M.signed(M.SRA.out))}`;
      case 'float': return `${M.hex(M.FLT_BITS, 8)}\n= ${minus(M.FLT)}`;
      case 'gaps': { const x = M.gapsAt(t(s, 'gaps')).x; return `요청한 값 ${x.toFixed(3)}
여기서의 간격 ${M.GAP(Math.min(3, Math.floor(Math.log2(x))))}`; }
    }
    return '';
  },
});
