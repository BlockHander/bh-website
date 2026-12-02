// Unit 7 of AP Art History: West and Central Asia, 500 BCE–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';
import { work } from '../works.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${M.fmtYear(M.mapYear(u))}
작품 ${M.UNIT.works}점 중 ${Object.keys(M.SITE).filter(n => M.mapYear(u) >= work(+n).y[0]).length}점`;
      case 'basin': return `황동, 지름 ${M.BASIN.d} cm
${M.BASIN.signed}번 서명됨`;
      case 'bahram': return `폴리오 ${M.BAHRAM.h} × ${M.BAHRAM.w} cm
타브리즈, ${work(189).date}`;
      case 'ardabil': return `${Math.round(100 * M.weaveU(u))}% 짜임
매듭 ${(M.weaveU(u) * M.knotsTotal / 1e6).toFixed(1)}백만 개`;
      case 'kaaba': return `${M.KAABA.circuits}바퀴 중 ${M.circuitOf(u)}바퀴째
시계 반대 방향`;
      case 'jowo': return `시계 방향으로 ${M.JOWO.rings}바퀴
${M.JOWO.brought} 가져옴`;
      case 'isfahan': { const st = M.STAGES[Math.max(M.stageOf(u), 0)]; return `${st.when}\n${st.name.replace(/ \(.*/, '')}`; }
      case 'gayumars': return `${M.GAYU.h} × ${M.GAYU.w} cm
그림 ${M.GAYU.paintings}점 중 1점`;
      case 'petra': return `너비 약 ${M.PETRA.w} m
바위의 ${Math.round(100 * M.cutU(u))}%를 깎아 냄`;
      case 'bamiyan': return M.goneU(u) > 0.5 ? `${M.BAMIYAN.destroyed}년 이후의 감실
${M.BAMIYAN.west} m와 ${M.BAMIYAN.east} m` : `서쪽 ${M.BAMIYAN.west} m
동쪽 ${M.BAMIYAN.east} m`;
      case 'dome': return `돔 지름 약 ${M.DOME.d} m
지지대 ${M.DOME.drum}개, 그다음 ${M.DOME.arcade}`;
      case 'quran': return `${M.FOLIO.lines}줄 중 ${Math.min(Math.floor(M.penU(u) * M.FOLIO.lines) + 1, M.FOLIO.lines)}째 줄
오른쪽에서 왼쪽으로`;
    }
    return '';
  },
});
