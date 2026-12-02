// Chapter 5: factor markets, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + (+Math.abs(x).toFixed(n)).toString();
const usd = v => `$${f(v, 2)}`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['mr', 'sweep'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'side': { const e = M.sideAt(M.U(s, 'side')); return `बाज़ार मजदूरी ${usd(e.W)}   नियोजित ${f(e.L * 100, 0)}
खेत ${f(e.l)} को रखता है: MRP = MRC = W`; }
      case 'labor': { const w = M.heldW(M.U(s, 'labor')); return `मजदूरी ${usd(w)}
माँगा गया श्रम ${f(M.qD(w) * 100, 0)}   आपूर्ति ${f(M.qS(w) * 100, 0)}`; }
      case 'tp': { const x = M.tpX(M.U(s, 'tp')), k = Math.min(Math.floor(x + 1e-6), M.N - 1); return `${f(x)} श्रमिक   प्रतिदिन ${f(M.tpOf(x))} क्रेट
श्रमिक ${k + 1} ${M.MP[k]} क्रेट जोड़ता है`; }
      case 'mrp': { const mr = page.look.mr, v = mr ? M.MRP_MR : M.MRP; return mr ? `MRP = MP × MR: ${v.map(x => `$${x}`).join(', ')}
$${M.WAGE} पर रखा गया: ${M.HIRE_MR}` : `MRP = MP × $${M.PRICE}
${v.map(x => `$${x}`).join(', ')}`; }
      case 'hire': { const w = page.look.sweep ? M.stepThrough(M.U(s, 'hire'), M.HIRE_STOPS).x : M.WAGE; return `मजदूरी = MRC ${usd(w)}
रखे गए श्रमिक ${M.hires(w)}`; }
      case 'ld': case 'ls': { const sh = M.shiftAt(M.U(s, page.scene)), a = M.SH * sh.g * sh.sgn, e = page.scene === 'ld' ? M.mkt(a, 0) : M.mkt(0, a); return `${page.scene === 'ld' ? 'demand' : 'supply'} में ${f(a * 100, 0)} श्रमिकों का खिसकाव
मजदूरी ${usd(e.W)}   नियोजित ${f(e.L * 100, 0)}`; }
      case 'cost': case 'profit': { const c = page.scene === 'cost', l = M.stepThrough(M.U(s, page.scene), c ? M.COST_STOPS : M.PROFIT_STOPS).x; return `प्रति डॉलर ${c ? 'MP' : 'MRP'} ${f(l, 2)}
${M.useAt(c ? M.perL : M.revL, l)} श्रमिक, ${M.useAt(c ? M.perK : M.revK, l)} मशीनें`; }
      case 'mono': { const n = M.monoN(M.U(s, 'mono')); return `श्रमिक ${n}: मजदूरी $${M.sW(n)} + वृद्धि $${(n - 1) * M.SUP.b}
MRC $${M.MRC[n - 1]}   MRP $${M.MRP[n - 1]}`; }
      case 'monoeq': return `क्रेता-एकाधिकार ${M.MONO.L} श्रमिक $${M.MONO.W} पर   (MRC $${M.MONO.mrc})
प्रतिस्पर्धी ${M.COMP.L} श्रमिक $${M.COMP.W} पर`;
      case 'minw': { const o = M.floorOut(M.stepThrough(M.U(s, 'minw'), M.FLOORS).x); return `मजदूरी ${usd(o.W)}   रखे गए ${f(o.L)}
काम करने को तैयार ${f(o.willing)}`; }
    }
    return '';
  },
});
