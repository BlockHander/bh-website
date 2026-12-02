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
已創立 ${M.academiesBy(y)} / ${M.ACADEMIES.length} 所科學院${a ? `
最新：${a.name}，${a.city}（${a.y}）` : ''}`; }
      case 'context': { const y = M.yearOf(c, M.STRIP.from, M.STRIP.to), w = M.workIn(y); return `${Math.round(y)}${w ? `\n${w.y}: ${w.text}` : ''}`; }
      case 'science': return `地球第 ${1 + Math.floor(M.frac((c - M.SKY.t0) / M.RUN) * M.RUN / M.SKY.earth)} 年 / 共 ${M.RUN / M.SKY.earth} 年
從地球看火星：${M.retrograde(c) ? "逆行（退行）" : "在群星間向東移動"}`;
      case 'salon': { const y = M.yearOf(c, M.ENCY_RUN.from, M.ENCY_RUN.to), e = M.encyBy(y); return `《百科全書》，${Math.round(y)}
文字 ${e.text} / ${M.ENCY.textVols} 卷 · 圖版 ${e.plates} / ${M.ENCY.plateVols} 卷`; }
      case 'society': { const f = M.farmNow(c), y = M.yearOf(c, M.TOWN.from, M.TOWN.to), e = M.latest(M.ENGLAND, y); return `第 ${f.k + 1} 年 / 共 4 年：${f.crops.map(k => M.CROPS[k].key).join(' · ')}
${e ? `英格蘭，${e[0]}：${e[1]} 百萬` : ''}`; }
      case 'arts': return `法國，能簽名者（${M.LITERACY.periods.join(' → ')}）
男性 ${M.LITERACY.men.join('% → ')}% · 女性 ${M.LITERACY.women.join('% → ')}%`;
      case 'power': { const y = M.yearOf(c, M.POWER.from, M.POWER.to), r = M.rulersAt(y); return `${Math.round(y)}\n${r.map(m => `${m.name}`).join(' · ')}`; }
      case 'cause': { const { k } = M.causeNow(c); return ["較早的變化 → 科學革命", "科學革命 → 啟蒙運動", "啟蒙運動 → 其影響"][k]; }
      default: return '';
    }
  },
});
