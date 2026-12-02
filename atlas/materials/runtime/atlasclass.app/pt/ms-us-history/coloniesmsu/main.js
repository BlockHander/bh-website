// US History and Civics, chapter 1: the thirteen colonies, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const ROUTE = { 1: "trecho 1: rum e produtos de ferro para a África Ocidental", 2: "trecho 2: a Passagem do Meio até as Índias Ocidentais", 3: "trecho 3: açúcar e melaço para a Nova Inglaterra" };

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['ne', 'mid', 'ches', 'south'],
  buildWorld,
  // reduced motion: all thirteen colonies up, a ship mid-ocean
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { const y = M.foundYear(c); return `${Math.floor(y)} · ${M.foundedBy(y)} de 13 colônias fundadas`; }
      case 'trade': return ROUTE[M.legOn(c)];
      default: return '';
    }
  },
});
