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
      case 'scale': { const w = M.SCALE[M.cycle(s, 'scale', M.SCALE.length).k]; return `“${w.w}”：${M.feel(w.c)}
字義（denotation）：${M.DENOTE}`; }
      case 'precise': { const v = M.PRECISE.verbs[M.cycle(s, 'precise', M.PRECISE.verbs.length).k]; return `“${v.w}”：${M.PRECISE.readings.length} 通りの読みのうち ${v.n.length}`; }
      case 'tone': { const n = M.toneN(M.U(s, 'tone')), net = M.toneNet(n); return `${M.TONE_W.length} 語のうち ${n} 語を計量：${net > 0 ? `+${net}` : net < 0 ? `−${-net}` : '0'}
${net > 1 ? "自信に満ち、断固としている" : net < -1 ? 'fearful' : "均衡の中"}`; }
      case 'shift': return `${M.SHIFT.length} 文のうち ${Math.min(M.SHIFT.length, 1 + Math.floor(M.shiftU(M.U(s, 'shift')) * M.SHIFT.length))} 文目
転換点：${M.HINGE + 1} 文目、“But, alas!”`;
      case 'compare': { const c = M.COMPARE[M.cycle(s, 'compare', M.COMPARE.length).k]; return `${c.name}: ${c.a} ↔ ${c.b}\n${c.who}`; }
      case 'parallel': return `${M.PAR.length} 個の句、1つの形：動詞 + any + 名詞
交差配列法（chiasmus）：A B / B A`;
      case 'clauses': { const p = M.clauseU(M.U(s, 'clauses')); return p.drop > 0.5 && p.back < 0.5 ? "従属節だけでは断片になる" : "独立節 + 従属節：複文"; }
      case 'balance': { const b = M.BAL_STATES[M.cycle(s, 'balance', M.BAL_STATES.length).k]; return `${b.k === 'coord' ? 'coordination' : 'subordination'}
主旨：${b.main}`; }
      case 'order': return M.orderW(M.U(s, 'order')) < 0.5 ? "掉尾文（periodic）：主節が最後" : "散列文（cumulative）：主節が先";
      case 'joints': { const j = M.JOINTS[M.cycle(s, 'joints', M.JOINTS.length).k]; return `${j.mark}\n${j.job}`; }
      case 'paren': { const m = M.PAREN.marks[M.parenU(M.U(s, 'paren')).k]; return `${m.name} で区切る
${m.loud}`; }
      case 'modifier': return M.modU(M.U(s, 'modifier')).fix < 0.5 ? "懸垂：誤った名詞が続く" : "修正：修飾語の後に行為者が続く";
      case 'slot': { const at = M.slotAt(s), i = [0, 1, 3, 2][at.k]; return `試している（${'ABCD'[i]}）
${i === M.SLOT.key ? "目的に合っている" : "合っていない"}`; }
    }
    return '';
  },
});
