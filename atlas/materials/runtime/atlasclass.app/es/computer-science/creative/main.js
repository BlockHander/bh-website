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
      case 'loop': { const a = M.loopAt(M.U(s, 'loop')); return `vuelta ${a.lap + 1} de ${M.LAPS}   ${M.PHASES[a.phase]}
versiones construidas ${Math.floor(a.built + 0.001)}`; }
      case 'persp': { const p = M.perspAt(M.U(s, 'persp')), k = p.fade > 0.5 ? 0 : Math.floor(p.k + 0.5); return `casos considerados ${M.covered(k).size} de ${M.CASES}${k ? `\nwith ${M.PEOPLE[k - 1].name.toLowerCase()}` : ''}`; }
      case 'pair': { const p = M.pairAt(M.U(s, 'pair')); return `conductor ${p.swap < 0.5 ? 'A' : 'B'}   navegante ${p.swap < 0.5 ? 'B' : 'A'}
líneas escritas ${p.lines} de ${M.PAIR_LINES.length}`; }
      case 'prog': { const g = M.progAt(M.U(s, 'prog')), t = g.k >= 0 ? g.tr[g.k] : null; return `ejecución ${g.run + 1}: entradas ${M.AVG_SETS[g.run].map(num).join(', ')}
total ${t ? num(t.total) : '—'}   n ${t ? num(t.n) : '—'}${t && t.out !== null ? `   displays ${num(t.out)}` : ''}`; }
      case 'io': { const a = M.ioAt(M.U(s, 'io')); return `entrada: ${M.INS[a.k][0]}   salida: ${M.OUTS[a.k][0]}
count ${a.count}`; }
      case 'events': { const e = M.eventsAt(M.U(s, 'events')), t = e.set >= 0 ? M.EV_TRACE[e.set] : null; return `evento ${e.k >= 0 ? `${e.k + 1}: ${M.EV_NAME[e.e]}` : '—'}
count ${t ? num(t.count) : '—'}   mostrado ${t ? t.out.map(num).join(' ') : '—'}`; }
      case 'process': { const p = M.processAt(M.U(s, 'process')); return p.k < 0 ? "incremental e iterativo" : `pieza ${p.k + 1}: ${M.MODULES[p.k]}
pasada ${p.k + 1} de ${M.MODULES.length}`; }
      case 'design': { const d = M.designAt(M.U(s, 'design')); return d.tap.k >= 0 ? `pantalla ${d.tap.k + 1}: ${M.SCREENS[d.tap.k]}
módulo: ${M.MODS[d.tap.k]}` : "investigación → especificación → diseño"; }
      case 'docs': { const d = M.docsAt(M.U(s, 'docs')); return `líneas escritas ${Math.min(d.lines, M.DOC_OWN[1])}
reconocidas ${d.ack > 0.5 ? M.DOC_ACK[1] - M.DOC_ACK[0] + 1 : 0}`; }
      case 'errors': return "sintaxis: no se ejecuta\ntiempo de ejecución: se detiene   lógica: salida incorrecta";
      case 'overflow': { const o = M.overflowAt(M.U(s, 'overflow')); return o.over ? `${M.BIG} + 1 = ${M.BIG + 1} = ${(M.BIG + 1).toString(2)}
${M.BITS} bits guardan como máximo ${M.BIG}: desbordamiento` : `valor ${o.v} = ${M.bits(o.v)}
el mayor en ${M.BITS} bits ${M.BIG}`; }
      case 'testing': { const t = M.testingAt(M.U(s, 'testing')); if (t.k < 0) return `${M.TESTS.length} casos de prueba`; const r = M.TEST_ROWS[t.k]; return `age ${r.age}   esperado $${r.want}${t.p > 0.8 ? `   real $${r.got}` : ''}
${t.p > 0.8 ? (r.ok ? 'pass' : 'fail') : 'running'}`; }
      case 'debug': { const d = M.debugAt(M.U(s, 'debug')), t = d.k >= 0 ? d.tr[d.k] : null; return `${d.run ? 'fixed' : "tal como está escrito"}   num ${t ? num(t.num) : '—'}   max ${t ? num(t.max) : '—'}
mostrado ${t && t.out.length ? t.out.map(num).join(' ') : '—'}`; }
      case 'create': return `Tarea Create + respuesta escrita ${M.EXAM.ptShare}
opción múltiple ${M.EXAM.mcqShare}`;
    }
    return '';
  },
});
export const PRACTICE = {};   // the paid questions are in problems/creative.mjs
