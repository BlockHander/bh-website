// Chapter 3: El siglo XVII, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const upto = (x, n) => Math.min(Math.floor(x), n);

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const p = M.mapU(M.U(s, 'map')), k = upto(p.works * M.WORKS.length, M.WORKS.length); return `${M.SPAN[0]}–${M.SPAN[1]}: the Baroque\n${k ? `${M.WORKS[k - 1].y}: ${M.WORKS[k - 1].who}` : 'Spain and New Spain'}`; }
      case 'sonnets': return M.sonnetsU(M.U(s, 'sonnets')).end > 0.5 ? 'Garcilaso: the cycle of nature\nGóngora: “en nada”' : 'two sonnets, ABBA ABBA\nthe same carpe diem';
      case 'gongora': { const p = M.gongoraU(M.U(s, 'gongora')), k = upto(p.fall, M.NADA.length); return k ? `gradación: en ${M.NADA[k - 1]}\n${k} of ${M.NADA.length}` : `${upto(p.pairs, M.PAIRS.length)} of ${M.PAIRS.length} contests won\nmientras … mientras …`; }
      case 'quevedo': { const p = M.quevedoU(M.U(s, 'quevedo')), k = upto(p.walk + 0.3, M.STATIONS.length); return p.death > 0.5 ? '“que no fuese recuerdo\nde la muerte”' : `${k ? M.STATIONS[k - 1].where : '…'}\n${k} of ${M.STATIONS.length} places`; }
      case 'sorjuana': { const p = M.sorU(M.U(s, 'sorjuana')); return p.back > 0.5 ? 'the blame turned back\n“o el que paga por pecar?”' : p.tip > 0.5 ? 'either way she is blamed\n“ingrata” or “liviana”' : `octosílabo: ${upto(p.count, M.LINE1_SYL.length)} of ${M.LINE1_SYL.length}\n7 sounds + 1 (aguda)`; }
      case 'books': { const p = M.booksU(M.U(s, 'books')); return p.mad > 0.5 ? 'don Quijote de la Mancha\nknight-errant by his own decree' : `books read: ${upto(p.read, M.BOOKS)}\n“del poco dormir y del mucho leer”`; }
      case 'molinos': return M.molinosU(M.U(s, 'molinos')).excuse > 0.5 ? 'the excuse: the enchanter Frestón\nreality bent to fit the book' : 'don Quijote: giants\nSancho: windmills';
      case 'marcos': { const k = upto(M.marcosU(M.U(s, 'marcos')).open, M.FRAMES.length - 1); return `frames between you and the story: ${k}\n${k ? M.FRAMES[k].who : 'el lector'}`; }
      case 'muerte': return M.muerteU(M.U(s, 'muerte')).fade > 0.5 ? '“yo fui loco, y ya soy cuerdo”\nAlonso Quijano el Bueno' : 'don Quijote de la Mancha\non his deathbed';
      case 'burlador': { const p = M.burladorU(M.U(s, 'burlador')), k = upto(p.burlas, M.BURLAS.length); return p.sink > 0.5 ? '“quien tal hace, que tal pague”\ndivine justice' : p.dinner > 0.5 ? 'dinner with the stone guest\n“¡qué largo me lo fiáis!”' : `burlas: ${k} of ${M.BURLAS.length}\n${k ? `${M.BURLAS[k - 1].where}: ${M.BURLAS[k - 1].whom}` : 'Don Juan Tenorio'}`; }
      case 'ensayo': { const p = M.ensayoU(M.U(s, 'ensayo')); return p.thesis > 0.5 ? 'characteristic + context + devices\n→ a thesis (content 5 of 5)' : `${upto(p.go, M.ESSAY.length)} of ${M.ESSAY.length} gathered from the text`; }
    }
    return '';
  },
});
