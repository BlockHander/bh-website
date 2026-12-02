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
      case 'part': return M.WARBLERS.map(w => `${w.name.toLowerCase().padEnd(22)} ऊँचाई का ${Math.round(w.zone[0] * 100)}–${Math.round(w.zone[1] * 100)}%`).join('\n');
      case 'biome': { const p = M.biomeTour(c); return `${M.BIOMES[p.at].name}
${F(p.temp, 0)} °C   ${Math.round(p.precip)} cm/वर्ष`; }
      case 'lake': { const d = M.probeZ(c); return `गहराई ${F(d)} m   प्रकाश सतह का ${F(M.light(d), d > 6 ? 1 : 0)}%
प्रकाशिक क्षेत्र का तल ${M.LAKE.photic} m (1%)`; }
      case 'carbon': { const u = M.cYear(c); return `अंदर ${F(M.C_SOURCES)}   बाहर ${F(M.C_SINKS)}   GtC/वर्ष
इस वर्ष अब तक जुड़ी ${F(M.C_GROWTH * u)} GtC = ${F(M.PPM_PER_YR * u, 2)} ppm`; }
      case 'nitro': { const s = M.NSTOPS[M.nAt(c).i]; return `${s.name}\nnext: ${s.step}`; }
      case 'phos': { const s = M.PSTOPS[M.pAt(c).i]; return `${s.name} (${s.time})
अगला: ${s.step}`; }
      case 'water': return `महासागर: वाष्पीकरण ${M.WFLUX.oceanEvap}, वर्षण ${M.WFLUX.oceanPrecip}
भूमि: वर्षण ${M.WFLUX.landPrecip}, वाष्पन-वाष्पोत्सर्जन ${M.WFLUX.et}   (10³ km³/वर्ष)`;
      case 'npp': { const [n, v] = M.NPP[M.nppAt(c)]; return `${n}
NPP ${v.toLocaleString('en-US')} g/m²/वर्ष`; }
      case 'budget': return `खाया गया ${M.HOPPER.eaten} J = अपशिष्ट ${M.HOPPER.waste} + ऊष्मा ${M.HOPPER.resp} + वृद्धि ${M.HOPPER_GROWTH}`;
      case 'pyr': return `${M.PLEVELS.map((_, i) => Math.round(M.pEnergy(i)).toLocaleString('en-US')).join(' → ')} kcal/m²/yr
हर सीढ़ी पर ${Math.round(M.RULE * 100)}% ऊपर पहुँचता है, ${Math.round((1 - M.RULE) * 100)}% खो जाता है`;
      case 'web': { const ch = M.CHAINS[M.chainAt(c)]; return `${ch.map(k => M.FOOD.find(n => n.key === k).name.toLowerCase()).join(' → ')}
${ch.length} पोषी स्तर`; }
    }
    return '';
  },
});
