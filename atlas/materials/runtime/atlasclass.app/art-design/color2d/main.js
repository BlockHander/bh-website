// Chapter 3: color, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`, L = x => `L* ${Math.round(x)}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['near', 'two', 'uni'], clock0: 0.6,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'dims': { const d = M.dimsAt(M.U(s, 'dims')); return `hue ${d.sat < 0.02 ? 'none (grey)' : d.name} · value step ${d.step.toFixed(1)} (${L(d.L)}) · saturation ${pc(d.sat)}\nnow changing: ${d.phase}`; }
      case 'wheel': { const k = M.cycle(s, 'wheel', 3).k, h = M.ofOrder(k).map(M.hue); return k === 2 ? `tertiary: ${h.slice(0, 3).join(', ')},\n${h.slice(3).join(', ')}` : `${M.ORDERS[k]}: ${h.join(', ')}\n${k ? 'each mixed from the two primaries beside it' : 'not mixed from other hues (in this model)'}`; }
      case 'scheme': { const x = M.schemeOf(s, (page.look.near || 0) > 0.5); return `${x.name}: ${x.at.map(M.hue).join(', ')}\n${x.at.length > 1 ? `${Math.max(...x.at.slice(1).map(i => M.steps(x.at[0], i)))} steps (${Math.max(...x.at.slice(1).map(i => M.steps(x.at[0], i))) * M.DEG}°) from red at most` : 'one position: value and saturation do the work'}`; }
      case 'tts': { const t = M.ttsAt(s), m = M.MIXES[t.row]; return `red + ${pc(M.AMOUNTS[t.j])} ${m.adds}: ${L(M.MIX_L[t.row][t.j])}\n${m.name.toLowerCase()}: ${m.does}`; }
      case 'mix': { const d = M.mixD(M.U(s, 'mix')); return `light adds: ${M.ADD.names.join(' + ')} = ${M.ADD.all}\nink subtracts: ${M.SUB.names.join(' + ')} = ${M.SUB.all}${M.allOn(d) ? '' : '   (discs apart)'}`; }
      case 'temp': return 'warm hues advance · cool hues recede\nevery swatch is really on the picture plane';
      case 'albers': { const two = (page.look.two || 0) > 0.5, g = M.ALB_L[two ? 1 : 0]; return `${two ? `two greys: ${L(g[0])} on black, ${L(g[1])} on white` : `one grey: ${L(g[0])} on black and on white`}\n${M.bridgeU(M.U(s, 'albers')) > 0.5 ? 'bridge joined' : 'bridge apart'}`; }
      case 'grey': return `before: ${M.BEFORE.map(p => Math.round(p.L)).join(', ')} (spread ${Math.round(M.spread(M.BEFORE))})\nafter: ${M.AFTER.map(p => Math.round(p.L)).join(', ')} (spread ${Math.round(M.spread(M.AFTER))})`;
      case 'emph': return (page.look.uni || 0) > 0.5 ? 'one hue family repeated: unity\none warm accent: emphasis' : 'eight neutrals, one saturated red\nthe red is the focal point';
      case 'gamut': { const p = M.gamutDot(M.U(s, 'gamut')); return M.inside(M.CMYK, p) ? 'inside RGB and CMYK\nprints as it looks' : 'inside RGB, outside CMYK\nprints as the nearest printable color'; }
    }
    return '';
  },
});
