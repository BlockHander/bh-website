// Chapter 9: kidneys and fluid balance, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'organs': { const o = M.ORGANS[M.cycle(s, 'organs', M.ORGANS.length).k]; return `${o.name}\n${o.does}`; }
      case 'nephron': { const p = M.PARTS[M.cycle(s, 'nephron', M.PARTS.length).k]; return `${p.name}\n${p.does}`; }
      case 'filter': return `GFR ${M.GFR.men} mL/min × ${M.MIN_DAY} min ≈ ${M.FILT_L} L/दिन
जल और छोटे विलेय गुज़रते हैं; कोशिकाएँ और प्रोटीन रुके रहते हैं`;
      case 'reabs': return `लगभग ${M.REABS}% पुनःअवशोषित
${M.FILT_L} L निस्यंद → प्रतिदिन लगभग ${M.URINE[0]}–${M.URINE[1]} L मूत्र`;
      case 'adh': return M.adhAt(M.U(s, 'adh')) > 0.5 ? "ADH अधिक: एक्वापोरिन अंदर\nथोड़ा, सांद्र मूत्र" : "ADH कम: कम एक्वापोरिन\nभरपूर तनु मूत्र";
      case 'raas': { const r = M.RAAS[M.cycle(s, 'raas', M.RAAS.length).k]; return `${r.name}\n${r.say}`; }
      case 'ph': { const r = M.ratioAt(M.U(s, 'ph')); return `HCO₃⁻ : H₂CO₃ = ${r.toFixed(0)} : 1, pH ${M.phOf(r).toFixed(2)}
${M.phSay(M.U(s, 'ph'))}`; }
    }
    return '';
  },
});
