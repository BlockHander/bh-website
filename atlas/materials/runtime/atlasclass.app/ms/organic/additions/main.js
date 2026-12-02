// Chapter 6: alkenes and alkynes, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const t = M.tOf(s, page.scene);
    switch (page.scene) {
      case 'heat': { const k = M.heatAt(t).i, h = M.HYDRO[k]; return `${h.name}: ${h.subs} kumpulan alkil pada C=C
ΔH(penghidrogenan) = −${h.dH} kJ/mol`; }
      case 'hbr': return `CH₃CH=CH₂ + HBr → CH₃CHBrCH₃
${M.HBR.states[Math.round(M.hbrAt(t).u)]}`;
      case 'hyd': { const h = M.HYDRATION[M.hydAt(t).i]; return `${h.name}\n${h.where}`; }
      case 'br2': return `CH₂=CH₂ + Br₂ → BrCH₂CH₂Br
${M.BR2.states[Math.round(M.br2At(t).u)]}`;
      case 'h2': return `CH₂=CH₂ + H₂ → CH₃CH₃ (sin)
${M.H2.states[Math.round(M.h2At(t).u)]}`;
      case 'alkyne': return "Lindlar: cis    Na, NH₃: trans";
    }
    return '';
  },
});
