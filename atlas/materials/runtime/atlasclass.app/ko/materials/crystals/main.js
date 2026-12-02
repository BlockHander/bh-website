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
      case 'fcc': return `구리: FCC, a = ${M.edge('fcc', M.METALS[0][2]).toFixed(4)} nm
단위포당 원자 4개, APF ${f(M.APF('fcc'))}`;
      case 'bond': { const r = M.bondR(M.U(s, 'bond')); return `r = ${r.toFixed(3)} nm   E = ${f(M.Epair(r))} eV
${M.Fpair(r) > 0 ? "척력이 우세" : "인력이 우세"}`; }
      case 'cells': return `단위포당 원자 수: SC ${M.CELLS.sc.n}, BCC ${M.CELLS.bcc.n}, FCC ${M.CELLS.fcc.n}
이웃 수: ${M.CELLS.sc.cn}, ${M.CELLS.bcc.cn}, ${M.CELLS.fcc.cn}`;
      case 'packing': return `APF: BCC ${f(M.APF('bcc'))}   FCC ${f(M.APF('fcc'))}
a = 4R/√3   a = 2R√2`;
      case 'block': return `ρ = nA/(V_C N_A)
구리: 예측 ${f(M.density('fcc', M.METALS[0][2], M.METALS[0][3]))} g/cm³, 측정 ${M.METALS[0][4]} g/cm³`;
      case 'stack': { const n = M.stackAt(M.U(s, 'stack')).filter(x => x > 0.99).length; return `쌓은 층: 4층 중 ${n}
두 방식 모두 APF ${f(M.HCP_APF)}`; }
      case 'miller': { const k = M.planeAt(M.U(s, 'miller')).k; return `면 ${M.PLANES[k][0]}
방향 ${k < 3 ? M.DIRS[k][0] : '[2̄21]'}`; }
      case 'bragg': { const th = M.braggTh(M.U(s, 'bragg')); return `θ = ${th.toFixed(1)}°   2d sin θ = ${M.pathDiff(th).toFixed(2)} λ
${Math.abs(M.pathDiff(th) - 1) < 0.04 ? "같은 위상: 피크" : "위상이 어긋남"}`; }
      case 'grains': return `핵에서 자라는 결정립 ${M.GRAINS}개
유리: 장거리 질서 없음`;
    }
    return '';
  },
});
