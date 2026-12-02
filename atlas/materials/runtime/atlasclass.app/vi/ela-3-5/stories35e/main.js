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
      case 'mountain': { const k = Math.round(M.walk2(c)); return `phần ${k + 1} trên ${M.PLOT.length}: ${M.PLOT[k][0]}`; }
      case 'traits': return `${M.TRAIT.who}: ${M.TRAIT.trait}
bằng chứng ${M.TRAIT.evidence.filter((_, i) => M.flyK(c, i) > 0.95).length} trên ${M.TRAIT.evidence.length}`;
      case 'theme': return `chủ đề (topic): ${M.TOPIC}
chủ đề tư tưởng (theme): ${M.THEME}`;
      case 'pov': return M.pov4(c) > 0.5 ? "ngôi thứ nhất: I, me" : "ngôi thứ ba: he, she, they";
      case 'infer': return `manh mối ${Math.min(M.step5(c), 3)} trên 3${M.step5(c) >= 3 ? " + điều tôi biết" : ''}`;
      case 'compare': return `shared: ${M.VENN.both[0]}`;
    }
    return '';
  },
});
