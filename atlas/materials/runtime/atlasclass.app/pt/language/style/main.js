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
denotação: ${M.DENOTE}`; }
      case 'precise': { const v = M.PRECISE.verbs[M.cycle(s, 'precise', M.PRECISE.verbs.length).k]; return `“${v.w}”: ${v.n.length} de ${M.PRECISE.readings.length} leituras`; }
      case 'tone': { const n = M.toneN(M.U(s, 'tone')), net = M.toneNet(n); return `${n} de ${M.TONE_W.length} pesadas: ${net > 0 ? `+${net}` : net < 0 ? `−${-net}` : '0'}
${net > 1 ? "confiante, resoluto" : net < -1 ? 'fearful' : "em equilíbrio"}`; }
      case 'shift': return `frase ${Math.min(M.SHIFT.length, 1 + Math.floor(M.shiftU(M.U(s, 'shift')) * M.SHIFT.length))} de ${M.SHIFT.length}
a virada: frase ${M.HINGE + 1}, “But, alas!”`;
      case 'compare': { const c = M.COMPARE[M.cycle(s, 'compare', M.COMPARE.length).k]; return `${c.name}: ${c.a} ↔ ${c.b}\n${c.who}`; }
      case 'parallel': return `expressões: ${M.PAR.length}, um só molde: verbo + any + substantivo
quiasmo: A B / B A`;
      case 'clauses': { const p = M.clauseU(M.U(s, 'clauses')); return p.drop > 0.5 && p.back < 0.5 ? "oração dependente sozinha: um fragmento" : "independente + dependente: um período composto por subordinação"; }
      case 'balance': { const b = M.BAL_STATES[M.cycle(s, 'balance', M.BAL_STATES.length).k]; return `${b.k === 'coord' ? 'coordination' : 'subordination'}
ideia principal: ${b.main}`; }
      case 'order': return M.orderW(M.U(s, 'order')) < 0.5 ? "período periódico: oração principal por último" : "período cumulativo: oração principal primeiro";
      case 'joints': { const j = M.JOINTS[M.cycle(s, 'joints', M.JOINTS.length).k]; return `${j.mark}\n${j.job}`; }
      case 'paren': { const m = M.PAREN.marks[M.parenU(M.U(s, 'paren')).k]; return `isolado com ${m.name}
${m.loud}`; }
      case 'modifier': return M.modU(M.U(s, 'modifier')).fix < 0.5 ? "pendente: o substantivo errado vem depois" : "corrigido: quem age vem depois do modificador";
      case 'slot': { const at = M.slotAt(s), i = [0, 1, 3, 2][at.k]; return `testando (${'ABCD'[i]})
${i === M.SLOT.key ? "serve ao propósito" : "não serve"}`; }
    }
    return '';
  },
});
