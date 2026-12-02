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
      case 'frame': { const k = M.frameStep(M.U(s, 'frame')); return `langkah ${k + 1} dari ${M.FRAME_STEPS.length}
${M.FRAME_STEPS[k]}`; }
      case 'table': { const p = M.tableU(M.U(s, 'table')), k = Math.min(Math.floor(p.k), M.ANIMALS.length); return p.obey > 0.5 ? "perintah 4: sang istri patuh\n“muy bien mandada”" : `perintah yang ditolak: ${k} dari ${M.ANIMALS.length}
${k ? `killed: ${M.ANIMALS[k - 1].name}` : "santap malam pernikahan"}`; }
      case 'power': return M.powerU(M.U(s, 'power')).father > 0.3 ? "sang mertua: seekor ayam jantan, terlambat\n“ya bien nos conosçemos”" : "sang menantu: seketika\n“Si al comienço non muestras qui eres”";
      case 'octo': return M.octoU(M.U(s, 'octo')).rhyme > 0.3 ? "rima asonante en los pares: á-a\nestribillo: “¡Ay de mi Alhama!”" : `octosílabo: ${M.SYL} suku kata per baris
refrein: ${M.REFRAIN_SYL}`;
      case 'alhama': { const p = M.alhamaU(M.U(s, 'alhama')); return p.alfaqui > 0.5 ? "sang alfaquí:\n“Bien se te emplea, buen rey”" : p.crowd > 0.3 ? "seruan perang\n“¿Para qué nos llamas, rey?”" : `Granada, ${M.ALHAMA.taken}
kabar: Alhama direbut`; }
      case 'compare': return `romance (s. XV) · ${M.PRADILLA.title} (${M.PRADILLA.year})
Lorca, ${M.LORCA.book} (${M.LORCA.year})`;
      case 'explain': { const k = Math.min(Math.floor(M.explainU(M.U(s, 'explain')).go), M.STEPS.length); return `${k} dari ${M.STEPS.length} langkah
${M.EXAM.q1Pts} poin: isi 3 + bahasa 3`; }
    }
    return '';
  },
});
