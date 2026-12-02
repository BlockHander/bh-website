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
      case 'benzene': return "C₆H₆：π 電子 6個\nC–C はすべて 140 pm";
      case 'da': return `ジエン + ジエノフィル → シクロヘキセン
${M.DA.states[Math.round(M.daAt(t).u)]}`;
      case 'stab': return `予想値 ${M.expected()}、実測値 ${M.HH.benzene} kJ/mol
共鳴エネルギー ${M.resonance()} kJ/mol`;
      case 'huckel': { const r = M.RINGS[M.hkAt(t).i]; return `${r.name}：π 電子 ${r.pi} 個
${M.huckel(r.pi)}`; }
      case 'eas': return `C₆H₆ + NO₂⁺ → C₆H₅NO₂ + H⁺
${M.EAS.states[Math.round(M.easAt(t).u)]}`;
      case 'direct': { const d = M.DIRECT[M.drAt(t).i]; return `${d.name}：o ${d.o}%  m ${d.m}%  p ${d.p}%
${d.kind}`; }
    }
    return '';
  },
});
