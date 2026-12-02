// Chapter 4: style, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'row': return M.rowStep(M.U(s, 'row'));
      case 'scale': { const w = M.SCALE[M.cycle(s, 'scale', M.SCALE.length).k]; return `“${w.w}”: ${M.feel(w.c)}
사전적 의미: ${M.DENOTE}`; }
      case 'precise': { const v = M.PRECISE.verbs[M.cycle(s, 'precise', M.PRECISE.verbs.length).k]; return `“${v.w}”: 해석 ${M.PRECISE.readings.length}개 중 ${v.n.length}개`; }
      case 'tone': { const n = M.toneN(M.U(s, 'tone')), net = M.toneNet(n); return `${M.TONE_W.length}개 중 ${n}개 저울에 올림: ${net > 0 ? `+${net}` : net < 0 ? `−${-net}` : '0'}
${net > 1 ? "자신감 있고 단호함" : net < -1 ? 'fearful' : "균형 상태"}`; }
      case 'shift': return `${M.SHIFT.length}개 문장 중 ${Math.min(M.SHIFT.length, 1 + Math.floor(M.shiftU(M.U(s, 'shift')) * M.SHIFT.length))}번째
전환: ${M.HINGE + 1}번째 문장, “But, alas!”`;
      case 'compare': { const c = M.COMPARE[M.cycle(s, 'compare', M.COMPARE.length).k]; return `${c.name}: ${c.a} ↔ ${c.b}\n${c.who}`; }
      case 'parallel': return `구 ${M.PAR.length}개, 형태는 하나: 동사 + any + 명사
교차 대구(chiasmus): A B / B A`;
      case 'clauses': { const p = M.clauseU(M.U(s, 'clauses')); return p.drop > 0.5 && p.back < 0.5 ? "종속절만 있음: 문장 조각" : "독립절 + 종속절: 복문"; }
      case 'balance': { const b = M.BAL_STATES[M.cycle(s, 'balance', M.BAL_STATES.length).k]; return `${b.k === 'coord' ? 'coordination' : 'subordination'}
핵심 생각: ${b.main}`; }
      case 'order': return M.orderW(M.U(s, 'order')) < 0.5 ? "도미문: 주절이 마지막" : "산개문: 주절이 처음";
      case 'joints': { const j = M.JOINTS[M.cycle(s, 'joints', M.JOINTS.length).k]; return `${j.mark}\n${j.job}`; }
      case 'paren': { const m = M.PAREN.marks[M.parenU(M.U(s, 'paren')).k]; return `분리하는 부호: ${m.name}
${m.loud}`; }
      case 'modifier': return M.modU(M.U(s, 'modifier')).fix < 0.5 ? "현수: 엉뚱한 명사가 뒤따름" : "고침: 행위자가 수식어 뒤에 옴";
      case 'slot': { const at = M.slotAt(s), i = [0, 1, 3, 2][at.k]; return `시도 중 (${'ABCD'[i]})
${i === M.SLOT.key ? "목적에 맞음" : "맞지 않음"}`; }
    }
    return '';
  },
});
