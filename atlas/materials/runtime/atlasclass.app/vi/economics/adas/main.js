// Chapter 3: national income and price determination, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 0) => (x < -1e-9 && Math.abs(x) >= 0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const eqLine = q => `GDP thực $${f(q.y)} tỉ   mức giá ${f(q.p, 1)}
chênh lệch ${f(q.gap)} (tỉ $)`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'open': return eqLine(M.eq(M.openA(c), 0));
      case 'why': { const p = M.whyP(c), d = M.demand(p); return `mức giá ${f(p, 1)}   GDP thực có cầu $${f(M.yOf(p))} tỉ
C ${f(d.C)}   I ${f(d.I)}   G ${d.G}   NX ${f(d.NX, 1)}`; }
      case 'mult': { const n = Math.max(Math.min(Math.ceil(M.multN(c) - 0.4), M.ROUNDS), 0); return `MPC ${M.MPC}   số vòng ${n}
từ ΔG ${f(M.sumG(n), 1)} → ${f(M.DY_G)}   từ cắt giảm thuế ${f(M.sumT(n), 1)} → ${f(M.DY_T)}`; }
      case 'sras': { const p = M.srP(c); return `mức giá ${f(p, 1)}   tiền lương danh nghĩa ${M.W0}   tiền lương thực ${f(M.realW(p), 1)}
GDP thực được cung $${f(M.srY(p))} tỉ`; }
      case 'lras': { const u = M.lrU(c); return `sản lượng tiềm năng $${f(M.E.YF + (M.YF2 - M.E.YF) * u)} tỉ
tăng trưởng ${f(100 * M.GROW * u, 1)}%`; }
      case 'shock': return eqLine(M.eq(0, M.shockS(c)));
      case 'adj': return eqLine(M.eq(M.adjA(c), M.adjS(c)));
      case 'fis': return `ΔG ${f(M.fisG(c))} (tỉ $)   ${M.fisPhase(c)}
${eqLine(M.eq(M.fisA(c), 0)).replace('\n', '   ')}`;
      case 'stab': { const g = M.gapAt(M.stabT(c)); return `chênh lệch sản lượng ${f(g)} (tỉ $)
thuế ${f(M.taxes(g) - M.taxes(0), 1)}   trợ cấp chuyển giao ${f(M.transfers(g) - M.transfers(0), 1)}`; }
    }
    return '';
  },
});
