// IB Chemistry Structure 3.1 (HL): transition elements, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 12, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const t = M.tOf(s, page.scene);
    switch (page.scene) {
      case 'ie': { const p = M.P3[M.ieNow(t)]; return `${p.el}   प्रथम IE ${p.ie} kJ/mol
Mg → Al −${M.DIPS.Al}   P → S −${M.DIPS.S}`; }
      case 'dblock': { const d = M.DROW[M.dNow(t)]; return `${d.el} (Z = ${d.Z})   ${M.config(d)}
${d.el === 'Zn' ? "पूर्ण 3d: संक्रमण तत्त्व नहीं" : "अपूर्ण 3d"}`; }
      case 'ox': { const d = M.DROW[M.dNow(t)]; return `${d.el}: ${M.OX[d.el].map(o => `+${o}`).join(', ')}
सर्वोच्च ${Math.max(...M.OX[d.el])}   4s + 3d इलेक्ट्रॉन ${d.s + d.d}`; }
      case 'cplx': { const C = M.CPLX[M.cxNow(t)]; return `${C.plain}   ${C.shape}
सउपसहसंयोजन संख्या ${C.n}   ${C.metal} +${M.oxOf(C)}`; }
      case 'split': { const R = M.CR[M.spNow(t)], b = M.band(R.nm); return `लिगैंड ${R.lig}   Δo ${M.kJ(R.nm).toFixed(0)} kJ/mol   λ ≈ ${R.nm.toFixed(0)} nm
अवशोषित ${M.WHEEL[b].hue}, दिखता है ${M.WHEEL[M.opposite(b)].hue}`; }
      case 'magnet': { const I = M.IONS[M.mgNow(t)], n = M.unpaired(I.d); return `${I.ion}   d${I.d}   अयुग्मित ${n}
${n ? 'paramagnetic' : 'diamagnetic'}`; }
    }
    return '';
  },
});
