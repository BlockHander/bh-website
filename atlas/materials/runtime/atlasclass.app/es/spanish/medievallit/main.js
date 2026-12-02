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
      case 'frame': { const k = M.frameStep(M.U(s, 'frame')); return `paso ${k + 1} de ${M.FRAME_STEPS.length}
${M.FRAME_STEPS[k]}`; }
      case 'table': { const p = M.tableU(M.U(s, 'table')), k = Math.min(Math.floor(p.k), M.ANIMALS.length); return p.obey > 0.5 ? "orden 4: la esposa obedece\n“muy bien mandada”" : `órdenes rechazadas: ${k} de ${M.ANIMALS.length}
${k ? `killed: ${M.ANIMALS[k - 1].name}` : "la cena de bodas"}`; }
      case 'power': return M.powerU(M.U(s, 'power')).father > 0.3 ? "el suegro: un gallo, demasiado tarde\n“ya bien nos conosçemos”" : "el yerno: de inmediato\n“Si al comienço non muestras qui eres”";
      case 'octo': return M.octoU(M.U(s, 'octo')).rhyme > 0.3 ? "rima asonante en los pares: á-a\nestribillo: “¡Ay de mi Alhama!”" : `octosílabos: ${M.SYL} sílabas por verso
estribillo: ${M.REFRAIN_SYL}`;
      case 'alhama': { const p = M.alhamaU(M.U(s, 'alhama')); return p.alfaqui > 0.5 ? "el alfaquí:\n“Bien se te emplea, buen rey”" : p.crowd > 0.3 ? "la llamada a las armas\n“¿Para qué nos llamas, rey?”" : `Granada, ${M.ALHAMA.taken}
la noticia: Alhama ha sido tomada`; }
      case 'compare': return `romance (s. XV) · ${M.PRADILLA.title} (${M.PRADILLA.year})
Lorca, ${M.LORCA.book} (${M.LORCA.year})`;
      case 'explain': { const k = Math.min(Math.floor(M.explainU(M.U(s, 'explain')).go), M.STEPS.length); return `${k} de ${M.STEPS.length} pasos
${M.EXAM.q1Pts} puntos: contenido 3 + lengua 3`; }
    }
    return '';
  },
});
