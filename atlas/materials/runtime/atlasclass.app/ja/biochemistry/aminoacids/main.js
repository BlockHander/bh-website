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
      case 'aa': return `α炭素：4つの異なる基
キラル：L と D`;
      case 'titr': { const e = M.titrE(c), F = M.glyForms(M.titrPH(e)); return `OH⁻ 添加量 ${f2(e)} 当量   pH ${f2(M.titrPH(e))}
+ ${Math.round(F[0] * 100)}%   ± ${Math.round(F[1] * 100)}%   − ${Math.round(F[2] * 100)}%`; }
      case 'side': { const C = M.CLASSES[M.sideClass(c)]; return `${C.name}\n${M.AMINO.filter(a => a[2] === C.k).map(a => a[1]).join(' ')}`; }
      case 'pep': return `φ ${Math.round(LIVE.phi)}°   ψ ${Math.round(LIVE.psi)}°
ペプチド結合 ${M.BOND.CN} Å、平面`;
      case 'helix': return `1回転あたり ${M.HELIX.perTurn} 残基
1回転あたり ${M.pitch.toFixed(1)} Å`;
      case 'fold': return `フォールディング率 ${Math.round(M.foldU(c) * 100)}%
安定性 ${M.FOLD.dGlo}–${M.FOLD.dGhi} kJ/mol`;
    }
    return '';
  },
});
