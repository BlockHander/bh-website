// Chapter 2: supply and demand, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const usd = v => `$${v.toFixed(2)}`, n0 = v => v.toFixed(0);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'demand': { const P = M.demP(M.clk(s, 'demand')), a = M.qg(0, P), b = M.qg(1, P); return `P ${usd(P)}
学生 ${n0(a)} + 会社員 ${n0(b)} = ${n0(a + b)} 千`; }
      case 'dshift': { const e = M.dshAt(M.clk(s, 'dshift')); return `${M.DSH.cases[e.k][1]}
$${M.E0.P} のとき: Qd ${M.E0.Q} → ${n0(M.qd(M.E0.P, e.sh))} 千`; }
      case 'supply': { const a = M.supAt(M.clk(s, 'supply')); return `P ${usd(a.P)}   Qs ${n0(M.qs(a.P, a.shift))} 千
${a.mode === 'along' ? "供給量の変化" : `供給の変化: ${f(a.shift, 0)} にシフト`}`; }
      case 'ped': { const e = M.pedAt(M.clk(s, 'ped')); return `P ${usd(e.P1)} → ${usd(e.P2)}   Qd ${M.qd(e.P1)} → ${M.qd(e.P2)}
|E| = ${f(M.PED_E[e.k])}: ${M.ELAS(M.PED_E[e.k])}`; }
      case 'tr': { const P = M.trP(M.clk(s, 'tr')); return `P ${usd(P)} × Q ${n0(M.qd(P))} = TR $${n0(M.TR(P))} 千
ここでの |E| ${f(M.pointE(P))}: ${M.pointE(P) > 1.02 ? 'elastic' : M.pointE(P) < 0.98 ? 'inelastic' : "単位弾力的"}`; }
      case 'pes': { const e = M.pesAt(M.clk(s, 'pes')); return `(${M.E0.Q}, $${M.E0.P}) での供給の弾力性
Es = ${e.e === Infinity ? '∞' : f(e.e)}`; }
      case 'other': return `所得 +${M.INC.dI}%: ${M.INC.goods.map(([n, q]) => `${n} ${q > 0 ? '+' : q < 0 ? '−' : ''}${Math.abs(q)}%`).join(', ')}
${M.CROSS.of} +${M.CROSS.dP}%: ${M.CROSS.goods.map(([n, q]) => `${n} ${q > 0 ? '+' : q < 0 ? '−' : ''}${Math.abs(q)}%`).join(', ')}`;
      case 'surplus': { const x = M.surpQ(M.clk(s, 'surplus')); return `${n0(x)}切れ目: 買い手にとっての価値 ${usd(M.pd(x))}、つくる費用 ${usd(M.ps(x))}
CS $${n0(M.csAt(x, M.E0.P))}   PS $${n0(M.psAt(x, M.E0.P))} 千`; }
      case 'eff': { const Q = M.effQ(M.clk(s, 'eff')); return `Q ${n0(Q)}   総余剰 $${n0(M.tsAt(Q))} 千
死荷重 $${n0(M.TS0 - M.tsAt(Q))}(Q* ${M.E0.Q} で最大: $${M.TS0})`; }
      case 'change': { const a = M.chgAt(M.clk(s, 'change'), 0), b = M.chgAt(M.clk(s, 'change'), 1); return `弾力的な S: P ${usd(a.P)}   Q ${n0(a.Qs)}
非弾力的な S: P ${usd(b.P)}   Q ${n0(b.Qs)}`; }
      case 'control': { const c = M.ctlAt(M.clk(s, 'control')), x = M.control(c.P); return `P ${usd(c.P)}   Qd ${n0(x.Qd)}   Qs ${n0(x.Qs)}
CS $${n0(x.cs)}   PS $${n0(x.ps)}   DWL $${f(x.dwl, 1)}`; }
      case 'tax': { const w = M.wedge(M.TAX.t * M.taxG(M.clk(s, 'tax'))); return `税 ${usd(w.t)}   Pb ${usd(w.Pb)}   Ps ${usd(w.Ps)}   Q ${n0(w.Q)}
CS $${n0(w.cs)}   PS $${n0(w.ps)}   税収 $${n0(w.gov)}   DWL $${n0(w.dwl)}`; }
      case 'incid': return M.INCID.cases.map((c, i) => `${c.name}: 買い手 +${usd(M.INC_EQ[i].Pb - M.E0.P)}、売り手 −${usd(M.E0.P - M.INC_EQ[i].Ps)}`).join('\n');
      case 'subq': { const a = M.subqAt(M.clk(s, 'subq')); if (!a.half) { const w = M.wedge(-M.SUBQ.s * a.g); return `補助金 ${usd(-w.t)}   Pb ${usd(w.Pb)}   Ps ${usd(w.Ps)}   Q ${n0(w.Q)}
費用 $${n0(-w.gov)}   DWL $${f(w.dwl, 1)} 千`; }
        const Q = M.E0.Q - (M.E0.Q - M.SUBQ.quota) * a.g; return `割当 ${n0(Q)}   Pb ${usd(M.pd(Q))}   Ps ${usd(M.ps(Q))}
割当レント $${n0((M.pd(Q) - M.ps(Q)) * Q)}   DWL $${n0(M.TS0 - M.tsAt(Q))} 千`; }
      case 'trade': { const t = M.trdAt(M.clk(s, 'trade')), o = M.open(t.P, t.pw); return `P ${usd(t.P)}   Qd ${n0(o.Qd)}   Qs ${n0(o.Qs)}   ${o.imp >= 0 ? 'imports' : 'exports'} ${n0(Math.abs(o.imp))}
CS $${n0(o.cs)}   PS $${n0(o.ps)}${o.gov > 0.5 ? `   関税収入 $${n0(o.gov)}` : ''}`; }
    }
    return '';
  },
});
