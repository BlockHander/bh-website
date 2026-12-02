// Chapter 8: Escritores contemporáneos de Estados Unidos y España, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': return M.mapU(M.U(s, 'map')).stream > 0.5 ? "이주 노동의 흐름\n남부 텍사스 → 중서부" : "Nuevo México · Texas · Madrid\n1964–1982";
      case 'caballo': return `Ulibarrí, ${M.WORKS[0].y}\n${M.cabPhase(M.U(s, 'caballo'))}`;
      case 'tierra': { const p = M.tierraU(M.U(s, 'tierra')); return p.morning > 0.5 ? "다음 날 아침\n다시 일터로" : p.fear > 0.3 ? "저주\n그리고 땅은 버틴다" : p.brother > 0.5 ? "어린 동생도" : p.fall > 0.5 ? "햇볕에 쓰러진 아버지" : "더위 속의 들판"; }
      case 'nochebuena': { const p = M.nbU(M.U(s, 'nochebuena')); return p.back > 0.5 ? "다시 집으로\n선물 없이" : p.stop > 0.5 ? "문에서 저지됨" : p.walk > 0.9 ? "저장소" : "크리스마스 이브\n도냐 마리아가 시내로 나간다"; }
      case 'montero': { const p = M.monteroU(M.U(s, 'montero')); return `오전 ${M.hm(p.min)}
신호등: ${p.green ? 'green' : 'red'}`; }
      case 'contexts': return `${Math.floor(M.tlYear(M.U(s, 'contexts')))}
치카노 운동 · Transición`;
      case 'skill': return "Q1 + Q2: 15% · Q3 + Q4: 35%\n내용 + 언어";
    }
    return '';
  },
});
