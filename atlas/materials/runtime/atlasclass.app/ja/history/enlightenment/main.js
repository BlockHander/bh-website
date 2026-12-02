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
${M.academiesBy(y)}/${M.ACADEMIES.length}のアカデミーが設立済み${a ? `
最新:${a.name}、${a.city}(${a.y})` : ''}`; }
      case 'context': { const y = M.yearOf(c, M.STRIP.from, M.STRIP.to), w = M.workIn(y); return `${Math.round(y)}${w ? `\n${w.y}: ${w.text}` : ''}`; }
      case 'science': return `地球の${1 + Math.floor(M.frac((c - M.SKY.t0) / M.RUN) * M.RUN / M.SKY.earth)}年目/${M.RUN / M.SKY.earth}
地球から見た火星:${M.retrograde(c) ? "逆行中" : "星々の間を東へ移動中"}`;
      case 'salon': { const y = M.yearOf(c, M.ENCY_RUN.from, M.ENCY_RUN.to), e = M.encyBy(y); return `『百科全書』、${Math.round(y)}
本文${e.text}/${M.ENCY.textVols}巻・図版${e.plates}/${M.ENCY.plateVols}`; }
      case 'society': { const f = M.farmNow(c), y = M.yearOf(c, M.TOWN.from, M.TOWN.to), e = M.latest(M.ENGLAND, y); return `${f.k + 1}年目/4:${f.crops.map(k => M.CROPS[k].key).join(' · ')}
${e ? `イングランド、${e[0]}年:${e[1]}百万人` : ''}`; }
      case 'arts': return `フランス、署名できる人(${M.LITERACY.periods.join(' → ')})
男性${M.LITERACY.men.join('% → ')}%・女性${M.LITERACY.women.join('% → ')}%`;
      case 'power': { const y = M.yearOf(c, M.POWER.from, M.POWER.to), r = M.rulersAt(y); return `${Math.round(y)}\n${r.map(m => `${m.name}`).join(' · ')}`; }
      case 'cause': { const { k } = M.causeNow(c); return ["それ以前の変化 → 科学革命", "科学革命 → 啓蒙思想", "啓蒙思想 → その影響"][k]; }
      default: return '';
    }
  },
});
