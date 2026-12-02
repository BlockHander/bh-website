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
      case 'land': return "boleh diperbaharui: air, tanah, ikan, matahari, angin\ntidak boleh diperbaharui: arang batu, minyak, gas, bijih logam";
      case 'hazards': { const m = M.magAt(c); return `magnitud ${m}: gegaran ${k(M.AMP_STEP ** (m - 6))}× magnitud 6
dan ${k(M.energyRatio(6, m))}× tenaga`; }
      case 'energy': return `g CO₂e per kWh: ${M.LIFE.map(l => `${l.name.split(' ')[0].toLowerCase()} ${l.g}`).join('  ')}`.replace(/(hydropower)/, '\n$1');
      case 'sustain': { const y = M.fishY(c); return `tahun ${Math.floor(y)}
tangkapan ${M.FISH.low}: ${k(M.at(M.LOW, y))}   tangkapan ${M.FISH.high}: ${k(M.at(M.HIGH, y))} ribu t`; }
      case 'ozone': { const t = M.ozT(c); return `${Math.floor(t)}${t >= M.MONTREAL ? ": CFC dihapuskan secara berperingkat" : ''}
klorin ${M.chlorine(t) > M.CHL_1980 ? 'above' : "pada atau di bawah"} paras 1980`; }
    }
    return '';
  },
});
