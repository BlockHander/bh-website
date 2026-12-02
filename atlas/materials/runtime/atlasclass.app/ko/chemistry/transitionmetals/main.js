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
      case 'ie': { const p = M.P3[M.ieNow(t)]; return `${p.el}   첫째 IE ${p.ie} kJ/mol
Mg → Al −${M.DIPS.Al}   P → S −${M.DIPS.S}`; }
      case 'dblock': { const d = M.DROW[M.dNow(t)]; return `${d.el} (Z = ${d.Z})   ${M.config(d)}
${d.el === 'Zn' ? "3d가 가득 참: 전이 원소가 아닙니다" : "3d가 덜 채워짐"}`; }
      case 'ox': { const d = M.DROW[M.dNow(t)]; return `${d.el}: ${M.OX[d.el].map(o => `+${o}`).join(', ')}
최고 ${Math.max(...M.OX[d.el])}   4s + 3d 전자 ${d.s + d.d}`; }
      case 'cplx': { const C = M.CPLX[M.cxNow(t)]; return `${C.plain}   ${C.shape}
배위수 ${C.n}   ${C.metal} +${M.oxOf(C)}`; }
      case 'split': { const R = M.CR[M.spNow(t)], b = M.band(R.nm); return `리간드 ${R.lig}   Δo ${M.kJ(R.nm).toFixed(0)} kJ/mol   λ ≈ ${R.nm.toFixed(0)} nm
흡수 ${M.WHEEL[b].hue}, 보이는 색 ${M.WHEEL[M.opposite(b)].hue}`; }
      case 'magnet': { const I = M.IONS[M.mgNow(t)], n = M.unpaired(I.d); return `${I.ion}   d${I.d}   홀전자 ${n}
${n ? 'paramagnetic' : 'diamagnetic'}`; }
    }
    return '';
  },
});
