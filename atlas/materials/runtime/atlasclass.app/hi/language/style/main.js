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
वाच्यार्थ (denotation): ${M.DENOTE}`; }
      case 'precise': { const v = M.PRECISE.verbs[M.cycle(s, 'precise', M.PRECISE.verbs.length).k]; return `“${v.w}”: ${M.PRECISE.readings.length} में से ${v.n.length} अर्थ`; }
      case 'tone': { const n = M.toneN(M.U(s, 'tone')), net = M.toneNet(n); return `${M.TONE_W.length} में से ${n} तौले गए: ${net > 0 ? `+${net}` : net < 0 ? `−${-net}` : '0'}
${net > 1 ? "आत्मविश्वासी, दृढ़" : net < -1 ? 'fearful' : "तराज़ू पर"}`; }
      case 'shift': return `वाक्य ${Math.min(M.SHIFT.length, 1 + Math.floor(M.shiftU(M.U(s, 'shift')) * M.SHIFT.length))} / ${M.SHIFT.length}
मोड़: वाक्य ${M.HINGE + 1}, “But, alas!”`;
      case 'compare': { const c = M.COMPARE[M.cycle(s, 'compare', M.COMPARE.length).k]; return `${c.name}: ${c.a} ↔ ${c.b}\n${c.who}`; }
      case 'parallel': return `${M.PAR.length} पदबंध, एक ही आकार: क्रिया + any + संज्ञा
चियाज़्मस (chiasmus): A B / B A`;
      case 'clauses': { const p = M.clauseU(M.U(s, 'clauses')); return p.drop > 0.5 && p.back < 0.5 ? "अकेला आश्रित उपवाक्य: अपूर्ण वाक्य (fragment)" : "स्वतंत्र + आश्रित: मिश्र वाक्य (complex sentence)"; }
      case 'balance': { const b = M.BAL_STATES[M.cycle(s, 'balance', M.BAL_STATES.length).k]; return `${b.k === 'coord' ? 'coordination' : 'subordination'}
मुख्य विचार: ${b.main}`; }
      case 'order': return M.orderW(M.U(s, 'order')) < 0.5 ? "periodic: मुख्य उपवाक्य अंत में" : "cumulative: मुख्य उपवाक्य शुरू में";
      case 'joints': { const j = M.JOINTS[M.cycle(s, 'joints', M.JOINTS.length).k]; return `${j.mark}\n${j.job}`; }
      case 'paren': { const m = M.PAREN.marks[M.parenU(M.U(s, 'paren')).k]; return `${m.name} से अलग किया गया
${m.loud}`; }
      case 'modifier': return M.modU(M.U(s, 'modifier')).fix < 0.5 ? "dangling: गलत संज्ञा बाद में आती है" : "ठीक किया गया: करने वाला विशेषक के बाद आता है";
      case 'slot': { const at = M.slotAt(s), i = [0, 1, 3, 2][at.k]; return `आज़माया जा रहा (${'ABCD'[i]})
${i === M.SLOT.key ? "यह उद्देश्य के अनुकूल है" : "यह नहीं है"}`; }
    }
    return '';
  },
});
