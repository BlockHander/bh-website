// Chapter 1: creative development, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const num = v => v === null || v === undefined ? '—' : (v < 0 ? '−' : '') + Math.abs(v);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'loop': { const a = M.loopAt(M.U(s, 'loop')); return `lap ${a.lap + 1} of ${M.LAPS}   ${M.PHASES[a.phase]}\nversions built ${Math.floor(a.built + 0.001)}`; }
      case 'persp': { const p = M.perspAt(M.U(s, 'persp')), k = p.fade > 0.5 ? 0 : Math.floor(p.k + 0.5); return `cases considered ${M.covered(k).size} of ${M.CASES}${k ? `\nwith ${M.PEOPLE[k - 1].name.toLowerCase()}` : ''}`; }
      case 'pair': { const p = M.pairAt(M.U(s, 'pair')); return `driver ${p.swap < 0.5 ? 'A' : 'B'}   navigator ${p.swap < 0.5 ? 'B' : 'A'}\nlines written ${p.lines} of ${M.PAIR_LINES.length}`; }
      case 'prog': { const g = M.progAt(M.U(s, 'prog')), t = g.k >= 0 ? g.tr[g.k] : null; return `run ${g.run + 1}: inputs ${M.AVG_SETS[g.run].map(num).join(', ')}\ntotal ${t ? num(t.total) : '—'}   n ${t ? num(t.n) : '—'}${t && t.out !== null ? `   displays ${num(t.out)}` : ''}`; }
      case 'io': { const a = M.ioAt(M.U(s, 'io')); return `input: ${M.INS[a.k][0]}   output: ${M.OUTS[a.k][0]}\ncount ${a.count}`; }
      case 'events': { const e = M.eventsAt(M.U(s, 'events')), t = e.set >= 0 ? M.EV_TRACE[e.set] : null; return `event ${e.k >= 0 ? `${e.k + 1}: ${M.EV_NAME[e.e]}` : '—'}\ncount ${t ? num(t.count) : '—'}   displayed ${t ? t.out.map(num).join(' ') : '—'}`; }
      case 'process': { const p = M.processAt(M.U(s, 'process')); return p.k < 0 ? 'incremental and iterative' : `piece ${p.k + 1}: ${M.MODULES[p.k]}\npass ${p.k + 1} of ${M.MODULES.length}`; }
      case 'design': { const d = M.designAt(M.U(s, 'design')); return d.tap.k >= 0 ? `screen ${d.tap.k + 1}: ${M.SCREENS[d.tap.k]}\nmodule: ${M.MODS[d.tap.k]}` : 'investigation → specification → design'; }
      case 'docs': { const d = M.docsAt(M.U(s, 'docs')); return `lines written ${Math.min(d.lines, M.DOC_OWN[1])}\nacknowledged ${d.ack > 0.5 ? M.DOC_ACK[1] - M.DOC_ACK[0] + 1 : 0}`; }
      case 'errors': return 'syntax: does not run\nrun-time: stops   logic: wrong output';
      case 'overflow': { const o = M.overflowAt(M.U(s, 'overflow')); return o.over ? `${M.BIG} + 1 = ${M.BIG + 1} = ${(M.BIG + 1).toString(2)}\n${M.BITS} bits hold at most ${M.BIG}: overflow` : `value ${o.v} = ${M.bits(o.v)}\nlargest in ${M.BITS} bits ${M.BIG}`; }
      case 'testing': { const t = M.testingAt(M.U(s, 'testing')); if (t.k < 0) return `${M.TESTS.length} test cases`; const r = M.TEST_ROWS[t.k]; return `age ${r.age}   expected $${r.want}${t.p > 0.8 ? `   actual $${r.got}` : ''}\n${t.p > 0.8 ? (r.ok ? 'pass' : 'fail') : 'running'}`; }
      case 'debug': { const d = M.debugAt(M.U(s, 'debug')), t = d.k >= 0 ? d.tr[d.k] : null; return `${d.run ? 'fixed' : 'as written'}   num ${t ? num(t.num) : '—'}   max ${t ? num(t.max) : '—'}\ndisplayed ${t && t.out.length ? t.out.map(num).join(' ') : '—'}`; }
      case 'create': return `Create task + written response ${M.EXAM.ptShare}\nmultiple choice ${M.EXAM.mcqShare}`;
    }
    return '';
  },
});
export const PRACTICE = {};   // the paid questions are in problems/creative.mjs
