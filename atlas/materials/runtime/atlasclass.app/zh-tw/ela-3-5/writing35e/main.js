// Chapter 6: informative and narrative writing, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'sortbox': return `${M.TOPIC}:${M.FACTS.length} 個事實中已分類 ${M.FACTS.filter((_, i) => M.sort1(c, i) > 0.98).length} 個`;
      case 'develop': return `已加入的片段:${M.KINDS.length} 個中的 ${M.KINDS.filter((_, i) => M.grow2(c, i) > 0.95).length} 個`;
      case 'precise': return `已替換 ${M.PRECISE.length} 個中的 ${M.PRECISE.filter((_, i) => M.swap3(c, i) > 0.95).length} 個`;
      case 'timeline': { const k = Math.round(M.walk4(c)); return `第 ${k + 1} 個事件,共 ${M.STORY.length} 個:${M.STORY[k][0]}`; }
      case 'show': return `顯示細節:${M.SHOW.length} 個中的 ${M.SHOW.filter((_, i) => M.show5(c, i) > 0.95).length} 個`;
      case 'tracks': { const [w, r] = M.HOPS[M.hop6(c)]; return `${w}
現在加上 ${r ? "Dad" : "馬雅"}`; }
    }
    return '';
  },
});
