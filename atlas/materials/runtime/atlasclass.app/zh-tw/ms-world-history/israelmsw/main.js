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
      case 'map': return page.look.abe ? "烏爾 → 哈蘭 → 迦南\n依《創世記》的說法" : "迦南\n位在埃及和美索不達米亞之間";
      case 'tab': return `第 ${M.tabStep(c) + 1} 條誡命,共 ${M.TEN.length} 條
${M.TEN[M.tabStep(c)]}`;
      case 'scroll': return `妥拉:第 ${M.bookAt(c) + 1} 卷,共 ${M.BOOKS.length} 卷
${M.BOOKS[M.bookAt(c)]}`;
      case 'king': { const y = M.kingYear(c); return `about ${M.yr(Math.round(y / 10) * 10)}\n${M.kingStage(y)}`; }
      case 'exile': { const y = M.exYear(c); return `about ${M.yr(Math.round(y))}\n${M.exStage(y)}`; }
      case 'dias': return `${M.TEMPLE_FALL} CE 之後
猶太人社群遍布羅馬世界`;
      case 'roots': return `${M.yr(Math.round(M.rootsYear(c) / 10) * 10)}\n${M.FAITHS.filter(f => M.rootsYear(c) >= f.from).map(f => f.name).join(', ') || "猶太教之前"}`;
      default: return '';
    }
  },
});
