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
      case 'sahara': return `ouro para o norte ⇄ sal para o sul
Sijilmasa – Taghaza – Tombuctu`;
      case 'mali': return `${Math.round(M.maliYear(c))} CE${M.maliYear(c) >= M.MUSA.hajj ? `
${M.MUSA.hajj}: Mansa Musa parte para Meca` : ''}`;
      case 'am': { const e = M.amEvent(c); return `${Math.round(M.amYear(c))} CE${e ? `\n${e[2] ?? ''}${e[0]}: ${e[1]}` : ''}`; }
      case 'city': return `Tenochtitlán, por volta de 1500
${M.cityStep(c)}`;
      default: return '';
    }
  },
});
