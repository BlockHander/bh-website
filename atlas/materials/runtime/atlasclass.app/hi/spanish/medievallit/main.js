// Chapter 1: La época medieval, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'iberia': { const y = M.yearAt(M.U(s, 'iberia')), e = [...M.EVENTS].reverse().find(e => y >= e.y - 0.5); return `${Math.round(y)}\n${e ? e.what : ''}`; }
      case 'frame': { const k = M.frameStep(M.U(s, 'frame')); return `चरण ${M.FRAME_STEPS.length} में से ${k + 1}
${M.FRAME_STEPS[k]}`; }
      case 'table': { const p = M.tableU(M.U(s, 'table')), k = Math.min(Math.floor(p.k), M.ANIMALS.length); return p.obey > 0.5 ? "हुक्म 4: पत्नी आज्ञा मानती है\n“muy bien mandada”" : `ठुकराए गए हुक्म: ${M.ANIMALS.length} में से ${k}
${k ? `killed: ${M.ANIMALS[k - 1].name}` : "विवाह-भोज"}`; }
      case 'power': return M.powerU(M.U(s, 'power')).father > 0.3 ? "ससुर: एक मुर्ग़ा, बहुत देर से\n“ya bien nos conosçemos”" : "दामाद: तुरंत\n“Si al comienço non muestras qui eres”";
      case 'octo': return M.octoU(M.U(s, 'octo')).rhyme > 0.3 ? "rima asonante en los pares: á-a\nestribillo: “¡Ay de mi Alhama!”" : `octosílabos: प्रति पंक्ति ${M.SYL} अक्षर
टेक: ${M.REFRAIN_SYL}`;
      case 'alhama': { const p = M.alhamaU(M.U(s, 'alhama')); return p.alfaqui > 0.5 ? "alfaquí:\n“Bien se te emplea, buen rey”" : p.crowd > 0.3 ? "युद्ध का आह्वान\n“¿Para qué nos llamas, rey?”" : `ग्रानादा, ${M.ALHAMA.taken}
समाचार: अलहामा ले लिया गया`; }
      case 'compare': return `romance (s. XV) · ${M.PRADILLA.title} (${M.PRADILLA.year})
Lorca, ${M.LORCA.book} (${M.LORCA.year})`;
      case 'explain': { const k = Math.min(Math.floor(M.explainU(M.U(s, 'explain')).go), M.STEPS.length); return `${M.STEPS.length} में से ${k} चालें
${M.EXAM.q1Pts} अंक: विषयवस्तु 3 + भाषा 3`; }
    }
    return '';
  },
});
