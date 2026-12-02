// Chapter 4: energy, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const best = M.DESIGNS.find(d => d[0] === M.BEST);

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: both cups pushed, the hit ball rolling, the bulb lit
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'ramp': return `${M.HIGH[0]} cm에서 놓음: 컵이 ${M.HIGH[1]} cm 미끄러짐
${M.LOW[0]} cm에서 놓음: 컵이 ${M.LOW[1]} cm 미끄러짐`;
      case 'crash': { const [a, b, l] = M.bars2(c); return `구르기 ${a} · 충돌 ${b} · 소리와 열 ${l}
합계 ${a + b + l}(가상의 단위)`; }
      case 'circuit': return M.isOn(c) ? "스위치 닫힘: 고리가 이어짐\n전구가 켜짐" : "스위치 열림: 고리가 끊어짐\n전구가 꺼짐";
      case 'device': return `빛 → 전기 → 운동
설계 ${M.BEST}: 1분에 ${best[2]}번 회전, $${best[3]}`;
      case 'sources': return `화석 연료는 미국 에너지의 ${M.FOSSIL}%
재생 가능 에너지는 ${M.SOURCES.at(-1).pct}% (2023)`;
    }
    return '';
  },
});
