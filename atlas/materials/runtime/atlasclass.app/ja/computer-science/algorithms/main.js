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
      case 'maze': { const st = at(M.MAZE, 'maze', s), r = st.a.robot; return `${ln(st)}   列 ${r.x + 1}、行 ${r.y + 1}、向き ${M.DIRNAME[r.dir]}
目標まで ${M.MAZE_MOVES} 回の移動と ${M.MAZE_TURNS} 回の回転`; }
      case 'vars': { const st = at(M.VARS, 'vars', s), x = st.b.vars; return `${ln(st)}   a ${v(x.a)}   b ${v(x.b)}   temp ${v(x.temp)}
出力 ${outs(st)}`; }
      case 'list': { const st = at(M.LIST, 'list', s); return `${ln(st)}   scores ${v(st.b.vars.scores)}
出力 ${outs(st)}`; }
      case 'expr': { const c = M.clockAt(M.U(s, 'expr')), k = Math.floor(c.ticks); return `step ${k}   laps ${Math.floor(k / M.CLOCK.b)}   position ${k % M.CLOCK.b}
${M.CLOCK.a} / ${M.CLOCK.b} = ${M.EXPR.out[0]}   ${M.CLOCK.a} MOD ${M.CLOCK.b} = ${M.EXPR.out[1]}`; }
      case 'str': { const st = at(M.STR, 'str', s); return `${ln(st)}   word ${v(st.b.vars.word)}
出力 ${outs(st)}`; }
      case 'bool': { const b = M.boolAt(M.U(s, 'bool')); return `age ${b.age}   canDrive ${b.drive}   canVote ${b.vote}
canDrive AND (NOT canVote): ${b.out}`; }
      case 'cond': { const c = M.condAt(M.U(s, 'cond')); return `temp ${c.temp}   temp > 30 ${c.temp > 30}   temp > 15 ${c.temp > 15}
"${c.out}" を表示`; }
      case 'iter': { const st = at(M.ITER, 'iter', s); return `${ln(st)}   n ${v(st.b.vars.n)}
出力 ${outs(st)}`; }
      case 'dev': { const a = at(M.DEV_A, 'dev', s), b = at(M.DEV_B, 'dev', s); return `A: x ${v(a.b.vars.x)}   出力 ${outs(a)}
B: x ${v(b.b.vars.x)}   出力 ${outs(b)}`; }
      case 'ops': { const st = at(M.OPS, 'ops', s), p = st.b.vars.pets; return `${ln(st)}   LENGTH(pets) ${p ? p.length : '—'}
出力 ${outs(st)}`; }
      case 'max': { const st = at(M.MAX, 'max', s); return `${ln(st)}   n ${v(st.b.vars.n)}   max ${v(st.b.vars.max)}
出力 ${outs(st)}`; }
      case 'bin': { const b = M.binAt(M.U(s, 'bin')); return `検査 ${b.k + 1}: インデックス ${b.mid} の値は ${b.v}   残り ${b.hi - b.lo + 1}
二分探索 ${M.BIN.length} 回の検査   線形探索 ${M.LINEAR}`; }
      case 'call': { const st = at(M.CALL, 'call', s), x = st.a.vars; return `${ln(st)}   ${st.a.depth ? `rectArea の内側: w ${v(x.w)}, h ${v(x.h)}` : `a ${v(x.a)}   b ${v(x.b)}`}\noutput ${outs(st)}`; }
      case 'proc': { const st = at(M.MOVEN, 'proc', s), r = st.a.robot; return `${ln(st)}   ${st.a.depth ? `n ${st.a.vars.n}` : "メインプログラム"}
列 ${r.x + 1}、行 ${r.y + 1}、向き ${M.DIRNAME[r.dir]}`; }
      case 'lib': { const st = at(M.LIB, 'lib', s), k = st.done ? -1 : M.libIn(st.a); return `${k < 0 ? "プログラムの中" : `inside ${M.API[k].name}`}\noutput ${outs(st)}`; }
      case 'dice': { const st = at(M.DICE, 'dice', s), c = st.b.vars.counts; return `roll ${v(st.b.vars.roll)}   rolls ${M.DICE.steps.slice(0, st.k + 1).filter(x => x.line === 3).length} / ${M.ROLLS}
counts ${c ? c.join(' ') : '—'}`; }
      case 'eff': { const n = Math.round(M.effN(M.U(s, 'eff'))); return `n = ${n}
n: ${n}   n²: ${n * n}   2ⁿ: ${2 ** n}`; }
      case 'halt': { const h = M.haltAt(M.U(s, 'halt')); return `${h.name}\n${h.halts === null ? "正解なし" : h.halts ? 'halts' : "永遠に実行される"}`; }
    }
    return '';
  },
});
export const PRACTICE = {};
