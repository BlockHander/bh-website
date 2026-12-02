// Chapter 5: the American Revolution, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 6,   // open with most of the timeline drawn
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'line': { const y = M.lineYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `
최근: ${e[0]}, ${e[1]}` : ''}`; }
      case 'war': { const y = M.warYear(c); return `${Math.round(y)}\n${y < M.WAR.to ? "전쟁이 끝나기 전: 내륙은 프랑스가 차지" : "1763년 이후: 영국이 미시시피강까지"}`; }
      case 'party': return `${M.PARTY.date}
버린 상자: ${M.PARTY.chests}개`;
      case 'march': return `${M.BATTLE.date}
영국군 ${M.U(c) < 0.5 ? "콩코드로 행군" : "보스턴으로 돌아옴"}`;
      case 'decl': return `${M.DECL.date}
서명: ${M.DECL.signers}명 중 ${M.signed(c)}명`;
      case 'win': return `요크타운: ${M.WIN.yorktown}
파리 조약: ${M.WIN.treaty}`;
    }
    return '';
  },
});
