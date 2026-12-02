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
      case 'part': return M.WARBLERS.map(w => `${w.name.toLowerCase().padEnd(22)} 占高度的 ${Math.round(w.zone[0] * 100)}–${Math.round(w.zone[1] * 100)}%`).join('\n');
      case 'biome': { const p = M.biomeTour(c); return `${M.BIOMES[p.at].name}
${F(p.temp, 0)} °C   ${Math.round(p.precip)} cm/yr`; }
      case 'lake': { const d = M.probeZ(c); return `深度 ${F(d)} m   光 占表面的 ${F(M.light(d), d > 6 ? 1 : 0)}%
透光带底部 ${M.LAKE.photic} m (1%)`; }
      case 'carbon': { const u = M.cYear(c); return `进 ${F(M.C_SOURCES)}   出 ${F(M.C_SINKS)}   GtC/yr
今年迄今增加 ${F(M.C_GROWTH * u)} GtC = ${F(M.PPM_PER_YR * u, 2)} ppm`; }
      case 'nitro': { const s = M.NSTOPS[M.nAt(c).i]; return `${s.name}\nnext: ${s.step}`; }
      case 'phos': { const s = M.PSTOPS[M.pAt(c).i]; return `${s.name} (${s.time})
下一个:${s.step}`; }
      case 'water': return `海洋:蒸发 ${M.WFLUX.oceanEvap},降水 ${M.WFLUX.oceanPrecip}
陆地:降水 ${M.WFLUX.landPrecip},蒸散 ${M.WFLUX.et}   (10³ km³/yr)`;
      case 'npp': { const [n, v] = M.NPP[M.nppAt(c)]; return `${n}
NPP ${v.toLocaleString('en-US')} g/m²/yr`; }
      case 'budget': return `被摄食 ${M.HOPPER.eaten} J = 废物 ${M.HOPPER.waste} + 热 ${M.HOPPER.resp} + 生长 ${M.HOPPER_GROWTH}`;
      case 'pyr': return `${M.PLEVELS.map((_, i) => Math.round(M.pEnergy(i)).toLocaleString('en-US')).join(' → ')} kcal/m²/yr
每一步 ${Math.round(M.RULE * 100)}% 向上传递,${Math.round((1 - M.RULE) * 100)}% 损失`;
      case 'web': { const ch = M.CHAINS[M.chainAt(c)]; return `${ch.map(k => M.FOOD.find(n => n.key === k).name.toLowerCase()).join(' → ')}
${ch.length} 个营养级`; }
    }
    return '';
  },
});
