// Chapter 3: materials and processes, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'four': return "गढ़ना जोड़ता है · तराशना हटाता है\nढालना बदल देता है · निर्माण जोड़ता है";
      case 'add': return `गढ़ना: ${M.ADD.n} में से ${M.addCount(M.U(s, 'add'))} लौंदियाँ दबाई गईं`;
      case 'carve': { const n = M.carvedNow(M.U(s, 'carve')); return `तराशना: ${M.BLOCK_N} में से ${n} घन हटाए गए (${M.pc(n / M.BLOCK_N)})
रूप के पास ${M.KEPT} बचा`; }
      case 'cast': return M.castStep(M.U(s, 'cast'));
      case 'joints': return M.jointW(M.U(s, 'joints')) > 0.5 ? "जुड़े: खाँचा, जीभ, ओवरलैप, पिन, गोंद, वेल्ड" : 'apart';
      case 'armature': return M.armStep(M.U(s, 'armature'));
      case 'coil': return `कुंडली ${M.COIL.n} में से ${M.coilCount(M.U(s, 'coil'))}`;
      case 'fire': return `${M.FIRE_STAGES[M.fireStage(M.U(s, 'fire'))].name}
बनने पर ${M.POT.h} → पकने पर ${M.POT_FIRED.toFixed(1)} (${M.pc(M.SHRINK)}, सामान्य)`;
      case 'fiber': return `बाने की पंक्ति ${M.WEAVE.rows} में से ${Math.min(M.rowsNow(M.U(s, 'fiber')) + 1, M.WEAVE.rows)} · ${M.WEAVE.warp} ताने के धागे`;
      case 'found': return M.foundW(M.U(s, 'found')) > 0.9 ? `${M.FOUND.length} मिली हुई वस्तुएँ, जुड़ी हुई` : `${M.FOUND.length} मिली हुई वस्तुएँ`;
      case 'print': return `परत ${M.LAYERS} में से ${M.printLayer(M.U(s, 'print'))}
${M.PRINT.layer} mm की परतें, ${M.PRINT.h} mm ऊँचा`;
      case 'attr': return `निहित: वही · व्याख्यायित: ${M.attrW(M.U(s, 'attr')) > 0.5 ? "एक मूर्ति" : 'lumber'}`;
      case 'synth': return M.SYN[M.synStage(M.U(s, 'synth'))].name.toLowerCase();
    }
    return '';
  },
});
