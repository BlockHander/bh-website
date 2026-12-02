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
      case 'frame': { const k = M.frameStep(M.U(s, 'frame')); return `手順 ${M.FRAME_STEPS.length} 中 ${k + 1}
${M.FRAME_STEPS[k]}`; }
      case 'table': { const p = M.tableU(M.U(s, 'table')), k = Math.min(Math.floor(p.k), M.ANIMALS.length); return p.obey > 0.5 ? "命令4:妻が従う\n“muy bien mandada”" : `拒まれた命令:${k} / ${M.ANIMALS.length}
${k ? `killed: ${M.ANIMALS[k - 1].name}` : "婚礼の晩餐"}`; }
      case 'power': return M.powerU(M.U(s, 'power')).father > 0.3 ? "舅:雄鶏、遅すぎた\n“ya bien nos conosçemos”" : "娘婿:すぐに\n“Si al comienço non muestras qui eres”";
      case 'octo': return M.octoU(M.U(s, 'octo')).rhyme > 0.3 ? "rima asonante en los pares: á-a\nestribillo: “¡Ay de mi Alhama!”" : `octosílabos:1行${M.SYL}音節
リフレイン:${M.REFRAIN_SYL}`;
      case 'alhama': { const p = M.alhamaU(M.U(s, 'alhama')); return p.alfaqui > 0.5 ? "alfaquí:\n“Bien se te emplea, buen rey”" : p.crowd > 0.3 ? "召集の呼びかけ\n“¿Para qué nos llamas, rey?”" : `グラナダ、${M.ALHAMA.taken}
知らせ:アルハマが奪われた`; }
      case 'compare': return `romance (s. XV) · ${M.PRADILLA.title}(${M.PRADILLA.year})
ロルカ、${M.LORCA.book}(${M.LORCA.year})`;
      case 'explain': { const k = Math.min(Math.floor(M.explainU(M.U(s, 'explain')).go), M.STEPS.length); return `${k} / ${M.STEPS.length} ステップ
${M.EXAM.q1Pts}点:内容3 + 言語3`; }
    }
    return '';
  },
});
