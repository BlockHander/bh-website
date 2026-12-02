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
नवीनतम: ${e[0]}, ${e[1]}` : ''}`; }
      case 'war': { const y = M.warYear(c); return `${Math.round(y)}\n${y < M.WAR.to ? "युद्ध खत्म होने से पहले: फ़्रांस के पास अंदरूनी इलाका है" : "1763 के बाद: ब्रिटेन के पास मिसिसिपी तक"}`; }
      case 'party': return `${M.PARTY.date}
फेंकी गई पेटियाँ: ${M.PARTY.chests}`;
      case 'march': return `${M.BATTLE.date}
ब्रिटिश ${M.U(c) < 0.5 ? "कॉनकॉर्ड की ओर कूच" : "बोस्टन को वापसी"}`;
      case 'decl': return `${M.DECL.date}
हस्ताक्षर किए: ${M.DECL.signers} में से ${M.signed(c)}`;
      case 'win': return `यॉर्कटाउन: ${M.WIN.yorktown}
पेरिस की संधि: ${M.WIN.treaty}`;
    }
    return '';
  },
});
