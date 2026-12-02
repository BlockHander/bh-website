// Chapter 5: long-run consequences of stabilization policies, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n0 = v => (v < -1e-9 ? '−' : '') + Math.round(Math.abs(v)).toLocaleString('en-US');
const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const yp = q => `PDB riil $${n0(q.y)} miliar   tingkat harga ${f(q.p)}`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.uOf(s, page.scene);
    switch (page.scene) {
      case 'chain': { const c = M.chainAt(u); return `uang $${n0(c.m)} miliar   bunga ${f(c.i)}%   investasi $${n0(c.inv)} miliar
${yp(c)}`; }
      case 'gap': { const g = M.gapAt(u); return `kiri: ${yp(g.left)}
kanan: ${yp(g.right)}`; }
      case 'phil': { const p = M.philAt(u); return `${yp(p)}
pengangguran ${f(p.u)}%   inflasi ${f(p.pi)}%`; }
      case 'expect': { const p = M.expectAt(u); return `${p.at}: ${yp(p)}
pengangguran ${f(p.u)}%   inflasi ${f(p.pi)}%   diharapkan ${f(p.pe)}%`; }
      case 'qtm': { const q = M.qtmAt(u); return `M $${n0(q.m)} miliar × V ${q.v} = $${n0(q.m * q.v)} miliar
P ${q.p.toFixed(2)} × Q $${n0(q.q)} miliar`; }
      case 'debt': { const a = M.debtAt(u), dd = M.DEBT.def[a.k]; return `${a.k < M.DEBT.def.length ? `tahun ${a.k + 1}: ${dd > 0 ? 'deficit' : 'surplus'} $${Math.abs(dd)} miliar` : "semua tahun termasuk"}
utang $${n0(a.debt)} miliar`; }
      case 'crowd': { const c = M.crowdAt(u); return `pinjaman pemerintah $${n0(c.b)} miliar   suku bunga riil ${f(c.r, 2)}%
investasi swasta $${n0(c.inv)} miliar   pertumbuhan ${f(M.growthOf(c.b), 2)}%`; }
      case 'growth': { const g = M.growthAt(u); return `kapasitas × ${g.k.toFixed(2)}
output potensial $${n0(M.EC.yf * g.k)} miliar`; }
      case 'rule70': { const t = M.r70At(u); return `year ${t.toFixed(0)}\n${M.R70.g.map(g => `${g}%: × ${((1 + g / 100) ** t).toFixed(2)}`).join('   ')}`; }
      case 'policy': { const p = M.policyAt(u); return `potensial $${n0(p.yf)} miliar
${yp(p)}`; }
    }
    return '';
  },
});
