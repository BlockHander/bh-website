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
      case 'maze': { const st = at(M.MAZE, 'maze', s), r = st.a.robot; return `${ln(st)}   columna ${r.x + 1}, fila ${r.y + 1}, orientado hacia ${M.DIRNAME[r.dir]}
${M.MAZE_MOVES} movimientos y ${M.MAZE_TURNS} giros hasta la meta`; }
      case 'vars': { const st = at(M.VARS, 'vars', s), x = st.b.vars; return `${ln(st)}   a ${v(x.a)}   b ${v(x.b)}   temp ${v(x.temp)}
salida ${outs(st)}`; }
      case 'list': { const st = at(M.LIST, 'list', s); return `${ln(st)}   scores ${v(st.b.vars.scores)}
salida ${outs(st)}`; }
      case 'expr': { const c = M.clockAt(M.U(s, 'expr')), k = Math.floor(c.ticks); return `paso ${k}   vueltas ${Math.floor(k / M.CLOCK.b)}   posición ${k % M.CLOCK.b}
${M.CLOCK.a} / ${M.CLOCK.b} = ${M.EXPR.out[0]}   ${M.CLOCK.a} MOD ${M.CLOCK.b} = ${M.EXPR.out[1]}`; }
      case 'str': { const st = at(M.STR, 'str', s); return `${ln(st)}   word ${v(st.b.vars.word)}
salida ${outs(st)}`; }
      case 'bool': { const b = M.boolAt(M.U(s, 'bool')); return `age ${b.age}   canDrive ${b.drive}   canVote ${b.vote}
canDrive AND (NOT canVote): ${b.out}`; }
      case 'cond': { const c = M.condAt(M.U(s, 'cond')); return `temp ${c.temp}   temp > 30 ${c.temp > 30}   temp > 15 ${c.temp > 15}
muestra "${c.out}"`; }
      case 'iter': { const st = at(M.ITER, 'iter', s); return `${ln(st)}   n ${v(st.b.vars.n)}
salida ${outs(st)}`; }
      case 'dev': { const a = at(M.DEV_A, 'dev', s), b = at(M.DEV_B, 'dev', s); return `A: x ${v(a.b.vars.x)}   salida ${outs(a)}
B: x ${v(b.b.vars.x)}   salida ${outs(b)}`; }
      case 'ops': { const st = at(M.OPS, 'ops', s), p = st.b.vars.pets; return `${ln(st)}   LENGTH(pets) ${p ? p.length : '—'}
salida ${outs(st)}`; }
      case 'max': { const st = at(M.MAX, 'max', s); return `${ln(st)}   n ${v(st.b.vars.n)}   max ${v(st.b.vars.max)}
salida ${outs(st)}`; }
      case 'bin': { const b = M.binAt(M.U(s, 'bin')); return `comprobación ${b.k + 1}: el índice ${b.mid} contiene ${b.v}   quedan en juego ${b.hi - b.lo + 1}
binaria ${M.BIN.length} comprobaciones   lineal ${M.LINEAR}`; }
      case 'call': { const st = at(M.CALL, 'call', s), x = st.a.vars; return `${ln(st)}   ${st.a.depth ? `dentro de rectArea: w ${v(x.w)}, h ${v(x.h)}` : `a ${v(x.a)}   b ${v(x.b)}`}\noutput ${outs(st)}`; }
      case 'proc': { const st = at(M.MOVEN, 'proc', s), r = st.a.robot; return `${ln(st)}   ${st.a.depth ? `n ${st.a.vars.n}` : "programa principal"}
columna ${r.x + 1}, fila ${r.y + 1}, orientado hacia ${M.DIRNAME[r.dir]}`; }
      case 'lib': { const st = at(M.LIB, 'lib', s), k = st.done ? -1 : M.libIn(st.a); return `${k < 0 ? "en el programa" : `inside ${M.API[k].name}`}\noutput ${outs(st)}`; }
      case 'dice': { const st = at(M.DICE, 'dice', s), c = st.b.vars.counts; return `tirada ${v(st.b.vars.roll)}   tiradas ${M.DICE.steps.slice(0, st.k + 1).filter(x => x.line === 3).length} de ${M.ROLLS}
conteos ${c ? c.join(' ') : '—'}`; }
      case 'eff': { const n = Math.round(M.effN(M.U(s, 'eff'))); return `n = ${n}
n: ${n}   n²: ${n * n}   2ⁿ: ${2 ** n}`; }
      case 'halt': { const h = M.haltAt(M.U(s, 'halt')); return `${h.name}\n${h.halts === null ? "ninguna respuesta es correcta" : h.halts ? 'halts' : "se ejecuta para siempre"}`; }
    }
    return '';
  },
});
export const PRACTICE = {};
