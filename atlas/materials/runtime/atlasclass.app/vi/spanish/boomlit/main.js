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
      case 'borges': { const k = Math.min(Math.floor(M.borgesU(M.U(s, 'borges')).go), M.TASTES.length); return `${k} trên ${M.TASTES.length} sở thích nay thuộc về Borges
device: desdoblamiento`; }
      case 'sur': { const p = M.surU(M.U(s, 'sur')); return p.dream > 0.5 ? "hoặc: một giấc mơ trong nhà điều dưỡng\ncái kết mơ hồ" : `Dahlmann: ${M.SUR.stops[Math.min(Math.floor(p.walk * M.SUR.stops.length), M.SUR.stops.length - 1)]}
civilización → barbarie`; }
      case 'perros': return M.perrosU(M.U(s, 'perros')).bark > 0.5 ? "Tonaya: tiếng chó sủa\nIgnacio không còn trả lời" : "con đường ban đêm\n“¿No oyes ladrar los perros?”";
      case 'chac': { const p = M.chacU(M.U(s, 'chac')); return `nước ${Math.round(100 * p.water)}% · ${p.flesh > 0.5 ? 'flesh' : 'stone'}
quá khứ trở về hiện tại`; }
      case 'noche': { const p = M.nocheU(M.U(s, 'noche')); return p.swap > 0.5 ? "sự đảo ngược: rừng rậm là thật\nthành phố mới là giấc mơ" : `đoạn ${p.ep + 1} trên ${M.EPISODES.length}: ${M.EPISODES[p.ep]}
${M.PLANE[p.ep] ? "thành phố" : "rừng rậm"}`; }
      case 'siesta': return `thị trấn giờ ngủ trưa
đang quan sát: ${Math.floor(M.siestaU(M.U(s, 'siesta')).gaze * (M.WINDOWS + 6))}`;
      case 'ahogado': return `${Math.round(M.HOUSES * M.ahogadoU(M.U(s, 'ahogado')).paint)} trên ${M.HOUSES} ngôi nhà đã được sơn lại
hipérbole · realismo mágico`;
      case 'palabras': return M.palabrasU(M.U(s, 'palabras')).two > 0.3 ? "hai từ bí mật, chỉ dành cho ông\nngười đọc không bao giờ nghe thấy" : "một bài diễn văn cho đám đông\nlời nói công khai, quyền lực công khai";
      case 'compara': return `Q4: hai văn bản, một chủ đề
nội dung 1–5 · ngôn ngữ 1–5`;
    }
    return '';
  },
});
