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
      case 'loads': { const a = M.shelfAt(M.U(s, 'loads')), S = M.SHELF, F = S.Wd + S.Wl * a.books + S.Wb * a.ring; return `tĩnh ${f(S.Wd, 1)} N + động ${r0(F - S.Wd)} N
mỗi giá đỡ ${r0(F / 2)} N`; }
      case 'forces': return "kéo · nén · cắt\nxoắn · uốn";
      case 'stress': { const R = M.ROD, F = R.F * M.sweep(M.U(s, 'stress'), 0, 1), sg = F / R.A; return `F = ${r0(F)} N   σ = ${f(sg, 1)} MPa
ε = ${f(sg / R.E, 3)} × 10⁻³`; }
      case 'fos': return `FoS = ${M.ROD.sy} ÷ σ
${M.ROD.d} mm: ${f(M.FOS.now, 2)}   ${M.FOS.d2} mm: ${f(M.FOS.fos2, 2)}`;
      case 'kinds': return `kết cấu ${M.KINDS[M.cycle(s, 'kinds', 3).k][0]}
chịu tải`;
      case 'triang': return `hình vuông nghiêng ${r0(M.RACK * M.sweep(M.U(s, 'triang'), 0, 1))}°
có giằng: 0°`;
      case 'truss': { const w = M.sweep(M.U(s, 'truss'), 0, 1), Tr = M.TRUSS; return `P = ${f(Tr.P * w, 1)} kN
thanh xiên ${f(Tr.Fr * w, 1)} kN nén · thanh giằng ${f(Tr.Ft * w, 1)} kN kéo`; }
      case 'beams': return M.SECTIONS.map(x => `${x.k === 'ibeam' ? 'I' : x.k} ${f(x.d * M.sweep(M.U(s, 'beams'), 0, 1), 2)} mm`).join('   ') + "\ncùng diện tích, cùng tải trọng";
      case 'choose': { const St = M.STOOL, F = St.W * M.sitAt(M.U(s, 'choose')); return `tải ${r0(F)} N
${r0(F / St.legs / Math.cos(St.ang * Math.PI / 180))} N mỗi chân`; }
    }
    return '';
  },
});
