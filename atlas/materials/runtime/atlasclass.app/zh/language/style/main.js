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
字面义:${M.DENOTE}`; }
      case 'precise': { const v = M.PRECISE.verbs[M.cycle(s, 'precise', M.PRECISE.verbs.length).k]; return `“${v.w}”:${M.PRECISE.readings.length} 种解读中的 ${v.n.length} 种`; }
      case 'tone': { const n = M.toneN(M.U(s, 'tone')), net = M.toneNet(n); return `已称量 ${n} / ${M.TONE_W.length}:${net > 0 ? `+${net}` : net < 0 ? `−${-net}` : '0'}
${net > 1 ? "自信、坚决" : net < -1 ? 'fearful' : "处于平衡"}`; }
      case 'shift': return `第 ${Math.min(M.SHIFT.length, 1 + Math.floor(M.shiftU(M.U(s, 'shift')) * M.SHIFT.length))} 句,共 ${M.SHIFT.length} 句
转折:第 ${M.HINGE + 1} 句,“But, alas!”`;
      case 'compare': { const c = M.COMPARE[M.cycle(s, 'compare', M.COMPARE.length).k]; return `${c.name}: ${c.a} ↔ ${c.b}\n${c.who}`; }
      case 'parallel': return `${M.PAR.length} 个短语,同一结构:动词 + any + 名词
交错配列(chiasmus):A B / B A`;
      case 'clauses': { const p = M.clauseU(M.U(s, 'clauses')); return p.drop > 0.5 && p.back < 0.5 ? "单独的从属分句:句子片段(fragment)" : "独立分句 + 从属分句:复杂句"; }
      case 'balance': { const b = M.BAL_STATES[M.cycle(s, 'balance', M.BAL_STATES.length).k]; return `${b.k === 'coord' ? 'coordination' : 'subordination'}
主旨:${b.main}`; }
      case 'order': return M.orderW(M.U(s, 'order')) < 0.5 ? "圆周句(periodic):主句在最后" : "松散句(cumulative):主句在最前";
      case 'joints': { const j = M.JOINTS[M.cycle(s, 'joints', M.JOINTS.length).k]; return `${j.mark}\n${j.job}`; }
      case 'paren': { const m = M.PAREN.marks[M.parenU(M.U(s, 'paren')).k]; return `用 ${m.name} 隔开
${m.loud}`; }
      case 'modifier': return M.modU(M.U(s, 'modifier')).fix < 0.5 ? "悬垂:后面跟着的名词不对" : "改正:动作的执行者紧跟在修饰语后面";
      case 'slot': { const at = M.slotAt(s), i = [0, 1, 3, 2][at.k]; return `试放(${'ABCD'[i]})
${i === M.SLOT.key ? "符合写作目的" : "不符合"}`; }
    }
    return '';
  },
});
