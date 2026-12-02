// Chapter 6: oxidative phosphorylation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const STAGE = ['NADH', "複合体 I", 'ubiquinone', "複合体 III", "シトクロム c", "複合体 IV", 'O₂'];

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['block'],
  buildWorld,
  // the still moment (reduced motion): the electrons between Complexes III and IV, a third of the way round the rotor
  state: (clock, reduced) => ({ c: reduced ? 3.1 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'ladder': return `NADH → O₂：ΔE°′ ${(M.LADDER[3][1] - M.LADDER[0][1]).toFixed(3)} V
ΔG°′ ${M.dGtotal.toFixed(1).replace('-', '−')} kJ/mol`;
      case 'chain': return page.look?.block ? "シアン化物：複合体 IV が阻害される\n電子は流れず、プロトンもくみ出されない" : `電子は ${STAGE[Math.min(Math.round(Math.min(M.chainAt(c) / 4, 1) * 6), 6)]} の位置
NADH 1分子あたり H⁺ ${M.H_NADH} 個が外へ`;
      case 'pmf': return `ΔpH ${M.PMF.dpH}、Δψ ${M.PMF.dpsi} V
H⁺ 1個あたり ${M.dGH.toFixed(1)} kJ/mol`;
      case 'synthase': return `回転子 ${Math.round(M.synAngle(c) * 180 / Math.PI)}°
1回転あたり ${M.SYN.c} H⁺ → ${M.SYN.perTurn} ATP`;
      case 'tally': return `グルコース1分子あたり：${M.total(1)} ATP
（グリセロール 3-リン酸シャトルでは ${M.total(2)}）`;
    }
    return '';
  },
});
