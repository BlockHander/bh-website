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
      case 'vac': return "左:一個原子跳進空缺\n右:一個間隙原子在空隙間跳動";
      case 'vacT': { const tc = M.vacTC(M.U(s, 'vacT')); return `T = ${tc.toFixed(0)} °C
N_v/N = ${sci(M.vacFrac(M.VAC.Qv, tc + M.K0))}`; }
      case 'solutes': return "置換式:Ni 在 Cu 的位置上\n間隙式:C 在 Fe 原子之間";
      case 'edge': { const x = M.edgeX(M.U(s, 'edge')); return Math.abs(x) < M.EDGE.cols / 2 ? "差排滑動\n鍵一次一排地換伴" : "滑移了一個伯格斯向量"; }
      case 'bounds': return `ASTM G = ${M.ASTM.G}
n = ${M.ASTM_N} 個晶粒/in² (100×)`;
      case 'fick1': return `J = −D dC/dx
= ${sci(M.J1)} kg/(m²·s)`;
      case 'fick2': { const t = M.carbT(M.U(s, 'fick2')); return `t = ${(t / 3600).toFixed(1)} h,${M.CARB.tC} °C
0.5 mm 處的 C = ${M.conc(M.CARB.x, t).toFixed(2)} wt%`; }
      case 'arr': { const x = M.arrX(M.U(s, 'arr')); return `T = ${(1000 / x - M.K0).toFixed(0)} °C
D (γ-Fe 中的 C) = ${sci(M.Dof(M.C_GAMMA, 1000 / x))} m²/s`; }
    }
    return '';
  },
});
