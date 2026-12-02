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
      case 'dims': { const d = M.dimsAt(M.U(s, 'dims')); return `matiz ${d.sat < 0.02 ? "ninguno (gris)" : d.name} · paso de valor ${d.step.toFixed(1)} (${L(d.L)}) · saturación ${pc(d.sat)}
cambia ahora: ${d.phase}`; }
      case 'wheel': { const k = M.cycle(s, 'wheel', 3).k, h = M.ofOrder(k).map(M.hue); return k === 2 ? `terciario: ${h.slice(0, 3).join(', ')},
${h.slice(3).join(', ')}` : `${M.ORDERS[k]}: ${h.join(', ')}\n${k ? "cada uno se mezcla con los dos primarios que tiene al lado" : "no se mezcla a partir de otros matices (en este modelo)"}`; }
      case 'scheme': { const x = M.schemeOf(s, (page.look.near || 0) > 0.5); return `${x.name}: ${x.at.map(M.hue).join(', ')}\n${x.at.length > 1 ? `a lo más ${Math.max(...x.at.slice(1).map(i => M.steps(x.at[0], i)))} pasos (${Math.max(...x.at.slice(1).map(i => M.steps(x.at[0], i))) * M.DEG}°) del rojo` : "una sola posición: el valor y la saturación hacen el trabajo"}`; }
      case 'tts': { const t = M.ttsAt(s), m = M.MIXES[t.row]; return `rojo + ${pc(M.AMOUNTS[t.j])} ${m.adds}: ${L(M.MIX_L[t.row][t.j])}
${m.name.toLowerCase()}: ${m.does}`; }
      case 'mix': { const d = M.mixD(M.U(s, 'mix')); return `la luz suma: ${M.ADD.names.join(' + ')} = ${M.ADD.all}
la tinta resta: ${M.SUB.names.join(' + ')} = ${M.SUB.all}${M.allOn(d) ? '' : "   (discos separados)"}`; }
      case 'temp': return "los matices cálidos avanzan · los fríos retroceden\ntodas las muestras están en realidad en el plano pictórico";
      case 'albers': { const two = (page.look.two || 0) > 0.5, g = M.ALB_L[two ? 1 : 0]; return `${two ? `dos grises: ${L(g[0])} sobre negro, ${L(g[1])} sobre blanco` : `un gris: ${L(g[0])} sobre negro y sobre blanco`}\n${M.bridgeU(M.U(s, 'albers')) > 0.5 ? "puente unido" : "puente separado"}`; }
      case 'grey': return `antes: ${M.BEFORE.map(p => Math.round(p.L)).join(', ')} (diferencia ${Math.round(M.spread(M.BEFORE))})
después: ${M.AFTER.map(p => Math.round(p.L)).join(', ')} (diferencia ${Math.round(M.spread(M.AFTER))})`;
      case 'emph': return (page.look.uni || 0) > 0.5 ? "una familia de matices repetida: unidad\nun acento cálido: énfasis" : "ocho neutros, un rojo saturado\nel rojo es el punto focal";
      case 'gamut': { const p = M.gamutDot(M.U(s, 'gamut')); return M.inside(M.CMYK, p) ? "dentro de RGB y CMYK\nse imprime como se ve" : "dentro de RGB, fuera de CMYK\nse imprime como el color imprimible más cercano"; }
    }
    return '';
  },
});
