// World History 6–7, chapter 7: ancient Greece, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: ['war'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 16 : clock }),   // 16 s: hands up, Xerxes at Thermopylae, the Parthenon roofed, Alexander in Central Asia
  readout({ c }, page) {
    switch (page.scene) {
      case 'sea': return `도시 국가 ${M.POLEIS.length}곳, 식민지 ${M.COLONIES.length}곳 표시
그리스 이주민들이 새 도시로 배를 타고 떠납니다`;
      case 'war': { const b = [...M.BATTLES].reverse().find(x => M.battleOn(x, c) > 0.5); return `${M.yr(M.warYear(c))}\n${b ? `${b.name}: ${b.win}` : M.warU(c) < 0.4 ? "다리우스의 함대가 아테네로 향합니다" : "크세르크세스의 군대가 남쪽으로 행군합니다"}`; }
      case 'athens': { const v = M.voteCount(c); return v ? `투표: 찬성 ${v.yes}, 반대 ${v.no}
${v.yes > v.no ? "안건이 통과됩니다" : "안건이 부결됩니다"}` : "민회가 토론합니다\n시민만 투표할 수 있습니다"; }
      case 'sparta': return `왕 ${M.SPARTA.kings}명 · 원로 ${M.SPARTA.elders}명 · 에포로스 ${M.SPARTA.ephors}명
헬로트가 스파르타 사람보다 훨씬 많습니다`;
      case 'golden': return `세워진 기둥: ${M.COLS}개 중 ${M.colsUp(c)}개
${M.span(...M.PARTH.built)}에 지음`;
      case 'alex': { const s = M.stopAt(M.marchU(c)); return `${M.yr(s[3])}
알렉산드로스는 ${s[0]}에 있음`; }
      default: return '';
    }
  },
});
