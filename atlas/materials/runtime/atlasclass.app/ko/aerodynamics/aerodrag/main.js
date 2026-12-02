// Chapter 3 of Aerodynamics: drag, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const e = x => { const p = Math.floor(Math.log10(x)); return `${(x / 10 ** p).toFixed(2)}e${p}`; };

startBook({
  no: 3, PAGES, PLATES, equations: false, clock0: 4,
  lookKeys: [],
  buildWorld,
  // one clock in seconds; the streams repeat each second, the sweeps every 16–20 s
  state: (clock, reduced) => ({ c: reduced ? 7 : clock }),
  readout(s, page) {
    switch (page.scene) {
      case 'kinds': return `V ${M.PLATE.V} m/s   q ${f(M.PLATE.q, 1)} Pa
정면 ${f(M.PLATE.Dn, 1)} N   옆면 ${f(M.PLATE.Df, 3)} N`;
      case 'layer': { const x = M.probeX(s.c); return `x ${f(x, 2)} m   Re_x ${e(M.reOf(M.PLATE.V, x))}
δ ${f(M.deltaLam(x) * 1000, 2)} mm`; }
      case 'cf': { const Re = M.cfRe(s.c); return `Re_L ${e(Re)}
C_f ${f(M.cfPlate(Re) * 1000, 3)} × 10⁻³ (${Re <= M.RE_CRIT ? 'laminar' : 'transitional'})`; }
      case 'separation': return `이상 c_d 0
박리 c_d ${f(M.CD_REAL, 2)}`;
      case 'streamline': return `지지대: 붙어 있음, 후류 작음
철사: 박리, 후류 넓음`;
      case 'crisis': { const Re = M.crisisRe(s.c); return `Re ${e(Re)}
C_D 매끄러운 구 ${f(M.cdSmooth(Re), 2)}   딤플 ${f(M.cdDimpled(Re), 2)}`; }
    }
    return '';
  },
});
