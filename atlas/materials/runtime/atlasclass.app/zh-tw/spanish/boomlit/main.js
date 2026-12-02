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
      case 'borges': { const k = Math.min(Math.floor(M.borgesU(M.U(s, 'borges')).go), M.TASTES.length); return `${k} / ${M.TASTES.length} 項喜好現在屬於 Borges
手法：desdoblamiento`; }
      case 'sur': { const p = M.surU(M.U(s, 'sur')); return p.dream > 0.5 ? "或者：療養院裡的一場夢\n曖昧的結尾" : `達爾曼：${M.SUR.stops[Math.min(Math.floor(p.walk * M.SUR.stops.length), M.SUR.stops.length - 1)]}
civilización → barbarie`; }
      case 'perros': return M.perrosU(M.U(s, 'perros')).bark > 0.5 ? "托納亞：狗在叫\n伊格納西奧不再回答了" : "夜裡的路\n“¿No oyes ladrar los perros?”";
      case 'chac': { const p = M.chacU(M.U(s, 'chac')); return `水位 ${Math.round(100 * p.water)}% · ${p.flesh > 0.5 ? 'flesh' : 'stone'}
過去回到現在`; }
      case 'noche': { const p = M.nocheU(M.U(s, 'noche')); return p.swap > 0.5 ? "逆轉：叢林才是真的\n城市才是夢" : `第 ${p.ep + 1} 幕，共 ${M.EPISODES.length} 幕：${M.EPISODES[p.ep]}
${M.PLANE[p.ep] ? "城市" : "叢林"}`; }
      case 'siesta': return `午睡時分的小鎮
旁觀者：${Math.floor(M.siestaU(M.U(s, 'siesta')).gaze * (M.WINDOWS + 6))}`;
      case 'ahogado': return `${Math.round(M.HOUSES * M.ahogadoU(M.U(s, 'ahogado')).paint)} / ${M.HOUSES} 間房子已重新粉刷
hipérbole · realismo mágico`;
      case 'palabras': return M.palabrasU(M.U(s, 'palabras')).two > 0.3 ? "兩個秘密字詞，只給他一人\n讀者永遠聽不到" : "給群眾的一篇演說\n公開的話語，公開的權力";
      case 'compara': return `第 4 題：兩篇文本，一個主題
內容 1–5 分 · 語言 1–5 分`;
    }
    return '';
  },
});
