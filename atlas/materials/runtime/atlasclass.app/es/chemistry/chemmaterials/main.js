// IB Chemistry Structure 2.4: from models to materials, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const t = M.tOf(s, page.scene);
    switch (page.scene) {
      case 'tri': { const S = M.triNow(t); return `${M.plain(S.f)}   χ promedio ${f(S.avg)}   Δχ ${f(S.d, 1)}
${S.zone}`; }
      case 'props': { const T = M.heatT(t); return `${T.toFixed(0)} °C   fundido: ${M.SOLIDS.filter(S => M.molten(S, T) > 0.5).map(S => M.plain(S.f)).join(', ') || 'none'}
conduce: ${M.SOLIDS.filter(S => M.conducts(S, T)).map(S => M.plain(S.f)).join(', ')}`; }
      case 'alloy': return `el metal puro se desliza ${M.slideAt(t).toFixed(2)} átomo
la aleación se desliza ${M.slideAt(t, M.ALLOY.jam).toFixed(2)} átomo`;
      case 'chain': { const n = M.chainN(t); return `${n} monómeros de eteno
Mr ≈ ${(n * M.M_ETHENE).toFixed(0)}`; }
      case 'add': return `enlaces π restantes ${(100 * M.piLeft(t)).toFixed(0)}%
${M.addU(t) > 0.97 ? "polímero: solo enlaces sencillos C–C" : "monómeros: C=C"}`;
      case 'cond': return `${M.condU(t) > 0.95 ? 'linked' : M.waterOut(t) > 0.05 ? "sale agua" : 'monomers'}
unidad de PET Mr ${f(M.PET_UNIT)}   unidad de nailon-6,6 Mr ${f(M.NYLON_UNIT)}`;
    }
    return '';
  },
});
