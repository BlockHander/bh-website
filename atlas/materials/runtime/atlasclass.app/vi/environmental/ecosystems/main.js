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
      case 'part': return M.WARBLERS.map(w => `${w.name.toLowerCase().padEnd(22)} ${Math.round(w.zone[0] * 100)}–${Math.round(w.zone[1] * 100)}% chiều cao`).join('\n');
      case 'biome': { const p = M.biomeTour(c); return `${M.BIOMES[p.at].name}
${F(p.temp, 0)} °C   ${Math.round(p.precip)} cm/năm`; }
      case 'lake': { const d = M.probeZ(c); return `độ sâu ${F(d)} m   ánh sáng ${F(M.light(d), d > 6 ? 1 : 0)}% so với mặt nước
đáy vùng quang hợp ${M.LAKE.photic} m (1%)`; }
      case 'carbon': { const u = M.cYear(c); return `vào ${F(M.C_SOURCES)}   ra ${F(M.C_SINKS)}   GtC/năm
đã thêm trong năm nay đến lúc này ${F(M.C_GROWTH * u)} GtC = ${F(M.PPM_PER_YR * u, 2)} ppm`; }
      case 'nitro': { const s = M.NSTOPS[M.nAt(c).i]; return `${s.name}\nnext: ${s.step}`; }
      case 'phos': { const s = M.PSTOPS[M.pAt(c).i]; return `${s.name} (${s.time})
tiếp theo: ${s.step}`; }
      case 'water': return `đại dương: bay hơi ${M.WFLUX.oceanEvap}, giáng thủy ${M.WFLUX.oceanPrecip}
đất liền: giáng thủy ${M.WFLUX.landPrecip}, bốc thoát hơi nước ${M.WFLUX.et}   (10³ km³/năm)`;
      case 'npp': { const [n, v] = M.NPP[M.nppAt(c)]; return `${n}
NPP ${v.toLocaleString('en-US')} g/m²/năm`; }
      case 'budget': return `bị ăn ${M.HOPPER.eaten} J = chất thải ${M.HOPPER.waste} + nhiệt ${M.HOPPER.resp} + tăng trưởng ${M.HOPPER_GROWTH}`;
      case 'pyr': return `${M.PLEVELS.map((_, i) => Math.round(M.pEnergy(i)).toLocaleString('en-US')).join(' → ')} kcal/m²/năm
${Math.round(M.RULE * 100)}% truyền lên ở mỗi bước, ${Math.round((1 - M.RULE) * 100)}% mất đi`;
      case 'web': { const ch = M.CHAINS[M.chainAt(c)]; return `${ch.map(k => M.FOOD.find(n => n.key === k).name.toLowerCase()).join(' → ')}
${ch.length} bậc dinh dưỡng`; }
    }
    return '';
  },
});
