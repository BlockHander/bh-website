// World History 6–7, chapter 9: Islam, Africa and the Americas, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: ['mali'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 17 : clock }),   // 17 s: late in each run, every region drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'islam': { const e = M.islEvent(c); return `${Math.round(M.islYear(c))} CE${e ? `\n${e[2] ?? ''}${e[0]}: ${e[1]}` : ''}`; }
      case 'sahara': return `금은 북쪽으로 ⇄ 소금은 남쪽으로
시질마사 – 타가자 – 팀북투`;
      case 'mali': return `${Math.round(M.maliYear(c))} CE${M.maliYear(c) >= M.MUSA.hajj ? `
${M.MUSA.hajj}: 만사 무사가 메카로 떠남` : ''}`;
      case 'am': { const e = M.amEvent(c); return `${Math.round(M.amYear(c))} CE${e ? `\n${e[2] ?? ''}${e[0]}: ${e[1]}` : ''}`; }
      case 'city': return `테노치티틀란, 약 1500년
${M.cityStep(c)}`;
      default: return '';
    }
  },
});
