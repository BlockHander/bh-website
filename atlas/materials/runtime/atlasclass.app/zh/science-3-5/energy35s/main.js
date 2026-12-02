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
      case 'ramp': return `从 ${M.HIGH[0]} 厘米处放手：杯子滑了 ${M.HIGH[1]} 厘米
从 ${M.LOW[0]} 厘米处放手：杯子滑了 ${M.LOW[1]} 厘米`;
      case 'crash': { const [a, b, l] = M.bars2(c); return `滚动 ${a} · 碰撞 ${b} · 声音和热 ${l}
总共 ${a + b + l}（虚构的单位）`; }
      case 'circuit': return M.isOn(c) ? "开关闭合：回路是完整的\n灯泡亮了" : "开关断开：回路断了\n灯泡不亮";
      case 'device': return `光 → 电 → 运动
设计 ${M.BEST}：每分钟转 ${best[2]} 圈，$${best[3]}`;
      case 'sources': return `化石燃料占美国能源的 ${M.FOSSIL}%
可再生能源 ${M.SOURCES.at(-1).pct}%（2023 年）`;
    }
    return '';
  },
});
