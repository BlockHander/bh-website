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
        return `${Math.round(y)}${r ? ` · 鉄道開通、${r}年:イギリス${n(M.railAt('gb', r))} km
ドイツ${n(M.railAt('de', r))} km、フランス${n(M.railAt('fr', r))} km` : `\n${M.districtNow(y)?.name || ''}`}`; }
      case 'coal': { const y = M.indYear(c, 1), k = M.coalPeriod(y);
        return k < 0 ? `${Math.round(y)}` : `石炭、${M.COAL_PERIODS[k]}年、年間百万トン
${M.COAL.filter(r => r.mt[k] != null).sort((a, b) => b.mt[k] - a.mt[k]).slice(0, 3).map(r => `${r.name === 'United Kingdom' ? 'UK' : r.name} ${r.mt[k]}`).join(', ')}`; }
      case 'engine': return `${M.strokeUp(c) ? "上昇行程:ピストンの下に蒸気" : "下降行程:ピストンの上に蒸気"}
排気蒸気が凝縮器へ · ${M.ENGINE.turns}がループを回る`;
      case 'steel': return `${M.steelPhase(c)}
ベッセマー${M.STEEL.bessemer}年 · トーマス${M.STEEL.thomas}年`;
      case 'town': { const h = M.hourOf(c), at = h >= M.SHIFT.in && h < M.SHIFT.out; return `${at ? "稼働する工場" : h < M.SHIFT.in ? "始業の鐘の前" : "勤務の後"}:午前${M.SHIFT.in}時から午後${M.SHIFT.out - 12}時まで
1833年法:13–18歳は1日${M.FACTORY_ACT.under18}時間、9–13歳は${M.FACTORY_ACT.under13}時間`; }
      case 'concert': { const y = M.concertYear(c), e = M.concertEvent(y); return `${yr(y)}${e ? `\n${e.text}` : ''}`; }
      case 'rev': { const y = M.revYear(c), r = M.revNow(y); return `${yr(y)}${r ? `  ${r.name}${r.won && y >= r.won ? `\n${r.by}` : r.end && y >= r.end ? `\ncrushed: ${r.by}` : ''}` : ''}`; }
      case 'ideas': { const m = M.ideaNow(c); return `${m.name}\n${m.who}`; }
      case 'spd': { const k = M.spdNow(c); return k < 0 ? "帝国議会選挙、1877–1912年" : `${M.SPD[k][0]}年:SPDが得票の${M.SPD[k][1]}%${M.SPD[k][0] > M.ANTISOC.from && M.SPD[k][0] <= M.ANTISOC.to ? "\n社会主義者鎮圧法のもとで" : ''}`; }
      case 'city': return `${M.cityPhase(c)}
オスマンのパリ、${M.CITY.haussmannFrom}–${M.CITY.haussmannTo}年`;
      case 'cause': { const y = M.causeYear(c), last = M.EVENTS.filter(e => e.y <= y).pop(); return `${Math.floor(y)}${last ? `   最新:${last.name}(${last.y})` : ''}`; }
      default: return '';
    }
  },
});
