// Chapter 5: sampling distributions, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['calc', 'sample', 'curve'],
  buildWorld,
  clock0: M.CLOCK0,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'draw': { const { i } = M.drawAt(M.clk(s, 'draw')), D = M.DRAW;
        return `${i < D.k ? `표본 ${i + 1}/${D.k}   x̄ ${M.DRAW_M[i].toFixed(1)}` : `크기 ${D.n}의 표본 ${D.k}개`}
μ ${M.MU.toFixed(2)}   σ ${M.SIGMA.toFixed(2)}   σ/√${D.n} ${M.DRAW_SE.toFixed(2)}`; }
      case 'sim': { const { i } = M.simAt(M.clk(s, 'sim')), t = M.SIM_X.slice(0, i).filter(x => x >= M.SIM.obs).length;
        return `시뮬레이션 표본 ${i}   p̂ ≥ ${M.SIM_OBS.toFixed(3)}: ${t}
추정 확률 ${i ? (t / i).toFixed(3) : '–'}`; }
      case 'normal': { if (page.lit === 'area') return `P(${M.APPLE.a} < X < ${M.APPLE.b}) ${M.P_AB.toFixed(3)}
상위 10%: X ≥ ${M.CUT.toFixed(1)} g`;
        const { i } = M.apsAt(M.clk(s, 'normal')); return `표본 ${i + 1}: x̄ ${M.APS_M[i].toFixed(1)} g   s ${M.APS_S[i].toFixed(1)} g
μ ${M.APPLE.mu} g, 항상 같음`; }
      case 'clt': return `각 크기별 표본 ${M.CLT.k}개 중 ${M.cltAt(M.clk(s, 'clt'))}개
σ/√n  ${M.CLT_SUM.map(c => `${c.n}: ${c.se.toFixed(2)}`).join('   ')}`;
      case 'targets': return `표본 ${M.TG.darts}개 중 ${M.tgAt(M.clk(s, 'targets'))}개
과녁 중심: 모수`;
      case 'prop': { if (page.look.curve) return `np ${M.PROP_NP}   n(1 − p) ${M.PROP_NQ}
P(p̂ ≥ ${M.PROP.cut}) ${M.PROP_TAIL.toFixed(3)}   시뮬레이션 ${M.PROP_SIMTAIL.toFixed(2)}`;
        const { i } = M.propAt(M.clk(s, 'prop')); return `${i < M.PROP.k ? `표본 ${i + 1}: p̂ ${M.PROP_PH[i].toFixed(2)}` : `크기 ${M.PROP.n}의 표본 ${M.PROP.k}개`}
μ = p ${M.PROP.p}   σ ${M.PROP_SD.toFixed(4)}`; }
      case 'pdiff': { const { i } = M.pdAt(M.clk(s, 'pdiff'));
        return `${i < M.PD.k ? `p̂₁ − p̂₂ = ${f(M.PD.pairs[i][0])} − ${f(M.PD.pairs[i][1])} = ${f(M.PD_D[i])}` : `표본 쌍 ${M.PD.k}개`}
평균 ${f(M.PD_MU)}   표준편차 ${M.PD_SD.toFixed(4)}`; }
      case 'xbar': { const { i } = M.xbAt(M.clk(s, 'xbar')); return `크기 ${M.XB.n}의 표본: x̄ ${M.XB_M[i].toFixed(1)} g
σ/√n = ${M.XB.sigma}/√${M.XB.n} = ${M.XB_SE} g`; }
      case 'mdiff': { const { i } = M.mdAt(M.clk(s, 'mdiff')), [a, b] = M.MD.pairs[i];
        return `x̄(A) − x̄(B) = ${a.toFixed(1)} − ${b.toFixed(1)} = ${f(a - b, 1)} g
평균 ${M.MD_MU} g   SD ${M.MD_SD.toFixed(2)} g`; }
    }
    return '';
  },
});
