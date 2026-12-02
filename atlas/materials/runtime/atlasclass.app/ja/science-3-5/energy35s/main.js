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
      case 'ramp': return `${M.HIGH[0]} cm から放す：コップは ${M.HIGH[1]} cm すべる
${M.LOW[0]} cm から放す：コップは ${M.LOW[1]} cm すべる`;
      case 'crash': { const [a, b, l] = M.bars2(c); return `ころがる ${a} · ぶつかる ${b} · 音と熱 ${l}
合計 ${a + b + l}（作った単位）`; }
      case 'circuit': return M.isOn(c) ? "スイッチを入れた：輪がつながっている\n豆電球がつく" : "スイッチを切った：輪が切れている\n豆電球は消えている";
      case 'device': return `光 → 電気 → 動き
デザイン ${M.BEST}：1分に ${best[2]} 回転、$${best[3]}`;
      case 'sources': return `化石燃料はアメリカのエネルギーの ${M.FOSSIL}%
再生可能 ${M.SOURCES.at(-1).pct}%（2023年）`;
    }
    return '';
  },
});
