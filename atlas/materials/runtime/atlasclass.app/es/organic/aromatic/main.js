// Chapter 8: conjugated and aromatic compounds, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const t = M.tOf(s, page.scene);
    switch (page.scene) {
      case 'benzene': return "C₆H₆: 6 electrones π\ntodos los C–C 140 pm";
      case 'da': return `dieno + dienófilo → ciclohexeno
${M.DA.states[Math.round(M.daAt(t).u)]}`;
      case 'stab': return `esperado ${M.expected()}, medido ${M.HH.benzene} kJ/mol
energía de resonancia ${M.resonance()} kJ/mol`;
      case 'huckel': { const r = M.RINGS[M.hkAt(t).i]; return `${r.name}: ${r.pi} electrones π
${M.huckel(r.pi)}`; }
      case 'eas': return `C₆H₆ + NO₂⁺ → C₆H₅NO₂ + H⁺
${M.EAS.states[Math.round(M.easAt(t).u)]}`;
      case 'direct': { const d = M.DIRECT[M.drAt(t).i]; return `${d.name}: o ${d.o}%  m ${d.m}%  p ${d.p}%
${d.kind}`; }
    }
    return '';
  },
});
