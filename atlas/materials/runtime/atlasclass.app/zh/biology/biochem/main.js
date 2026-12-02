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
      case 'water': return `视野内的氢键  ${LIVE.hb}
分子数  ${M.WATER.n}`;
      case 'cap': return M.CAP.radii.map(r => `r ${r} mm   上升 ${f1(M.capHeight(r) * M.capRise(c))} mm`).join('\n');
      case 'heat': { const t = M.heatTime(c); return `t ${Math.round(t)} s   各吸收热量 ${Math.round(M.HEAT.P * t)} J
水 ${f1(M.temp(M.HEAT.cWater, t))} °C   乙醇 ${f1(M.temp(M.HEAT.cEthanol, t))} °C`; }
      case 'elem': { const C = M.CLASSES[M.elemClass(c)]; return `${C.name.toLowerCase()}\n${C.els.join('  ')}${C.note ? `   (${C.note})` : ''}`; }
      case 'poly': { const j = M.polyJoined(c); return `${M.polyBuilding(c) ? "脱水缩合" : 'hydrolysis'}
链中单体 ${j + 1}   键 ${j}   脱去的水 ${j}`; }
      case 'carb': return `直链   ${LIVE.lin} 个糖,1 个末端
支链 ${LIVE.br} 个糖,${LIVE.ends} 个末端`;
      case 'fat': return `饱和:0 个 C=C,紧密堆积,固态
不饱和:各 1 个 C=C,有弯折,液态`;
      case 'strand': return `已添加的核苷酸  ${M.strandCycle(c)}
沿 5′ → 3′ 方向延伸`;
      case 'helix': { const s = M.HELIX.seq; return `${s.length} 个碱基对   ${f1(M.gcPercent(s))}% G–C
氢键 ${M.hbTotal(s)}`; }
      case 'peptide': return `已添加的氨基酸  ${M.peptideCycle(c)}
N 端 → C 端`;
      case 'fold': { const [a, b] = M.foldAt(c); return a === b ? `${M.FOLD.names[a]} structure` : b === 0 ? 'denaturing' : `${M.FOLD.names[a]} → ${M.FOLD.names[b]}`; }
    }
    return '';
  },
});
