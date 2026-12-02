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
última: ${e[0]}, ${e[1]}` : ''}`; }
      case 'war': { const y = M.warYear(c); return `${Math.round(y)}\n${y < M.WAR.to ? "antes do fim da guerra: a França tem o interior" : "depois de 1763: a Grã-Bretanha até o Mississippi"}`; }
      case 'party': return `${M.PARTY.date}
caixas jogadas: ${M.PARTY.chests}`;
      case 'march': return `${M.BATTLE.date}
britânicos ${M.U(c) < 0.5 ? "marchando para Concord" : "voltando para Boston"}`;
      case 'decl': return `${M.DECL.date}
assinaram: ${M.signed(c)} de ${M.DECL.signers}`;
      case 'win': return `Yorktown: ${M.WIN.yorktown}
Tratado de Paris: ${M.WIN.treaty}`;
    }
    return '';
  },
});
