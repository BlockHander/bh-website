// Chapter 1: amino acids and proteins, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, LIVE } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment (reduced motion): glycine half-titrated, the helix grown, the chain part-way down the funnel
  state: (clock, reduced) => ({ c: reduced ? 9.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'aa': return `α 탄소: 서로 다른 기 4개
카이랄성: L과 D`;
      case 'titr': { const e = M.titrE(c), F = M.glyForms(M.titrPH(e)); return `추가한 OH⁻ ${f2(e)} eq   pH ${f2(M.titrPH(e))}
+ ${Math.round(F[0] * 100)}%   ± ${Math.round(F[1] * 100)}%   − ${Math.round(F[2] * 100)}%`; }
      case 'side': { const C = M.CLASSES[M.sideClass(c)]; return `${C.name}\n${M.AMINO.filter(a => a[2] === C.k).map(a => a[1]).join(' ')}`; }
      case 'pep': return `φ ${Math.round(LIVE.phi)}°   ψ ${Math.round(LIVE.psi)}°
펩타이드 결합 ${M.BOND.CN} Å, 평면`;
      case 'helix': return `한 바퀴당 잔기 ${M.HELIX.perTurn}개
한 바퀴당 ${M.pitch.toFixed(1)} Å`;
      case 'fold': return `접힘 ${Math.round(M.foldU(c) * 100)}%
안정성 ${M.FOLD.dGlo}–${M.FOLD.dGhi} kJ/mol`;
    }
    return '';
  },
});
