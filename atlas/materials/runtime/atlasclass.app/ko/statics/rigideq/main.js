// Chapter 4 of Statics: equilibrium of a rigid body, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 4,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'beam': { const a = M.beamA(t(s, 'beam')), r = M.reactions(a); return `P ${M.BM.P} kN, ${f(a, 2)} m 지점
Ay ${f(r.Ay, 2)} kN   By ${f(r.By, 2)} kN`; }
      case 'supports': { const k = M.supportAt(t(s, 'supports')), sp = M.SUPPORTS[k]; return `${sp.name}: 미지수 ${sp.n}개${sp.n > 1 ? 's' : ''}
${sp.what}`; }
      case 'solve': return `Ax ${f(M.SB.Ax, 0)} kN   Ay ${f(M.SB.Ay, 0)} kN
By ${f(M.SB.By, 0)} kN`;
      case 'twoforce': return `F_CD ${f(M.BR.F, 2)} kN, 압축
CD를 따라 45°`;
      case 'threeforce': return `작용선이 K (${M.BR.K.map(v => f(v, 0)).join(', ')}) m에서 만남
FA ${f(M.BR.A, 2)} kN, AK 방향`;
      case 'plate': { const u = M.plateAt(t(s, 'plate')).on; return `P ${M.PLT.P} kN, (${M.PLT.x}, ${M.PLT.y}) m 지점
Az ${f(M.PLT.A * u)}   Bz ${f(M.PLT.B * u)}   Cz ${f(M.PLT.C * u)} kN`; }
      case 'determinacy': return M.DET.map(d => `${d.r} reactions: ${d.verdict.split(' (')[0].split(':')[0]}`).join('\n');
    }
    return '';
  },
});
