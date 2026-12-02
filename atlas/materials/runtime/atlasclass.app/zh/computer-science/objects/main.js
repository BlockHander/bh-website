// Chapter 1: using objects and methods, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mi = v => String(v).replace(/^-/, '−');
const line = (lines, k) => k >= 0 ? `running: ${lines[k]}` : "即将运行";

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'refs': { const st = M.stepAt(u, 5), m = M.refsAfter(st.p >= 0.6 ? st.k : st.k - 1); return `${line(M.REFS.lines, st.k)}
score ${m.score ?? '—'}   copy ${m.copy ?? '—'}   ${m.other ? "name 和 other：同一个对象" : m.name ? "name → 一个 String 对象" : ''}`; }
      case 'compile': { const a = M.compileAt(u), P = M.COMPILE[a.pass]; return `第 ${a.pass + 1} 个程序（共 3 个）：${P.kind}
${a.stopped ? `停在：${M.STATIONS[P.stop]}` : `at: ${M.STATIONS[Math.round(a.x)]}`}`; }
      case 'types': { const st = M.stepAt(u, 5), T = M.TYPES[Math.max(st.k, 0)]; return st.k < 0 ? "5 个声明" : `${T.line}\n${T.error ? "无法编译：double 放不进 int" : `stores ${T.stored}`}`; }
      case 'print': { const st = M.stepAt(u, M.PRINT.length); return st.k < 0 ? "控制台为空" : `${M.PRINT[st.k].includes('println') ? "println：然后换行" : "print：光标不动"}\n${line(M.PRINT, st.k)}`; }
      case 'arith': { const st = M.stepAt(u, 3, 0.05, 0.84), A = M.ARITH; return `${A.a} 个方块，每 ${A.b} 个一组
${st.k >= 0 ? `${A.lines[st.k].slice(19, -2)} → ${A.out[st.k]}` : ''}`; }
      case 'assign': { const st = M.stepAt(u, 5), m = M.swapAfter(st.p >= 0.6 ? st.k : st.k - 1); return `${line(M.SWAP.lines, st.k)}
a ${m.a ?? '—'}   b ${m.b ?? '—'}   temp ${m.temp ?? '—'}`; }
      case 'cast': { const c = M.castAt(u); return `x = ${mi(c.x)}
(int) x = ${mi(M.trunc(c.x))}   四舍五入 ${mi(M.round(c.x))}`; }
      case 'overflow': { const st = M.stepAt(u, M.OVF.lines.length); return `n = ${mi(M.ovfAfter(Math.max(st.p >= 0.5 ? st.k : st.k - 1, 0)))}
MAX_VALUE ${M.INT.max}`; }
      case 'compound': { const st = M.stepAt(u, M.COMP.lines.length), d = st.p >= 0.55 ? st.k : st.k - 1; return `${line(M.COMP.lines, st.k)}
score = ${d >= 0 ? M.COMP.vals[d] : '—'}`; }
      case 'api': return "java.lang: String, Math, Integer, Double, Object\njava.util: Scanner, ArrayList";
      case 'method': { const p = M.powAt(u); return `${M.POW.lines[p.line]}\n${p.line ? (p.out ? `输出了 ${M.POW.r}；没有返回值` : "println 得到 r 的副本") : p.ret > 0.98 ? `r = ${M.POW.r}` : `base ${M.POW.args[0]}   exponent ${M.POW.args[1]}`}`; }
      case 'random': { const r = M.randAt(u), c = M.rollCounts(r.drop); return `已掷 ${Math.floor(r.drop)} 次，共 ${M.RAND.k} 次
${c.map((n, i) => `${i + M.RAND.lo}: ${n}`).join('  ')}`; }
      case 'blueprint': { const g = M.blueprintAt(u), n = g.filter(x => x > 0.95).length; return n === 1 ? "class Book\n已创建 1 个对象" : `class Book
已创建 ${n} 个对象`; }
      case 'newobj': { const p = M.newAt(u); return `${p.line >= 0 ? M.NEWOBJ[p.line] : ''}\n${p.line === 1 ? "c = null：没有对象" : p.ref > 0.98 ? "b 保存着该引用" : p.args > 0.98 ? "构造方法设置 title 和 pages" : p.obj > 0.5 ? "new：为对象分配内存" : ''}`; }
      case 'call': { const p = M.callAt(u); return `${p.line >= 0 ? M.CALL[p.line] : ''}\n${p.npe ? "c 为 null：NullPointerException" : p.back > 0.98 ? `p = ${M.BOOKS[0].pages}` : ''}`; }
      case 'concat': { const st = M.stepAt(u, M.CONCAT_RUN.length), r = M.CONCAT_RUN[Math.max(st.k, 0)]; return st.k < 0 ? '' : `${r.line}\n${r.v} → "${r.s}"`; }
      case 'tiles': { const o = M.sopAt(u), op = M.SOPS[o.i]; return `s = "${M.WORD}"
${op.code} 返回 ${op.res}`; }
      case 'compare': { const st = M.stepAt(u, M.CMP.lines.length); return st.k < 0 ? '' : `${M.CMP.lines[st.k]}\n${M.CMP.out[st.k] ? `prints ${M.CMP.out[st.k]}` : ''}`; }
    }
    return '';
  },
});

export const PRACTICE = {};
