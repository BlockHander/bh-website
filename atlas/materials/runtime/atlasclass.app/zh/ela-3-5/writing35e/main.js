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
      case 'sortbox': return `${M.TOPIC}：已分好 ${M.FACTS.filter((_, i) => M.sort1(c, i) > 0.98).length} / ${M.FACTS.length} 个事实`;
      case 'develop': return `已添加的部分：${M.KINDS.filter((_, i) => M.grow2(c, i) > 0.95).length} / ${M.KINDS.length}`;
      case 'precise': return `已替换 ${M.PRECISE.filter((_, i) => M.swap3(c, i) > 0.95).length} / ${M.PRECISE.length}`;
      case 'timeline': { const k = Math.round(M.walk4(c)); return `第 ${k + 1} 个事件，共 ${M.STORY.length} 个：${M.STORY[k][0]}`; }
      case 'show': return `显示细节：${M.SHOW.filter((_, i) => M.show5(c, i) > 0.95).length} / ${M.SHOW.length}`;
      case 'tracks': { const [w, r] = M.HOPS[M.hop6(c)]; return `${w}
现在加上 ${r ? "Dad" : "玛雅"}`; }
    }
    return '';
  },
});
