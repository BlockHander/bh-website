// Chapter 6: energy resources and consumption, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'stock': return `कोयले की परत: ${M.STOCK.blocks} में से ${M.blocksLeft(c)} खंड शेष
वृक्ष-खंड: ${M.STOCK.trees} में से ${M.treesStanding(c)} पेड़ उगे · सूर्य का प्रकाश अक्षुण्ण`;
      case 'use': { const w = M.yearW(c), y = w < 0.5 ? 0 : 1; return `${M.YEARS[y]}, GJ प्रति व्यक्ति
${M.PERCAP.map(p => `${p.name.replace('United States', 'US')} ${Math.round(M.GJ(y ? p.y1 : p.y0))}`).join(' · ')}`; }
      case 'coal': { const r = M.RANKS[Math.min(Math.floor(M.U(c, 'coal') * M.RANKS.length), M.RANKS.length - 1)]; return `${r.name.toLowerCase()}\n${r.c ? `कार्बन ${r.c[0]}–${r.c[1]}%` : r.note}`; }
      case 'trap': return `प्रमाणित तेल भंडार, 2020 के अंत में
मध्य पूर्व विश्व का ${F(M.MIDEAST_OIL)}%`;
      case 'frack': { const p = M.frackPhase(c); return `${p.gas > 0.5 ? "कुएँ में ऊपर बहती गैस" : p.pump > 0.5 ? "उच्च दाब पर नीचे पंप किया गया तरल" : "कुआँ निष्क्रिय"}
तरल ${M.FLUID.water}% जल · ${M.FLUID.sand}% रेत · ${M.FLUID.chem}% रसायन`; }
      case 'nuke': { const t = M.decayT(c); return `${F(t, 0)} वर्ष बाद सीज़ियम-137
${F(100 * M.remaining(t))}% शेष (अर्ध-आयु ${M.HALF.cs137} वर्ष)`; }
      case 'bio': return `मक्का इथेनॉल: हर इकाई जीवाश्म ऊर्जा लगाने पर
${M.EROI} इकाई ऊर्जा प्राप्त`;
      case 'solar': { const e = M.sunElev(c); return `दोपहर का सूर्य क्षितिज से ${F(e)}° ऊपर
${e > M.SHADE_ELEV ? "खिड़की छज्जे से छाया में" : "सूर्य का प्रकाश फ़र्श तक पहुँचता है"}`; }
      case 'hydro': return `शीर्ष ${M.DAM.h} m · प्रवाह ${M.DAM.Q} m³/s · ${pc(M.DAM.eff)} दक्ष
शक्ति ≈ ${Math.round(M.DAM_MW)} MW`;
      case 'geo': return `जल नीचे, भाप ऊपर, पुनः अंतःक्षिप्त
आइसलैंड: बिजली का लगभग ${M.ICELAND.elec}%`;
      case 'cell': return `2H₂ + O₂ → 2H₂O
प्रति सेल लगभग ${M.CELL.volts} V`;
      case 'wind': { const v = M.windV(c); return `पवन ${F(v)} m/s
शक्ति ${M.TURB.P} MW में से ${F(M.power(v), 2)} MW`; }
      case 'save': { const T = M.thermo(c); return `थर्मोस्टैट ${F(T)} °C, बाहर ${M.HEAT.out} °C
ऊष्मा-हानि दिन की दर का ${pc((T - M.HEAT.out) / (M.HEAT.day - M.HEAT.out))}`; }
    }
    return '';
  },
});
