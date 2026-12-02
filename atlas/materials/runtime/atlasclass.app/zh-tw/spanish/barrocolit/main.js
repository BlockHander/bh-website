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
      case 'map': { const p = M.mapU(M.U(s, 'map')), k = upto(p.works * M.WORKS.length, M.WORKS.length); return `${M.SPAN[0]}–${M.SPAN[1]}：巴洛克
${k ? `${M.WORKS[k - 1].y}: ${M.WORKS[k - 1].who}` : "西班牙與新西班牙"}`; }
      case 'sonnets': return M.sonnetsU(M.U(s, 'sonnets')).end > 0.5 ? "Garcilaso：自然的循環\nGóngora：“en nada”" : "兩首十四行詩，ABBA ABBA\n同一個 carpe diem";
      case 'gongora': { const p = M.gongoraU(M.U(s, 'gongora')), k = upto(p.fall, M.NADA.length); return k ? `gradación：en ${M.NADA[k - 1]}
${k} / ${M.NADA.length}` : `贏下 ${upto(p.pairs, M.PAIRS.length)} / ${M.PAIRS.length} 場較量
mientras … mientras …`; }
      case 'quevedo': { const p = M.quevedoU(M.U(s, 'quevedo')), k = upto(p.walk + 0.3, M.STATIONS.length); return p.death > 0.5 ? "“que no fuese recuerdo\nde la muerte”" : `${k ? M.STATIONS[k - 1].where : '…'}
${k} / ${M.STATIONS.length} 個地方`; }
      case 'sorjuana': { const p = M.sorU(M.U(s, 'sorjuana')); return p.back > 0.5 ? "責任被轉了回去\n“o el que paga por pecar?”" : p.tip > 0.5 ? "不管怎麼做，她都被責怪\n“ingrata” 或 “liviana”" : `octosílabo：${upto(p.count, M.LINE1_SYL.length)} / ${M.LINE1_SYL.length}
7 個音 + 1（aguda）`; }
      case 'books': { const p = M.booksU(M.U(s, 'books')); return p.mad > 0.5 ? "don Quijote de la Mancha\n自己下令成為遊俠騎士" : `讀過的書：${upto(p.read, M.BOOKS)}
“del poco dormir y del mucho leer”`; }
      case 'molinos': return M.molinosU(M.U(s, 'molinos')).excuse > 0.5 ? "藉口：魔法師 Frestón\n現實彎曲以配合那本書" : "don Quijote：巨人\nSancho：風車";
      case 'marcos': { const k = upto(M.marcosU(M.U(s, 'marcos')).open, M.FRAMES.length - 1); return `你與故事之間的框架：${k}
${k ? M.FRAMES[k].who : "el lector"}`; }
      case 'muerte': return M.muerteU(M.U(s, 'muerte')).fade > 0.5 ? "“yo fui loco, y ya soy cuerdo”\nAlonso Quijano el Bueno" : "don Quijote de la Mancha\n臨終之時";
      case 'burlador': { const p = M.burladorU(M.U(s, 'burlador')), k = upto(p.burlas, M.BURLAS.length); return p.sink > 0.5 ? "“quien tal hace, que tal pague”\n神的公義" : p.dinner > 0.5 ? "與石像客人共進晚餐\n“¡qué largo me lo fiáis!”" : `burlas：${k} / ${M.BURLAS.length}
${k ? `${M.BURLAS[k - 1].where}: ${M.BURLAS[k - 1].whom}` : "Don Juan Tenorio"}`; }
      case 'ensayo': { const p = M.ensayoU(M.U(s, 'ensayo')); return p.thesis > 0.5 ? "特徵 + 背景 + 手法\n→ 一個論點（內容 5 分中的 5 分）" : `從文本中收集到 ${upto(p.go, M.ESSAY.length)} / ${M.ESSAY.length}`; }
    }
    return '';
  },
});
