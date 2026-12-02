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
        return `${i < D.k ? `第 ${i + 1} 个样本,共 ${D.k} 个   x̄ ${M.DRAW_M[i].toFixed(1)}` : `${D.k} 个容量为 ${D.n} 的样本`}
μ ${M.MU.toFixed(2)}   σ ${M.SIGMA.toFixed(2)}   σ/√${D.n} ${M.DRAW_SE.toFixed(2)}`; }
      case 'sim': { const { i } = M.simAt(M.clk(s, 'sim')), t = M.SIM_X.slice(0, i).filter(x => x >= M.SIM.obs).length;
        return `模拟样本 ${i}   p̂ ≥ ${M.SIM_OBS.toFixed(3)} 的有:${t}
估计概率 ${i ? (t / i).toFixed(3) : '–'}`; }
      case 'normal': { if (page.lit === 'area') return `P(${M.APPLE.a} < X < ${M.APPLE.b}) ${M.P_AB.toFixed(3)}
最重的 10%:X ≥ ${M.CUT.toFixed(1)} g`;
        const { i } = M.apsAt(M.clk(s, 'normal')); return `样本 ${i + 1}:x̄ ${M.APS_M[i].toFixed(1)} g   s ${M.APS_S[i].toFixed(1)} g
μ ${M.APPLE.mu} g,每次都相同`; }
      case 'clt': return `每种容量各 ${M.CLT.k} 个样本中的 ${M.cltAt(M.clk(s, 'clt'))} 个
σ/√n  ${M.CLT_SUM.map(c => `${c.n}: ${c.se.toFixed(2)}`).join('   ')}`;
      case 'targets': return `${M.TG.darts} 个样本中的 ${M.tgAt(M.clk(s, 'targets'))} 个
靶心:参数`;
      case 'prop': { if (page.look.curve) return `np ${M.PROP_NP}   n(1 − p) ${M.PROP_NQ}
P(p̂ ≥ ${M.PROP.cut}) ${M.PROP_TAIL.toFixed(3)}   模拟值 ${M.PROP_SIMTAIL.toFixed(2)}`;
        const { i } = M.propAt(M.clk(s, 'prop')); return `${i < M.PROP.k ? `样本 ${i + 1}:p̂ ${M.PROP_PH[i].toFixed(2)}` : `${M.PROP.k} 个容量为 ${M.PROP.n} 的样本`}
μ = p ${M.PROP.p}   σ ${M.PROP_SD.toFixed(4)}`; }
      case 'pdiff': { const { i } = M.pdAt(M.clk(s, 'pdiff'));
        return `${i < M.PD.k ? `p̂₁ − p̂₂ = ${f(M.PD.pairs[i][0])} − ${f(M.PD.pairs[i][1])} = ${f(M.PD_D[i])}` : `${M.PD.k} 对样本`}
均值 ${f(M.PD_MU)}   标准差 ${M.PD_SD.toFixed(4)}`; }
      case 'xbar': { const { i } = M.xbAt(M.clk(s, 'xbar')); return `容量为 ${M.XB.n} 的样本:x̄ ${M.XB_M[i].toFixed(1)} g
σ/√n = ${M.XB.sigma}/√${M.XB.n} = ${M.XB_SE} g`; }
      case 'mdiff': { const { i } = M.mdAt(M.clk(s, 'mdiff')), [a, b] = M.MD.pairs[i];
        return `x̄(A) − x̄(B) = ${a.toFixed(1)} − ${b.toFixed(1)} = ${f(a - b, 1)} g
均值 ${M.MD_MU} g   标准差 ${M.MD_SD.toFixed(2)} g`; }
    }
    return '';
  },
});
