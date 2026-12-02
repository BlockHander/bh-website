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
mới nhất: ${e[0]}, ${e[1]}` : ''}`; }
      case 'war': { const y = M.warYear(c); return `${Math.round(y)}\n${y < M.WAR.to ? "trước khi chiến tranh kết thúc: Pháp nắm giữ vùng nội địa" : "sau năm 1763: Anh nắm đến sông Mississippi"}`; }
      case 'party': return `${M.PARTY.date}
số rương bị đổ: ${M.PARTY.chests}`;
      case 'march': return `${M.BATTLE.date}
quân Anh ${M.U(c) < 0.5 ? "hành quân đến Concord" : "quay về Boston"}`;
      case 'decl': return `${M.DECL.date}
đã kí: ${M.signed(c)} trong ${M.DECL.signers}`;
      case 'win': return `Yorktown: ${M.WIN.yorktown}
Hiệp ước Paris: ${M.WIN.treaty}`;
    }
    return '';
  },
});
