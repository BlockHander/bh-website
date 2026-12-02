// Chapter 6: oxidative phosphorylation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const STAGE = ['NADH', "복합체 I", 'ubiquinone', "복합체 III", "사이토크롬 c", "복합체 IV", 'O₂'];

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['block'],
  buildWorld,
  // the still moment (reduced motion): the electrons between Complexes III and IV, a third of the way round the rotor
  state: (clock, reduced) => ({ c: reduced ? 3.1 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'ladder': return `NADH → O₂: ΔE°′ ${(M.LADDER[3][1] - M.LADDER[0][1]).toFixed(3)} V
ΔG°′ ${M.dGtotal.toFixed(1).replace('-', '−')} kJ/mol`;
      case 'chain': return page.look?.block ? "시안화물: 복합체 IV 차단\n전자 흐름 없음, 펌핑 없음" : `전자 위치: ${STAGE[Math.min(Math.round(Math.min(M.chainAt(c) / 4, 1) * 6), 6)]}
NADH당 H⁺ ${M.H_NADH}개 방출`;
      case 'pmf': return `ΔpH ${M.PMF.dpH}, Δψ ${M.PMF.dpsi} V
H⁺당 ${M.dGH.toFixed(1)} kJ/mol`;
      case 'synthase': return `회전자 ${Math.round(M.synAngle(c) * 180 / Math.PI)}°
한 바퀴당 H⁺ ${M.SYN.c}개 → ATP ${M.SYN.perTurn}개`;
      case 'tally': return `포도당 1분자당: ATP ${M.total(1)}개
(글리세롤 3-인산 셔틀로는 ${M.total(2)}개)`;
    }
    return '';
  },
});
