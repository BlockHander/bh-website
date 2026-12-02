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
      case 'vac': return "kiri: sebuah atom melompat ke dalam kekosongan\nkanan: atom interstisial melompat dari celah ke celah";
      case 'vacT': { const tc = M.vacTC(M.U(s, 'vacT')); return `T = ${tc.toFixed(0)} °C
N_v/N = ${sci(M.vacFrac(M.VAC.Qv, tc + M.K0))}`; }
      case 'solutes': return "substitusional: Ni pada posisi Cu\ninterstisial: C di antara atom Fe";
      case 'edge': { const x = M.edgeX(M.U(s, 'edge')); return Math.abs(x) < M.EDGE.cols / 2 ? "dislokasi meluncur\nikatan berganti satu baris demi satu baris" : "tergeser sejauh satu vektor Burgers"; }
      case 'bounds': return `ASTM G = ${M.ASTM.G}
n = ${M.ASTM_N} butir/in² pada 100×`;
      case 'fick1': return `J = −D dC/dx
= ${sci(M.J1)} kg/(m²·s)`;
      case 'fick2': { const t = M.carbT(M.U(s, 'fick2')); return `t = ${(t / 3600).toFixed(1)} jam pada ${M.CARB.tC} °C
C pada 0.5 mm = ${M.conc(M.CARB.x, t).toFixed(2)} wt%`; }
      case 'arr': { const x = M.arrX(M.U(s, 'arr')); return `T = ${(1000 / x - M.K0).toFixed(0)} °C
D (C dalam γ-Fe) = ${sci(M.Dof(M.C_GAMMA, 1000 / x))} m²/s`; }
    }
    return '';
  },
});
