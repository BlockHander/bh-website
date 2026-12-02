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
terbaru: ${e[0]}, ${e[1]}` : ''}`; }
      case 'war': { const y = M.warYear(c); return `${Math.round(y)}\n${y < M.WAR.to ? "sebelum perang berakhir: Prancis menguasai daerah pedalaman" : "setelah 1763: Inggris sampai Sungai Mississippi"}`; }
      case 'party': return `${M.PARTY.date}
peti yang dibuang: ${M.PARTY.chests}`;
      case 'march': return `${M.BATTLE.date}
Inggris ${M.U(c) < 0.5 ? "berbaris ke Concord" : "kembali ke Boston"}`;
      case 'decl': return `${M.DECL.date}
ditandatangani: ${M.signed(c)} dari ${M.DECL.signers}`;
      case 'win': return `Yorktown: ${M.WIN.yorktown}
Perjanjian Paris: ${M.WIN.treaty}`;
    }
    return '';
  },
});
