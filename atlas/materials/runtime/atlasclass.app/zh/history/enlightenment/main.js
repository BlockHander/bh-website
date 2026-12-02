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
已建立 ${M.academiesBy(y)} / ${M.ACADEMIES.length} 所科学院${a ? `
最新：${a.name}，${a.city}（${a.y}）` : ''}`; }
      case 'context': { const y = M.yearOf(c, M.STRIP.from, M.STRIP.to), w = M.workIn(y); return `${Math.round(y)}${w ? `\n${w.y}: ${w.text}` : ''}`; }
      case 'science': return `地球的第 ${1 + Math.floor(M.frac((c - M.SKY.t0) / M.RUN) * M.RUN / M.SKY.earth)} 年 / 共 ${M.RUN / M.SKY.earth} 年
从地球看火星：${M.retrograde(c) ? "回行（逆行）" : "在群星间向东移动"}`;
      case 'salon': { const y = M.yearOf(c, M.ENCY_RUN.from, M.ENCY_RUN.to), e = M.encyBy(y); return `《百科全书》，${Math.round(y)}
文字卷 ${e.text} / ${M.ENCY.textVols} 卷 · 图版卷 ${e.plates} / ${M.ENCY.plateVols} 卷`; }
      case 'society': { const f = M.farmNow(c), y = M.yearOf(c, M.TOWN.from, M.TOWN.to), e = M.latest(M.ENGLAND, y); return `第 ${f.k + 1} 年 / 共 4 年：${f.crops.map(k => M.CROPS[k].key).join(' · ')}
${e ? `英格兰，${e[0]}：${e[1]} 百万` : ''}`; }
      case 'arts': return `法国，能签名者（${M.LITERACY.periods.join(' → ')}）
男性 ${M.LITERACY.men.join('% → ')}% · 女性 ${M.LITERACY.women.join('% → ')}%`;
      case 'power': { const y = M.yearOf(c, M.POWER.from, M.POWER.to), r = M.rulersAt(y); return `${Math.round(y)}\n${r.map(m => `${m.name}`).join(' · ')}`; }
      case 'cause': { const { k } = M.causeNow(c); return ["较早的变化 → 科学革命", "科学革命 → 启蒙运动", "启蒙运动 → 其影响"][k]; }
      default: return '';
    }
  },
});
