// Chapter 2: acids and bases, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const m = x => (x < 0 ? '−' : '') + Math.abs(x);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const t = M.tOf(s, page.scene);
    switch (page.scene) {
      case 'transfer': return `${M.xferU(t).hop > 0.5 ? "CH₃COO⁻ + H₂O" : "CH₃COOH + OH⁻"}
pKa ${M.PKA.acetic} frente a ${M.PKA.water}: log K = ${M.logK('acetic', 'water').toFixed(2)}`;
      case 'scale': { const p = M.pairNow(t), k = M.logK(p.left, p.right); return `pKa ${m(M.PKA[p.left])} (izquierda) · ${m(M.PKA[p.right])} (derecha)
log K = ${m(+k.toFixed(2))}`; }
      case 'ario': { const a = M.arioNow(t); return `${M.NAME[a.k]}  pKa ${m(M.PKA[a.k])}
base conjugada ${a.base}`; }
      case 'reso': return M.RESO.map(R => `${M.NAME[R.acid]} ${M.PKA[R.acid]}`).join('\n');
      case 'induct': { const I = M.indNow(t); return `${M.NAME[I.k]}\npKa ${M.PKA[I.k]}`; }
      case 'lewis': return M.lewisU(t) > 0.6 ? "F₃B–NH₃: B sp³, tetraédrico" : "BF₃: B sp², orbital p vacío";
    }
    return '';
  },
});
