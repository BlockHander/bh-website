// Chapter 2: skin, bones and joints, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'longbone': { const b = M.BONE[M.cycle(s, 'longbone', M.BONE.length).k]; return `${b.name}\n${b.does}`; }
      case 'skin': { const l = M.LAYERS[M.cycle(s, 'skin', 3).k]; return `${l.name}\n${l.is}`; }
      case 'burns': { const u = M.U(s, 'burns'), n = u > 0.92 ? 0 : Math.min(Math.floor(M.smooth(0.05, 0.75, u) * M.CASE.length + 1e-9), M.CASE.length); return `जला हुआ: शरीर की सतह का ${M.casePc(n)}%
नौ का नियम (काल्पनिक रोगी)`; }
      case 'osteon': return "ऑस्टियॉन: केंद्रीय नलिका के चारों ओर पटलिकाएँ\nअस्थि-कोशिकाएँ सूक्ष्मनलिकाओं से जुड़ी";
      case 'remodel': return `${M.remStep(M.U(s, 'remodel'))}
रक्त में कम कैल्शियम → PTH → अधिक अवशोषण (रिसॉर्प्शन)`;
      case 'skeleton': return `${M.cycle(s, 'skeleton', 2).k ? `appendicular: ${M.BONES.appendicular}` : `axial: ${M.BONES.axial}`} अस्थियाँ
वयस्क कंकाल की ${M.BONES.total} में से`;
      case 'joints': return `नमन ${Math.round(M.flexAt(M.U(s, 'joints')))}°
सायनोवियल कब्ज़ा जोड़`;
    }
    return '';
  },
});
