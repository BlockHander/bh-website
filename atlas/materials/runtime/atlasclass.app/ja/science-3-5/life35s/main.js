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
      case 'cycle': return `${M.BUTTERFLY.length}段階中${M.stageAt(c) + 1}段階目：${M.BUTTERFLY[M.stageAt(c)]}`;
      case 'traits': return `子ネコ ${M.KITTENS} 匹のうち ${M.kitShown(c)} 匹
どれも片方の親に似ているが、まったく同じものはいない`;
      case 'plants': return `${M.weekAt(c)}週目
水をやった方 ${Math.round(M.grow(c) * M.WET_CM)} cm、やらない方 ${Math.round(M.grow(c) * M.DRY_CM)} cm`;
      case 'school': return `${M.FISH}匹の魚が、1つになって泳ぐ
${M.hunter(c) > 0.5 ? "狩りをする魚が近づく" : "むれの中なら安全"}`;
      case 'moths': return `のこった黒いガ：${M.MOTHS.dark}匹中${M.alive('dark', c)}匹
のこった白いガ：${M.MOTHS.light}匹中${M.alive('light', c)}匹`;
      case 'fossils': return M.sea(c) > 0.5 ? "大昔：海の底" : "今：貝がらの入った岩のある、かわいた陸地";
    }
    return '';
  },
});
