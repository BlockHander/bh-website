// Chapter 5 of Design Technology: structures, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f, r0 = M.r0;
startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 7,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'loads': { const a = M.shelfAt(M.U(s, 'loads')), S = M.SHELF, F = S.Wd + S.Wl * a.books + S.Wb * a.ring; return `mati ${f(S.Wd, 1)} N + hidup ${r0(F - S.Wd)} N
      setiap pendakap ${r0(F / 2)} N`; }
      case 'forces': return "tegangan · mampatan · ricih\n      kilasan · lenturan";
      case 'stress': { const R = M.ROD, F = R.F * M.sweep(M.U(s, 'stress'), 0, 1), sg = F / R.A; return `F = ${r0(F)} N   σ = ${f(sg, 1)} MPa
      ε = ${f(sg / R.E, 3)} × 10⁻³`; }
      case 'fos': return `FoS = ${M.ROD.sy} ÷ σ
      ${M.ROD.d} mm: ${f(M.FOS.now, 2)}   ${M.FOS.d2} mm: ${f(M.FOS.fos2, 2)}`;
      case 'kinds': return `struktur ${M.KINDS[M.cycle(s, 'kinds', 3).k][0]}
      di bawah beban`;
      case 'triang': return `segi empat condong ${r0(M.RACK * M.sweep(M.U(s, 'triang'), 0, 1))}°
      dengan sokongan: 0°`;
      case 'truss': { const w = M.sweep(M.U(s, 'truss'), 0, 1), Tr = M.TRUSS; return `P = ${f(Tr.P * w, 1)} kN
      kasau ${f(Tr.Fr * w, 1)} kN M · tali ${f(Tr.Ft * w, 1)} kN T`; }
      case 'beams': return M.SECTIONS.map(x => `${x.k === 'ibeam' ? 'I' : x.k} ${f(x.d * M.sweep(M.U(s, 'beams'), 0, 1), 2)} mm`).join('   ') + "\nluas sama, beban sama";
      case 'choose': { const St = M.STOOL, F = St.W * M.sitAt(M.U(s, 'choose')); return `beban ${r0(F)} N
      ${r0(F / St.legs / Math.cos(St.ang * Math.PI / 180))} N bagi setiap kaki`; }
    }
    return '';
  },
});
