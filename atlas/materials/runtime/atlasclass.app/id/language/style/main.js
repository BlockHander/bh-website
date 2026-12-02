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
denotasi: ${M.DENOTE}`; }
      case 'precise': { const v = M.PRECISE.verbs[M.cycle(s, 'precise', M.PRECISE.verbs.length).k]; return `“${v.w}”: ${v.n.length} dari ${M.PRECISE.readings.length} makna`; }
      case 'tone': { const n = M.toneN(M.U(s, 'tone')), net = M.toneNet(n); return `${n} dari ${M.TONE_W.length} ditimbang: ${net > 0 ? `+${net}` : net < 0 ? `−${-net}` : '0'}
${net > 1 ? "percaya diri, tegas" : net < -1 ? 'fearful' : "dalam keseimbangan"}`; }
      case 'shift': return `kalimat ${Math.min(M.SHIFT.length, 1 + Math.floor(M.shiftU(M.U(s, 'shift')) * M.SHIFT.length))} dari ${M.SHIFT.length}
perubahan nada: kalimat ${M.HINGE + 1}, “But, alas!”`;
      case 'compare': { const c = M.COMPARE[M.cycle(s, 'compare', M.COMPARE.length).k]; return `${c.name}: ${c.a} ↔ ${c.b}\n${c.who}`; }
      case 'parallel': return `${M.PAR.length} frasa, satu bentuk: kata kerja + any + kata benda
kiasmus: A B / B A`;
      case 'clauses': { const p = M.clauseU(M.U(s, 'clauses')); return p.drop > 0.5 && p.back < 0.5 ? "klausa terikat saja: sebuah fragmen" : "klausa bebas + klausa terikat: kalimat kompleks"; }
      case 'balance': { const b = M.BAL_STATES[M.cycle(s, 'balance', M.BAL_STATES.length).k]; return `${b.k === 'coord' ? 'coordination' : 'subordination'}
gagasan utama: ${b.main}`; }
      case 'order': return M.orderW(M.U(s, 'order')) < 0.5 ? "periodik: klausa utama di akhir" : "kumulatif: klausa utama di awal";
      case 'joints': { const j = M.JOINTS[M.cycle(s, 'joints', M.JOINTS.length).k]; return `${j.mark}\n${j.job}`; }
      case 'paren': { const m = M.PAREN.marks[M.parenU(M.U(s, 'paren')).k]; return `diapit dengan ${m.name}
${m.loud}`; }
      case 'modifier': return M.modU(M.U(s, 'modifier')).fix < 0.5 ? "menggantung: kata benda yang salah mengikuti" : "diperbaiki: pelaku mengikuti pewatas";
      case 'slot': { const at = M.slotAt(s), i = [0, 1, 3, 2][at.k]; return `mencoba (${'ABCD'[i]})
${i === M.SLOT.key ? "cocok dengan tujuan" : "tidak cocok"}`; }
    }
    return '';
  },
});
