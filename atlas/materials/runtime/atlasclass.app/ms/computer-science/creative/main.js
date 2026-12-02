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
      case 'loop': { const a = M.loopAt(M.U(s, 'loop')); return `pusingan ${a.lap + 1} daripada ${M.LAPS}   ${M.PHASES[a.phase]}
versi dibina ${Math.floor(a.built + 0.001)}`; }
      case 'persp': { const p = M.perspAt(M.U(s, 'persp')), k = p.fade > 0.5 ? 0 : Math.floor(p.k + 0.5); return `kes dipertimbangkan ${M.covered(k).size} daripada ${M.CASES}${k ? `\nwith ${M.PEOPLE[k - 1].name.toLowerCase()}` : ''}`; }
      case 'pair': { const p = M.pairAt(M.U(s, 'pair')); return `pemandu ${p.swap < 0.5 ? 'A' : 'B'}   juru arah ${p.swap < 0.5 ? 'B' : 'A'}
baris ditulis ${p.lines} daripada ${M.PAIR_LINES.length}`; }
      case 'prog': { const g = M.progAt(M.U(s, 'prog')), t = g.k >= 0 ? g.tr[g.k] : null; return `larian ${g.run + 1}: input ${M.AVG_SETS[g.run].map(num).join(', ')}
jumlah ${t ? num(t.total) : '—'}   n ${t ? num(t.n) : '—'}${t && t.out !== null ? `   displays ${num(t.out)}` : ''}`; }
      case 'io': { const a = M.ioAt(M.U(s, 'io')); return `input: ${M.INS[a.k][0]}   output: ${M.OUTS[a.k][0]}
kiraan ${a.count}`; }
      case 'events': { const e = M.eventsAt(M.U(s, 'events')), t = e.set >= 0 ? M.EV_TRACE[e.set] : null; return `peristiwa ${e.k >= 0 ? `${e.k + 1}: ${M.EV_NAME[e.e]}` : '—'}
kiraan ${t ? num(t.count) : '—'}   dipaparkan ${t ? t.out.map(num).join(' ') : '—'}`; }
      case 'process': { const p = M.processAt(M.U(s, 'process')); return p.k < 0 ? "tokokan dan lelaran" : `bahagian ${p.k + 1}: ${M.MODULES[p.k]}
laluan ${p.k + 1} daripada ${M.MODULES.length}`; }
      case 'design': { const d = M.designAt(M.U(s, 'design')); return d.tap.k >= 0 ? `skrin ${d.tap.k + 1}: ${M.SCREENS[d.tap.k]}
modul: ${M.MODS[d.tap.k]}` : "penyiasatan → spesifikasi → reka bentuk"; }
      case 'docs': { const d = M.docsAt(M.U(s, 'docs')); return `baris ditulis ${Math.min(d.lines, M.DOC_OWN[1])}
diakui ${d.ack > 0.5 ? M.DOC_ACK[1] - M.DOC_ACK[0] + 1 : 0}`; }
      case 'errors': return "sintaks: tidak berjalan\nmasa larian: berhenti   logik: output salah";
      case 'overflow': { const o = M.overflowAt(M.U(s, 'overflow')); return o.over ? `${M.BIG} + 1 = ${M.BIG + 1} = ${(M.BIG + 1).toString(2)}
${M.BITS} bit menyimpan paling banyak ${M.BIG}: limpahan (overflow)` : `nilai ${o.v} = ${M.bits(o.v)}
terbesar dalam ${M.BITS} bit ${M.BIG}`; }
      case 'testing': { const t = M.testingAt(M.U(s, 'testing')); if (t.k < 0) return `${M.TESTS.length} kes ujian`; const r = M.TEST_ROWS[t.k]; return `umur ${r.age}   dijangka $${r.want}${t.p > 0.8 ? `   sebenar $${r.got}` : ''}
${t.p > 0.8 ? (r.ok ? 'pass' : 'fail') : 'running'}`; }
      case 'debug': { const d = M.debugAt(M.U(s, 'debug')), t = d.k >= 0 ? d.tr[d.k] : null; return `${d.run ? 'fixed' : "seperti yang ditulis"}   num ${t ? num(t.num) : '—'}   max ${t ? num(t.max) : '—'}
dipaparkan ${t && t.out.length ? t.out.map(num).join(' ') : '—'}`; }
      case 'create': return `Tugasan Create + jawapan bertulis ${M.EXAM.ptShare}
aneka pilihan ${M.EXAM.mcqShare}`;
    }
    return '';
  },
});
export const PRACTICE = {};   // the paid questions are in problems/creative.mjs
