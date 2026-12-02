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
      case 'stock': return `coal seam ${M.blocksLeft(c)} of ${M.STOCK.blocks} blocks left\nwoodlot ${M.treesStanding(c)} of ${M.STOCK.trees} trees grown · sunlight undiminished`;
      case 'use': { const w = M.yearW(c), y = w < 0.5 ? 0 : 1; return `${M.YEARS[y]}, GJ per person\n${M.PERCAP.map(p => `${p.name.replace('United States', 'US')} ${Math.round(M.GJ(y ? p.y1 : p.y0))}`).join(' · ')}`; }
      case 'coal': { const r = M.RANKS[Math.min(Math.floor(M.U(c, 'coal') * M.RANKS.length), M.RANKS.length - 1)]; return `${r.name.toLowerCase()}\n${r.c ? `carbon ${r.c[0]}–${r.c[1]}%` : r.note}`; }
      case 'trap': return `proved oil reserves, end of 2020\nMiddle East ${F(M.MIDEAST_OIL)}% of the world’s`;
      case 'frack': { const p = M.frackPhase(c); return `${p.gas > 0.5 ? 'gas flowing up the well' : p.pump > 0.5 ? 'fluid pumped down at high pressure' : 'well idle'}\nfluid ${M.FLUID.water}% water · ${M.FLUID.sand}% sand · ${M.FLUID.chem}% chemicals`; }
      case 'nuke': { const t = M.decayT(c); return `cesium-137 after ${F(t, 0)} years\n${F(100 * M.remaining(t))}% left (half-life ${M.HALF.cs137} yr)`; }
      case 'bio': return `corn ethanol: ${M.EROI} units of energy out\nfor each unit of fossil energy in`;
      case 'solar': { const e = M.sunElev(c); return `noon sun ${F(e)}° above the horizon\n${e > M.SHADE_ELEV ? 'window shaded by the overhang' : 'sunlight reaches the floor'}`; }
      case 'hydro': return `head ${M.DAM.h} m · flow ${M.DAM.Q} m³/s · ${pc(M.DAM.eff)} efficient\npower ≈ ${Math.round(M.DAM_MW)} MW`;
      case 'geo': return `water down, steam up, reinjected\nIceland: about ${M.ICELAND.elec}% of electricity`;
      case 'cell': return `2H₂ + O₂ → 2H₂O\nabout ${M.CELL.volts} V per cell`;
      case 'wind': { const v = M.windV(c); return `wind ${F(v)} m/s\npower ${F(M.power(v), 2)} MW of ${M.TURB.P}`; }
      case 'save': { const T = M.thermo(c); return `thermostat ${F(T)} °C, outside ${M.HEAT.out} °C\nheat loss ${pc((T - M.HEAT.out) / (M.HEAT.day - M.HEAT.out))} of the daytime rate`; }
    }
    return '';
  },
});
