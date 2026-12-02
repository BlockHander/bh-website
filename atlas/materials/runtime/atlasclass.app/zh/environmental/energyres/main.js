// Chapter 6: energy resources and consumption, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'stock': return `煤层剩余 ${M.blocksLeft(c)} / ${M.STOCK.blocks} 块
林地已长成 ${M.treesStanding(c)} / ${M.STOCK.trees} 棵 · 阳光不减`;
      case 'use': { const w = M.yearW(c), y = w < 0.5 ? 0 : 1; return `${M.YEARS[y]}，GJ 每人
${M.PERCAP.map(p => `${p.name.replace('United States', 'US')} ${Math.round(M.GJ(y ? p.y1 : p.y0))}`).join(' · ')}`; }
      case 'coal': { const r = M.RANKS[Math.min(Math.floor(M.U(c, 'coal') * M.RANKS.length), M.RANKS.length - 1)]; return `${r.name.toLowerCase()}\n${r.c ? `碳 ${r.c[0]}–${r.c[1]}%` : r.note}`; }
      case 'trap': return `已探明石油储量，截至 2020 年底
中东占世界的 ${F(M.MIDEAST_OIL)}%`;
      case 'frack': { const p = M.frackPhase(c); return `${p.gas > 0.5 ? "天然气沿井流出" : p.pump > 0.5 ? "液体被高压泵入井下" : "井已停用"}
液体 ${M.FLUID.water}% 水 · ${M.FLUID.sand}% 砂 · ${M.FLUID.chem}% 化学品`; }
      case 'nuke': { const t = M.decayT(c); return `${F(t, 0)} 年后的铯-137
剩余 ${F(100 * M.remaining(t))}%（半衰期 ${M.HALF.cs137} 年）`; }
      case 'bio': return `玉米乙醇：每投入 1 单位化石能量
产出 ${M.EROI} 单位能量`;
      case 'solar': { const e = M.sunElev(c); return `正午太阳高出地平线 ${F(e)}°
${e > M.SHADE_ELEV ? "窗户被挑檐遮住" : "阳光照到地板上"}`; }
      case 'hydro': return `水头 ${M.DAM.h} m · 流量 ${M.DAM.Q} m³/s · 效率 ${pc(M.DAM.eff)}
功率 ≈ ${Math.round(M.DAM_MW)} MW`;
      case 'geo': return `水向下，蒸汽向上，回注
冰岛：约占电力的 ${M.ICELAND.elec}%`;
      case 'cell': return `2H₂ + O₂ → 2H₂O
每个电池约 ${M.CELL.volts} V`;
      case 'wind': { const v = M.windV(c); return `风速 ${F(v)} m/s
功率 ${F(M.power(v), 2)} MW（共 ${M.TURB.P}）`; }
      case 'save': { const T = M.thermo(c); return `恒温器 ${F(T)} °C，室外 ${M.HEAT.out} °C
热损失为白天速率的 ${pc((T - M.HEAT.out) / (M.HEAT.day - M.HEAT.out))}`; }
    }
    return '';
  },
});
