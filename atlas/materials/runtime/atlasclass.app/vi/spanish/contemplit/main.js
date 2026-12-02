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
      case 'map': return M.mapU(M.U(s, 'map')).stream > 0.5 ? "dòng người di cư\nNam Texas → Trung Tây" : "Nuevo México · Texas · Madrid\n1964–1982";
      case 'caballo': return `Ulibarrí, ${M.WORKS[0].y}\n${M.cabPhase(M.U(s, 'caballo'))}`;
      case 'tierra': { const p = M.tierraU(M.U(s, 'tierra')); return p.morning > 0.5 ? "sáng hôm sau\ntrở lại làm việc" : p.fear > 0.3 ? "lời nguyền\nvà mặt đất vẫn vững" : p.brother > 0.5 ? "cả em trai nữa" : p.fall > 0.5 ? "người cha, bị nắng làm gục" : "cánh đồng, trong cái nóng"; }
      case 'nochebuena': { const p = M.nbU(M.U(s, 'nochebuena')); return p.back > 0.5 ? "về nhà\nkhông có quà" : p.stop > 0.5 ? "bị chặn ở cửa" : p.walk > 0.9 ? "kho lưu trữ" : "Đêm Giáng sinh\ndoña María đi vào trung tâm"; }
      case 'montero': { const p = M.monteroU(M.U(s, 'montero')); return `${M.hm(p.min)} giờ sáng
đèn: ${p.green ? 'green' : 'red'}`; }
      case 'contexts': return `${Math.floor(M.tlYear(M.U(s, 'contexts')))}
phong trào Chicano · Transición`;
      case 'skill': return "Q1 + Q2: 15% · Q3 + Q4: 35%\nnội dung + ngôn ngữ";
    }
    return '';
  },
});
