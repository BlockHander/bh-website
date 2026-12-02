// Chapter 5: substitution and elimination, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const t = M.tOf(s, page.scene);
    switch (page.scene) {
      case 'sn2': { const u = M.sn2At(t).u; return `HO⁻ + CH₃Br → CH₃OH + Br⁻\n${M.SN2.states[Math.round(u)]}`; }
      case 'steric': { const k = M.stericAt(t).i; return `${M.SUBS[k].name} (${M.SUBS[k].kind})\n${k === 3 ? 'SN2: none' : 'SN2: the back is reachable'}`; }
      case 'sn1': { const u = M.sn1At(t).u; return `(CH₃)₃CBr + H₂O, rate = k[RX]\n${M.SN1.states[Math.round(u)]}`; }
      case 'cation': { const k = M.catAt(t).i, c = M.CATIONS[k]; return `${c.name} carbocation\n${M.neighborCH(c.alkyls)} C–H bonds next to C⁺`; }
      case 'e2': { const u = M.e2At(t).u; return `HO⁻ + CH₃CH₂Br → CH₂=CH₂ + H₂O + Br⁻\n${M.E2.states[Math.round(u)]}`; }
      case 'e1': { const u = M.e1At(t).u; return `(CH₃)₃C⁺ + H₂O → (CH₃)₂C=CH₂ + H₃O⁺\n${M.E1.states[Math.round(u)]}`; }
    }
    return '';
  },
});
