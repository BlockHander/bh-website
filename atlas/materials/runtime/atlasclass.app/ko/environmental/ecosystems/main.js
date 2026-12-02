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
      case 'part': return M.WARBLERS.map(w => `${w.name.toLowerCase().padEnd(22)} 높이의 ${Math.round(w.zone[0] * 100)}–${Math.round(w.zone[1] * 100)}%`).join('\n');
      case 'biome': { const p = M.biomeTour(c); return `${M.BIOMES[p.at].name}
${F(p.temp, 0)} °C   ${Math.round(p.precip)} cm/yr`; }
      case 'lake': { const d = M.probeZ(c); return `깊이 ${F(d)} m   빛 수면의 ${F(M.light(d), d > 6 ? 1 : 0)}%
유광층 바닥 ${M.LAKE.photic} m (1%)`; }
      case 'carbon': { const u = M.cYear(c); return `유입 ${F(M.C_SOURCES)}   유출 ${F(M.C_SINKS)}   GtC/yr
올해 지금까지 더해진 양 ${F(M.C_GROWTH * u)} GtC = ${F(M.PPM_PER_YR * u, 2)} ppm`; }
      case 'nitro': { const s = M.NSTOPS[M.nAt(c).i]; return `${s.name}\nnext: ${s.step}`; }
      case 'phos': { const s = M.PSTOPS[M.pAt(c).i]; return `${s.name} (${s.time})
다음: ${s.step}`; }
      case 'water': return `바다: 증발 ${M.WFLUX.oceanEvap}, 강수 ${M.WFLUX.oceanPrecip}
육지: 강수 ${M.WFLUX.landPrecip}, 증발산 ${M.WFLUX.et}   (10³ km³/yr)`;
      case 'npp': { const [n, v] = M.NPP[M.nppAt(c)]; return `${n}
NPP ${v.toLocaleString('en-US')} g/m²/yr`; }
      case 'budget': return `섭취 ${M.HOPPER.eaten} J = 배설물 ${M.HOPPER.waste} + 열 ${M.HOPPER.resp} + 생장 ${M.HOPPER_GROWTH}`;
      case 'pyr': return `${M.PLEVELS.map((_, i) => Math.round(M.pEnergy(i)).toLocaleString('en-US')).join(' → ')} kcal/m²/yr
각 단계에서 ${Math.round(M.RULE * 100)}%는 위로 전달, ${Math.round((1 - M.RULE) * 100)}%는 손실`;
      case 'web': { const ch = M.CHAINS[M.chainAt(c)]; return `${ch.map(k => M.FOOD.find(n => n.key === k).name.toLowerCase()).join(' → ')}
영양 단계 ${ch.length}개`; }
    }
    return '';
  },
});
