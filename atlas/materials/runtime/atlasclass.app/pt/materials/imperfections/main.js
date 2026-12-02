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
      case 'vac': return "esquerda: um átomo salta para dentro da lacuna\ndireita: um intersticial salta de interstício em interstício";
      case 'vacT': { const tc = M.vacTC(M.U(s, 'vacT')); return `T = ${tc.toFixed(0)} °C
N_v/N = ${sci(M.vacFrac(M.VAC.Qv, tc + M.K0))}`; }
      case 'solutes': return "substitucional: Ni em sítios de Cu\nintersticial: C entre átomos de Fe";
      case 'edge': { const x = M.edgeX(M.U(s, 'edge')); return Math.abs(x) < M.EDGE.cols / 2 ? "a discordância desliza\nas ligações trocam uma fileira por vez" : "deslocado de um vetor de Burgers"; }
      case 'bounds': return `ASTM G = ${M.ASTM.G}
n = ${M.ASTM_N} grãos/pol² a 100×`;
      case 'fick1': return `J = −D dC/dx
= ${sci(M.J1)} kg/(m²·s)`;
      case 'fick2': { const t = M.carbT(M.U(s, 'fick2')); return `t = ${(t / 3600).toFixed(1)} h a ${M.CARB.tC} °C
C a 0.5 mm = ${M.conc(M.CARB.x, t).toFixed(2)} % em massa`; }
      case 'arr': { const x = M.arrX(M.U(s, 'arr')); return `T = ${(1000 / x - M.K0).toFixed(0)} °C
D (C em γ-Fe) = ${sci(M.Dof(M.C_GAMMA, 1000 / x))} m²/s`; }
    }
    return '';
  },
});
