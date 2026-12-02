// Chapter 6: water, rock and feedbacks, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still: the crack frozen and pushing, the ice half gone
  state: (clock, reduced) => ({ c: reduced ? 4.4 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'water': { const T = M.waterT(c); return `${F(T)} °C पर जल: ${M.rhoAt(T).toFixed(5)} g/cm³
बर्फ़: ${M.ICE} g/cm³, आयतन ${Math.round(100 * M.EXPAND)}% अधिक`; }
      case 'frost': { const u = M.frostU(c); return `जमने–पिघलने का चक्र ${M.FROST.cycles} में से ${Math.min(M.FROST.cycles, Math.floor(u * M.FROST.cycles) + 1)}
${M.phaseOf(u)}`; }
      case 'stream': return "तेज़ पानी: हर आकार को बहा ले जाता है\nधीमा होता पानी पहले बजरी, फिर रेत, गाद, मृत्तिका गिराता है";
      case 'cycle': return `महासागर पृथ्वी के जल का ${(100 * M.share(M.STORES[0].km3)).toFixed(1)}%   मीठा ${(100 * M.FRESH).toFixed(1)}%
एक अणु लगभग ${Math.round(M.AIR_DAYS)} दिन वायु में रहता है`;
      case 'feedback': { const f = M.iceFrac(c); return `बर्फ़ का आवरण ${Math.round(100 * f)}%
${M.SUN_EX} में से ${k(M.meanAbs(f))} W/m² अवशोषित`; }
    }
    return '';
  },
});
