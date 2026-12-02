// Chapter 3 of Science K–2: what living things need, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return M.drink0(c) > 0.9 ? "토끼: 물을 마셔요" : "토끼: 물을 찾아가요";
      case 'plants': return `${M.day1(c)}일째
물 준 것 ${M.wet1(c)} cm   안 준 것 ${M.dry1(c)} cm`;
      case 'animals': return `rabbit: ${M.where2(c)}`;
      case 'change': return M.lift3(c) > 0.5 ? "인도가 들렸어요\n구멍을 팠어요" : "뿌리가 자라요\n땅을 파요";
      case 'system': { const [a, b, w] = M.LINKS4[M.link4(c)]; return `${w}\n${a} → ${b}`; }
      case 'help': return `통에 ${M.inBin5(c)}개
나무 ${M.TREES5}그루를 심었어요`;
    }
    return '';
  },
});
