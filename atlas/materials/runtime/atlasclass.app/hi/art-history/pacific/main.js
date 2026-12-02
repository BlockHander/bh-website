// Unit 9 of AP Art History: the Pacific, 700–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${M.fmtYear(M.mapYear(u))}
योजनाबद्ध नक़्शा`;
      case 'cape': return `पंक्तियाँ बँधीं: ${M.CAPE.rows} में से ${Math.floor(M.capeFill(u) * M.CAPE.rows)}
ओलोना जाल, ʻiʻiwi और ʻōʻō के पंख`;
      case 'deity': return `लकड़ी
आकृतियाँ ${M.DEITY.cmMin}–${M.DEITY.cmMax} cm ऊँची`;
      case 'hiapo': return M.paintU(u) > 0.01 ? "हाथ से चित्रण" : `पीटना: ${Math.round(100 * M.beatU(u))}%`;
      case 'staff': return `लपेटा गया: ${Math.round(100 * M.wrapU(u))}%
जॉन विलियम्स ने देखा, ${M.STAFF.year}`;
      case 'buk': return `कछुए का खोल, लगभग ${M.BUK.inch} in ऊँचा
मबुयाग द्वीप`;
      case 'nene': return `${M.NENE.painted} में चित्रित
नेने की मृत्यु के ${M.NENE.painted - M.NENE.died} वर्ष बाद`;
      case 'chart': return "लहरें द्वीपों के चारों ओर मुड़ती हैं\nयाद की गईं, साथ नहीं ले जाई गईं";
      case 'fiji': return `${M.FIJI.day}
बिछाई गई चटाइयाँ: 5 में से ${Math.round(5 * M.layU(u))}`;
      case 'madol': return `${M.MADOL.courses} में से परत ${Math.min(Math.ceil(M.buildU(u) * M.MADOL.courses), M.MADOL.courses)}
दीवारें लगभग ${M.MADOL.wallM} m तक`;
      case 'moai': return `${M.MOAI.crew} लोग, ${M.MOAI.min} मिनट में ${M.MOAI.m} m
${M.MOAI.replicaT} टन की प्रतिकृति (2013)`;
      case 'malagan': return M.malStage(u);
    }
    return '';
  },
});
