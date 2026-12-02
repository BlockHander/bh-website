// Chapter 1: using objects and methods, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mi = v => String(v).replace(/^-/, '−');
const line = (lines, k) => k >= 0 ? `running: ${lines[k]}` : "実行前";

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'refs': { const st = M.stepAt(u, 5), m = M.refsAfter(st.p >= 0.6 ? st.k : st.k - 1); return `${line(M.REFS.lines, st.k)}
score ${m.score ?? '—'}   copy ${m.copy ?? '—'}   ${m.other ? "name と other：1つのオブジェクト" : m.name ? "name → String オブジェクト" : ''}`; }
      case 'compile': { const a = M.compileAt(u), P = M.COMPILE[a.pass]; return `プログラム ${a.pass + 1}／3：${P.kind}
${a.stopped ? `停止した位置：${M.STATIONS[P.stop]}` : `at: ${M.STATIONS[Math.round(a.x)]}`}`; }
      case 'types': { const st = M.stepAt(u, 5), T = M.TYPES[Math.max(st.k, 0)]; return st.k < 0 ? "5つの宣言" : `${T.line}\n${T.error ? "コンパイルできません：double は int に収まらない" : `stores ${T.stored}`}`; }
      case 'print': { const st = M.stepAt(u, M.PRINT.length); return st.k < 0 ? "コンソールは空" : `${M.PRINT[st.k].includes('println') ? "println：その後に改行する" : "print：カーソルはそのまま"}\n${line(M.PRINT, st.k)}`; }
      case 'arith': { const st = M.stepAt(u, 3, 0.05, 0.84), A = M.ARITH; return `${A.b}個ずつのグループで${A.a}個のブロック
${st.k >= 0 ? `${A.lines[st.k].slice(19, -2)} → ${A.out[st.k]}` : ''}`; }
      case 'assign': { const st = M.stepAt(u, 5), m = M.swapAfter(st.p >= 0.6 ? st.k : st.k - 1); return `${line(M.SWAP.lines, st.k)}
a ${m.a ?? '—'}   b ${m.b ?? '—'}   temp ${m.temp ?? '—'}`; }
      case 'cast': { const c = M.castAt(u); return `x = ${mi(c.x)}
(int) x = ${mi(M.trunc(c.x))}   四捨五入 ${mi(M.round(c.x))}`; }
      case 'overflow': { const st = M.stepAt(u, M.OVF.lines.length); return `n = ${mi(M.ovfAfter(Math.max(st.p >= 0.5 ? st.k : st.k - 1, 0)))}
MAX_VALUE ${M.INT.max}`; }
      case 'compound': { const st = M.stepAt(u, M.COMP.lines.length), d = st.p >= 0.55 ? st.k : st.k - 1; return `${line(M.COMP.lines, st.k)}
score = ${d >= 0 ? M.COMP.vals[d] : '—'}`; }
      case 'api': return "java.lang: String, Math, Integer, Double, Object\njava.util: Scanner, ArrayList";
      case 'method': { const p = M.powAt(u); return `${M.POW.lines[p.line]}\n${p.line ? (p.out ? `${M.POW.r}を出力。戻り値なし` : "println は r のコピーを受け取る") : p.ret > 0.98 ? `r = ${M.POW.r}` : `底 ${M.POW.args[0]}   指数 ${M.POW.args[1]}`}`; }
      case 'random': { const r = M.randAt(u), c = M.rollCounts(r.drop); return `ここまでのサイコロの回数 ${Math.floor(r.drop)}／${M.RAND.k}
${c.map((n, i) => `${i + M.RAND.lo}: ${n}`).join('  ')}`; }
      case 'blueprint': { const g = M.blueprintAt(u), n = g.filter(x => x > 0.95).length; return n === 1 ? "class Book\n1 個のオブジェクトを作成" : `class Book
${n} 個のオブジェクトを作成`; }
      case 'newobj': { const p = M.newAt(u); return `${p.line >= 0 ? M.NEWOBJ[p.line] : ''}\n${p.line === 1 ? "c = null：オブジェクトなし" : p.ref > 0.98 ? "b は参照を持つ" : p.args > 0.98 ? "コンストラクタが title と pages を設定する" : p.obj > 0.5 ? "new：オブジェクト用のメモリ" : ''}`; }
      case 'call': { const p = M.callAt(u); return `${p.line >= 0 ? M.CALL[p.line] : ''}\n${p.npe ? "c は null：NullPointerException" : p.back > 0.98 ? `p = ${M.BOOKS[0].pages}` : ''}`; }
      case 'concat': { const st = M.stepAt(u, M.CONCAT_RUN.length), r = M.CONCAT_RUN[Math.max(st.k, 0)]; return st.k < 0 ? '' : `${r.line}\n${r.v} → "${r.s}"`; }
      case 'tiles': { const o = M.sopAt(u), op = M.SOPS[o.i]; return `s = "${M.WORD}"
${op.code}は${op.res}を返す`; }
      case 'compare': { const st = M.stepAt(u, M.CMP.lines.length); return st.k < 0 ? '' : `${M.CMP.lines[st.k]}\n${M.CMP.out[st.k] ? `prints ${M.CMP.out[st.k]}` : ''}`; }
    }
    return '';
  },
});

export const PRACTICE = {};
