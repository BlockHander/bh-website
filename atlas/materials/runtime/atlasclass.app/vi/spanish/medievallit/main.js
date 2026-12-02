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
      case 'frame': { const k = M.frameStep(M.U(s, 'frame')); return `bước ${k + 1} trên ${M.FRAME_STEPS.length}
${M.FRAME_STEPS[k]}`; }
      case 'table': { const p = M.tableU(M.U(s, 'table')), k = Math.min(Math.floor(p.k), M.ANIMALS.length); return p.obey > 0.5 ? "mệnh lệnh thứ 4: người vợ vâng lời\n“muy bien mandada”" : `mệnh lệnh bị từ chối: ${k} trên ${M.ANIMALS.length}
${k ? `killed: ${M.ANIMALS[k - 1].name}` : "bữa tối cưới"}`; }
      case 'power': return M.powerU(M.U(s, 'power')).father > 0.3 ? "người cha vợ: một con gà trống, quá muộn\n“ya bien nos conosçemos”" : "người con rể: ngay lập tức\n“Si al comienço non muestras qui eres”";
      case 'octo': return M.octoU(M.U(s, 'octo')).rhyme > 0.3 ? "rima asonante en los pares: á-a\nestribillo: “¡Ay de mi Alhama!”" : `octosílabo: ${M.SYL} âm tiết mỗi dòng
điệp khúc: ${M.REFRAIN_SYL}`;
      case 'alhama': { const p = M.alhamaU(M.U(s, 'alhama')); return p.alfaqui > 0.5 ? "alfaquí:\n“Bien se te emplea, buen rey”" : p.crowd > 0.3 ? "lời kêu gọi vũ trang\n“¿Para qué nos llamas, rey?”" : `Granada, ${M.ALHAMA.taken}
tin tức: Alhama đã bị chiếm`; }
      case 'compare': return `romance (s. XV) · ${M.PRADILLA.title} (${M.PRADILLA.year})
Lorca, ${M.LORCA.book} (${M.LORCA.year})`;
      case 'explain': { const k = Math.min(Math.floor(M.explainU(M.U(s, 'explain')).go), M.STEPS.length); return `${k} trên ${M.STEPS.length} bước
${M.EXAM.q1Pts} điểm: nội dung 3 + ngôn ngữ 3`; }
    }
    return '';
  },
});
