// Chapter 2: life cycles and traits, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the chrysalis lived, every kitten born, the plants grown
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cycle': return `${M.BUTTERFLY.length}단계 중 ${M.stageAt(c) + 1}단계: ${M.BUTTERFLY[M.stageAt(c)]}`;
      case 'traits': return `새끼 고양이 ${M.KITTENS}마리 중 ${M.kitShown(c)}마리
각각 한쪽 부모를 닮았고, 똑같은 새끼는 없다`;
      case 'plants': return `${M.weekAt(c)}주차
물을 준 것 ${Math.round(M.grow(c) * M.WET_CM)} cm, 마른 것 ${Math.round(M.grow(c) * M.DRY_CM)} cm`;
      case 'school': return `물고기 ${M.FISH}마리가 한 몸처럼 헤엄쳐요
${M.hunter(c) > 0.5 ? "사냥꾼이 가까이 와요" : "무리 속에서 안전해요"}`;
      case 'moths': return `남은 짙은색 나방: ${M.MOTHS.dark}마리 중 ${M.alive('dark', c)}마리
남은 옅은색 나방: ${M.MOTHS.light}마리 중 ${M.alive('light', c)}마리`;
      case 'fossils': return M.sea(c) > 0.5 ? "아주 오래전: 바닷속" : "오늘날: 바위에 조개껍데기가 있는 마른 땅";
    }
    return '';
  },
});
