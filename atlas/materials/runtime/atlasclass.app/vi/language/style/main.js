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
nghĩa gốc (denotation): ${M.DENOTE}`; }
      case 'precise': { const v = M.PRECISE.verbs[M.cycle(s, 'precise', M.PRECISE.verbs.length).k]; return `“${v.w}”: ${v.n.length} trên ${M.PRECISE.readings.length} cách hiểu`; }
      case 'tone': { const n = M.toneN(M.U(s, 'tone')), net = M.toneNet(n); return `${n} trên ${M.TONE_W.length} từ đã cân: ${net > 0 ? `+${net}` : net < 0 ? `−${-net}` : '0'}
${net > 1 ? "tự tin, kiên quyết" : net < -1 ? 'fearful' : "đang cân bằng"}`; }
      case 'shift': return `câu ${Math.min(M.SHIFT.length, 1 + Math.floor(M.shiftU(M.U(s, 'shift')) * M.SHIFT.length))} trên ${M.SHIFT.length}
bước ngoặt: câu ${M.HINGE + 1}, “But, alas!”`;
      case 'compare': { const c = M.COMPARE[M.cycle(s, 'compare', M.COMPARE.length).k]; return `${c.name}: ${c.a} ↔ ${c.b}\n${c.who}`; }
      case 'parallel': return `${M.PAR.length} cụm, một khuôn: động từ + any + danh từ
chiasmus: A B / B A`;
      case 'clauses': { const p = M.clauseU(M.U(s, 'clauses')); return p.drop > 0.5 && p.back < 0.5 ? "chỉ có mệnh đề phụ thuộc: một câu cụt" : "độc lập + phụ thuộc: một câu phức"; }
      case 'balance': { const b = M.BAL_STATES[M.cycle(s, 'balance', M.BAL_STATES.length).k]; return `${b.k === 'coord' ? 'coordination' : 'subordination'}
ý chính: ${b.main}`; }
      case 'order': return M.orderW(M.U(s, 'order')) < 0.5 ? "câu tiệm tiến (periodic): mệnh đề chính ở cuối" : "câu tích lũy (cumulative): mệnh đề chính ở đầu";
      case 'joints': { const j = M.JOINTS[M.cycle(s, 'joints', M.JOINTS.length).k]; return `${j.mark}\n${j.job}`; }
      case 'paren': { const m = M.PAREN.marks[M.parenU(M.U(s, 'paren')).k]; return `được tách ra bằng ${m.name}
${m.loud}`; }
      case 'modifier': return M.modU(M.U(s, 'modifier')).fix < 0.5 ? "treo: danh từ đi sau là danh từ sai" : "đã sửa: người thực hiện hành động đi sau bổ ngữ";
      case 'slot': { const at = M.slotAt(s), i = [0, 1, 3, 2][at.k]; return `đang thử (${'ABCD'[i]})
${i === M.SLOT.key ? "hợp với mục đích" : "không hợp"}`; }
    }
    return '';
  },
});
