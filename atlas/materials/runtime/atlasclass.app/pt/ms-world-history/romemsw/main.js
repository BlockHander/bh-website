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
      case 'map': { const y = M.growYear(c); return `${M.yr(y)}\nRome: ${M.eraOf(y) === 'kings' ? "governada por reis" : `the ${M.eraOf(y)}`}`; }
      case 'hannibal': return `${M.span(M.HANNIBAL.from, M.HANNIBAL.to)}
Aníbal: Espanha, os Alpes, Canas`;
      case 'gov': return `${M.GOV.consuls} cônsules, eleitos por ${M.GOV.term} ano
Doze Tábuas: tábua ${M.TABLET(c) + 1}`;
      case 'emp': return `${M.yr(M.GOV.augustus[0])}: Augusto
o Senado continua; o imperador governa`;
      case 'eng': return `o arco: ${M.archStep(c)}
a água corre morro abaixo pela gravidade`;
      case 'paul': return `cerca de ${M.span(...M.PAUL.years)}
Paulo, de Jerusalém a Roma`;
      case 'fall': { const y = M.fallYear(c); return `${M.yr(y)}\n${M.fallEvent(y)}`; }
      default: return '';
    }
  },
});
