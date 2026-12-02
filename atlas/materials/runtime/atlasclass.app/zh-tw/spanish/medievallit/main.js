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
      case 'frame': { const k = M.frameStep(M.U(s, 'frame')); return `第 ${k + 1} 步,共 ${M.FRAME_STEPS.length} 步
${M.FRAME_STEPS[k]}`; }
      case 'table': { const p = M.tableU(M.U(s, 'table')), k = Math.min(Math.floor(p.k), M.ANIMALS.length); return p.obey > 0.5 ? "第 4 道命令：妻子服從\n“muy bien mandada”" : `被拒絕的命令：${k} / ${M.ANIMALS.length}
${k ? `killed: ${M.ANIMALS[k - 1].name}` : "婚宴"}`; }
      case 'power': return M.powerU(M.U(s, 'power')).father > 0.3 ? "岳父：一隻公雞，太遲了\n“ya bien nos conosçemos”" : "女婿：立刻\n“Si al comienço non muestras qui eres”";
      case 'octo': return M.octoU(M.U(s, 'octo')).rhyme > 0.3 ? "rima asonante en los pares: á-a\nestribillo: “¡Ay de mi Alhama!”" : `octosílabos：每行 ${M.SYL} 個音節
副歌：${M.REFRAIN_SYL}`;
      case 'alhama': { const p = M.alhamaU(M.U(s, 'alhama')); return p.alfaqui > 0.5 ? "alfaquí：\n“Bien se te emplea, buen rey”" : p.crowd > 0.3 ? "召集令\n“¿Para qué nos llamas, rey?”" : `格拉納達，${M.ALHAMA.taken}
消息：阿爾哈馬被攻陷了`; }
      case 'compare': return `romance（十五世紀）· ${M.PRADILLA.title}（${M.PRADILLA.year}）
洛爾卡，${M.LORCA.book}（${M.LORCA.year}）`;
      case 'explain': { const k = Math.min(Math.floor(M.explainU(M.U(s, 'explain')).go), M.STEPS.length); return `${k} / ${M.STEPS.length} 個步驟
${M.EXAM.q1Pts} 分：內容 3 + 語言 3`; }
    }
    return '';
  },
});
