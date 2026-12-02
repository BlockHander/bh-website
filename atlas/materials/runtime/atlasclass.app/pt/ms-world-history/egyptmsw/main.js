// World History 6–7, chapter 3: ancient Egypt and Kush, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['unite', 'kush'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 14 : clock }),   // 14 s: the crops up, the pyramid half built, Egypt united, Kush's army in Egypt
  readout({ c }, page) {
    switch (page.scene) {
      case 'map':
        if (page.look.kush > 0.5) return `Kush conquista o Egito: cerca de ${M.bce(M.KUSH.piye)}
a 25.ª dinastia`;
        if (page.look.unite > 0.5) return M.united(c) > 0.5 ? `cerca de ${M.bce(M.UNITE)}
Alto e Baixo Egito unidos` : "Alto Egito e Baixo Egito\ndois reinos";
        return `o Nilo: cerca de ${M.k(M.NILE_KM)} km
correndo para o norte`;
      case 'nile': return M.season(c);
      case 'pyr': return page.lit === 'heart' ? "a pesagem do coração\ncoração contra pena" : `fileira ${Math.min(M.BUILD.courses, Math.floor(M.laid(c)) + 1)} de ${M.BUILD.courses} (desenhada)
a de verdade: cerca de ${M.KHUFU.h} m de altura`;
      case 'time': { const y = M.tlYear(c), K = M.kingdomAt(y); return `${M.bce(Math.round(y / 10) * 10)}\n${K ? K.name : "entre reinos"}`; }
      default: return '';
    }
  },
});
