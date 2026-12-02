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
      case 'water': return `視野中的氫鍵  ${LIVE.hb}
分子  ${M.WATER.n}`;
      case 'cap': return M.CAP.radii.map(r => `r ${r} mm   上升 ${f1(M.capHeight(r) * M.capRise(c))} mm`).join('\n');
      case 'heat': { const t = M.heatTime(c); return `t ${Math.round(t)} s   各輸入熱 ${Math.round(M.HEAT.P * t)} J
水 ${f1(M.temp(M.HEAT.cWater, t))} °C   乙醇 ${f1(M.temp(M.HEAT.cEthanol, t))} °C`; }
      case 'elem': { const C = M.CLASSES[M.elemClass(c)]; return `${C.name.toLowerCase()}\n${C.els.join('  ')}${C.note ? `   (${C.note})` : ''}`; }
      case 'poly': { const j = M.polyJoined(c); return `${M.polyBuilding(c) ? "脫水合成" : 'hydrolysis'}
鏈中單體 ${j + 1}   鍵 ${j}   脫去的水 ${j}`; }
      case 'carb': return `直鏈   ${LIVE.lin} 個糖,1 個末端
支鏈 ${LIVE.br} 個糖,${LIVE.ends} 個末端`;
      case 'fat': return `飽和:0 個 C=C,緊密堆疊,固態
不飽和:各 1 個 C=C,彎折,液態`;
      case 'strand': return `已加入的核苷酸  ${M.strandCycle(c)}
沿 5′ → 3′ 方向延長`;
      case 'helix': { const s = M.HELIX.seq; return `${s.length} 個鹼基對   ${f1(M.gcPercent(s))}% G–C
氫鍵 ${M.hbTotal(s)}`; }
      case 'peptide': return `已加入的胺基酸  ${M.peptideCycle(c)}
N 端 → C 端`;
      case 'fold': { const [a, b] = M.foldAt(c); return a === b ? `${M.FOLD.names[a]} structure` : b === 0 ? 'denaturing' : `${M.FOLD.names[a]} → ${M.FOLD.names[b]}`; }
    }
    return '';
  },
});
