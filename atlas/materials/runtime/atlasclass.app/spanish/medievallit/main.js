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
      case 'frame': { const k = M.frameStep(M.U(s, 'frame')); return `step ${k + 1} of ${M.FRAME_STEPS.length}\n${M.FRAME_STEPS[k]}`; }
      case 'table': { const p = M.tableU(M.U(s, 'table')), k = Math.min(Math.floor(p.k), M.ANIMALS.length); return p.obey > 0.5 ? 'order 4: the wife obeys\n“muy bien mandada”' : `orders refused: ${k} of ${M.ANIMALS.length}\n${k ? `killed: ${M.ANIMALS[k - 1].name}` : 'the wedding supper'}`; }
      case 'power': return M.powerU(M.U(s, 'power')).father > 0.3 ? 'the father-in-law: a rooster, too late\n“ya bien nos conosçemos”' : 'the son-in-law: at once\n“Si al comienço non muestras qui eres”';
      case 'octo': return M.octoU(M.U(s, 'octo')).rhyme > 0.3 ? 'rima asonante en los pares: á-a\nestribillo: “¡Ay de mi Alhama!”' : `octosílabos: ${M.SYL} syllables a line\nrefrain: ${M.REFRAIN_SYL}`;
      case 'alhama': { const p = M.alhamaU(M.U(s, 'alhama')); return p.alfaqui > 0.5 ? 'the alfaquí:\n“Bien se te emplea, buen rey”' : p.crowd > 0.3 ? 'the call to arms\n“¿Para qué nos llamas, rey?”' : `Granada, ${M.ALHAMA.taken}\nthe news: Alhama is taken`; }
      case 'compare': return `romance (s. XV) · ${M.PRADILLA.title} (${M.PRADILLA.year})\nLorca, ${M.LORCA.book} (${M.LORCA.year})`;
      case 'explain': { const k = Math.min(Math.floor(M.explainU(M.U(s, 'explain')).go), M.STEPS.length); return `${k} of ${M.STEPS.length} moves\n${M.EXAM.q1Pts} points: content 3 + language 3`; }
    }
    return '';
  },
});
