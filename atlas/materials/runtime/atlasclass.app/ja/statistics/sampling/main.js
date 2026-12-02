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
        return `${i < D.k ? `${D.k} 個中 ${i + 1} 番目の標本   x̄ ${M.DRAW_M[i].toFixed(1)}` : `大きさ ${D.n} の標本 ${D.k} 個`}
μ ${M.MU.toFixed(2)}   σ ${M.SIGMA.toFixed(2)}   σ/√${D.n} ${M.DRAW_SE.toFixed(2)}`; }
      case 'sim': { const { i } = M.simAt(M.clk(s, 'sim')), t = M.SIM_X.slice(0, i).filter(x => x >= M.SIM.obs).length;
        return `シミュレーションした標本 ${i}   p̂ ≥ ${M.SIM_OBS.toFixed(3)}：${t}
推定された確率 ${i ? (t / i).toFixed(3) : '–'}`; }
      case 'normal': { if (page.lit === 'area') return `P(${M.APPLE.a} < X < ${M.APPLE.b}) ${M.P_AB.toFixed(3)}
重い方の10%：X ≥ ${M.CUT.toFixed(1)} g`;
        const { i } = M.apsAt(M.clk(s, 'normal')); return `標本 ${i + 1}：x̄ ${M.APS_M[i].toFixed(1)} g   s ${M.APS_S[i].toFixed(1)} g
μ ${M.APPLE.mu} g、毎回同じ`; }
      case 'clt': return `各大きさの標本 ${M.CLT.k} 個中 ${M.cltAt(M.clk(s, 'clt'))} 個
σ/√n  ${M.CLT_SUM.map(c => `${c.n}: ${c.se.toFixed(2)}`).join('   ')}`;
      case 'targets': return `${M.TG.darts} 個中 ${M.tgAt(M.clk(s, 'targets'))} 個の標本
ブルズアイ：母数`;
      case 'prop': { if (page.look.curve) return `np ${M.PROP_NP}   n(1 − p) ${M.PROP_NQ}
P(p̂ ≥ ${M.PROP.cut}) ${M.PROP_TAIL.toFixed(3)}   シミュレーション ${M.PROP_SIMTAIL.toFixed(2)}`;
        const { i } = M.propAt(M.clk(s, 'prop')); return `${i < M.PROP.k ? `標本 ${i + 1}：p̂ ${M.PROP_PH[i].toFixed(2)}` : `大きさ ${M.PROP.n} の標本 ${M.PROP.k} 個`}
μ = p ${M.PROP.p}   σ ${M.PROP_SD.toFixed(4)}`; }
      case 'pdiff': { const { i } = M.pdAt(M.clk(s, 'pdiff'));
        return `${i < M.PD.k ? `p̂₁ − p̂₂ = ${f(M.PD.pairs[i][0])} − ${f(M.PD.pairs[i][1])} = ${f(M.PD_D[i])}` : `${M.PD.k} 組の標本`}
平均 ${f(M.PD_MU)}   標準偏差 ${M.PD_SD.toFixed(4)}`; }
      case 'xbar': { const { i } = M.xbAt(M.clk(s, 'xbar')); return `大きさ ${M.XB.n} の標本：x̄ ${M.XB_M[i].toFixed(1)} g
σ/√n = ${M.XB.sigma}/√${M.XB.n} = ${M.XB_SE} g`; }
      case 'mdiff': { const { i } = M.mdAt(M.clk(s, 'mdiff')), [a, b] = M.MD.pairs[i];
        return `x̄(A) − x̄(B) = ${a.toFixed(1)} − ${b.toFixed(1)} = ${f(a - b, 1)} g
平均 ${M.MD_MU} g   SD ${M.MD_SD.toFixed(2)} g`; }
    }
    return '';
  },
});
