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
      case 'loop': { const a = M.loopAt(M.U(s, 'loop')); return `${M.LAPS}바퀴 중 ${a.lap + 1}바퀴   ${M.PHASES[a.phase]}
만든 버전 ${Math.floor(a.built + 0.001)}`; }
      case 'persp': { const p = M.perspAt(M.U(s, 'persp')), k = p.fade > 0.5 ? 0 : Math.floor(p.k + 0.5); return `${M.CASES}개 중 고려한 경우 ${M.covered(k).size}개${k ? `\nwith ${M.PEOPLE[k - 1].name.toLowerCase()}` : ''}`; }
      case 'pair': { const p = M.pairAt(M.U(s, 'pair')); return `운전자 ${p.swap < 0.5 ? 'A' : 'B'}   길잡이 ${p.swap < 0.5 ? 'B' : 'A'}
작성한 줄 ${M.PAIR_LINES.length}줄 중 ${p.lines}줄`; }
      case 'prog': { const g = M.progAt(M.U(s, 'prog')), t = g.k >= 0 ? g.tr[g.k] : null; return `실행 ${g.run + 1}: 입력 ${M.AVG_SETS[g.run].map(num).join(', ')}
total ${t ? num(t.total) : '—'}   n ${t ? num(t.n) : '—'}${t && t.out !== null ? `   displays ${num(t.out)}` : ''}`; }
      case 'io': { const a = M.ioAt(M.U(s, 'io')); return `입력: ${M.INS[a.k][0]}   출력: ${M.OUTS[a.k][0]}
count ${a.count}`; }
      case 'events': { const e = M.eventsAt(M.U(s, 'events')), t = e.set >= 0 ? M.EV_TRACE[e.set] : null; return `이벤트 ${e.k >= 0 ? `${e.k + 1}: ${M.EV_NAME[e.e]}` : '—'}
count ${t ? num(t.count) : '—'}   표시 ${t ? t.out.map(num).join(' ') : '—'}`; }
      case 'process': { const p = M.processAt(M.U(s, 'process')); return p.k < 0 ? "점진적이고 반복적" : `조각 ${p.k + 1}: ${M.MODULES[p.k]}
${M.MODULES.length}번 중 ${p.k + 1}번째`; }
      case 'design': { const d = M.designAt(M.U(s, 'design')); return d.tap.k >= 0 ? `화면 ${d.tap.k + 1}: ${M.SCREENS[d.tap.k]}
모듈: ${M.MODS[d.tap.k]}` : "조사 → 명세 → 설계"; }
      case 'docs': { const d = M.docsAt(M.U(s, 'docs')); return `작성한 줄 ${Math.min(d.lines, M.DOC_OWN[1])}
확인함 ${d.ack > 0.5 ? M.DOC_ACK[1] - M.DOC_ACK[0] + 1 : 0}`; }
      case 'errors': return "구문 오류: 실행되지 않음\n런타임 오류: 멈춤   논리 오류: 잘못된 출력";
      case 'overflow': { const o = M.overflowAt(M.U(s, 'overflow')); return o.over ? `${M.BIG} + 1 = ${M.BIG + 1} = ${(M.BIG + 1).toString(2)}
${M.BITS}비트가 담을 수 있는 최댓값은 ${M.BIG}: 오버플로` : `값 ${o.v} = ${M.bits(o.v)}
${M.BITS}비트로 나타낼 수 있는 최댓값 ${M.BIG}`; }
      case 'testing': { const t = M.testingAt(M.U(s, 'testing')); if (t.k < 0) return `테스트 케이스 ${M.TESTS.length}개`; const r = M.TEST_ROWS[t.k]; return `age ${r.age}   예상 $${r.want}${t.p > 0.8 ? `   실제 $${r.got}` : ''}
${t.p > 0.8 ? (r.ok ? 'pass' : 'fail') : 'running'}`; }
      case 'debug': { const d = M.debugAt(M.U(s, 'debug')), t = d.k >= 0 ? d.tr[d.k] : null; return `${d.run ? 'fixed' : "작성한 그대로"}   num ${t ? num(t.num) : '—'}   max ${t ? num(t.max) : '—'}
표시 ${t && t.out.length ? t.out.map(num).join(' ') : '—'}`; }
      case 'create': return `Create 수행 과제 + 서술형 답안 ${M.EXAM.ptShare}
객관식 ${M.EXAM.mcqShare}`;
    }
    return '';
  },
});
export const PRACTICE = {};   // the paid questions are in problems/creative.mjs
