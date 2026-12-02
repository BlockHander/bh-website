// Chapter 1 of Materials Science: atoms and crystals, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 4,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'fcc': return `銅:FCC,a = ${M.edge('fcc', M.METALS[0][2]).toFixed(4)} nm
每個晶胞 4 個原子,APF ${f(M.APF('fcc'))}`;
      case 'bond': { const r = M.bondR(M.U(s, 'bond')); return `r = ${r.toFixed(3)} nm   E = ${f(M.Epair(r))} eV
${M.Fpair(r) > 0 ? "排斥占上風" : "吸引占上風"}`; }
      case 'cells': return `每個晶胞的原子數:SC ${M.CELLS.sc.n},BCC ${M.CELLS.bcc.n},FCC ${M.CELLS.fcc.n}
鄰居數:${M.CELLS.sc.cn}、${M.CELLS.bcc.cn}、${M.CELLS.fcc.cn}`;
      case 'packing': return `APF:BCC ${f(M.APF('bcc'))}   FCC ${f(M.APF('fcc'))}
a = 4R/√3   a = 2R√2`;
      case 'block': return `ρ = nA/(V_C N_A)
銅:預測 ${f(M.density('fcc', M.METALS[0][2], M.METALS[0][3]))} g/cm³,實測 ${M.METALS[0][4]}`;
      case 'stack': { const n = M.stackAt(M.U(s, 'stack')).filter(x => x > 0.99).length; return `已疊 ${n} / 4 層
兩種方式的 APF 皆為 ${f(M.HCP_APF)}`; }
      case 'miller': { const k = M.planeAt(M.U(s, 'miller')).k; return `平面 ${M.PLANES[k][0]}
方向 ${k < 3 ? M.DIRS[k][0] : '[2̄21]'}`; }
      case 'bragg': { const th = M.braggTh(M.U(s, 'bragg')); return `θ = ${th.toFixed(1)}°   2d sin θ = ${M.pathDiff(th).toFixed(2)} λ
${Math.abs(M.pathDiff(th) - 1) < 0.04 ? "同相:出現一個峰" : "不同相"}`; }
      case 'grains': return `${M.GRAINS} 個晶粒從晶核長大
玻璃:沒有長程有序`;
    }
    return '';
  },
});
