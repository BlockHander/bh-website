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
      case 'mountain': { const k = Math.round(M.walk2(c)); return `${M.PLOT.length}つのうち${k + 1}つめの部分: ${M.PLOT[k][0]}`; }
      case 'traits': return `${M.TRAIT.who}: ${M.TRAIT.trait}
しょうこ: ${M.TRAIT.evidence.length}個のうち${M.TRAIT.evidence.filter((_, i) => M.flyK(c, i) > 0.95).length}個`;
      case 'theme': return `話題: ${M.TOPIC}
テーマ: ${M.THEME}`;
      case 'pov': return M.pov4(c) > 0.5 ? "一人称: I, me" : "三人称: he, she, they";
      case 'infer': return `手がかり: 3個のうち${Math.min(M.step5(c), 3)}個${M.step5(c) >= 3 ? " + 自分が知っていること" : ''}`;
      case 'compare': return `shared: ${M.VENN.both[0]}`;
    }
    return '';
  },
});
