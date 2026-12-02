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
      case 'part': return M.WARBLERS.map(w => `${w.name.toLowerCase().padEnd(22)} ${Math.round(w.zone[0] * 100)}–${Math.round(w.zone[1] * 100)}% of height`).join('\n');
      case 'biome': { const p = M.biomeTour(c); return `${M.BIOMES[p.at].name}\n${F(p.temp, 0)} °C   ${Math.round(p.precip)} cm/yr`; }
      case 'lake': { const d = M.probeZ(c); return `depth ${F(d)} m   light ${F(M.light(d), d > 6 ? 1 : 0)}% of surface\nphotic zone floor ${M.LAKE.photic} m (1%)`; }
      case 'carbon': { const u = M.cYear(c); return `in ${F(M.C_SOURCES)}   out ${F(M.C_SINKS)}   GtC/yr\nadded so far this year ${F(M.C_GROWTH * u)} GtC = ${F(M.PPM_PER_YR * u, 2)} ppm`; }
      case 'nitro': { const s = M.NSTOPS[M.nAt(c).i]; return `${s.name}\nnext: ${s.step}`; }
      case 'phos': { const s = M.PSTOPS[M.pAt(c).i]; return `${s.name} (${s.time})\nnext: ${s.step}`; }
      case 'water': return `ocean: evaporation ${M.WFLUX.oceanEvap}, precipitation ${M.WFLUX.oceanPrecip}\nland: precipitation ${M.WFLUX.landPrecip}, evapotranspiration ${M.WFLUX.et}   (10³ km³/yr)`;
      case 'npp': { const [n, v] = M.NPP[M.nppAt(c)]; return `${n}\nNPP ${v.toLocaleString('en-US')} g/m²/yr`; }
      case 'budget': return `eaten ${M.HOPPER.eaten} J = waste ${M.HOPPER.waste} + heat ${M.HOPPER.resp} + growth ${M.HOPPER_GROWTH}`;
      case 'pyr': return `${M.PLEVELS.map((_, i) => Math.round(M.pEnergy(i)).toLocaleString('en-US')).join(' → ')} kcal/m²/yr\n${Math.round(M.RULE * 100)}% passed up each step, ${Math.round((1 - M.RULE) * 100)}% lost`;
      case 'web': { const ch = M.CHAINS[M.chainAt(c)]; return `${ch.map(k => M.FOOD.find(n => n.key === k).name.toLowerCase()).join(' → ')}\n${ch.length} trophic levels`; }
    }
    return '';
  },
});
