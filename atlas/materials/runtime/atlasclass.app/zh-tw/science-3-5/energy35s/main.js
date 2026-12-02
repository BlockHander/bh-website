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
      case 'ramp': return `從 ${M.HIGH[0]} 公分放開:杯子滑了 ${M.HIGH[1]} 公分
從 ${M.LOW[0]} 公分放開:杯子滑了 ${M.LOW[1]} 公分`;
      case 'crash': { const [a, b, l] = M.bars2(c); return `滾動 ${a} · 撞擊 ${b} · 聲音和熱 ${l}
總共 ${a + b + l}(假設的單位)`; }
      case 'circuit': return M.isOn(c) ? "開關關上:迴路是完整的\n燈泡亮了" : "開關打開:迴路斷了\n燈泡不亮";
      case 'device': return `光 → 電 → 運動
設計 ${M.BEST}:每分鐘轉 ${best[2]} 圈,$${best[3]}`;
      case 'sources': return `化石燃料占美國能源的 ${M.FOSSIL}%
可再生能源 ${M.SOURCES.at(-1).pct}%(2023)`;
    }
    return '';
  },
});
