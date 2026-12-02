// World History 6–7, chapter 4: ancient Israel and Judaism, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: ['abe', 'king', 'exile'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 9 : clock }),   // 9 s: the journeys half drawn, the kingdom split, the exiles in Babylon
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': return page.look.abe ? "ウル → ハラン → カナン\n創世記が語るとおり" : "カナン\nエジプトとメソポタミアのあいだ";
      case 'tab': return `戒め${M.tabStep(c) + 1}/${M.TEN.length}
${M.TEN[M.tabStep(c)]}`;
      case 'scroll': return `トーラー：${M.BOOKS.length}つの書の${M.bookAt(c) + 1}つ目
${M.BOOKS[M.bookAt(c)]}`;
      case 'king': { const y = M.kingYear(c); return `about ${M.yr(Math.round(y / 10) * 10)}\n${M.kingStage(y)}`; }
      case 'exile': { const y = M.exYear(c); return `about ${M.yr(Math.round(y))}\n${M.exStage(y)}`; }
      case 'dias': return `西暦${M.TEMPLE_FALL}年のあと
ローマ世界じゅうのユダヤ人の共同体`;
      case 'roots': return `${M.yr(Math.round(M.rootsYear(c) / 10) * 10)}\n${M.FAITHS.filter(f => M.rootsYear(c) >= f.from).map(f => f.name).join(', ') || "ユダヤ教の前"}`;
      default: return '';
    }
  },
});
