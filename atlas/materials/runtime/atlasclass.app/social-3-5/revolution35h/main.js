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
      case 'line': { const y = M.lineYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\nlatest: ${e[0]}, ${e[1]}` : ''}`; }
      case 'war': { const y = M.warYear(c); return `${Math.round(y)}\n${y < M.WAR.to ? 'before the war ends: France holds the interior' : 'after 1763: Britain to the Mississippi'}`; }
      case 'party': return `${M.PARTY.date}\nchests dumped: ${M.PARTY.chests}`;
      case 'march': return `${M.BATTLE.date}\nBritish ${M.U(c) < 0.5 ? 'marching to Concord' : 'returning to Boston'}`;
      case 'decl': return `${M.DECL.date}\nsigned: ${M.signed(c)} of ${M.DECL.signers}`;
      case 'win': return `Yorktown: ${M.WIN.yorktown}\nTreaty of Paris: ${M.WIN.treaty}`;
    }
    return '';
  },
});
