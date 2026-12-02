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
      case 'map': { const y = M.growYear(c); return `${M.yr(y)}\nRome: ${M.eraOf(y) === 'kings' ? "gobernada por reyes" : `the ${M.eraOf(y)}`}`; }
      case 'hannibal': return `${M.span(M.HANNIBAL.from, M.HANNIBAL.to)}
Aníbal: Hispania, los Alpes, Cannas`;
      case 'gov': return `${M.GOV.consuls} cónsules, elegidos por ${M.GOV.term} año
Doce Tablas: tabla ${M.TABLET(c) + 1}`;
      case 'emp': return `${M.yr(M.GOV.augustus[0])}: Augusto
el Senado permanece; el emperador gobierna`;
      case 'eng': return `el arco: ${M.archStep(c)}
el agua fluye cuesta abajo por la gravedad`;
      case 'paul': return `alrededor de ${M.span(...M.PAUL.years)}
Pablo, de Jerusalén a Roma`;
      case 'fall': { const y = M.fallYear(c); return `${M.yr(y)}\n${M.fallEvent(y)}`; }
      default: return '';
    }
  },
});
