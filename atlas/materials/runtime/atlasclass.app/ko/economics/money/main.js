// Chapter 4: the financial sector, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const $ = (v, n = 0) => '$' + v.toLocaleString('en-US', { minimumFractionDigits: n, maximumFractionDigits: n });
const pc = (v, n = 1) => f(v * 100, n) + '%';

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 13.5,
  lookKeys: ['md', 'ample'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'chain': { const n = M.chainN(M.U(s, 'chain')), d = M.depSoFar(n); return `은행 ${Math.min(M.CHAIN.n, Math.floor(n) + 1)}   지금까지의 예금 ${$(d)}   지급준비금 ${$(M.CHAIN.rr * d)}
승수 1 ÷ ${M.CHAIN.rr} = ${M.MULT}   한계 ${$(M.MAXD)}`; }
      case 'assets': { const k = M.assetsAt(M.U(s, 'assets')).k; return k >= 0 ? `${M.ASSETS[k].name}
유동성 순위 ${k + 1}/4` : "유동성 높음 ← → 수익과 위험 높음"; }
      case 'bond': { const i = M.bondI(M.U(s, 'bond')), p = M.bondPrice(i); return `시장 이자율 ${pc(i)}   가격 ${$(p, 2)}
${$(M.BOND.face + M.BOND.coupon)} ÷ (1 + ${f(i, 3)})`; }
      case 'real': { const pi = M.realPi(M.U(s, 'real')); return `명목 ${pc(M.REAL.i)} − 인플레이션 ${pc(pi)} = 실질 ${pc(M.realRate(M.REAL.i, pi))}
기대 실질 ${pc(M.REAL_EXP)}`; }
      case 'mstock': return `M1 ${$(M.MSTOCK.m1, 1)} bn   M2 ${$(M.MSTOCK.m2, 1)} bn
${M.MSTOCK.month}, Federal Reserve H.6`;
      case 'tacct': { const a = M.tacctAt(M.U(s, 'tacct')); return `예금 ${$(M.TACCT.dep)}   필요 지급준비금 ${$(M.TACCT.req)}
${a.lend > 0.5 ? `loans ${$(M.TACCT.exc)}` : `초과 지급준비금 ${$(M.TACCT.exc)}`}`; }
      case 'mm': { const sh = M.MM.sh * M.mmShift(M.U(s, 'mm')), md = page.look.md ? sh : 0, q = M.MM.q0 + (page.look.md ? 0 : sh); return `${page.look.md ? 'MD' : 'MS'} 이동 ${f(sh)}
명목이자율 ${f(M.md(q, md))}%`; }
      case 'policy': { const p = M.policyAt(M.U(s, 'policy')), i = M.md(M.MM.q0 + M.MM.sh * p.ms), y = M.eqY(M.AS.s0 * (1 - p.ad)); return `이자율 ${f(i)}%   투자 $${M.inv(i).toFixed(1)} bn
실질 GDP ${y.toFixed(1)}   물가 수준 ${M.srasP(y).toFixed(1)}`; }
      case 'reserves': { const r = M.reservesAt(M.U(s, 'reserves'), page.look.ample || 0); return `지급준비금 ${f(r.q, 1)}   IORB ${f(r.iorb)}%
연방기금금리 ${f(r.r)}%`; }
      case 'lf': { const e = M.lfEq(M.LF.def * M.lfShift(M.U(s, 'lf'))); return `실질이자율 ${f(e.r)}%
대부자금 $${(e.q * 100).toFixed(1)} bn`; }
    }
    return '';
  },
});
