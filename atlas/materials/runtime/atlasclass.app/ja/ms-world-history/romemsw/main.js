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
      case 'map': { const y = M.growYear(c); return `${M.yr(y)}\nRome: ${M.eraOf(y) === 'kings' ? "王が治める" : `the ${M.eraOf(y)}`}`; }
      case 'hannibal': return `${M.span(M.HANNIBAL.from, M.HANNIBAL.to)}
ハンニバル：スペイン、アルプス、カンナエ`;
      case 'gov': return `執政官${M.GOV.consuls}人、任期${M.GOV.term}年
十二表法：第${M.TABLET(c) + 1}表`;
      case 'emp': return `${M.yr(M.GOV.augustus[0])}：アウグストゥス
元老院は残り、皇帝が治める`;
      case 'eng': return `アーチ：${M.archStep(c)}
水は重力で高いところから低いところへ流れる`;
      case 'paul': return `約${M.span(...M.PAUL.years)}
パウロ、エルサレムからローマへ`;
      case 'fall': { const y = M.fallYear(c); return `${M.yr(y)}\n${M.fallEvent(y)}`; }
      default: return '';
    }
  },
});
