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
      case 'loop': { const a = M.loopAt(M.U(s, 'loop')); return `周 ${a.lap + 1} / ${M.LAPS}   ${M.PHASES[a.phase]}
作られたバージョン ${Math.floor(a.built + 0.001)}`; }
      case 'persp': { const p = M.perspAt(M.U(s, 'persp')), k = p.fade > 0.5 ? 0 : Math.floor(p.k + 0.5); return `考慮された場合 ${M.covered(k).size} / ${M.CASES}${k ? `\nwith ${M.PEOPLE[k - 1].name.toLowerCase()}` : ''}`; }
      case 'pair': { const p = M.pairAt(M.U(s, 'pair')); return `ドライバー ${p.swap < 0.5 ? 'A' : 'B'}   ナビゲーター ${p.swap < 0.5 ? 'B' : 'A'}
書かれた行 ${p.lines} / ${M.PAIR_LINES.length}`; }
      case 'prog': { const g = M.progAt(M.U(s, 'prog')), t = g.k >= 0 ? g.tr[g.k] : null; return `実行 ${g.run + 1}: 入力 ${M.AVG_SETS[g.run].map(num).join(', ')}
total ${t ? num(t.total) : '—'}   n ${t ? num(t.n) : '—'}${t && t.out !== null ? `   displays ${num(t.out)}` : ''}`; }
      case 'io': { const a = M.ioAt(M.U(s, 'io')); return `入力: ${M.INS[a.k][0]}   出力: ${M.OUTS[a.k][0]}
count ${a.count}`; }
      case 'events': { const e = M.eventsAt(M.U(s, 'events')), t = e.set >= 0 ? M.EV_TRACE[e.set] : null; return `イベント ${e.k >= 0 ? `${e.k + 1}: ${M.EV_NAME[e.e]}` : '—'}
count ${t ? num(t.count) : '—'}   表示 ${t ? t.out.map(num).join(' ') : '—'}`; }
      case 'process': { const p = M.processAt(M.U(s, 'process')); return p.k < 0 ? "漸進的と反復的" : `部分 ${p.k + 1}: ${M.MODULES[p.k]}
反復 ${p.k + 1} / ${M.MODULES.length}`; }
      case 'design': { const d = M.designAt(M.U(s, 'design')); return d.tap.k >= 0 ? `画面 ${d.tap.k + 1}: ${M.SCREENS[d.tap.k]}
モジュール: ${M.MODS[d.tap.k]}` : "調査 → 仕様 → 設計"; }
      case 'docs': { const d = M.docsAt(M.U(s, 'docs')); return `書かれた行 ${Math.min(d.lines, M.DOC_OWN[1])}
出典の明記 ${d.ack > 0.5 ? M.DOC_ACK[1] - M.DOC_ACK[0] + 1 : 0}`; }
      case 'errors': return "構文: 実行されない\n実行時: 止まる   論理: 出力が誤り";
      case 'overflow': { const o = M.overflowAt(M.U(s, 'overflow')); return o.over ? `${M.BIG} + 1 = ${M.BIG + 1} = ${(M.BIG + 1).toString(2)}
${M.BITS} ビットで保持できるのは最大 ${M.BIG}: オーバーフロー` : `値 ${o.v} = ${M.bits(o.v)}
${M.BITS} ビットでの最大値 ${M.BIG}`; }
      case 'testing': { const t = M.testingAt(M.U(s, 'testing')); if (t.k < 0) return `${M.TESTS.length} 個のテストケース`; const r = M.TEST_ROWS[t.k]; return `age ${r.age}   期待される値 $${r.want}${t.p > 0.8 ? `   実際の値 $${r.got}` : ''}
${t.p > 0.8 ? (r.ok ? 'pass' : 'fail') : 'running'}`; }
      case 'debug': { const d = M.debugAt(M.U(s, 'debug')), t = d.k >= 0 ? d.tr[d.k] : null; return `${d.run ? 'fixed' : "書かれたとおり"}   num ${t ? num(t.num) : '—'}   max ${t ? num(t.max) : '—'}
表示 ${t && t.out.length ? t.out.map(num).join(' ') : '—'}`; }
      case 'create': return `Create タスク + 記述式の解答 ${M.EXAM.ptShare}
選択問題 ${M.EXAM.mcqShare}`;
    }
    return '';
  },
});
export const PRACTICE = {};   // the paid questions are in problems/creative.mjs
