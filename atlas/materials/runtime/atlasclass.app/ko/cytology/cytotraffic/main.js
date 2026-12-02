// Chapter 4: vesicle traffic, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: a deep coated bud with dynamin on its neck
  state: (clock, reduced) => ({ c: reduced ? 7.4 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'bud': return `5단계 중 ${M.budStage(c) + 1}단계
${M.budStep(c)}`;
      case 'snare': return `5단계 중 ${M.fuseStage(c) + 1}단계
${M.fuseStep(c)}`;
      case 'golgi': return "시스터나가 시스 → 트랜스로 성숙\n화물은 올라타고, 효소는 COPI 소낭으로 되돌아감";
      case 'secrete': return `세포질 Ca²⁺ ${M.caAt(c)} µM
${M.caAt(c) > 0.5 ? "과립이 융합함" : "과립이 기다림"}`;
      case 'ldl': return `5단계 중 ${M.ldlStage(c) + 1}단계
${M.ldlStep(c)}`;
    }
    return '';
  },
});
