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
      case 'map': { const y = M.growYear(c); return `${M.yr(y)}\nRome: ${M.eraOf(y) === 'kings' ? "diperintah oleh raja" : `the ${M.eraOf(y)}`}`; }
      case 'hannibal': return `${M.span(M.HANNIBAL.from, M.HANNIBAL.to)}
Hannibal: Sepanyol, Alps, Cannae`;
      case 'gov': return `${M.GOV.consuls} konsul, dipilih untuk ${M.GOV.term} tahun
Dua Belas Jadual: jadual ${M.TABLET(c) + 1}`;
      case 'emp': return `${M.yr(M.GOV.augustus[0])}: Augustus
Senat kekal; maharaja memerintah`;
      case 'eng': return `gerbang: ${M.archStep(c)}
air mengalir ke bawah oleh graviti`;
      case 'paul': return `kira-kira ${M.span(...M.PAUL.years)}
Paul, Baitulmaqdis ke Rom`;
      case 'fall': { const y = M.fallYear(c); return `${M.yr(y)}\n${M.fallEvent(y)}`; }
      default: return '';
    }
  },
});
