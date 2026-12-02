// Chapter 9: aldehydes and ketones, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const t = M.tOf(s, page.scene);
    switch (page.scene) {
      case 'polar': { const p = M.POLAR[M.plAt(t).i]; return `${p.name}\n${p.kind}`; }
      case 'attack': return `(CH₃)₂C=O + H⁻, kemudian H⁺ → (CH₃)₂CHOH
${M.ADD.states[Math.round(M.addAt(t).u)]}`;
      case 'hydrate': { const h = M.HYD[M.hyAt(t).i]; return `${h.name}: K ≈ ${h.K}
${M.pct(h.K)}% hidrat`; }
      case 'imine': { const p = M.phAt(t); return `pH ${p.toFixed(1)}
kadar ${(100 * M.rate(p) / M.rate(M.BEST_PH)).toFixed(0)}% daripada yang terbaik`; }
      case 'wittig': return "(CH₃)₂C=O + Ph₃P=CH₂\n→ (CH₃)₂C=CH₂ + Ph₃P=O";
    }
    return '';
  },
});
