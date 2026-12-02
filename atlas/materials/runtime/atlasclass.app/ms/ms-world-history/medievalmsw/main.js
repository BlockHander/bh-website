// World History 6–7, chapter 11: medieval Europe and Japan, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const ev = e => e ? `\n${e[0]}: ${e[1]}` : '';

startBook({
  no: 11, PAGES, PLATES, equations: false,
  lookKeys: ['plague', 'jp'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 17 : clock }),   // 17 s: late in each run, the empire split and the plague spread
  readout({ c }, page) {
    switch (page.scene) {
      case 'eu': return `${Math.round(M.empYear(c))} CE${ev(M.empEvent(c))}`;
      case 'plague': return `${Math.floor(M.plagueYear(c))}: Wabak Hitam merebak
membunuh mungkin satu pertiga hingga separuh penduduk Eropah`;
      case 'feudal': return M.feudStep(c);
      case 'manor': return `tahun ${M.manorYear(c) + 1} daripada 3: ${[0, 1, 2].map(f => ['autumn', 'spring', 'fallow'][M.fieldRole(f, M.manorYear(c))]).join(' · ')}`;
      case 'cru': return `${Math.floor(M.crusYear(c))}: Perang Salib Pertama`;
      case 'japan': return `${Math.round(M.jpYear(c))} CE${ev(M.jpEvent(c))}`;
      default: return '';
    }
  },
});
