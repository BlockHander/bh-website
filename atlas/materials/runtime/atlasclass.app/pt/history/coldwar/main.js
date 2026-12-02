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
      case 'world': return `${yr(y)} · ${M.latest(M.HOT.map(h => [h[0], h[1]]), y, "a aliança da época da guerra se desfaz")}`;
      case 'europe': return `${M.monthOf(y)} · Coreia: ${M.latest(M.KOREA_STEPS, y)} (lado da ONU mantém ${Math.round(100 * NOW.unShare)}%)
Europa: ${M.latest(M.EUROPE_STEPS, y)} · ajuda Marshall US$ ${(M.MARSHALL_TOTAL / 1000 * M.marshallSpent(y)).toFixed(1)} bi · ponte aérea ${M.airTons(y).toFixed(2)} Mt`;
      case 'red': return `${M.monthOf(y)} · ${M.latest(M.RED, y)}`;
      case 'sun': return `${yr(y)} · nascimentos ${M.point(M.BIRTHS, y)[1].toFixed(2)} milhões (${M.point(M.BIRTHS, y)[0]})
Califórnia ${M.popAt('CA', Math.max(y, 1950)).toFixed(1)} M · Flórida ${M.popAt('FL', Math.max(y, 1950)).toFixed(1)} M · Nova York ${M.popAt('NY', Math.max(y, 1950)).toFixed(1)} M`;
      case 'levit': return `${yr(y)} · domicílios com TV (jan. ${M.point(M.TV, y)[0]}): ${M.point(M.TV, y)[1].toFixed(1)}%
${M.latest(M.CULTURE, y, "a GI Bill e a FHA financiam novas casas")}`;
      case 'rights': return `${M.monthOf(y)} · ${M.latest(M.RIGHTS, y)}`;
      case 'cuba': return `${Math.floor(M.frac(y) * 365 - 273 + 1)} de out. de 1962 · ${y < M.CRISIS.found ? "as fotografias do U-2 são estudadas" : y < M.CRISIS.speech ? "os assessores de Kennedy debatem em segredo" : y < M.CRISIS.quarantine ? "Kennedy anuncia a quarentena" : y < M.CRISIS.deal ? "a quarentena se mantém; os navios dão meia-volta" : "Khrushchev concorda em retirar os mísseis"}
ogivas, 1960: EUA ${k(M.interp(M.WARHEADS.us, 1960))} · URSS ${k(M.interp(M.WARHEADS.su, 1960))}`;
      case 'viet': return `${M.monthOf(y)} · ${M.latest(M.VIET_STEPS, y)}
tropas dos EUA no Vietnã: cerca de ${k(Math.round(M.troopsAt(y)) * 1000)}`;
      case 'great': return `${yr(y)} · na pobreza (${M.point(M.POVERTY, y)[0]}): ${M.point(M.POVERTY, y)[1].toFixed(1)}% dos americanos; 65 anos ou mais (${M.point(M.POVERTY_OLD, y)[0]}): ${M.point(M.POVERTY_OLD, y)[1].toFixed(1)}%
Leis da Grande Sociedade até agora: ${M.lawsBy(y)}`;
      case 'vote': return `${M.monthOf(y)} · ${M.latest(M.STRUGGLE, y)}
Mississippi, adultos não brancos registrados: ${M.REG.MS[0]}% antes da Lei, ${M.REG.MS[1]}% depois (1967)`;
      case 'expand': return `${yr(y)} · ${M.LANES.flatMap(l => l.marks).filter(m => m[0] <= y).sort((a, b) => a[0] - b[0]).pop()?.[1] ?? "os movimentos começam"}`;
      case 'youth': return `${M.monthOf(y)} · ${M.latest(M.YOUTH, y)}
Gallup, ${M.monthOf(M.point(M.MISTAKE, y)[0])}: ${M.point(M.MISTAKE, y)[1]}% dizem que foi um erro`;
      case 'env': return `${yr(y)} · ${M.latest(M.ENV, y)}${y >= 1970 ? `
petróleo, média de ${M.point(M.OIL, y)[0]}: US$ ${M.point(M.OIL, y)[1].toFixed(2)} o barril` : ''}`;
      case 'era': return `${yr(y)} · ${M.latest(M.SOCIETY, y)}
ERA: ${M.eraCount(y)} de ${M.ERA.need} estados · confiança no governo ${M.point(M.TRUST, y)[1]}% (${M.point(M.TRUST, y)[0]})`;
      case 'synth': return `${yr(y)} · ${NOW.pres}`;
      default: return '';
    }
  },
});
