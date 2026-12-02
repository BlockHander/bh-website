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
      case 'frame': { const k = M.frameStep(M.U(s, 'frame')); return `${M.FRAME_STEPS.length}단계 중 ${k + 1}단계
${M.FRAME_STEPS[k]}`; }
      case 'table': { const p = M.tableU(M.U(s, 'table')), k = Math.min(Math.floor(p.k), M.ANIMALS.length); return p.obey > 0.5 ? "4번째 명령: 아내가 따른다\n“muy bien mandada”" : `거부된 명령: ${M.ANIMALS.length}개 중 ${k}개
${k ? `killed: ${M.ANIMALS[k - 1].name}` : "혼례 만찬"}`; }
      case 'power': return M.powerU(M.U(s, 'power')).father > 0.3 ? "장인: 수탉, 너무 늦었다\n“ya bien nos conosçemos”" : "사위: 곧바로\n“Si al comienço non muestras qui eres”";
      case 'octo': return M.octoU(M.U(s, 'octo')).rhyme > 0.3 ? "rima asonante en los pares: á-a\nestribillo: “¡Ay de mi Alhama!”" : `octosílabo: 한 행에 ${M.SYL}음절
후렴: ${M.REFRAIN_SYL}`;
      case 'alhama': { const p = M.alhamaU(M.U(s, 'alhama')); return p.alfaqui > 0.5 ? "alfaquí:\n“Bien se te emplea, buen rey”" : p.crowd > 0.3 ? "소집령\n“¿Para qué nos llamas, rey?”" : `그라나다, ${M.ALHAMA.taken}
소식: 알하마가 함락되었다`; }
      case 'compare': return `romance(15세기) · ${M.PRADILLA.title}(${M.PRADILLA.year})
로르카, ${M.LORCA.book}(${M.LORCA.year})`;
      case 'explain': { const k = Math.min(Math.floor(M.explainU(M.U(s, 'explain')).go), M.STEPS.length); return `${M.STEPS.length}단계 중 ${k}단계
${M.EXAM.q1Pts}점: 내용 3 + 언어 3`; }
    }
    return '';
  },
});
