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
      case 'map': { const y = M.growYear(c); return `${M.yr(y)}\nRome: ${M.eraOf(y) === 'kings' ? "왕이 다스림" : `the ${M.eraOf(y)}`}`; }
      case 'hannibal': return `${M.span(M.HANNIBAL.from, M.HANNIBAL.to)}
한니발: 에스파냐, 알프스, 칸나이`;
      case 'gov': return `집정관 ${M.GOV.consuls}명, 임기 ${M.GOV.term}년
십이표법: 표 ${M.TABLET(c) + 1}`;
      case 'emp': return `${M.yr(M.GOV.augustus[0])}: 아우구스투스
원로원은 남고, 황제가 다스린다`;
      case 'eng': return `아치: ${M.archStep(c)}
물은 중력으로 아래로 흐른다`;
      case 'paul': return `약 ${M.span(...M.PAUL.years)}
바울, 예루살렘에서 로마까지`;
      case 'fall': { const y = M.fallYear(c); return `${M.yr(y)}\n${M.fallEvent(y)}`; }
      default: return '';
    }
  },
});
