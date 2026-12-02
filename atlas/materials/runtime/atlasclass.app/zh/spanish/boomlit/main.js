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
      case 'borges': { const k = Math.min(Math.floor(M.borgesU(M.U(s, 'borges')).go), M.TASTES.length); return `${k} / ${M.TASTES.length} 项喜好现在归 Borges 了
手法：desdoblamiento`; }
      case 'sur': { const p = M.surU(M.U(s, 'sur')); return p.dream > 0.5 ? "或者：疗养院里的一场梦\n模棱两可的结局" : `达尔曼：${M.SUR.stops[Math.min(Math.floor(p.walk * M.SUR.stops.length), M.SUR.stops.length - 1)]}
civilización → barbarie`; }
      case 'perros': return M.perrosU(M.U(s, 'perros')).bark > 0.5 ? "托纳亚：狗在叫\n伊格纳西奥不再回答" : "夜里的路\n“¿No oyes ladrar los perros?”";
      case 'chac': { const p = M.chacU(M.U(s, 'chac')); return `水 ${Math.round(100 * p.water)}% · ${p.flesh > 0.5 ? 'flesh' : 'stone'}
过去回到了现在`; }
      case 'noche': { const p = M.nocheU(M.U(s, 'noche')); return p.swap > 0.5 ? "反转：丛林才是真实的\n城市是一场梦" : `第 ${p.ep + 1} 幕，共 ${M.EPISODES.length} 幕：${M.EPISODES[p.ep]}
${M.PLANE[p.ep] ? "城市" : "丛林"}`; }
      case 'siesta': return `午睡时分的小镇
在看的人：${Math.floor(M.siestaU(M.U(s, 'siesta')).gaze * (M.WINDOWS + 6))}`;
      case 'ahogado': return `${M.HOUSES} 座房子中已重新粉刷 ${Math.round(M.HOUSES * M.ahogadoU(M.U(s, 'ahogado')).paint)} 座
hipérbole · realismo mágico`;
      case 'palabras': return M.palabrasU(M.U(s, 'palabras')).two > 0.3 ? "两个秘密的词，只给他一人\n读者永远听不到" : "给人群的一篇演说\n公开的言语，公开的权力";
      case 'compara': return `第 4 题：两篇文本，一个主题
内容 1–5 分 · 语言 1–5 分`;
    }
    return '';
  },
});
