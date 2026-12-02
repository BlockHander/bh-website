// Chapter 8: Earth and human activity, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const k = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still: the magnitude 8 swinging off the chart, the bars grown, the fishery years in
  state: (clock, reduced) => ({ c: reduced ? 11.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'land': return "renovables: agua, suelo, peces, Sol, viento\nno renovables: carbón, petróleo, gas, menas metálicas";
      case 'hazards': { const m = M.magAt(c); return `magnitud ${m}: ${k(M.AMP_STEP ** (m - 6))}× la sacudida de la magnitud 6
y ${k(M.energyRatio(6, m))}× la energía`; }
      case 'energy': return `g CO₂e per kWh: ${M.LIFE.map(l => `${l.name.split(' ')[0].toLowerCase()} ${l.g}`).join('  ')}`.replace(/(hydropower)/, '\n$1');
      case 'sustain': { const y = M.fishY(c); return `año ${Math.floor(y)}
captura ${M.FISH.low}: ${k(M.at(M.LOW, y))}   captura ${M.FISH.high}: ${k(M.at(M.HIGH, y))} mil t`; }
      case 'ozone': { const t = M.ozT(c); return `${Math.floor(t)}${t >= M.MONTREAL ? ": los CFC se eliminan gradualmente" : ''}
cloro ${M.chlorine(t) > M.CHL_1980 ? 'above' : "en o por debajo de"} su nivel de 1980`; }
    }
    return '';
  },
});
