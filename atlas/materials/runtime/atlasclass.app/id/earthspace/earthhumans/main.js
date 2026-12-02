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
      case 'land': return "terbarukan: air, tanah, ikan, Matahari, angin\ntak terbarukan: batu bara, minyak, gas, bijih logam";
      case 'hazards': { const m = M.magAt(c); return `magnitudo ${m}: guncangan ${k(M.AMP_STEP ** (m - 6))}× magnitudo 6
dan energi ${k(M.energyRatio(6, m))}×`; }
      case 'energy': return `g CO₂e per kWh: ${M.LIFE.map(l => `${l.name.split(' ')[0].toLowerCase()} ${l.g}`).join('  ')}`.replace(/(hydropower)/, '\n$1');
      case 'sustain': { const y = M.fishY(c); return `tahun ${Math.floor(y)}
tangkapan ${M.FISH.low}: ${k(M.at(M.LOW, y))}   tangkapan ${M.FISH.high}: ${k(M.at(M.HIGH, y))} ribu t`; }
      case 'ozone': { const t = M.ozT(c); return `${Math.floor(t)}${t >= M.MONTREAL ? ": CFC dihentikan bertahap" : ''}
klorin ${M.chlorine(t) > M.CHL_1980 ? 'above' : "pada atau di bawah"} kadar 1980-nya`; }
    }
    return '';
  },
});
