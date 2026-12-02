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
      case 'map': { const y = M.growYear(c); return `${M.yr(y)}\nRome: ${M.eraOf(y) === 'kings' ? "由國王統治" : `the ${M.eraOf(y)}`}`; }
      case 'hannibal': return `${M.span(M.HANNIBAL.from, M.HANNIBAL.to)}
漢尼拔:西班牙、阿爾卑斯山、坎尼`;
      case 'gov': return `${M.GOV.consuls} 位執政官,任期 ${M.GOV.term} 年
十二銅表法:第 ${M.TABLET(c) + 1} 表`;
      case 'emp': return `${M.yr(M.GOV.augustus[0])}:奧古斯都
元老院仍在;由皇帝統治`;
      case 'eng': return `拱門:${M.archStep(c)}
水因重力往低處流`;
      case 'paul': return `約 ${M.span(...M.PAUL.years)}
保羅,從耶路撒冷到羅馬`;
      case 'fall': { const y = M.fallYear(c); return `${M.yr(y)}\n${M.fallEvent(y)}`; }
      default: return '';
    }
  },
});
