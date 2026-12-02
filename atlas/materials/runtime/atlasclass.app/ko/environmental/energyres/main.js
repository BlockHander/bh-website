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
      case 'stock': return `석탄층 블록 ${M.STOCK.blocks}개 중 ${M.blocksLeft(c)}개 남음
조림지 나무 ${M.STOCK.trees}그루 중 ${M.treesStanding(c)}그루 자람 · 햇빛은 그대로`;
      case 'use': { const w = M.yearW(c), y = w < 0.5 ? 0 : 1; return `${M.YEARS[y]}, 1인당 GJ
${M.PERCAP.map(p => `${p.name.replace('United States', 'US')} ${Math.round(M.GJ(y ? p.y1 : p.y0))}`).join(' · ')}`; }
      case 'coal': { const r = M.RANKS[Math.min(Math.floor(M.U(c, 'coal') * M.RANKS.length), M.RANKS.length - 1)]; return `${r.name.toLowerCase()}\n${r.c ? `탄소 ${r.c[0]}–${r.c[1]}%` : r.note}`; }
      case 'trap': return `확인 석유 매장량, 2020년 말
세계의 ${F(M.MIDEAST_OIL)}%가 중동`;
      case 'frack': { const p = M.frackPhase(c); return `${p.gas > 0.5 ? "유정을 타고 올라오는 가스" : p.pump > 0.5 ? "높은 압력으로 주입되는 유체" : "유정 정지"}
유체 ${M.FLUID.water}% 물 · ${M.FLUID.sand}% 모래 · ${M.FLUID.chem}% 화학 물질`; }
      case 'nuke': { const t = M.decayT(c); return `${F(t, 0)}년 뒤의 세슘-137
${F(100 * M.remaining(t))}% 남음 (반감기 ${M.HALF.cs137}년)`; }
      case 'bio': return `옥수수 에탄올: 투입한 화석 에너지 1단위당
${M.EROI}단위의 에너지가 나옴`;
      case 'solar': { const e = M.sunElev(c); return `정오의 태양 고도 ${F(e)}°
${e > M.SHADE_ELEV ? "처마가 창문에 그늘을 드리움" : "햇빛이 바닥에 닿음"}`; }
      case 'hydro': return `낙차 ${M.DAM.h} m · 유량 ${M.DAM.Q} m³/s · 효율 ${pc(M.DAM.eff)}
출력 ≈ ${Math.round(M.DAM_MW)} MW`;
      case 'geo': return `물은 내려가고 증기는 올라가며 다시 주입됨
아이슬란드: 전기의 약 ${M.ICELAND.elec}%`;
      case 'cell': return `2H₂ + O₂ → 2H₂O
셀 하나당 약 ${M.CELL.volts} V`;
      case 'wind': { const v = M.windV(c); return `바람 ${F(v)} m/s
출력 ${M.TURB.P} MW 중 ${F(M.power(v), 2)} MW`; }
      case 'save': { const T = M.thermo(c); return `온도 조절기 ${F(T)} °C, 바깥 ${M.HEAT.out} °C
열 손실은 낮 시간 비율의 ${pc((T - M.HEAT.out) / (M.HEAT.day - M.HEAT.out))}`; }
    }
    return '';
  },
});
