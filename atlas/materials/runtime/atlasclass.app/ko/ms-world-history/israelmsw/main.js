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
      case 'map': return page.look.abe ? "우르 → 하란 → 가나안\n창세기가 전하는 대로" : "가나안\n이집트와 메소포타미아 사이";
      case 'tab': return `계명 ${M.TEN.length}개 중 ${M.tabStep(c) + 1}번째
${M.TEN[M.tabStep(c)]}`;
      case 'scroll': return `토라: ${M.BOOKS.length}권 중 ${M.bookAt(c) + 1}번째
${M.BOOKS[M.bookAt(c)]}`;
      case 'king': { const y = M.kingYear(c); return `about ${M.yr(Math.round(y / 10) * 10)}\n${M.kingStage(y)}`; }
      case 'exile': { const y = M.exYear(c); return `about ${M.yr(Math.round(y))}\n${M.exStage(y)}`; }
      case 'dias': return `${M.TEMPLE_FALL}년(CE) 이후
로마 세계 곳곳의 유대인 공동체`;
      case 'roots': return `${M.yr(Math.round(M.rootsYear(c) / 10) * 10)}\n${M.FAITHS.filter(f => M.rootsYear(c) >= f.from).map(f => f.name).join(', ') || "유대교 이전"}`;
      default: return '';
    }
  },
});
