// Chapter 1: the living world, ecosystems, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 4.6 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'part': return M.WARBLERS.map(w => `${w.name.toLowerCase().padEnd(22)} ${Math.round(w.zone[0] * 100)}–${Math.round(w.zone[1] * 100)}% da altura`).join('\n');
      case 'biome': { const p = M.biomeTour(c); return `${M.BIOMES[p.at].name}
${F(p.temp, 0)} °C   ${Math.round(p.precip)} cm/ano`; }
      case 'lake': { const d = M.probeZ(c); return `profundidade ${F(d)} m   luz ${F(M.light(d), d > 6 ? 1 : 0)}% da superfície
fundo da zona fótica ${M.LAKE.photic} m (1%)`; }
      case 'carbon': { const u = M.cYear(c); return `entra ${F(M.C_SOURCES)}   sai ${F(M.C_SINKS)}   GtC/ano
acrescentado até agora neste ano ${F(M.C_GROWTH * u)} GtC = ${F(M.PPM_PER_YR * u, 2)} ppm`; }
      case 'nitro': { const s = M.NSTOPS[M.nAt(c).i]; return `${s.name}\nnext: ${s.step}`; }
      case 'phos': { const s = M.PSTOPS[M.pAt(c).i]; return `${s.name} (${s.time})
próximo: ${s.step}`; }
      case 'water': return `oceano: evaporação ${M.WFLUX.oceanEvap}, precipitação ${M.WFLUX.oceanPrecip}
terra: precipitação ${M.WFLUX.landPrecip}, evapotranspiração ${M.WFLUX.et}   (10³ km³/ano)`;
      case 'npp': { const [n, v] = M.NPP[M.nppAt(c)]; return `${n}
PPL ${v.toLocaleString('en-US')} g/m²/ano`; }
      case 'budget': return `comido ${M.HOPPER.eaten} J = excreção ${M.HOPPER.waste} + calor ${M.HOPPER.resp} + crescimento ${M.HOPPER_GROWTH}`;
      case 'pyr': return `${M.PLEVELS.map((_, i) => Math.round(M.pEnergy(i)).toLocaleString('en-US')).join(' → ')} kcal/m²/yr
${Math.round(M.RULE * 100)}% passa a cada degrau, ${Math.round((1 - M.RULE) * 100)}% se perde`;
      case 'web': { const ch = M.CHAINS[M.chainAt(c)]; return `${ch.map(k => M.FOOD.find(n => n.key === k).name.toLowerCase()).join(' → ')}
${ch.length} níveis tróficos`; }
    }
    return '';
  },
});
