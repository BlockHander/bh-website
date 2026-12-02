// Chapter 5: eigenvalues and eigenvectors, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const row = r => r.map(x => f(x)).join(' ');

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.phase(page.scene, s);
    switch (page.scene) {
      case 'open': { const x = M.circ(u); return `x ⟨${row(x)}⟩   Ax ⟨${row(M.app(M.A, x))}⟩
giro ${f(M.turn(x), 1)}°`; }
      case 'eig': { const B = M.eigAt(u); return `[${row(B[0])}] [${row(B[1])}]
λ = ${M.L1} ao longo de ⟨1, 1⟩   λ = ${M.L2} ao longo de ⟨1, −2⟩`; }
      case 'char': { const l = M.lamAt(u); return `λ ${f(l)}
det(A − λI) = ${f(M.charP(l))}`; }
      case 'diag': { const B = M.diagAt(u); return `[${row(B[0])}] [${row(B[1])}]
A = PDP⁻¹, D = diag(${M.L1}, ${M.L2})`; }
      case 'cplx': { const k = M.orbitAt(u); return `passo ${k}   ⟨${row(M.ORBIT[k])}⟩
comprimento ${f(M.norm(M.ORBIT[k]), 3)} = 3 × ${M.CR.toFixed(3)}^${k}`; }
      case 'markov': { const k = M.dayAt(u), x = M.STATES[k]; return `dia ${k}   ensolarado ${f(x[0], 3)}  chuvoso ${f(x[1], 3)}
estado estacionário ⟨0.833, 0.167⟩`; }
    }
    return '';
  },
});
