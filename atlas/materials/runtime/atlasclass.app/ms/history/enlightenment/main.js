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
      case 'cover': { const y = M.yearOf(c), a = M.ACADEMIES.filter(v => v.y <= y).pop(); return `${Math.round(y)}
${M.academiesBy(y)} daripada ${M.ACADEMIES.length} akademi ditubuhkan${a ? `
terkini: ${a.name}, ${a.city} (${a.y})` : ''}`; }
      case 'context': { const y = M.yearOf(c, M.STRIP.from, M.STRIP.to), w = M.workIn(y); return `${Math.round(y)}${w ? `\n${w.y}: ${w.text}` : ''}`; }
      case 'science': return `Tahun Bumi ${1 + Math.floor(M.frac((c - M.SKY.t0) / M.RUN) * M.RUN / M.SKY.earth)} daripada ${M.RUN / M.SKY.earth}
Marikh, dilihat dari Bumi: ${M.retrograde(c) ? "berpatah balik (retrograd)" : "bergerak ke timur di antara bintang"}`;
      case 'salon': { const y = M.yearOf(c, M.ENCY_RUN.from, M.ENCY_RUN.to), e = M.encyBy(y); return `Encyclopédie, ${Math.round(y)}
${e.text} daripada ${M.ENCY.textVols} jilid teks · ${e.plates} daripada ${M.ENCY.plateVols} jilid plat`; }
      case 'society': { const f = M.farmNow(c), y = M.yearOf(c, M.TOWN.from, M.TOWN.to), e = M.latest(M.ENGLAND, y); return `tahun ${f.k + 1} daripada 4: ${f.crops.map(k => M.CROPS[k].key).join(' · ')}
${e ? `England, ${e[0]}: ${e[1]} juta` : ''}`; }
      case 'arts': return `Perancis, mampu menandatangan (${M.LITERACY.periods.join(' → ')})
lelaki ${M.LITERACY.men.join('% → ')}% · wanita ${M.LITERACY.women.join('% → ')}%`;
      case 'power': { const y = M.yearOf(c, M.POWER.from, M.POWER.to), r = M.rulersAt(y); return `${Math.round(y)}\n${r.map(m => `${m.name}`).join(' · ')}`; }
      case 'cause': { const { k } = M.causeNow(c); return ["perubahan terdahulu → Revolusi Saintifik", "Revolusi Saintifik → Zaman Pencerahan", "Zaman Pencerahan → kesannya"][k]; }
      default: return '';
    }
  },
});
