// Chapter 3: node and mesh analysis, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': return `nút ${f(M.MEV)} V
i₁ ${f(M.MEI[0])} A   i₂ ${f(M.MEI[1])} A`;
      case 'nodal': return `v₁ ${f(M.N1V[0])} V   v₂ ${f(M.N1V[1])} V
4 Ω: ${f((M.N1V[1] - M.N1V[0]) / M.N1.R2)} A từ 2 đến 1`;
      case 'supernode': return `v₁ ${f(M.N2V[0])} V   v₂ ${f(M.N2V[1])} V
dòng của nguồn ${f(-M.N2IS)} A`;
      case 'dependent': return `v₁ ${f(M.N3V[0])} V   v₂ ${f(M.N3V[1])} V
i_x ${f(M.N3IX)} A   ${M.N3.beta}i_x ${f(M.N3.beta * M.N3IX)} A`;
      case 'mesh': return `i₁ ${f(M.MEI[0])} A   i₂ ${f(M.MEI[1])} A
${M.ME.R2} Ω: ${f(M.MER2)} A`;
      case 'supermesh': return `i₁ ${f(M.SMI[0])} A   i₂ ${f(M.SMI[1])} A
i₂ − i₁ = ${f(M.SMI[1] - M.SMI[0])} A`;
      case 'choose': return `phương pháp nút: ${M.COUNT.nodal} phương trình   phương pháp vòng: ${M.COUNT.mesh}
v = ${f(M.MEV)} V theo cách nào cũng vậy`;
    }
    return '';
  },
});
