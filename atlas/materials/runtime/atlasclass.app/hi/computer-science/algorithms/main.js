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
      case 'maze': { const st = at(M.MAZE, 'maze', s), r = st.a.robot; return `${ln(st)}   कॉलम ${r.x + 1}, पंक्ति ${r.y + 1}, दिशा ${M.DIRNAME[r.dir]}
लक्ष्य तक ${M.MAZE_MOVES} चालें और ${M.MAZE_TURNS} मोड़`; }
      case 'vars': { const st = at(M.VARS, 'vars', s), x = st.b.vars; return `${ln(st)}   a ${v(x.a)}   b ${v(x.b)}   temp ${v(x.temp)}
आउटपुट ${outs(st)}`; }
      case 'list': { const st = at(M.LIST, 'list', s); return `${ln(st)}   scores ${v(st.b.vars.scores)}
आउटपुट ${outs(st)}`; }
      case 'expr': { const c = M.clockAt(M.U(s, 'expr')), k = Math.floor(c.ticks); return `चरण ${k}   चक्कर ${Math.floor(k / M.CLOCK.b)}   स्थिति ${k % M.CLOCK.b}
${M.CLOCK.a} / ${M.CLOCK.b} = ${M.EXPR.out[0]}   ${M.CLOCK.a} MOD ${M.CLOCK.b} = ${M.EXPR.out[1]}`; }
      case 'str': { const st = at(M.STR, 'str', s); return `${ln(st)}   word ${v(st.b.vars.word)}
आउटपुट ${outs(st)}`; }
      case 'bool': { const b = M.boolAt(M.U(s, 'bool')); return `age ${b.age}   canDrive ${b.drive}   canVote ${b.vote}
canDrive AND (NOT canVote): ${b.out}`; }
      case 'cond': { const c = M.condAt(M.U(s, 'cond')); return `temp ${c.temp}   temp > 30 ${c.temp > 30}   temp > 15 ${c.temp > 15}
"${c.out}" दिखाता है`; }
      case 'iter': { const st = at(M.ITER, 'iter', s); return `${ln(st)}   n ${v(st.b.vars.n)}
आउटपुट ${outs(st)}`; }
      case 'dev': { const a = at(M.DEV_A, 'dev', s), b = at(M.DEV_B, 'dev', s); return `A: x ${v(a.b.vars.x)}   आउटपुट ${outs(a)}
B: x ${v(b.b.vars.x)}   आउटपुट ${outs(b)}`; }
      case 'ops': { const st = at(M.OPS, 'ops', s), p = st.b.vars.pets; return `${ln(st)}   LENGTH(pets) ${p ? p.length : '—'}
आउटपुट ${outs(st)}`; }
      case 'max': { const st = at(M.MAX, 'max', s); return `${ln(st)}   n ${v(st.b.vars.n)}   max ${v(st.b.vars.max)}
आउटपुट ${outs(st)}`; }
      case 'bin': { const b = M.binAt(M.U(s, 'bin')); return `जाँच ${b.k + 1}: इंडेक्स ${b.mid} में ${b.v} है   खेल में शेष ${b.hi - b.lo + 1}
बाइनरी ${M.BIN.length} जाँचें   रैखिक ${M.LINEAR}`; }
      case 'call': { const st = at(M.CALL, 'call', s), x = st.a.vars; return `${ln(st)}   ${st.a.depth ? `rectArea के अंदर: w ${v(x.w)}, h ${v(x.h)}` : `a ${v(x.a)}   b ${v(x.b)}`}\noutput ${outs(st)}`; }
      case 'proc': { const st = at(M.MOVEN, 'proc', s), r = st.a.robot; return `${ln(st)}   ${st.a.depth ? `n ${st.a.vars.n}` : "मुख्य प्रोग्राम"}
कॉलम ${r.x + 1}, पंक्ति ${r.y + 1}, दिशा ${M.DIRNAME[r.dir]}`; }
      case 'lib': { const st = at(M.LIB, 'lib', s), k = st.done ? -1 : M.libIn(st.a); return `${k < 0 ? "प्रोग्राम में" : `inside ${M.API[k].name}`}\noutput ${outs(st)}`; }
      case 'dice': { const st = at(M.DICE, 'dice', s), c = st.b.vars.counts; return `पासा ${v(st.b.vars.roll)}   फेंक ${M.DICE.steps.slice(0, st.k + 1).filter(x => x.line === 3).length} में से ${M.ROLLS}
गिनती ${c ? c.join(' ') : '—'}`; }
      case 'eff': { const n = Math.round(M.effN(M.U(s, 'eff'))); return `n = ${n}
n: ${n}   n²: ${n * n}   2ⁿ: ${2 ** n}`; }
      case 'halt': { const h = M.haltAt(M.U(s, 'halt')); return `${h.name}\n${h.halts === null ? "कोई भी उत्तर सही नहीं है" : h.halts ? 'halts' : "हमेशा चलता रहता है"}`; }
    }
    return '';
  },
});
export const PRACTICE = {};
