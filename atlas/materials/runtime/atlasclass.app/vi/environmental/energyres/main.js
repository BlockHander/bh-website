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
      case 'stock': return `vỉa than còn ${M.blocksLeft(c)} trong ${M.STOCK.blocks} khối
rừng gỗ ${M.treesStanding(c)} trong ${M.STOCK.trees} cây đã lớn · ánh sáng Mặt Trời không giảm`;
      case 'use': { const w = M.yearW(c), y = w < 0.5 ? 0 : 1; return `${M.YEARS[y]}, GJ trên đầu người
${M.PERCAP.map(p => `${p.name.replace('United States', 'US')} ${Math.round(M.GJ(y ? p.y1 : p.y0))}`).join(' · ')}`; }
      case 'coal': { const r = M.RANKS[Math.min(Math.floor(M.U(c, 'coal') * M.RANKS.length), M.RANKS.length - 1)]; return `${r.name.toLowerCase()}\n${r.c ? `carbon ${r.c[0]}–${r.c[1]}%` : r.note}`; }
      case 'trap': return `trữ lượng dầu đã xác minh, cuối năm 2020
Trung Đông ${F(M.MIDEAST_OIL)}% của thế giới`;
      case 'frack': { const p = M.frackPhase(c); return `${p.gas > 0.5 ? "khí chảy lên theo giếng" : p.pump > 0.5 ? "dung dịch được bơm xuống ở áp suất cao" : "giếng ngừng hoạt động"}
dung dịch ${M.FLUID.water}% nước · ${M.FLUID.sand}% cát · ${M.FLUID.chem}% hóa chất`; }
      case 'nuke': { const t = M.decayT(c); return `cesium-137 sau ${F(t, 0)} năm
còn ${F(100 * M.remaining(t))}% (chu kì bán rã ${M.HALF.cs137} năm)`; }
      case 'bio': return `ethanol từ ngô: thu ${M.EROI} đơn vị năng lượng
cho mỗi đơn vị năng lượng hóa thạch bỏ vào`;
      case 'solar': { const e = M.sunElev(c); return `Mặt Trời giữa trưa cao ${F(e)}° so với đường chân trời
${e > M.SHADE_ELEV ? "cửa sổ được mái hiên che bóng" : "ánh sáng Mặt Trời chiếu tới sàn nhà"}`; }
      case 'hydro': return `cột nước ${M.DAM.h} m · lưu lượng ${M.DAM.Q} m³/s · hiệu suất ${pc(M.DAM.eff)}
công suất ≈ ${Math.round(M.DAM_MW)} MW`;
      case 'geo': return `nước đi xuống, hơi nước đi lên, được bơm trả lại
Iceland: khoảng ${M.ICELAND.elec}% lượng điện`;
      case 'cell': return `2H₂ + O₂ → 2H₂O
khoảng ${M.CELL.volts} V mỗi pin`;
      case 'wind': { const v = M.windV(c); return `gió ${F(v)} m/s
công suất ${F(M.power(v), 2)} MW trên ${M.TURB.P}`; }
      case 'save': { const T = M.thermo(c); return `bộ điều nhiệt ${F(T)} °C, bên ngoài ${M.HEAT.out} °C
mất nhiệt ${pc((T - M.HEAT.out) / (M.HEAT.day - M.HEAT.out))} so với tốc độ ban ngày`; }
    }
    return '';
  },
});
