// Chapter 2: reading stories, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'mountain': { const k = Math.round(M.walk2(c)); return `第 ${k + 1} 部分,共 ${M.PLOT.length} 部分:${M.PLOT[k][0]}`; }
      case 'traits': return `${M.TRAIT.who}:${M.TRAIT.trait}
證據 ${M.TRAIT.evidence.length} 項中的第 ${M.TRAIT.evidence.filter((_, i) => M.flyK(c, i) > 0.95).length} 項`;
      case 'theme': return `主題內容(topic):${M.TOPIC}
主旨(theme):${M.THEME}`;
      case 'pov': return M.pov4(c) > 0.5 ? "第一人稱:I, me" : "第三人稱:he, she, they";
      case 'infer': return `線索 ${Math.min(M.step5(c), 3)} / 3${M.step5(c) >= 3 ? " + 我知道的事" : ''}`;
      case 'compare': return `shared: ${M.VENN.both[0]}`;
    }
    return '';
  },
});
