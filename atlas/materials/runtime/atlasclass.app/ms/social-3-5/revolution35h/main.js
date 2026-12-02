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
terkini: ${e[0]}, ${e[1]}` : ''}`; }
      case 'war': { const y = M.warYear(c); return `${Math.round(y)}\n${y < M.WAR.to ? "sebelum perang tamat: Perancis menguasai kawasan pedalaman" : "selepas 1763: Britain hingga Mississippi"}`; }
      case 'party': return `${M.PARTY.date}
peti dicampak: ${M.PARTY.chests}`;
      case 'march': return `${M.BATTLE.date}
Britain ${M.U(c) < 0.5 ? "berarak ke Concord" : "kembali ke Boston"}`;
      case 'decl': return `${M.DECL.date}
bertandatangan: ${M.signed(c)} daripada ${M.DECL.signers}`;
      case 'win': return `Yorktown: ${M.WIN.yorktown}
Perjanjian Paris: ${M.WIN.treaty}`;
    }
    return '';
  },
});
