// Chapter 2 of Materials Science: imperfections and diffusion, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9); return `${(x / 10 ** e).toFixed(n - 1)}e${e}`; };

startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 5.5,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'vac': return "왼쪽: 원자가 공공으로 뛰어듦\n오른쪽: 침입 원자가 틈에서 틈으로 뜀";
      case 'vacT': { const tc = M.vacTC(M.U(s, 'vacT')); return `T = ${tc.toFixed(0)} °C
N_v/N = ${sci(M.vacFrac(M.VAC.Qv, tc + M.K0))}`; }
      case 'solutes': return "치환형: Cu 자리의 Ni\n침입형: Fe 원자 사이의 C";
      case 'edge': { const x = M.edgeX(M.U(s, 'edge')); return Math.abs(x) < M.EDGE.cols / 2 ? "전위가 미끄러짐\n결합이 한 줄씩 짝을 바꿈" : "버거스 벡터 하나만큼 미끄러짐"; }
      case 'bounds': return `ASTM G = ${M.ASTM.G}
100배에서 n = ${M.ASTM_N} 결정립/in²`;
      case 'fick1': return `J = −D dC/dx
= ${sci(M.J1)} kg/(m²·s)`;
      case 'fick2': { const t = M.carbT(M.U(s, 'fick2')); return `t = ${(t / 3600).toFixed(1)} h, ${M.CARB.tC} °C
0.5 mm에서의 C = ${M.conc(M.CARB.x, t).toFixed(2)} wt%`; }
      case 'arr': { const x = M.arrX(M.U(s, 'arr')); return `T = ${(1000 / x - M.K0).toFixed(0)} °C
D (γ-Fe 속의 C) = ${sci(M.Dof(M.C_GAMMA, 1000 / x))} m²/s`; }
    }
    return '';
  },
});
