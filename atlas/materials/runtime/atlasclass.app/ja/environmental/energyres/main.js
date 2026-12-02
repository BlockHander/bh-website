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
      case 'stock': return `石炭層は ${M.STOCK.blocks} ブロック中 ${M.blocksLeft(c)} ブロックが残る
雑木林は ${M.STOCK.trees} 本中 ${M.treesStanding(c)} 本が育つ · 日光は減らない`;
      case 'use': { const w = M.yearW(c), y = w < 0.5 ? 0 : 1; return `${M.YEARS[y]}、1人あたり GJ
${M.PERCAP.map(p => `${p.name.replace('United States', 'US')} ${Math.round(M.GJ(y ? p.y1 : p.y0))}`).join(' · ')}`; }
      case 'coal': { const r = M.RANKS[Math.min(Math.floor(M.U(c, 'coal') * M.RANKS.length), M.RANKS.length - 1)]; return `${r.name.toLowerCase()}\n${r.c ? `炭素 ${r.c[0]}–${r.c[1]}%` : r.note}`; }
      case 'trap': return `確認埋蔵量の石油、2020年末
中東は世界の ${F(M.MIDEAST_OIL)}%`;
      case 'frack': { const p = M.frackPhase(c); return `${p.gas > 0.5 ? "井戸を上がってくるガス" : p.pump > 0.5 ? "高圧で送り込まれる流体" : "井戸は停止中"}
流体は水 ${M.FLUID.water}%・砂 ${M.FLUID.sand}%・薬品 ${M.FLUID.chem}%`; }
      case 'nuke': { const t = M.decayT(c); return `${F(t, 0)} 年後のセシウム137
${F(100 * M.remaining(t))}% が残る（半減期 ${M.HALF.cs137} 年）`; }
      case 'bio': return `トウモロコシエタノール：化石エネルギー1単位を投入して
${M.EROI} 単位のエネルギーが得られる`;
      case 'solar': { const e = M.sunElev(c); return `正午の太陽は地平線から ${F(e)}°
${e > M.SHADE_ELEV ? "窓は庇で日陰になる" : "日光が床に届く"}`; }
      case 'hydro': return `落差 ${M.DAM.h} m · 流量 ${M.DAM.Q} m³/s · 効率 ${pc(M.DAM.eff)}
出力 ≈ ${Math.round(M.DAM_MW)} MW`;
      case 'geo': return `水が下り、蒸気が上り、再び注入される
アイスランド：電力の約 ${M.ICELAND.elec}%`;
      case 'cell': return `2H₂ + O₂ → 2H₂O
セルあたり約 ${M.CELL.volts} V`;
      case 'wind': { const v = M.windV(c); return `風速 ${F(v)} m/s
出力 ${F(M.power(v), 2)} MW（定格 ${M.TURB.P}）`; }
      case 'save': { const T = M.thermo(c); return `サーモスタット ${F(T)} °C、外気 ${M.HEAT.out} °C
熱損失は昼間の ${pc((T - M.HEAT.out) / (M.HEAT.day - M.HEAT.out))}`; }
    }
    return '';
  },
});
