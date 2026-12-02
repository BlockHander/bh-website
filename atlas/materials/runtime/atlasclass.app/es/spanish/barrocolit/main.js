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
      case 'map': { const p = M.mapU(M.U(s, 'map')), k = upto(p.works * M.WORKS.length, M.WORKS.length); return `${M.SPAN[0]}–${M.SPAN[1]}: el Barroco
${k ? `${M.WORKS[k - 1].y}: ${M.WORKS[k - 1].who}` : "España y la Nueva España"}`; }
      case 'sonnets': return M.sonnetsU(M.U(s, 'sonnets')).end > 0.5 ? "Garcilaso: el ciclo de la naturaleza\nGóngora: “en nada”" : "dos sonetos, ABBA ABBA\nel mismo carpe diem";
      case 'gongora': { const p = M.gongoraU(M.U(s, 'gongora')), k = upto(p.fall, M.NADA.length); return k ? `gradación: en ${M.NADA[k - 1]}
${k} de ${M.NADA.length}` : `${upto(p.pairs, M.PAIRS.length)} de ${M.PAIRS.length} competencias ganadas
mientras … mientras …`; }
      case 'quevedo': { const p = M.quevedoU(M.U(s, 'quevedo')), k = upto(p.walk + 0.3, M.STATIONS.length); return p.death > 0.5 ? "“que no fuese recuerdo\nde la muerte”" : `${k ? M.STATIONS[k - 1].where : '…'}
${k} de ${M.STATIONS.length} lugares`; }
      case 'sorjuana': { const p = M.sorU(M.U(s, 'sorjuana')); return p.back > 0.5 ? "la culpa devuelta\n“o el que paga por pecar?”" : p.tip > 0.5 ? "de cualquier manera se le culpa\n“ingrata” o “liviana”" : `octosílabo: ${upto(p.count, M.LINE1_SYL.length)} de ${M.LINE1_SYL.length}
7 sonidos + 1 (aguda)`; }
      case 'books': { const p = M.booksU(M.U(s, 'books')); return p.mad > 0.5 ? "don Quijote de la Mancha\ncaballero andante por decreto propio" : `libros leídos: ${upto(p.read, M.BOOKS)}
“del poco dormir y del mucho leer”`; }
      case 'molinos': return M.molinosU(M.U(s, 'molinos')).excuse > 0.5 ? "la excusa: el encantador Frestón\nla realidad doblada para encajar con el libro" : "don Quijote: gigantes\nSancho: molinos";
      case 'marcos': { const k = upto(M.marcosU(M.U(s, 'marcos')).open, M.FRAMES.length - 1); return `marcos entre tú y la historia: ${k}
${k ? M.FRAMES[k].who : "el lector"}`; }
      case 'muerte': return M.muerteU(M.U(s, 'muerte')).fade > 0.5 ? "“yo fui loco, y ya soy cuerdo”\nAlonso Quijano el Bueno" : "don Quijote de la Mancha\nen su lecho de muerte";
      case 'burlador': { const p = M.burladorU(M.U(s, 'burlador')), k = upto(p.burlas, M.BURLAS.length); return p.sink > 0.5 ? "“quien tal hace, que tal pague”\njusticia divina" : p.dinner > 0.5 ? "cena con el convidado de piedra\n“¡qué largo me lo fiáis!”" : `burlas: ${k} de ${M.BURLAS.length}
${k ? `${M.BURLAS[k - 1].where}: ${M.BURLAS[k - 1].whom}` : "Don Juan Tenorio"}`; }
      case 'ensayo': { const p = M.ensayoU(M.U(s, 'ensayo')); return p.thesis > 0.5 ? "característica + contexto + recursos\n→ una tesis (contenido 5 de 5)" : `${upto(p.go, M.ESSAY.length)} de ${M.ESSAY.length} reunidos del texto`; }
    }
    return '';
  },
});
