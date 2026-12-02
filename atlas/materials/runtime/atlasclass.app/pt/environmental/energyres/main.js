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
      case 'stock': return `camada de carvão ${M.blocksLeft(c)} de ${M.STOCK.blocks} blocos restantes
bosque ${M.treesStanding(c)} de ${M.STOCK.trees} árvores crescidas · luz solar intacta`;
      case 'use': { const w = M.yearW(c), y = w < 0.5 ? 0 : 1; return `${M.YEARS[y]}, GJ por pessoa
${M.PERCAP.map(p => `${p.name.replace('United States', 'US')} ${Math.round(M.GJ(y ? p.y1 : p.y0))}`).join(' · ')}`; }
      case 'coal': { const r = M.RANKS[Math.min(Math.floor(M.U(c, 'coal') * M.RANKS.length), M.RANKS.length - 1)]; return `${r.name.toLowerCase()}\n${r.c ? `carbono ${r.c[0]}–${r.c[1]}%` : r.note}`; }
      case 'trap': return `reservas comprovadas de petróleo, fim de 2020
Oriente Médio ${F(M.MIDEAST_OIL)}% do mundo`;
      case 'frack': { const p = M.frackPhase(c); return `${p.gas > 0.5 ? "gás subindo pelo poço" : p.pump > 0.5 ? "fluido bombeado para baixo a alta pressão" : "poço parado"}
fluido ${M.FLUID.water}% água · ${M.FLUID.sand}% areia · ${M.FLUID.chem}% produtos químicos`; }
      case 'nuke': { const t = M.decayT(c); return `césio-137 após ${F(t, 0)} anos
${F(100 * M.remaining(t))}% restante (meia-vida ${M.HALF.cs137} anos)`; }
      case 'bio': return `etanol de milho: ${M.EROI} unidades de energia produzidas
para cada unidade de energia fóssil gasta`;
      case 'solar': { const e = M.sunElev(c); return `sol do meio-dia a ${F(e)}° acima do horizonte
${e > M.SHADE_ELEV ? "janela sombreada pelo beiral" : "a luz solar chega ao piso"}`; }
      case 'hydro': return `queda ${M.DAM.h} m · vazão ${M.DAM.Q} m³/s · ${pc(M.DAM.eff)} de eficiência
potência ≈ ${Math.round(M.DAM_MW)} MW`;
      case 'geo': return `água desce, vapor sobe, reinjetada
Islândia: cerca de ${M.ICELAND.elec}% da eletricidade`;
      case 'cell': return `2H₂ + O₂ → 2H₂O
cerca de ${M.CELL.volts} V por célula`;
      case 'wind': { const v = M.windV(c); return `vento ${F(v)} m/s
potência ${F(M.power(v), 2)} MW de ${M.TURB.P}`; }
      case 'save': { const T = M.thermo(c); return `termostato ${F(T)} °C, exterior ${M.HEAT.out} °C
perda de calor ${pc((T - M.HEAT.out) / (M.HEAT.day - M.HEAT.out))} da taxa diurna`; }
    }
    return '';
  },
});
