// Chapter 1: using objects and methods, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mi = v => String(v).replace(/^-/, '−');
const line = (lines, k) => k >= 0 ? `running: ${lines[k]}` : "a punto de ejecutarse";

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'refs': { const st = M.stepAt(u, 5), m = M.refsAfter(st.p >= 0.6 ? st.k : st.k - 1); return `${line(M.REFS.lines, st.k)}
score ${m.score ?? '—'}   copy ${m.copy ?? '—'}   ${m.other ? "name y other: un solo objeto" : m.name ? "name → un objeto String" : ''}`; }
      case 'compile': { const a = M.compileAt(u), P = M.COMPILE[a.pass]; return `programa ${a.pass + 1} de 3: ${P.kind}
${a.stopped ? `se detuvo en: ${M.STATIONS[P.stop]}` : `at: ${M.STATIONS[Math.round(a.x)]}`}`; }
      case 'types': { const st = M.stepAt(u, 5), T = M.TYPES[Math.max(st.k, 0)]; return st.k < 0 ? "cinco declaraciones" : `${T.line}\n${T.error ? "no compila: un double no cabe en un int" : `stores ${T.stored}`}`; }
      case 'print': { const st = M.stepAt(u, M.PRINT.length); return st.k < 0 ? "consola vacía" : `${M.PRINT[st.k].includes('println') ? "println: luego una línea nueva" : "print: el cursor se queda"}\n${line(M.PRINT, st.k)}`; }
      case 'arith': { const st = M.stepAt(u, 3, 0.05, 0.84), A = M.ARITH; return `${A.a} bloques en grupos de ${A.b}
${st.k >= 0 ? `${A.lines[st.k].slice(19, -2)} → ${A.out[st.k]}` : ''}`; }
      case 'assign': { const st = M.stepAt(u, 5), m = M.swapAfter(st.p >= 0.6 ? st.k : st.k - 1); return `${line(M.SWAP.lines, st.k)}
a ${m.a ?? '—'}   b ${m.b ?? '—'}   temp ${m.temp ?? '—'}`; }
      case 'cast': { const c = M.castAt(u); return `x = ${mi(c.x)}
(int) x = ${mi(M.trunc(c.x))}   redondeado ${mi(M.round(c.x))}`; }
      case 'overflow': { const st = M.stepAt(u, M.OVF.lines.length); return `n = ${mi(M.ovfAfter(Math.max(st.p >= 0.5 ? st.k : st.k - 1, 0)))}
MAX_VALUE ${M.INT.max}`; }
      case 'compound': { const st = M.stepAt(u, M.COMP.lines.length), d = st.p >= 0.55 ? st.k : st.k - 1; return `${line(M.COMP.lines, st.k)}
score = ${d >= 0 ? M.COMP.vals[d] : '—'}`; }
      case 'api': return "java.lang: String, Math, Integer, Double, Object\njava.util: Scanner, ArrayList";
      case 'method': { const p = M.powAt(u); return `${M.POW.lines[p.line]}\n${p.line ? (p.out ? `imprimió ${M.POW.r}; no devolvió nada` : "println recibe una copia de r") : p.ret > 0.98 ? `r = ${M.POW.r}` : `base ${M.POW.args[0]}   exponente ${M.POW.args[1]}`}`; }
      case 'random': { const r = M.randAt(u), c = M.rollCounts(r.drop); return `tiradas hasta ahora ${Math.floor(r.drop)} de ${M.RAND.k}
${c.map((n, i) => `${i + M.RAND.lo}: ${n}`).join('  ')}`; }
      case 'blueprint': { const g = M.blueprintAt(u), n = g.filter(x => x > 0.95).length; return n === 1 ? "class Book\n1 objeto creado" : `class Book
${n} objetos creados`; }
      case 'newobj': { const p = M.newAt(u); return `${p.line >= 0 ? M.NEWOBJ[p.line] : ''}\n${p.line === 1 ? "c = null: ningún objeto" : p.ref > 0.98 ? "b guarda la referencia" : p.args > 0.98 ? "el constructor asigna title y pages" : p.obj > 0.5 ? "new: memoria para el objeto" : ''}`; }
      case 'call': { const p = M.callAt(u); return `${p.line >= 0 ? M.CALL[p.line] : ''}\n${p.npe ? "c es null: NullPointerException" : p.back > 0.98 ? `p = ${M.BOOKS[0].pages}` : ''}`; }
      case 'concat': { const st = M.stepAt(u, M.CONCAT_RUN.length), r = M.CONCAT_RUN[Math.max(st.k, 0)]; return st.k < 0 ? '' : `${r.line}\n${r.v} → "${r.s}"`; }
      case 'tiles': { const o = M.sopAt(u), op = M.SOPS[o.i]; return `s = "${M.WORD}"
${op.code} devuelve ${op.res}`; }
      case 'compare': { const st = M.stepAt(u, M.CMP.lines.length); return st.k < 0 ? '' : `${M.CMP.lines[st.k]}\n${M.CMP.out[st.k] ? `prints ${M.CMP.out[st.k]}` : ''}`; }
    }
    return '';
  },
});

export const PRACTICE = {};
