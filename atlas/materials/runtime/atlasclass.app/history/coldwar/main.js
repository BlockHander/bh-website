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
      case 'world': return `${yr(y)} · ${M.latest(M.HOT.map(h => [h[0], h[1]]), y, 'the wartime alliance breaks up')}`;
      case 'europe': return `${M.monthOf(y)} · Korea: ${M.latest(M.KOREA_STEPS, y)} (UN side holds ${Math.round(100 * NOW.unShare)}%)\nEurope: ${M.latest(M.EUROPE_STEPS, y)} · Marshall aid $${(M.MARSHALL_TOTAL / 1000 * M.marshallSpent(y)).toFixed(1)} bn · airlift ${M.airTons(y).toFixed(2)} Mt`;
      case 'red': return `${M.monthOf(y)} · ${M.latest(M.RED, y)}`;
      case 'sun': return `${yr(y)} · births ${M.point(M.BIRTHS, y)[1].toFixed(2)} million (${M.point(M.BIRTHS, y)[0]})\nCalifornia ${M.popAt('CA', Math.max(y, 1950)).toFixed(1)} M · Florida ${M.popAt('FL', Math.max(y, 1950)).toFixed(1)} M · New York ${M.popAt('NY', Math.max(y, 1950)).toFixed(1)} M`;
      case 'levit': return `${yr(y)} · homes with a TV (Jan ${M.point(M.TV, y)[0]}): ${M.point(M.TV, y)[1].toFixed(1)}%\n${M.latest(M.CULTURE, y, 'the GI Bill and the FHA finance new houses')}`;
      case 'rights': return `${M.monthOf(y)} · ${M.latest(M.RIGHTS, y)}`;
      case 'cuba': return `Oct ${Math.floor(M.frac(y) * 365 - 273 + 1)}, 1962 · ${y < M.CRISIS.found ? 'U-2 photographs are studied' : y < M.CRISIS.speech ? 'Kennedy’s advisers debate in secret' : y < M.CRISIS.quarantine ? 'Kennedy announces the quarantine' : y < M.CRISIS.deal ? 'the quarantine holds; ships turn back' : 'Khrushchev agrees to remove the missiles'}\nwarheads, 1960: US ${k(M.interp(M.WARHEADS.us, 1960))} · USSR ${k(M.interp(M.WARHEADS.su, 1960))}`;
      case 'viet': return `${M.monthOf(y)} · ${M.latest(M.VIET_STEPS, y)}\nUS troops in Vietnam: about ${k(Math.round(M.troopsAt(y)) * 1000)}`;
      case 'great': return `${yr(y)} · in poverty (${M.point(M.POVERTY, y)[0]}): ${M.point(M.POVERTY, y)[1].toFixed(1)}% of Americans; 65 and over (${M.point(M.POVERTY_OLD, y)[0]}): ${M.point(M.POVERTY_OLD, y)[1].toFixed(1)}%\nGreat Society laws so far: ${M.lawsBy(y)}`;
      case 'vote': return `${M.monthOf(y)} · ${M.latest(M.STRUGGLE, y)}\nMississippi, nonwhite adults registered: ${M.REG.MS[0]}% before the Act, ${M.REG.MS[1]}% after (1967)`;
      case 'expand': return `${yr(y)} · ${M.LANES.flatMap(l => l.marks).filter(m => m[0] <= y).sort((a, b) => a[0] - b[0]).pop()?.[1] ?? 'the movements begin'}`;
      case 'youth': return `${M.monthOf(y)} · ${M.latest(M.YOUTH, y)}\nGallup, ${M.monthOf(M.point(M.MISTAKE, y)[0])}: ${M.point(M.MISTAKE, y)[1]}% call it a mistake`;
      case 'env': return `${yr(y)} · ${M.latest(M.ENV, y)}${y >= 1970 ? `\noil, ${M.point(M.OIL, y)[0]} average: $${M.point(M.OIL, y)[1].toFixed(2)} a barrel` : ''}`;
      case 'era': return `${yr(y)} · ${M.latest(M.SOCIETY, y)}\nERA: ${M.eraCount(y)} of ${M.ERA.need} states · trust in government ${M.point(M.TRUST, y)[1]}% (${M.point(M.TRUST, y)[0]})`;
      case 'synth': return `${yr(y)} · ${NOW.pres}`;
      default: return '';
    }
  },
});
