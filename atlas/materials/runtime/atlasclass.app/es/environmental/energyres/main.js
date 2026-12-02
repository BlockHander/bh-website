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
      case 'stock': return `veta de carbón: quedan ${M.blocksLeft(c)} de ${M.STOCK.blocks} bloques
bosque de leña: crecieron ${M.treesStanding(c)} de ${M.STOCK.trees} árboles · luz solar sin disminuir`;
      case 'use': { const w = M.yearW(c), y = w < 0.5 ? 0 : 1; return `${M.YEARS[y]}, GJ por persona
${M.PERCAP.map(p => `${p.name.replace('United States', 'US')} ${Math.round(M.GJ(y ? p.y1 : p.y0))}`).join(' · ')}`; }
      case 'coal': { const r = M.RANKS[Math.min(Math.floor(M.U(c, 'coal') * M.RANKS.length), M.RANKS.length - 1)]; return `${r.name.toLowerCase()}\n${r.c ? `carbono ${r.c[0]}–${r.c[1]}%` : r.note}`; }
      case 'trap': return `reservas probadas de petróleo, fin de 2020
Oriente Medio ${F(M.MIDEAST_OIL)}% del total mundial`;
      case 'frack': { const p = M.frackPhase(c); return `${p.gas > 0.5 ? "gas que sube por el pozo" : p.pump > 0.5 ? "fluido bombeado hacia abajo a alta presión" : "pozo inactivo"}
fluido ${M.FLUID.water}% agua · ${M.FLUID.sand}% arena · ${M.FLUID.chem}% sustancias químicas`; }
      case 'nuke': { const t = M.decayT(c); return `cesio-137 después de ${F(t, 0)} años
quedan ${F(100 * M.remaining(t))}% (vida media ${M.HALF.cs137} años)`; }
      case 'bio': return `etanol de maíz: ${M.EROI} unidades de energía producidas
por cada unidad de energía fósil invertida`;
      case 'solar': { const e = M.sunElev(c); return `Sol del mediodía a ${F(e)}° sobre el horizonte
${e > M.SHADE_ELEV ? "ventana sombreada por el alero" : "la luz solar llega al piso"}`; }
      case 'hydro': return `altura de caída ${M.DAM.h} m · caudal ${M.DAM.Q} m³/s · eficiencia de ${pc(M.DAM.eff)}
potencia ≈ ${Math.round(M.DAM_MW)} MW`;
      case 'geo': return `agua hacia abajo, vapor hacia arriba, reinyectada
Islandia: cerca del ${M.ICELAND.elec}% de la electricidad`;
      case 'cell': return `2H₂ + O₂ → 2H₂O
cerca de ${M.CELL.volts} V por celda`;
      case 'wind': { const v = M.windV(c); return `viento ${F(v)} m/s
potencia ${F(M.power(v), 2)} MW de ${M.TURB.P}`; }
      case 'save': { const T = M.thermo(c); return `termostato ${F(T)} °C, exterior ${M.HEAT.out} °C
pérdida de calor ${pc((T - M.HEAT.out) / (M.HEAT.day - M.HEAT.out))} de la tasa diurna`; }
    }
    return '';
  },
});
