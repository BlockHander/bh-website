// World History 6–7, chapter 8: ancient Rome, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: ['hannibal', 'paul', 'emp'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 22 : clock }),   // 22 s: the empire near its height, the arch locked, the West falling
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { const y = M.growYear(c); return `${M.yr(y)}\nRome: ${M.eraOf(y) === 'kings' ? "diperintah oleh raja-raja" : `the ${M.eraOf(y)}`}`; }
      case 'hannibal': return `${M.span(M.HANNIBAL.from, M.HANNIBAL.to)}
Hannibal: Spanyol, Pegunungan Alpen, Cannae`;
      case 'gov': return `${M.GOV.consuls} konsul, dipilih untuk ${M.GOV.term} tahun
Dua Belas Meja: meja ${M.TABLET(c) + 1}`;
      case 'emp': return `${M.yr(M.GOV.augustus[0])}: Augustus
Senat tetap ada; kaisar yang memerintah`;
      case 'eng': return `lengkung: ${M.archStep(c)}
air mengalir ke bawah oleh gravitasi`;
      case 'paul': return `sekitar ${M.span(...M.PAUL.years)}
Paulus, dari Yerusalem ke Roma`;
      case 'fall': { const y = M.fallYear(c); return `${M.yr(y)}\n${M.fallEvent(y)}`; }
      default: return '';
    }
  },
});
