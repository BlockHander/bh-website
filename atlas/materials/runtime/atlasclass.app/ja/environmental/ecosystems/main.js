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
      case 'part': return M.WARBLERS.map(w => `${w.name.toLowerCase().padEnd(22)} 高さの ${Math.round(w.zone[0] * 100)}–${Math.round(w.zone[1] * 100)}%`).join('\n');
      case 'biome': { const p = M.biomeTour(c); return `${M.BIOMES[p.at].name}
${F(p.temp, 0)} °C   ${Math.round(p.precip)} cm/年`; }
      case 'lake': { const d = M.probeZ(c); return `深さ ${F(d)} m   光 水面の ${F(M.light(d), d > 6 ? 1 : 0)}%
有光層の底 ${M.LAKE.photic} m (1%)`; }
      case 'carbon': { const u = M.cYear(c); return `入 ${F(M.C_SOURCES)}   出 ${F(M.C_SINKS)}   GtC/年
今年これまでに加わった量 ${F(M.C_GROWTH * u)} GtC = ${F(M.PPM_PER_YR * u, 2)} ppm`; }
      case 'nitro': { const s = M.NSTOPS[M.nAt(c).i]; return `${s.name}\nnext: ${s.step}`; }
      case 'phos': { const s = M.PSTOPS[M.pAt(c).i]; return `${s.name} (${s.time})
次：${s.step}`; }
      case 'water': return `海洋：蒸発 ${M.WFLUX.oceanEvap}、降水 ${M.WFLUX.oceanPrecip}
陸地：降水 ${M.WFLUX.landPrecip}、蒸発散 ${M.WFLUX.et}   (10³ km³/年)`;
      case 'npp': { const [n, v] = M.NPP[M.nppAt(c)]; return `${n}
NPP ${v.toLocaleString('en-US')} g/m²/年`; }
      case 'budget': return `食べた量 ${M.HOPPER.eaten} J = 排せつ ${M.HOPPER.waste} + 熱 ${M.HOPPER.resp} + 成長 ${M.HOPPER_GROWTH}`;
      case 'pyr': return `${M.PLEVELS.map((_, i) => Math.round(M.pEnergy(i)).toLocaleString('en-US')).join(' → ')} kcal/m²/yr
各段階で${Math.round(M.RULE * 100)}%が上へ、${Math.round((1 - M.RULE) * 100)}%が失われる`;
      case 'web': { const ch = M.CHAINS[M.chainAt(c)]; return `${ch.map(k => M.FOOD.find(n => n.key === k).name.toLowerCase()).join(' → ')}
${ch.length} 栄養段階`; }
    }
    return '';
  },
});
