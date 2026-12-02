// Chapter 5: figurative language, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['sim'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'meta': { const m = page.look.sim ? M.META.burns : M.META.s18; return `मुख्य विषय: ${m.main} · तुलना का विषय: ${m.comp}
${m.traits.filter(t => t[1]).length} गुण आगे जाते हैं, ${m.traits.filter(t => !t[1]).length} पीछे रह जाते हैं`; }
      case 'lit': return M.litU(M.U(s, 'lit')).swing < 0.5 ? `पाठ-व्याख्या: ${M.LIT.literal}` : `पाठ-व्याख्या: ${M.LIT.figurative}`;
      case 'conn': return `“${M.CONN.word}”: ${M.CONN.rings.length} में से ${M.connU(M.U(s, 'conn')).filter(w => w > 0.4).length} व्यंजनाएँ दिखाई गईं`;
      case 'fork': return M.forkStep(M.U(s, 'fork'));
      case 'echo': { const p = M.echoU(M.U(s, 'echo')); return `“every”: ${M.N_EVERY} में से ${Math.min(p.every, M.N_EVERY)}
m- वाले शब्द: ${M.N_M} में से ${Math.min(p.m, M.N_M)}`; }
      case 'senses': return M.SENSES.map(k => `${k} ${M.senseN(k)}`).join(' · ') + `
${M.SENSE_LINES.length} पंक्तियों में से`;
      case 'pattern': return `समृद्धि के बिंब: ${M.FULL.length} में से ${Math.min(Math.floor(M.patternU(M.U(s, 'pattern'))), M.FULL.length)}`;
      case 'ctx': return `“${M.CTX.comp}”: संदर्भ आगे जाने देता है
${M.CTX.traits.filter(t => t[1]).map(t => t[0]).join('; ')}`;
      case 'scale': { const w = M.scaleW(M.U(s, 'scale')); return `अतिशयोक्ति ${(1 + (M.SCALE.up - 1) * w).toFixed(1)}× · न्यूनोक्ति ${(1 + (M.SCALE.down - 1) * w).toFixed(2)}×
सादे तथ्य का`; }
      case 'pers': return M.U(s, 'pers') < 0.5 ? "मानवीकरण: मानवीय गुण → मृत्यु" : "उलटा: गैर-मानवीय गुण → स्क्रूज";
      case 'chain': return M.chainStep(M.U(s, 'chain'));
      case 'allu': { const u = M.U(s, 'allu'); const a = M.ALLU[u < 0.46 ? 0 : 1]; return `“${a.words}” → ${M.SOURCES[a.src]}\n${a.brings.join(', ')}`; }
      case 'sym': { const u = M.U(s, 'sym'), k = M.symN(u); return `अध्याय ${Math.floor(M.symCh(u))} / ${M.CHAPTERS}
${k ? `A: ${M.LETTER.slice(0, k).map(l => l.means).join(', ')}` : "A"}`; }
      case 'motif': { const u = M.U(s, 'motif'); return `अनुच्छेद ${M.YGB_PARAS.length} में से ${Math.round(M.motifP(u)) + 1}
फ़ीते: ${M.RIBBONS.length} में से ${M.motifN(u)}`; }
      case 's73': return M.S73_IMG.map(c => c.comp.split(':')[0]).join(' → ') + " → me";
    }
    return '';
  },
});
