// Chapter 7: El Boom latinoamericano, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'boom': { const w = M.WORKS[M.boomK(M.U(s, 'boom'))]; return `${w.author}, “${w.title}”\n${w.book}, ${w.year} · ${w.country}`; }
      case 'borges': { const k = Math.min(Math.floor(M.borgesU(M.U(s, 'borges')).go), M.TASTES.length); return `취향 ${M.TASTES.length}개 중 ${k}개가 이제 Borges의 것
장치: desdoblamiento`; }
      case 'sur': { const p = M.surU(M.U(s, 'sur')); return p.dream > 0.5 ? "또는: 요양원에서 꾼 꿈\n모호한 결말" : `달만: ${M.SUR.stops[Math.min(Math.floor(p.walk * M.SUR.stops.length), M.SUR.stops.length - 1)]}
civilización → barbarie`; }
      case 'perros': return M.perrosU(M.U(s, 'perros')).bark > 0.5 ? "토나야: 개들이 짖는다\n이그나시오는 더 이상 대답하지 않는다" : "밤길\n“¿No oyes ladrar los perros?”";
      case 'chac': { const p = M.chacU(M.U(s, 'chac')); return `물 ${Math.round(100 * p.water)}% · ${p.flesh > 0.5 ? 'flesh' : 'stone'}
과거가 현재로 돌아온다`; }
      case 'noche': { const p = M.nocheU(M.U(s, 'noche')); return p.swap > 0.5 ? "반전: 정글이 현실이다\n도시가 꿈이었다" : `${M.EPISODES.length}개 중 ${p.ep + 1}번째 장면: ${M.EPISODES[p.ep]}
${M.PLANE[p.ep] ? "도시" : "정글"}`; }
      case 'siesta': return `시에스타 시간의 마을
지켜보는 사람: ${Math.floor(M.siestaU(M.U(s, 'siesta')).gaze * (M.WINDOWS + 6))}`;
      case 'ahogado': return `집 ${M.HOUSES}채 중 ${Math.round(M.HOUSES * M.ahogadoU(M.U(s, 'ahogado')).paint)}채 다시 칠함
hipérbole · realismo mágico`;
      case 'palabras': return M.palabrasU(M.U(s, 'palabras')).two > 0.3 ? "그에게만 건네는 비밀 낱말 두 개\n독자는 그 낱말을 끝내 듣지 못한다" : "군중을 위한 연설\n공적인 말, 공적인 권력";
      case 'compara': return `Q4: 두 텍스트, 하나의 주제
내용 1–5 · 언어 1–5`;
    }
    return '';
  },
});
