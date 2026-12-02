// Chapter 4 of AP European History: scientific, philosophical and political developments, c. 1648–1815, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),   // every run is 30 s; 24 s is late in each period, all drawn, Mars mid-loop
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.yearOf(c), a = M.ACADEMIES.filter(v => v.y <= y).pop(); return `${Math.round(y)}\n${M.academiesBy(y)} of ${M.ACADEMIES.length} academies founded${a ? `\nlatest: ${a.name}, ${a.city} (${a.y})` : ''}`; }
      case 'context': { const y = M.yearOf(c, M.STRIP.from, M.STRIP.to), w = M.workIn(y); return `${Math.round(y)}${w ? `\n${w.y}: ${w.text}` : ''}`; }
      case 'science': return `Earth’s year ${1 + Math.floor(M.frac((c - M.SKY.t0) / M.RUN) * M.RUN / M.SKY.earth)} of ${M.RUN / M.SKY.earth}\nMars, seen from Earth: ${M.retrograde(c) ? 'looping back (retrograde)' : 'moving east among the stars'}`;
      case 'salon': { const y = M.yearOf(c, M.ENCY_RUN.from, M.ENCY_RUN.to), e = M.encyBy(y); return `Encyclopédie, ${Math.round(y)}\n${e.text} of ${M.ENCY.textVols} volumes of text · ${e.plates} of ${M.ENCY.plateVols} of plates`; }
      case 'society': { const f = M.farmNow(c), y = M.yearOf(c, M.TOWN.from, M.TOWN.to), e = M.latest(M.ENGLAND, y); return `year ${f.k + 1} of 4: ${f.crops.map(k => M.CROPS[k].key).join(' · ')}\n${e ? `England, ${e[0]}: ${e[1]} million` : ''}`; }
      case 'arts': return `France, able to sign (${M.LITERACY.periods.join(' → ')})\nmen ${M.LITERACY.men.join('% → ')}% · women ${M.LITERACY.women.join('% → ')}%`;
      case 'power': { const y = M.yearOf(c, M.POWER.from, M.POWER.to), r = M.rulersAt(y); return `${Math.round(y)}\n${r.map(m => `${m.name}`).join(' · ')}`; }
      case 'cause': { const { k } = M.causeNow(c); return ['earlier changes → the Scientific Revolution', 'the Scientific Revolution → the Enlightenment', 'the Enlightenment → its effects'][k]; }
      default: return '';
    }
  },
});
