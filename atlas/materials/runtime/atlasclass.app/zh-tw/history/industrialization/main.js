// Chapter 6 of AP European History: industrialization and its effects, c. 1815–1914, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => x.toLocaleString('en-US');
const yr = y => Math.floor(y + 1e-6);

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['coal', 'rev'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 25.5 : clock }),   // every run is 30 s: 0.85 of each, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'ind': { const y = M.indYear(c), r = M.railYearNow(y);
        return `${Math.round(y)}${r ? ` · 鐵路通車，${r} 年：英國 ${n(M.railAt('gb', r))} 公里
德國 ${n(M.railAt('de', r))} 公里，法國 ${n(M.railAt('fr', r))} 公里` : `\n${M.districtNow(y)?.name || ''}`}`; }
      case 'coal': { const y = M.indYear(c, 1), k = M.coalPeriod(y);
        return k < 0 ? `${Math.round(y)}` : `煤，${M.COAL_PERIODS[k]} 年，每年百萬噸
${M.COAL.filter(r => r.mt[k] != null).sort((a, b) => b.mt[k] - a.mt[k]).slice(0, 3).map(r => `${r.name === 'United Kingdom' ? 'UK' : r.name} ${r.mt[k]}`).join(', ')}`; }
      case 'engine': return `${M.strokeUp(c) ? "上行程：蒸汽在活塞下方" : "下行程：蒸汽在活塞上方"}
廢汽送往冷凝器 · ${M.ENGINE.turns} 轉一圈`;
      case 'steel': return `${M.steelPhase(c)}
貝塞麥 ${M.STEEL.bessemer} · 湯瑪斯 ${M.STEEL.thomas}`;
      case 'town': { const h = M.hourOf(c), at = h >= M.SHIFT.in && h < M.SHIFT.out; return `${at ? "運轉中的工廠" : h < M.SHIFT.in ? "上工鈴響之前" : "下工之後"}：上午 ${M.SHIFT.in} 時至下午 ${M.SHIFT.out - 12} 時
1833 年法案：13–18 歲每日 ${M.FACTORY_ACT.under18} 小時，9–13 歲 ${M.FACTORY_ACT.under13} 小時`; }
      case 'concert': { const y = M.concertYear(c), e = M.concertEvent(y); return `${yr(y)}${e ? `\n${e.text}` : ''}`; }
      case 'rev': { const y = M.revYear(c), r = M.revNow(y); return `${yr(y)}${r ? `  ${r.name}${r.won && y >= r.won ? `\n${r.by}` : r.end && y >= r.end ? `\ncrushed: ${r.by}` : ''}` : ''}`; }
      case 'ideas': { const m = M.ideaNow(c); return `${m.name}\n${m.who}`; }
      case 'spd': { const k = M.spdNow(c); return k < 0 ? "帝國議會選舉，1877–1912 年" : `${M.SPD[k][0]} 年：社會民主黨得票 ${M.SPD[k][1]}%${M.SPD[k][0] > M.ANTISOC.from && M.SPD[k][0] <= M.ANTISOC.to ? "\n在反社會主義法之下" : ''}`; }
      case 'city': return `${M.cityPhase(c)}
奧斯曼的巴黎，${M.CITY.haussmannFrom}–${M.CITY.haussmannTo} 年`;
      case 'cause': { const y = M.causeYear(c), last = M.EVENTS.filter(e => e.y <= y).pop(); return `${Math.floor(y)}${last ? `   最新：${last.name}（${last.y}）` : ''}`; }
      default: return '';
    }
  },
});
