// Chapter 8 of US history: Cold War and civil rights, 1945–1980, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, NOW } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const k = x => Math.round(x).toLocaleString('en-US');
const yr = y => `${Math.floor(y)}`;

startBook({
  no: 8, PAGES, PLATES, equations: false, clock0: 11.5,   // open on the early 1960s, when the world's blocs are all drawn
  lookKeys: ['sun', 'cuba', 'vote', 'era'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const y = M.yearOf(page.scene, s);
    switch (page.scene) {
      case 'world': return `${yr(y)} · ${M.latest(M.HOT.map(h => [h[0], h[1]]), y, "la alianza de la guerra se rompe")}`;
      case 'europe': return `${M.monthOf(y)} · Corea: ${M.latest(M.KOREA_STEPS, y)} (el bando de la ONU controla ${Math.round(100 * NOW.unShare)}%)
Europa: ${M.latest(M.EUROPE_STEPS, y)} · ayuda Marshall $${(M.MARSHALL_TOTAL / 1000 * M.marshallSpent(y)).toFixed(1)} mil millones · puente aéreo ${M.airTons(y).toFixed(2)} Mt`;
      case 'red': return `${M.monthOf(y)} · ${M.latest(M.RED, y)}`;
      case 'sun': return `${yr(y)} · nacimientos ${M.point(M.BIRTHS, y)[1].toFixed(2)} millones (${M.point(M.BIRTHS, y)[0]})
California ${M.popAt('CA', Math.max(y, 1950)).toFixed(1)} M · Florida ${M.popAt('FL', Math.max(y, 1950)).toFixed(1)} M · Nueva York ${M.popAt('NY', Math.max(y, 1950)).toFixed(1)} M`;
      case 'levit': return `${yr(y)} · hogares con televisión (ene. ${M.point(M.TV, y)[0]}): ${M.point(M.TV, y)[1].toFixed(1)}%
${M.latest(M.CULTURE, y, "la Ley GI y la FHA financian casas nuevas")}`;
      case 'rights': return `${M.monthOf(y)} · ${M.latest(M.RIGHTS, y)}`;
      case 'cuba': return `${Math.floor(M.frac(y) * 365 - 273 + 1)} de oct. de 1962 · ${y < M.CRISIS.found ? "se estudian las fotografías del U-2" : y < M.CRISIS.speech ? "los asesores de Kennedy debaten en secreto" : y < M.CRISIS.quarantine ? "Kennedy anuncia la cuarentena" : y < M.CRISIS.deal ? "la cuarentena se mantiene; los barcos dan la vuelta" : "Jruschov acepta retirar los misiles"}
ojivas, 1960: EE. UU. ${k(M.interp(M.WARHEADS.us, 1960))} · URSS ${k(M.interp(M.WARHEADS.su, 1960))}`;
      case 'viet': return `${M.monthOf(y)} · ${M.latest(M.VIET_STEPS, y)}
Tropas de EE. UU. en Vietnam: unas ${k(Math.round(M.troopsAt(y)) * 1000)}`;
      case 'great': return `${yr(y)} · en pobreza (${M.point(M.POVERTY, y)[0]}): ${M.point(M.POVERTY, y)[1].toFixed(1)}% de los estadounidenses; de 65 años o más (${M.point(M.POVERTY_OLD, y)[0]}): ${M.point(M.POVERTY_OLD, y)[1].toFixed(1)}%
Leyes de la Gran Sociedad hasta ahora: ${M.lawsBy(y)}`;
      case 'vote': return `${M.monthOf(y)} · ${M.latest(M.STRUGGLE, y)}
Misisipi, adultos no blancos inscritos: ${M.REG.MS[0]}% antes de la Ley, ${M.REG.MS[1]}% después (1967)`;
      case 'expand': return `${yr(y)} · ${M.LANES.flatMap(l => l.marks).filter(m => m[0] <= y).sort((a, b) => a[0] - b[0]).pop()?.[1] ?? "empiezan los movimientos"}`;
      case 'youth': return `${M.monthOf(y)} · ${M.latest(M.YOUTH, y)}
Gallup, ${M.monthOf(M.point(M.MISTAKE, y)[0])}: ${M.point(M.MISTAKE, y)[1]}% la considera un error`;
      case 'env': return `${yr(y)} · ${M.latest(M.ENV, y)}${y >= 1970 ? `
petróleo, promedio de ${M.point(M.OIL, y)[0]}: $${M.point(M.OIL, y)[1].toFixed(2)} el barril` : ''}`;
      case 'era': return `${yr(y)} · ${M.latest(M.SOCIETY, y)}
ERA: ${M.eraCount(y)} de ${M.ERA.need} estados · confianza en el gobierno ${M.point(M.TRUST, y)[1]}% (${M.point(M.TRUST, y)[0]})`;
      case 'synth': return `${yr(y)} · ${NOW.pres}`;
      default: return '';
    }
  },
});
