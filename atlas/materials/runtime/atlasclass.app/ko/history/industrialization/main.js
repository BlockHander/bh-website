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
        return `${Math.round(y)}${r ? ` · 철도 개통, ${r}: 영국 ${n(M.railAt('gb', r))} km
독일 ${n(M.railAt('de', r))} km, 프랑스 ${n(M.railAt('fr', r))} km` : `\n${M.districtNow(y)?.name || ''}`}`; }
      case 'coal': { const y = M.indYear(c, 1), k = M.coalPeriod(y);
        return k < 0 ? `${Math.round(y)}` : `석탄, ${M.COAL_PERIODS[k]}, 연간 백만 톤
${M.COAL.filter(r => r.mt[k] != null).sort((a, b) => b.mt[k] - a.mt[k]).slice(0, 3).map(r => `${r.name === 'United Kingdom' ? 'UK' : r.name} ${r.mt[k]}`).join(', ')}`; }
      case 'engine': return `${M.strokeUp(c) ? "상승 행정: 피스톤 아래의 증기" : "하강 행정: 피스톤 위의 증기"}
사용한 증기를 응축기로 · ${M.ENGINE.turns}회전에 한 번 순환`;
      case 'steel': return `${M.steelPhase(c)}
베서머 ${M.STEEL.bessemer} · 토머스 ${M.STEEL.thomas}`;
      case 'town': { const h = M.hourOf(c), at = h >= M.SHIFT.in && h < M.SHIFT.out; return `${at ? "일하는 공장" : h < M.SHIFT.in ? "종이 울리기 전" : "교대가 끝난 뒤"}: 오전 ${M.SHIFT.in}시부터 오후 ${M.SHIFT.out - 12}시까지
1833년 법: 13–18세는 하루 ${M.FACTORY_ACT.under18}시간, 9–13세는 ${M.FACTORY_ACT.under13}시간`; }
      case 'concert': { const y = M.concertYear(c), e = M.concertEvent(y); return `${yr(y)}${e ? `\n${e.text}` : ''}`; }
      case 'rev': { const y = M.revYear(c), r = M.revNow(y); return `${yr(y)}${r ? `  ${r.name}${r.won && y >= r.won ? `\n${r.by}` : r.end && y >= r.end ? `\ncrushed: ${r.by}` : ''}` : ''}`; }
      case 'ideas': { const m = M.ideaNow(c); return `${m.name}\n${m.who}`; }
      case 'spd': { const k = M.spdNow(c); return k < 0 ? "제국의회 선거, 1877–1912" : `${M.SPD[k][0]}: SPD 득표율 ${M.SPD[k][1]}%${M.SPD[k][0] > M.ANTISOC.from && M.SPD[k][0] <= M.ANTISOC.to ? "\n사회주의자 탄압법 아래" : ''}`; }
      case 'city': return `${M.cityPhase(c)}
오스만 남작의 파리, ${M.CITY.haussmannFrom}–${M.CITY.haussmannTo}`;
      case 'cause': { const y = M.causeYear(c), last = M.EVENTS.filter(e => e.y <= y).pop(); return `${Math.floor(y)}${last ? `   최신: ${last.name} (${last.y})` : ''}`; }
      default: return '';
    }
  },
});
