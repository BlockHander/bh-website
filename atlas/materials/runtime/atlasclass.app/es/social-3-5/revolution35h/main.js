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
      case 'war': { const y = M.warYear(c); return `${Math.round(y)}\n${y < M.WAR.to ? "antes de que termine la guerra: Francia tiene el interior" : "después de 1763: Gran Bretaña hasta el Mississippi"}`; }
      case 'party': return `${M.PARTY.date}
cajas arrojadas: ${M.PARTY.chests}`;
      case 'march': return `${M.BATTLE.date}
británicos ${M.U(c) < 0.5 ? "marchando hacia Concord" : "de regreso a Boston"}`;
      case 'decl': return `${M.DECL.date}
firmaron: ${M.signed(c)} de ${M.DECL.signers}`;
      case 'win': return `Yorktown: ${M.WIN.yorktown}
Tratado de París: ${M.WIN.treaty}`;
    }
    return '';
  },
});
