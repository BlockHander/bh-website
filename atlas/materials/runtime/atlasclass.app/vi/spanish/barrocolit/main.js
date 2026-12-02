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
      case 'map': { const p = M.mapU(M.U(s, 'map')), k = upto(p.works * M.WORKS.length, M.WORKS.length); return `${M.SPAN[0]}–${M.SPAN[1]}: thời Baroque
${k ? `${M.WORKS[k - 1].y}: ${M.WORKS[k - 1].who}` : "Tây Ban Nha và Tân Tây Ban Nha"}`; }
      case 'sonnets': return M.sonnetsU(M.U(s, 'sonnets')).end > 0.5 ? "Garcilaso: vòng tuần hoàn của tự nhiên\nGóngora: “en nada”" : "hai bài sonnet, ABBA ABBA\ncùng một carpe diem";
      case 'gongora': { const p = M.gongoraU(M.U(s, 'gongora')), k = upto(p.fall, M.NADA.length); return k ? `gradación: en ${M.NADA[k - 1]}
${k} trên ${M.NADA.length}` : `${upto(p.pairs, M.PAIRS.length)} trên ${M.PAIRS.length} cuộc thi thắng
mientras … mientras …`; }
      case 'quevedo': { const p = M.quevedoU(M.U(s, 'quevedo')), k = upto(p.walk + 0.3, M.STATIONS.length); return p.death > 0.5 ? "“que no fuese recuerdo\nde la muerte”" : `${k ? M.STATIONS[k - 1].where : '…'}
${k} trên ${M.STATIONS.length} nơi`; }
      case 'sorjuana': { const p = M.sorU(M.U(s, 'sorjuana')); return p.back > 0.5 ? "lỗi được lật ngược lại\n“o el que paga por pecar?”" : p.tip > 0.5 ? "dù thế nào nàng cũng bị trách\n“ingrata” hoặc “liviana”" : `octosílabo: ${upto(p.count, M.LINE1_SYL.length)} trên ${M.LINE1_SYL.length}
7 âm + 1 (aguda)`; }
      case 'books': { const p = M.booksU(M.U(s, 'books')); return p.mad > 0.5 ? "don Quijote de la Mancha\nhiệp sĩ giang hồ theo sắc lệnh của chính mình" : `sách đã đọc: ${upto(p.read, M.BOOKS)}
“del poco dormir y del mucho leer”`; }
      case 'molinos': return M.molinosU(M.U(s, 'molinos')).excuse > 0.5 ? "lý do bào chữa: phù thủy Frestón\nthực tại bị uốn cho khớp với cuốn sách" : "don Quijote: những gã khổng lồ\nSancho: những cối xay gió";
      case 'marcos': { const k = upto(M.marcosU(M.U(s, 'marcos')).open, M.FRAMES.length - 1); return `số khung giữa bạn và câu chuyện: ${k}
${k ? M.FRAMES[k].who : "el lector"}`; }
      case 'muerte': return M.muerteU(M.U(s, 'muerte')).fade > 0.5 ? "“yo fui loco, y ya soy cuerdo”\nAlonso Quijano el Bueno" : "don Quijote de la Mancha\ntrên giường bệnh";
      case 'burlador': { const p = M.burladorU(M.U(s, 'burlador')), k = upto(p.burlas, M.BURLAS.length); return p.sink > 0.5 ? "“quien tal hace, que tal pague”\ncông lý của Thượng đế" : p.dinner > 0.5 ? "bữa tối với vị khách bằng đá\n“¡qué largo me lo fiáis!”" : `burlas: ${k} trên ${M.BURLAS.length}
${k ? `${M.BURLAS[k - 1].where}: ${M.BURLAS[k - 1].whom}` : "Don Juan Tenorio"}`; }
      case 'ensayo': { const p = M.ensayoU(M.U(s, 'ensayo')); return p.thesis > 0.5 ? "đặc điểm + bối cảnh + thủ pháp\n→ một luận đề (nội dung 5 trên 5)" : `${upto(p.go, M.ESSAY.length)} trên ${M.ESSAY.length} được gom từ văn bản`; }
    }
    return '';
  },
});
