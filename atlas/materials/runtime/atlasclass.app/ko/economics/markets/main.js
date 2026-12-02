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
학생 ${n0(a)} + 직장인 ${n0(b)} = ${n0(a + b)}천`; }
      case 'dshift': { const e = M.dshAt(M.clk(s, 'dshift')); return `${M.DSH.cases[e.k][1]}
$${M.E0.P}에서: Qd ${M.E0.Q} → ${n0(M.qd(M.E0.P, e.sh))}천`; }
      case 'supply': { const a = M.supAt(M.clk(s, 'supply')); return `P ${usd(a.P)}   Qs ${n0(M.qs(a.P, a.shift))}천
${a.mode === 'along' ? "공급량의 변화" : `공급의 변화: ${f(a.shift, 0)} 이동`}`; }
      case 'ped': { const e = M.pedAt(M.clk(s, 'ped')); return `P ${usd(e.P1)} → ${usd(e.P2)}   Qd ${M.qd(e.P1)} → ${M.qd(e.P2)}
|E| = ${f(M.PED_E[e.k])}: ${M.ELAS(M.PED_E[e.k])}`; }
      case 'tr': { const P = M.trP(M.clk(s, 'tr')); return `P ${usd(P)} × Q ${n0(M.qd(P))} = TR $${n0(M.TR(P))}천
여기서 |E| ${f(M.pointE(P))}: ${M.pointE(P) > 1.02 ? 'elastic' : M.pointE(P) < 0.98 ? 'inelastic' : "단위탄력적"}`; }
      case 'pes': { const e = M.pesAt(M.clk(s, 'pes')); return `(${M.E0.Q}, $${M.E0.P})에서의 공급탄력성
Es = ${e.e === Infinity ? '∞' : f(e.e)}`; }
      case 'other': return `소득 +${M.INC.dI}%: ${M.INC.goods.map(([n, q]) => `${n} ${q > 0 ? '+' : q < 0 ? '−' : ''}${Math.abs(q)}%`).join(', ')}
${M.CROSS.of} +${M.CROSS.dP}%: ${M.CROSS.goods.map(([n, q]) => `${n} ${q > 0 ? '+' : q < 0 ? '−' : ''}${Math.abs(q)}%`).join(', ')}`;
      case 'surplus': { const x = M.surpQ(M.clk(s, 'surplus')); return `조각 ${n0(x)}: 구매자에게 ${usd(M.pd(x))}의 가치, 만드는 비용 ${usd(M.ps(x))}
CS $${n0(M.csAt(x, M.E0.P))}   PS $${n0(M.psAt(x, M.E0.P))}천`; }
      case 'eff': { const Q = M.effQ(M.clk(s, 'eff')); return `Q ${n0(Q)}   총잉여 $${n0(M.tsAt(Q))}천
사중손실 $${n0(M.TS0 - M.tsAt(Q))} (Q* ${M.E0.Q}에서 최대: $${M.TS0})`; }
      case 'change': { const a = M.chgAt(M.clk(s, 'change'), 0), b = M.chgAt(M.clk(s, 'change'), 1); return `탄력적 S: P ${usd(a.P)}   Q ${n0(a.Qs)}
비탄력적 S: P ${usd(b.P)}   Q ${n0(b.Qs)}`; }
      case 'control': { const c = M.ctlAt(M.clk(s, 'control')), x = M.control(c.P); return `P ${usd(c.P)}   Qd ${n0(x.Qd)}   Qs ${n0(x.Qs)}
CS $${n0(x.cs)}   PS $${n0(x.ps)}   DWL $${f(x.dwl, 1)}`; }
      case 'tax': { const w = M.wedge(M.TAX.t * M.taxG(M.clk(s, 'tax'))); return `세금 ${usd(w.t)}   Pb ${usd(w.Pb)}   Ps ${usd(w.Ps)}   Q ${n0(w.Q)}
CS $${n0(w.cs)}   PS $${n0(w.ps)}   세수 $${n0(w.gov)}   DWL $${n0(w.dwl)}`; }
      case 'incid': return M.INCID.cases.map((c, i) => `${c.name}: 구매자 +${usd(M.INC_EQ[i].Pb - M.E0.P)}, 판매자 −${usd(M.E0.P - M.INC_EQ[i].Ps)}`).join('\n');
      case 'subq': { const a = M.subqAt(M.clk(s, 'subq')); if (!a.half) { const w = M.wedge(-M.SUBQ.s * a.g); return `보조금 ${usd(-w.t)}   Pb ${usd(w.Pb)}   Ps ${usd(w.Ps)}   Q ${n0(w.Q)}
비용 $${n0(-w.gov)}   DWL $${f(w.dwl, 1)}천`; }
        const Q = M.E0.Q - (M.E0.Q - M.SUBQ.quota) * a.g; return `할당량 ${n0(Q)}   Pb ${usd(M.pd(Q))}   Ps ${usd(M.ps(Q))}
할당 지대 $${n0((M.pd(Q) - M.ps(Q)) * Q)}   DWL $${n0(M.TS0 - M.tsAt(Q))}천`; }
      case 'trade': { const t = M.trdAt(M.clk(s, 'trade')), o = M.open(t.P, t.pw); return `P ${usd(t.P)}   Qd ${n0(o.Qd)}   Qs ${n0(o.Qs)}   ${o.imp >= 0 ? 'imports' : 'exports'} ${n0(Math.abs(o.imp))}
CS $${n0(o.cs)}   PS $${n0(o.ps)}${o.gov > 0.5 ? `   관세 수입 $${n0(o.gov)}` : ''}`; }
    }
    return '';
  },
});
