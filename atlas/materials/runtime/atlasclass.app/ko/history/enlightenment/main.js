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
아카데미 ${M.ACADEMIES.length}곳 중 ${M.academiesBy(y)}곳 설립${a ? `
최근: ${a.name}, ${a.city}(${a.y})` : ''}`; }
      case 'context': { const y = M.yearOf(c, M.STRIP.from, M.STRIP.to), w = M.workIn(y); return `${Math.round(y)}${w ? `\n${w.y}: ${w.text}` : ''}`; }
      case 'science': return `지구의 ${1 + Math.floor(M.frac((c - M.SKY.t0) / M.RUN) * M.RUN / M.SKY.earth)}년째, 총 ${M.RUN / M.SKY.earth}년 중
지구에서 본 화성: ${M.retrograde(c) ? "되돌아간다(역행)" : "별들 사이를 동쪽으로 움직인다"}`;
      case 'salon': { const y = M.yearOf(c, M.ENCY_RUN.from, M.ENCY_RUN.to), e = M.encyBy(y); return `《백과전서》, ${Math.round(y)}
본문 ${M.ENCY.textVols}권 중 ${e.text}권 · 도판 ${M.ENCY.plateVols}권 중 ${e.plates}권`; }
      case 'society': { const f = M.farmNow(c), y = M.yearOf(c, M.TOWN.from, M.TOWN.to), e = M.latest(M.ENGLAND, y); return `4년 중 ${f.k + 1}년째: ${f.crops.map(k => M.CROPS[k].key).join(' · ')}
${e ? `잉글랜드, ${e[0]}: ${e[1]}백만 명` : ''}`; }
      case 'arts': return `프랑스, 서명할 수 있는 사람(${M.LITERACY.periods.join(' → ')})
남성 ${M.LITERACY.men.join('% → ')}% · 여성 ${M.LITERACY.women.join('% → ')}%`;
      case 'power': { const y = M.yearOf(c, M.POWER.from, M.POWER.to), r = M.rulersAt(y); return `${Math.round(y)}\n${r.map(m => `${m.name}`).join(' · ')}`; }
      case 'cause': { const { k } = M.causeNow(c); return ["이전의 변화 → 과학 혁명", "과학 혁명 → 계몽사상", "계몽사상 → 그 영향"][k]; }
      default: return '';
    }
  },
});
