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
已建構的版本 ${Math.floor(a.built + 0.001)}`; }
      case 'persp': { const p = M.perspAt(M.U(s, 'persp')), k = p.fade > 0.5 ? 0 : Math.floor(p.k + 0.5); return `已考慮的情況 ${M.covered(k).size} / ${M.CASES}${k ? `\nwith ${M.PEOPLE[k - 1].name.toLowerCase()}` : ''}`; }
      case 'pair': { const p = M.pairAt(M.U(s, 'pair')); return `駕駛 ${p.swap < 0.5 ? 'A' : 'B'}   領航員 ${p.swap < 0.5 ? 'B' : 'A'}
已寫的行數 ${p.lines} / ${M.PAIR_LINES.length}`; }
      case 'prog': { const g = M.progAt(M.U(s, 'prog')), t = g.k >= 0 ? g.tr[g.k] : null; return `第 ${g.run + 1} 次執行：輸入 ${M.AVG_SETS[g.run].map(num).join(', ')}
total ${t ? num(t.total) : '—'}   n ${t ? num(t.n) : '—'}${t && t.out !== null ? `   displays ${num(t.out)}` : ''}`; }
      case 'io': { const a = M.ioAt(M.U(s, 'io')); return `輸入：${M.INS[a.k][0]}   輸出：${M.OUTS[a.k][0]}
count ${a.count}`; }
      case 'events': { const e = M.eventsAt(M.U(s, 'events')), t = e.set >= 0 ? M.EV_TRACE[e.set] : null; return `事件 ${e.k >= 0 ? `${e.k + 1}: ${M.EV_NAME[e.e]}` : '—'}
count ${t ? num(t.count) : '—'}   顯示 ${t ? t.out.map(num).join(' ') : '—'}`; }
      case 'process': { const p = M.processAt(M.U(s, 'process')); return p.k < 0 ? "漸進式與迭代式" : `部分 ${p.k + 1}：${M.MODULES[p.k]}
第 ${p.k + 1} 回合，共 ${M.MODULES.length} 回合`; }
      case 'design': { const d = M.designAt(M.U(s, 'design')); return d.tap.k >= 0 ? `畫面 ${d.tap.k + 1}：${M.SCREENS[d.tap.k]}
模組：${M.MODS[d.tap.k]}` : "調查 → 規格 → 設計"; }
      case 'docs': { const d = M.docsAt(M.U(s, 'docs')); return `已寫的行數 ${Math.min(d.lines, M.DOC_OWN[1])}
已標明出處 ${d.ack > 0.5 ? M.DOC_ACK[1] - M.DOC_ACK[0] + 1 : 0}`; }
      case 'errors': return "語法：無法執行\n執行階段：中途停止   邏輯：輸出錯誤";
      case 'overflow': { const o = M.overflowAt(M.U(s, 'overflow')); return o.over ? `${M.BIG} + 1 = ${M.BIG + 1} = ${(M.BIG + 1).toString(2)}
${M.BITS} 位元最多能存 ${M.BIG}：溢位` : `值 ${o.v} = ${M.bits(o.v)}
${M.BITS} 位元中最大的是 ${M.BIG}`; }
      case 'testing': { const t = M.testingAt(M.U(s, 'testing')); if (t.k < 0) return `${M.TESTS.length} 個測試案例`; const r = M.TEST_ROWS[t.k]; return `age ${r.age}   預期 $${r.want}${t.p > 0.8 ? `   實際 $${r.got}` : ''}
${t.p > 0.8 ? (r.ok ? 'pass' : 'fail') : 'running'}`; }
      case 'debug': { const d = M.debugAt(M.U(s, 'debug')), t = d.k >= 0 ? d.tr[d.k] : null; return `${d.run ? 'fixed' : "依原來所寫"}   num ${t ? num(t.num) : '—'}   max ${t ? num(t.max) : '—'}
顯示 ${t && t.out.length ? t.out.map(num).join(' ') : '—'}`; }
      case 'create': return `Create 任務 + 書面作答 ${M.EXAM.ptShare}
選擇題 ${M.EXAM.mcqShare}`;
    }
    return '';
  },
});
export const PRACTICE = {};   // the paid questions are in problems/creative.mjs
