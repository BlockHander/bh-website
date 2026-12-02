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
      case 'scale': { const w = M.SCALE[M.cycle(s, 'scale', M.SCALE.length).k]; return `“${w.w}”:${M.feel(w.c)}
字面義:${M.DENOTE}`; }
      case 'precise': { const v = M.PRECISE.verbs[M.cycle(s, 'precise', M.PRECISE.verbs.length).k]; return `“${v.w}”:${M.PRECISE.readings.length} 種解讀中的 ${v.n.length} 種`; }
      case 'tone': { const n = M.toneN(M.U(s, 'tone')), net = M.toneNet(n); return `已秤量 ${M.TONE_W.length} 個中的 ${n} 個:${net > 0 ? `+${net}` : net < 0 ? `−${-net}` : '0'}
${net > 1 ? "有自信、堅決" : net < -1 ? 'fearful' : "處於平衡"}`; }
      case 'shift': return `第 ${Math.min(M.SHIFT.length, 1 + Math.floor(M.shiftU(M.U(s, 'shift')) * M.SHIFT.length))} 句,共 ${M.SHIFT.length} 句
轉折:第 ${M.HINGE + 1} 句,“But, alas!”`;
      case 'compare': { const c = M.COMPARE[M.cycle(s, 'compare', M.COMPARE.length).k]; return `${c.name}: ${c.a} ↔ ${c.b}\n${c.who}`; }
      case 'parallel': return `${M.PAR.length} 個片語,同一種形式:動詞 + any + 名詞
交錯配列:A B / B A`;
      case 'clauses': { const p = M.clauseU(M.U(s, 'clauses')); return p.drop > 0.5 && p.back < 0.5 ? "單獨的附屬子句:片段" : "獨立子句 + 附屬子句:複合句(complex sentence)"; }
      case 'balance': { const b = M.BAL_STATES[M.cycle(s, 'balance', M.BAL_STATES.length).k]; return `${b.k === 'coord' ? 'coordination' : 'subordination'}
主旨:${b.main}`; }
      case 'order': return M.orderW(M.U(s, 'order')) < 0.5 ? "掉尾句(periodic):主要子句在最後" : "鬆散句(cumulative):主要子句在最前";
      case 'joints': { const j = M.JOINTS[M.cycle(s, 'joints', M.JOINTS.length).k]; return `${j.mark}\n${j.job}`; }
      case 'paren': { const m = M.PAREN.marks[M.parenU(M.U(s, 'paren')).k]; return `以${m.name}隔開
${m.loud}`; }
      case 'modifier': return M.modU(M.U(s, 'modifier')).fix < 0.5 ? "懸垂:接在後面的是錯誤的名詞" : "已修正:修飾語後面接的是動作的執行者";
      case 'slot': { const at = M.slotAt(s), i = [0, 1, 3, 2][at.k]; return `試放 (${'ABCD'[i]})
${i === M.SLOT.key ? "符合目的" : "不符合"}`; }
    }
    return '';
  },
});
