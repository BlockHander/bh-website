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
      case 'stock': return `煤層剩下 ${M.blocksLeft(c)} / ${M.STOCK.blocks} 個方塊
林地已長成 ${M.treesStanding(c)} / ${M.STOCK.trees} 棵樹 · 陽光不減`;
      case 'use': { const w = M.yearW(c), y = w < 0.5 ? 0 : 1; return `${M.YEARS[y]},每人 GJ
${M.PERCAP.map(p => `${p.name.replace('United States', 'US')} ${Math.round(M.GJ(y ? p.y1 : p.y0))}`).join(' · ')}`; }
      case 'coal': { const r = M.RANKS[Math.min(Math.floor(M.U(c, 'coal') * M.RANKS.length), M.RANKS.length - 1)]; return `${r.name.toLowerCase()}\n${r.c ? `含碳量 ${r.c[0]}–${r.c[1]}%` : r.note}`; }
      case 'trap': return `探明石油蘊藏量,2020 年底
中東占世界的 ${F(M.MIDEAST_OIL)}%`;
      case 'frack': { const p = M.frackPhase(c); return `${p.gas > 0.5 ? "天然氣沿井向上流動" : p.pump > 0.5 ? "高壓泵入的流體" : "井閒置中"}
流體 ${M.FLUID.water}% 水 · ${M.FLUID.sand}% 砂 · ${M.FLUID.chem}% 化學品`; }
      case 'nuke': { const t = M.decayT(c); return `${F(t, 0)} 年後的銫-137
剩下 ${F(100 * M.remaining(t))}%(半衰期 ${M.HALF.cs137} 年)`; }
      case 'bio': return `玉米乙醇:每投入一單位化石能量
得到 ${M.EROI} 單位能量`;
      case 'solar': { const e = M.sunElev(c); return `正午太陽高出地平線 ${F(e)}°
${e > M.SHADE_ELEV ? "窗戶被屋簷遮住陽光" : "陽光照到地板"}`; }
      case 'hydro': return `落差 ${M.DAM.h} m · 流量 ${M.DAM.Q} m³/s · 效率 ${pc(M.DAM.eff)}
功率 ≈ ${Math.round(M.DAM_MW)} MW`;
      case 'geo': return `水向下注入,蒸汽向上,再回注
冰島:約 ${M.ICELAND.elec}% 的電力`;
      case 'cell': return `2H₂ + O₂ → 2H₂O
每個電池約 ${M.CELL.volts} V`;
      case 'wind': { const v = M.windV(c); return `風速 ${F(v)} m/s
功率 ${F(M.power(v), 2)} MW,滿載為 ${M.TURB.P}`; }
      case 'save': { const T = M.thermo(c); return `恆溫器 ${F(T)} °C,室外 ${M.HEAT.out} °C
熱損失為白天速率的 ${pc((T - M.HEAT.out) / (M.HEAT.day - M.HEAT.out))}`; }
    }
    return '';
  },
});
