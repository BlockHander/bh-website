// Chapter 8: Escritores contemporáneos de Estados Unidos y España, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': return M.mapU(M.U(s, 'map')).stream > 0.5 ? "प्रवासी धारा\nदक्षिण टेक्सस → मध्यपश्चिम" : "Nuevo México · Texas · Madrid\n1964–1982";
      case 'caballo': return `Ulibarrí, ${M.WORKS[0].y}\n${M.cabPhase(M.U(s, 'caballo'))}`;
      case 'tierra': { const p = M.tierraU(M.U(s, 'tierra')); return p.morning > 0.5 ? "अगली सुबह\nकाम पर वापस" : p.fear > 0.3 ? "अभिशाप\nऔर ज़मीन टिकी रहती है" : p.brother > 0.5 ? "छोटा भाई भी" : p.fall > 0.5 ? "पिता, धूप से बीमार" : "खेत, गर्मी में"; }
      case 'nochebuena': { const p = M.nbU(M.U(s, 'nochebuena')); return p.back > 0.5 ? "फिर घर पर\nउपहारों के बिना" : p.stop > 0.5 ? "दरवाज़े पर रोक दिया गया" : p.walk > 0.9 ? "भंडार" : "क्रिसमस की पूर्व-संध्या\nडोन्या मारिया शहर जाती है"; }
      case 'montero': { const p = M.monteroU(M.U(s, 'montero')); return `सुबह ${M.hm(p.min)}
बत्ती: ${p.green ? 'green' : 'red'}`; }
      case 'contexts': return `${Math.floor(M.tlYear(M.U(s, 'contexts')))}
चिकानो आंदोलन · Transición`;
      case 'skill': return "Q1 + Q2: 15% · Q3 + Q4: 35%\nविषयवस्तु + भाषा";
    }
    return '';
  },
});
