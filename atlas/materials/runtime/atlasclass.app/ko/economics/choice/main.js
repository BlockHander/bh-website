// Chapter 1: basic economic concepts, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -1e-9 && Math.abs(x) >= 0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const usd = v => `${v < -0.5 ? '−' : ''}$${Math.abs(v).toFixed(0)}k`;
const lin = (a, x) => { const i = Math.min(Math.floor(x), a.length - 2); return a[i] + (a[i + 1] - a[i]) * (x - i); };

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['fixed'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'margin': { const n = M.margQ(c), k = Math.min(M.NC, Math.max(1, Math.round(n + 0.4))), h = Math.min(Math.floor(n + 0.05), M.QSTAR);
        return `팀 ${k}: MB $${M.MB[k - 1]}k   MC $${M.MC[k - 1]}k
팀 ${h}개의 순편익 $${M.NB[h]}k`; }
      case 'scarce': { const n = M.resN(c), x = M.bikesOf(n); return `자전거 공장의 자원 ${Math.floor(n)}/${M.RES.n}
자전거 ${f(x)}   빵 ${f(M.bread(x))}   (원하는 양 ${M.WANT.bikes}, ${M.WANT.bread})`; }
      case 'systems': { const st = M.sysAt(c); return `${M.SYS.names[st.k]}
조정 방식: ${["중앙 계획", "가격과 정부", 'prices'][st.k]}`; }
      case 'ppc': { const x = M.ppcX(c), k = Math.min(Math.floor(x + 1e-6), 4); return `자전거 ${f(x)}백 대   빵 ${f(M.bread(x))}천 개
다음 자전거 100대의 비용: 빵 ${M.OC[k]}천 개`; }
      case 'eff': { const a = M.effAt(c); return `자전거 ${f(a.bikes)}   빵 ${f(a.bread)}
${M.STOPS[a.k].kind}`; }
      case 'shapes': { const x = M.shapeX(c), k = Math.min(Math.floor(x + 1e-6), 4); return `다음 자전거 100대의 비용(빵 천 개)
불변 ${M.SHAPES[0].oc[k]}   증가 ${M.SHAPES[1].oc[k]}   감소 ${M.SHAPES[2].oc[k]}`; }
      case 'grow': { const g = M.growAt(c); return `${M.GROW.cases[g.k].name}
자전거 최대 ${f(M.MAXX * g.kx)}   빵 최대 ${f(M.MAXY * g.ky)}`; }
      case 'trade': { const t = M.tradeAt(c); return `${t.phase}
Alta 옥수수 ${t.Alta[0].toFixed(0)}, 철강 ${t.Alta[1].toFixed(0)}   Bora 옥수수 ${t.Bora[0].toFixed(0)}, 철강 ${t.Bora[1].toFixed(0)}`; }
      case 'cost': return `명시적 비용 $${M.EXPLICIT}   암묵적 비용 $${M.IMPLICIT}   경제적 비용 $${M.ECON}
편익 $${M.GIG.worth}: ${M.GIG.worth >= M.ECON ? 'go' : "남아서 일한다"}`;
      case 'net': { const q = M.netQ(c), F = M.FIXED * (page.look.fixed || 0), b = lin(M.TB, q), t = lin(M.TC, q) + F;
        return `팀 ${f(q)}   TB ${usd(b)}   TC ${usd(t)}
순편익 ${usd(b - t)}   (최적: ${M.QSTAR}팀)`; }
      case 'utility': { const k = Math.min(M.MUX.length, Math.max(0, Math.round(M.eatN(c)))); return k ? `타코 ${k}: MU ${f(M.MUX[k - 1], 0)} 유틸
총효용 ${M.TUX[k]}` : "아직 타코 없음\n총효용 0"; }
      case 'budget': { const n = Math.min(Math.floor(M.buyN(c)), M.BUYS.length), b = n ? M.BUYS[n - 1] : null;
        return b ? `타코 ${b.x}개, 스무디 ${b.y}잔   지출 $${b.spent} / $${M.INCOME}
총효용 ${M.TU(b.x, b.y)}   마지막 달러당 MU ${b.mup}` : `쓸 수 있는 돈 $${M.INCOME}
타코 $${M.PX}   스무디 $${M.PY}`; }
    }
    return '';
  },
});
