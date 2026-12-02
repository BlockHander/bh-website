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
      case 'loop': { const a = M.loopAt(M.U(s, 'loop')); return `第 ${a.lap + 1} 圈，共 ${M.LAPS} 圈   ${M.PHASES[a.phase]}
已构建版本 ${Math.floor(a.built + 0.001)}`; }
      case 'persp': { const p = M.perspAt(M.U(s, 'persp')), k = p.fade > 0.5 ? 0 : Math.floor(p.k + 0.5); return `已考虑的情形 ${M.covered(k).size}，共 ${M.CASES}${k ? `\nwith ${M.PEOPLE[k - 1].name.toLowerCase()}` : ''}`; }
      case 'pair': { const p = M.pairAt(M.U(s, 'pair')); return `驾驶员 ${p.swap < 0.5 ? 'A' : 'B'}   领航员 ${p.swap < 0.5 ? 'B' : 'A'}
已写行数 ${p.lines}，共 ${M.PAIR_LINES.length}`; }
      case 'prog': { const g = M.progAt(M.U(s, 'prog')), t = g.k >= 0 ? g.tr[g.k] : null; return `第 ${g.run + 1} 次运行：输入 ${M.AVG_SETS[g.run].map(num).join(', ')}
total ${t ? num(t.total) : '—'}   n ${t ? num(t.n) : '—'}${t && t.out !== null ? `   displays ${num(t.out)}` : ''}`; }
      case 'io': { const a = M.ioAt(M.U(s, 'io')); return `输入：${M.INS[a.k][0]}   输出：${M.OUTS[a.k][0]}
count ${a.count}`; }
      case 'events': { const e = M.eventsAt(M.U(s, 'events')), t = e.set >= 0 ? M.EV_TRACE[e.set] : null; return `事件 ${e.k >= 0 ? `${e.k + 1}: ${M.EV_NAME[e.e]}` : '—'}
count ${t ? num(t.count) : '—'}   显示 ${t ? t.out.map(num).join(' ') : '—'}`; }
      case 'process': { const p = M.processAt(M.U(s, 'process')); return p.k < 0 ? "增量式与迭代式" : `部分 ${p.k + 1}：${M.MODULES[p.k]}
第 ${p.k + 1} 轮，共 ${M.MODULES.length} 轮`; }
      case 'design': { const d = M.designAt(M.U(s, 'design')); return d.tap.k >= 0 ? `界面 ${d.tap.k + 1}：${M.SCREENS[d.tap.k]}
模块：${M.MODS[d.tap.k]}` : "调查 → 规格说明 → 设计"; }
      case 'docs': { const d = M.docsAt(M.U(s, 'docs')); return `已写行数 ${Math.min(d.lines, M.DOC_OWN[1])}
已注明来源 ${d.ack > 0.5 ? M.DOC_ACK[1] - M.DOC_ACK[0] + 1 : 0}`; }
      case 'errors': return "语法错误：无法运行\n运行时错误：中途停止   逻辑错误：输出错误";
      case 'overflow': { const o = M.overflowAt(M.U(s, 'overflow')); return o.over ? `${M.BIG} + 1 = ${M.BIG + 1} = ${(M.BIG + 1).toString(2)}
${M.BITS} 位最多能存 ${M.BIG}：溢出` : `值 ${o.v} = ${M.bits(o.v)}
${M.BITS} 位中的最大值 ${M.BIG}`; }
      case 'testing': { const t = M.testingAt(M.U(s, 'testing')); if (t.k < 0) return `${M.TESTS.length} 个测试用例`; const r = M.TEST_ROWS[t.k]; return `age ${r.age}   期望 $${r.want}${t.p > 0.8 ? `   实际 $${r.got}` : ''}
${t.p > 0.8 ? (r.ok ? 'pass' : 'fail') : 'running'}`; }
      case 'debug': { const d = M.debugAt(M.U(s, 'debug')), t = d.k >= 0 ? d.tr[d.k] : null; return `${d.run ? 'fixed' : "原样的代码"}   num ${t ? num(t.num) : '—'}   max ${t ? num(t.max) : '—'}
显示 ${t && t.out.length ? t.out.map(num).join(' ') : '—'}`; }
      case 'create': return `Create 任务 + 书面回答 ${M.EXAM.ptShare}
选择题 ${M.EXAM.mcqShare}`;
    }
    return '';
  },
});
export const PRACTICE = {};   // the paid questions are in problems/creative.mjs
