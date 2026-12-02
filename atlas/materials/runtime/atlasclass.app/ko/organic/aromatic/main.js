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
      case 'benzene': return "C₆H₆: π 전자 6개\n모든 C–C 140 pm";
      case 'da': return `다이엔 + 친다이엔체 → 사이클로헥센
${M.DA.states[Math.round(M.daAt(t).u)]}`;
      case 'stab': return `예상값 ${M.expected()}, 측정값 ${M.HH.benzene} kJ/mol
공명 에너지 ${M.resonance()} kJ/mol`;
      case 'huckel': { const r = M.RINGS[M.hkAt(t).i]; return `${r.name}: π 전자 ${r.pi}개
${M.huckel(r.pi)}`; }
      case 'eas': return `C₆H₆ + NO₂⁺ → C₆H₅NO₂ + H⁺
${M.EAS.states[Math.round(M.easAt(t).u)]}`;
      case 'direct': { const d = M.DIRECT[M.drAt(t).i]; return `${d.name}: 오르쏘 ${d.o}%  메타 ${d.m}%  파라 ${d.p}%
${d.kind}`; }
    }
    return '';
  },
});
