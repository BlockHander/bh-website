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
      case 'tri': { const S = M.triNow(t); return `${M.plain(S.f)}   χ médio ${f(S.avg)}   Δχ ${f(S.d, 1)}
${S.zone}`; }
      case 'props': { const T = M.heatT(t); return `${T.toFixed(0)} °C   fundido: ${M.SOLIDS.filter(S => M.molten(S, T) > 0.5).map(S => M.plain(S.f)).join(', ') || 'none'}
conduz: ${M.SOLIDS.filter(S => M.conducts(S, T)).map(S => M.plain(S.f)).join(', ')}`; }
      case 'alloy': return `o metal puro desliza ${M.slideAt(t).toFixed(2)} átomo
a liga desliza ${M.slideAt(t, M.ALLOY.jam).toFixed(2)} átomo`;
      case 'chain': { const n = M.chainN(t); return `${n} monômeros de eteno
Mr ≈ ${(n * M.M_ETHENE).toFixed(0)}`; }
      case 'add': return `ligações π restantes ${(100 * M.piLeft(t)).toFixed(0)}%
${M.addU(t) > 0.97 ? "polímero: só ligações simples C–C" : "monômeros: C=C"}`;
      case 'cond': return `${M.condU(t) > 0.95 ? 'linked' : M.waterOut(t) > 0.05 ? "saída de água" : 'monomers'}
Mr da unidade do PET ${f(M.PET_UNIT)}   Mr da unidade do náilon-6,6 ${f(M.NYLON_UNIT)}`;
    }
    return '';
  },
});
