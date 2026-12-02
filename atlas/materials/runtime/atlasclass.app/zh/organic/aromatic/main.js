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
      case 'benzene': return "C₆H₆:6 个 π 电子\n所有 C–C 均为 140 pm";
      case 'da': return `二烯 + 亲二烯体 → 环己烯
${M.DA.states[Math.round(M.daAt(t).u)]}`;
      case 'stab': return `预期 ${M.expected()},实测 ${M.HH.benzene} kJ/mol
共振能 ${M.resonance()} kJ/mol`;
      case 'huckel': { const r = M.RINGS[M.hkAt(t).i]; return `${r.name}:${r.pi} 个 π 电子
${M.huckel(r.pi)}`; }
      case 'eas': return `C₆H₆ + NO₂⁺ → C₆H₅NO₂ + H⁺
${M.EAS.states[Math.round(M.easAt(t).u)]}`;
      case 'direct': { const d = M.DIRECT[M.drAt(t).i]; return `${d.name}:邻 ${d.o}%  间 ${d.m}%  对 ${d.p}%
${d.kind}`; }
    }
    return '';
  },
});
