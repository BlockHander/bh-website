// Chapter 3: algorithms and programming, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const v = x => x === undefined ? '—' : typeof x === 'string' ? `"${x}"` : M.show(x);
const ln = st => st.line >= 0 ? `line ${st.line + 1}` : 'done';
const outs = st => st.b.out.join(' ') || '—';
const at = (S, key, s) => M.play(S, M.T(s, key));

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'maze': { const st = at(M.MAZE, 'maze', s), r = st.a.robot; return `${ln(st)}   lajur ${r.x + 1}, baris ${r.y + 1}, menghadap ${M.DIRNAME[r.dir]}
${M.MAZE_MOVES} gerakan dan ${M.MAZE_TURNS} pusingan ke matlamat`; }
      case 'vars': { const st = at(M.VARS, 'vars', s), x = st.b.vars; return `${ln(st)}   a ${v(x.a)}   b ${v(x.b)}   temp ${v(x.temp)}
output ${outs(st)}`; }
      case 'list': { const st = at(M.LIST, 'list', s); return `${ln(st)}   skor ${v(st.b.vars.scores)}
output ${outs(st)}`; }
      case 'expr': { const c = M.clockAt(M.U(s, 'expr')), k = Math.floor(c.ticks); return `langkah ${k}   pusingan ${Math.floor(k / M.CLOCK.b)}   kedudukan ${k % M.CLOCK.b}
${M.CLOCK.a} / ${M.CLOCK.b} = ${M.EXPR.out[0]}   ${M.CLOCK.a} MOD ${M.CLOCK.b} = ${M.EXPR.out[1]}`; }
      case 'str': { const st = at(M.STR, 'str', s); return `${ln(st)}   perkataan ${v(st.b.vars.word)}
output ${outs(st)}`; }
      case 'bool': { const b = M.boolAt(M.U(s, 'bool')); return `umur ${b.age}   canDrive ${b.drive}   canVote ${b.vote}
canDrive AND (NOT canVote): ${b.out}`; }
      case 'cond': { const c = M.condAt(M.U(s, 'cond')); return `temp ${c.temp}   temp > 30 ${c.temp > 30}   temp > 15 ${c.temp > 15}
paparan "${c.out}"`; }
      case 'iter': { const st = at(M.ITER, 'iter', s); return `${ln(st)}   n ${v(st.b.vars.n)}
output ${outs(st)}`; }
      case 'dev': { const a = at(M.DEV_A, 'dev', s), b = at(M.DEV_B, 'dev', s); return `A: x ${v(a.b.vars.x)}   output ${outs(a)}
B: x ${v(b.b.vars.x)}   output ${outs(b)}`; }
      case 'ops': { const st = at(M.OPS, 'ops', s), p = st.b.vars.pets; return `${ln(st)}   LENGTH(pets) ${p ? p.length : '—'}
output ${outs(st)}`; }
      case 'max': { const st = at(M.MAX, 'max', s); return `${ln(st)}   n ${v(st.b.vars.n)}   max ${v(st.b.vars.max)}
output ${outs(st)}`; }
      case 'bin': { const b = M.binAt(M.U(s, 'bin')); return `semakan ${b.k + 1}: indeks ${b.mid} memegang ${b.v}   masih dalam pertimbangan ${b.hi - b.lo + 1}
perduaan ${M.BIN.length} semakan   linear ${M.LINEAR}`; }
      case 'call': { const st = at(M.CALL, 'call', s), x = st.a.vars; return `${ln(st)}   ${st.a.depth ? `di dalam rectArea: w ${v(x.w)}, h ${v(x.h)}` : `a ${v(x.a)}   b ${v(x.b)}`}\noutput ${outs(st)}`; }
      case 'proc': { const st = at(M.MOVEN, 'proc', s), r = st.a.robot; return `${ln(st)}   ${st.a.depth ? `n ${st.a.vars.n}` : "aturcara utama"}
lajur ${r.x + 1}, baris ${r.y + 1}, menghadap ${M.DIRNAME[r.dir]}`; }
      case 'lib': { const st = at(M.LIB, 'lib', s), k = st.done ? -1 : M.libIn(st.a); return `${k < 0 ? "dalam aturcara" : `inside ${M.API[k].name}`}\noutput ${outs(st)}`; }
      case 'dice': { const st = at(M.DICE, 'dice', s), c = st.b.vars.counts; return `lontaran ${v(st.b.vars.roll)}   lontaran ${M.DICE.steps.slice(0, st.k + 1).filter(x => x.line === 3).length} daripada ${M.ROLLS}
kiraan ${c ? c.join(' ') : '—'}`; }
      case 'eff': { const n = Math.round(M.effN(M.U(s, 'eff'))); return `n = ${n}
n: ${n}   n²: ${n * n}   2ⁿ: ${2 ** n}`; }
      case 'halt': { const h = M.haltAt(M.U(s, 'halt')); return `${h.name}\n${h.halts === null ? "tiada jawapan yang betul" : h.halts ? 'halts' : "berjalan selama-lamanya"}`; }
    }
    return '';
  },
});
export const PRACTICE = {};
