// Chapter 5 of Computer Architecture: the single-cycle processor, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const ctl = k => M.SIGNALS.map(n => `${n} ${M.CONTROL[k][n]}`);

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 2,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'dp0': { const k = M.KINDS[M.dp0At(t(s, 'dp0')).k]; return `${M.EX[k].asm}
một chu kỳ xung nhịp`; }
      case 'parts': { const p = M.PARTS[M.partsAt(t(s, 'parts')).k]; return `${p[1]}\n${p[2]}`; }
      case 'lw': return `${M.EX.lw.asm}
địa chỉ ${M.hex(M.EX.lw.addr)} → x6 = ${M.EX.lw.val}`;
      case 'sw': return `${M.EX.sw.asm}
mem[${M.hex(M.EX.sw.addr)}] ← ${M.EX.sw.regs.x7}`;
      case 'rtype': return `${M.EX.rtype.asm}
x5 = ${M.EX.rtype.regs.x6} + ${M.EX.rtype.regs.x7} = ${M.EX.rtype.val}`;
      case 'beq': return `${M.EX.beq.asm}
${M.EX.beq.taken ? 'taken' : "không rẽ"}: PC → ${M.hex(M.EX.beq.next)}`;
      case 'control': { const k = M.KINDS[M.controlAt(t(s, 'control')).k], c = ctl(k); return `${M.KNAME[k]} (op ${M.CONTROL[k].op})
${c.slice(0, 4).join('  ')}`; }
      case 'perf': { const k = M.KINDS[M.perfAt(t(s, 'perf')).k]; return `${M.KNAME[k]}: ${M.pathPs(k)} ps
xung nhịp ${M.TC} ps = ${M.GHZ.toFixed(2)} GHz`; }
      case 'amdahl': { const sp = M.amdahlAt(t(s, 'amdahl')).s; return `phần được tăng tốc ${sp.toFixed(1)}×
toàn chương trình ${M.amdahl(M.AM.f, sp).toFixed(2)}×`; }
    }
    return '';
  },
});
