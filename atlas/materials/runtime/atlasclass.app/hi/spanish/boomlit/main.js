// Chapter 7: El Boom latinoamericano, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'boom': { const w = M.WORKS[M.boomK(M.U(s, 'boom'))]; return `${w.author}, “${w.title}”\n${w.book}, ${w.year} · ${w.country}`; }
      case 'borges': { const k = Math.min(Math.floor(M.borgesU(M.U(s, 'borges')).go), M.TASTES.length); return `${M.TASTES.length} में से ${k} पसंदें अब Borges की हैं
युक्ति: desdoblamiento`; }
      case 'sur': { const p = M.surU(M.U(s, 'sur')); return p.dream > 0.5 ? "या: अस्पताल में एक सपना\nअस्पष्ट अंत" : `दालमान: ${M.SUR.stops[Math.min(Math.floor(p.walk * M.SUR.stops.length), M.SUR.stops.length - 1)]}
civilización → barbarie`; }
      case 'perros': return M.perrosU(M.U(s, 'perros')).bark > 0.5 ? "तोनाया: कुत्ते भौंकते हैं\nइग्नासियो अब जवाब नहीं देता" : "रात की सड़क\n“¿No oyes ladrar los perros?”";
      case 'chac': { const p = M.chacU(M.U(s, 'chac')); return `पानी ${Math.round(100 * p.water)}% · ${p.flesh > 0.5 ? 'flesh' : 'stone'}
अतीत वर्तमान में लौट आता है`; }
      case 'noche': { const p = M.nocheU(M.U(s, 'noche')); return p.swap > 0.5 ? "पलटाव: जंगल ही असली है\nशहर तो सपना था" : `कड़ी ${p.ep + 1} में से ${M.EPISODES.length}: ${M.EPISODES[p.ep]}
${M.PLANE[p.ep] ? "शहर" : "जंगल"}`; }
      case 'siesta': return `दोपहर की झपकी के समय क़स्बा
देखने वाले: ${Math.floor(M.siestaU(M.U(s, 'siesta')).gaze * (M.WINDOWS + 6))}`;
      case 'ahogado': return `${M.HOUSES} में से ${Math.round(M.HOUSES * M.ahogadoU(M.U(s, 'ahogado')).paint)} घर दोबारा रंगे गए
hipérbole · realismo mágico`;
      case 'palabras': return M.palabrasU(M.U(s, 'palabras')).two > 0.3 ? "दो गुप्त शब्द, केवल उसके लिए\nपाठक उन्हें कभी नहीं सुनता" : "भीड़ के लिए एक भाषण\nसार्वजनिक शब्द, सार्वजनिक सत्ता";
      case 'compara': return `Q4: दो पाठ, एक विषय
विषयवस्तु 1–5 · भाषा 1–5`;
    }
    return '';
  },
});
