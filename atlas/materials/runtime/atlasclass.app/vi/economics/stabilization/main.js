// Chapter 5: long-run consequences of stabilization policies, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n0 = v => (v < -1e-9 ? '−' : '') + Math.round(Math.abs(v)).toLocaleString('en-US');
const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const yp = q => `GDP thực $${n0(q.y)} tỉ   mức giá ${f(q.p)}`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.uOf(s, page.scene);
    switch (page.scene) {
      case 'chain': { const c = M.chainAt(u); return `tiền $${n0(c.m)} tỉ   lãi suất ${f(c.i)}%   đầu tư $${n0(c.inv)} tỉ
${yp(c)}`; }
      case 'gap': { const g = M.gapAt(u); return `trái: ${yp(g.left)}
phải: ${yp(g.right)}`; }
      case 'phil': { const p = M.philAt(u); return `${yp(p)}
thất nghiệp ${f(p.u)}%   lạm phát ${f(p.pi)}%`; }
      case 'expect': { const p = M.expectAt(u); return `${p.at}: ${yp(p)}
thất nghiệp ${f(p.u)}%   lạm phát ${f(p.pi)}%   kỳ vọng ${f(p.pe)}%`; }
      case 'qtm': { const q = M.qtmAt(u); return `M $${n0(q.m)} tỉ × V ${q.v} = $${n0(q.m * q.v)} tỉ
P ${q.p.toFixed(2)} × Q $${n0(q.q)} tỉ`; }
      case 'debt': { const a = M.debtAt(u), dd = M.DEBT.def[a.k]; return `${a.k < M.DEBT.def.length ? `năm ${a.k + 1}: ${dd > 0 ? 'deficit' : 'surplus'} $${Math.abs(dd)} tỉ` : "tất cả các năm trong"}
nợ $${n0(a.debt)} tỉ`; }
      case 'crowd': { const c = M.crowdAt(u); return `chính phủ đi vay $${n0(c.b)} tỉ   lãi suất thực ${f(c.r, 2)}%
đầu tư tư nhân $${n0(c.inv)} tỉ   tăng trưởng ${f(M.growthOf(c.b), 2)}%`; }
      case 'growth': { const g = M.growthAt(u); return `năng lực sản xuất × ${g.k.toFixed(2)}
sản lượng tiềm năng $${n0(M.EC.yf * g.k)} tỉ`; }
      case 'rule70': { const t = M.r70At(u); return `year ${t.toFixed(0)}\n${M.R70.g.map(g => `${g}%: × ${((1 + g / 100) ** t).toFixed(2)}`).join('   ')}`; }
      case 'policy': { const p = M.policyAt(u); return `tiềm năng $${n0(p.yf)} tỉ
${yp(p)}`; }
    }
    return '';
  },
});
