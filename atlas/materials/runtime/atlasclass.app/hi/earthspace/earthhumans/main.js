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
      case 'land': return "नवीकरणीय: जल, मृदा, मछली, सूर्य, पवन\nअनवीकरणीय: कोयला, तेल, गैस, धातु अयस्क";
      case 'hazards': { const m = M.magAt(c); return `तीव्रता ${m}: तीव्रता 6 के कंपन का ${k(M.AMP_STEP ** (m - 6))}×
और ऊर्जा का ${k(M.energyRatio(6, m))}×`; }
      case 'energy': return `g CO₂e per kWh: ${M.LIFE.map(l => `${l.name.split(' ')[0].toLowerCase()} ${l.g}`).join('  ')}`.replace(/(hydropower)/, '\n$1');
      case 'sustain': { const y = M.fishY(c); return `वर्ष ${Math.floor(y)}
पकड़ ${M.FISH.low}: ${k(M.at(M.LOW, y))}   पकड़ ${M.FISH.high}: ${k(M.at(M.HIGH, y))} हज़ार t`; }
      case 'ozone': { const t = M.ozT(c); return `${Math.floor(t)}${t >= M.MONTREAL ? ": CFC चरणबद्ध रूप से बंद हो रहे हैं" : ''}
क्लोरीन 1980 के स्तर का ${M.chlorine(t) > M.CHL_1980 ? 'above' : "के बराबर या नीचे"}`; }
    }
    return '';
  },
});
