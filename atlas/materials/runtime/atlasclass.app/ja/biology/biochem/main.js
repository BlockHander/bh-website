// Chapter 1: chemistry of life, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, LIVE } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment (reduced motion): every scene mid-way through something it shows
  state: (clock, reduced) => ({ c: reduced ? 47 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'water': return `視野内の水素結合  ${LIVE.hb}
分子  ${M.WATER.n}`;
      case 'cap': return M.CAP.radii.map(r => `r ${r} mm   上昇 ${f1(M.capHeight(r) * M.capRise(c))} mm`).join('\n');
      case 'heat': { const t = M.heatTime(c); return `t ${Math.round(t)} s   加えた熱 各 ${Math.round(M.HEAT.P * t)} J
水 ${f1(M.temp(M.HEAT.cWater, t))} °C   エタノール ${f1(M.temp(M.HEAT.cEthanol, t))} °C`; }
      case 'elem': { const C = M.CLASSES[M.elemClass(c)]; return `${C.name.toLowerCase()}\n${C.els.join('  ')}${C.note ? `   (${C.note})` : ''}`; }
      case 'poly': { const j = M.polyJoined(c); return `${M.polyBuilding(c) ? "脱水縮合" : 'hydrolysis'}
鎖の中の単量体 ${j + 1}   結合 ${j}   放出された水 ${j}`; }
      case 'carb': return `直鎖   糖 ${LIVE.lin} 個、末端 1
枝分かれ  糖 ${LIVE.br} 個、末端 ${LIVE.ends}`;
      case 'fat': return `飽和：C=C 0、詰まる、固体
不飽和：C=C 各1、折れ曲がる、液体`;
      case 'strand': return `付加されたヌクレオチド  ${M.strandCycle(c)}
5′ → 3′ 方向に伸長中`;
      case 'helix': { const s = M.HELIX.seq; return `${s.length} 塩基対   ${f1(M.gcPercent(s))}% G–C
水素結合 ${M.hbTotal(s)}`; }
      case 'peptide': return `付加されたアミノ酸  ${M.peptideCycle(c)}
N 末端 → C 末端`;
      case 'fold': { const [a, b] = M.foldAt(c); return a === b ? `${M.FOLD.names[a]} structure` : b === 0 ? 'denaturing' : `${M.FOLD.names[a]} → ${M.FOLD.names[b]}`; }
    }
    return '';
  },
});
