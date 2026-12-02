// Chapter 5: La Generación del 98 y el Modernismo, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': return `${M.WAR.start}: Tây Ban Nha mất ${M.WAR.lost.slice(0, 2).join(' and ')}
và ${M.WAR.lost.slice(2).join(' and ')}`;
      case 'movements': { const y = Math.floor(M.tlYear(M.U(s, 'movements'))), w = M.WORKS.filter(x => x.y <= y).at(-1); return `${y}\n${w ? `${w.who}, ${w.what}` : "trước các tác phẩm của chương"}`; }
      case 'marti': { const p = M.martiU(M.U(s, 'marti')); return p.line > 0.9 ? "“los árboles se han de poner en fila”\ngã khổng lồ dừng lại" : "“el pueblo de hojas”\nbị mọi cơn gió thổi tan tác"; }
      case 'roosevelt': { const p = M.rooseveltU(M.U(s, 'roosevelt')); return p.god > 0.5 ? "“falta una cosa: Dios!”" : p.am > 0.05 ? "“Mas la América nuestra…”\ncâu trả lời" : "“Eres los Estados Unidos”\nhô ngữ gửi người thợ săn"; }
      case 'machado': { const p = M.machadoU(M.U(s, 'machado')); return `octosílabo: ${Math.min(Math.floor(p.count + 0.001), M.SYL)} trên ${M.SYL} âm tiết
vần asonante ${M.ASSONANCE} ở dòng chẵn`; }
      case 'unamuno': { const k = Math.min(Math.floor(M.unamunoU(M.U(s, 'unamuno')).frames + 0.001), M.FRAMES.length); return k ? `khung ${k}: ${M.FRAMES[k - 1]}` : "ai kể câu chuyện?"; }
      case 'quiroga': { const t = M.quirogaT(M.U(s, 'quiroga')); return `${M.hm(t)}\n${t < M.TIMES.shot ? "cậu con trai đi săn trong rừng" : t < M.TIMES.half ? "một phát súng; người cha tiếp tục làm việc" : t < M.TIMES.three - 30 ? "người cha đi tìm" : t < M.DAY[1] - 10 ? "đi bộ về nhà “cùng” con" : "“Pues ese padre va solo.”"}`; }
      case 'skill': { const p = M.skillU(M.U(s, 'skill')); return p.claim > 0.5 ? "bằng chứng → tác giả, thời kỳ → chủ đề\nchấm nội dung + ngôn ngữ" : `${Math.min(Math.floor(p.go), M.SKILL_MARKS)} trên ${M.SKILL_MARKS} cụm từ đã gom`; }
    }
    return '';
  },
});
