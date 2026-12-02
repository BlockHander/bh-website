// Chapter 2 of Computer Architecture: combinational logic, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const row = (k, n) => M.rows(n)[M.rowAt(M.T.call(null, ...k), M.RUN[k[1]], n)];

startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 14.5,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'fa0': { const r = M.FA_ROWS[M.rowAt(t(s, 'fa0'), M.RUN.fa0, 3)]; return `A B Cin = ${r.a} ${r.b} ${r.c}
Cout S = ${r.cout} ${r.s}`; }
      case 'cmos': { const a = M.cmosAt(t(s, 'cmos')).a; return `A = ${a}   Y = ${1 - a}
${a ? "nMOS ligado, para o terra" : "pMOS ligado, para a alimentação"}`; }
      case 'gates': { const [a, b] = row([s, 'gates'], 2); return `A = ${a}   B = ${b}
AND ${M.AND(a, b)}  OR ${M.OR(a, b)}  XOR ${M.XOR(a, b)}`; }
      case 'demorgan': { const [a, b] = row([s, 'demorgan'], 2); return `A = ${a}   B = ${b}
os dois circuitos: ${M.NAND(a, b)}`; }
      case 'sop': { const [a, b, c] = row([s, 'sop'], 3); return `A B C = ${a} ${b} ${c}
maioria Y = ${M.MAJ(a, b, c)}`; }
      case 'mux': { const [sel, d1, d0] = row([s, 'mux'], 3); return `S = ${sel}  D0 = ${d0}  D1 = ${d1}
Y = ${M.MUX(sel, d0, d1)}`; }
      case 'half': { const [a, b] = row([s, 'half'], 2); return `${a} + ${b}
C S = ${M.AND(a, b)} ${M.XOR(a, b)}`; }
      case 'ripple': { const k = Math.min(M.rippleAt(t(s, 'ripple')).k, M.RW); return `estágios estabilizados ${k} de ${M.RW}
cerca de ${k * M.T_FA} ps`; }
      case 'alu': { const o = M.OPS[M.aluAt(t(s, 'alu')).k]; return `${o[0]}: ${M.AA}, ${M.AB}
resultado ${o[1](M.AA, M.AB)}`; }
      case 'delay': { const p = M.PATHS[M.delayAt(t(s, 'delay')).k]; return `${M.pathDelay(p)} ps
crítico ${M.pathDelay(M.CRIT)} ps`; }
    }
    return '';
  },
});
