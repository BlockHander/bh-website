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
      case 'map': return `${M.WAR.start}：西班牙失去 ${M.WAR.lost.slice(0, 2).join(' and ')}
和 ${M.WAR.lost.slice(2).join(' and ')}`;
      case 'movements': { const y = Math.floor(M.tlYear(M.U(s, 'movements'))), w = M.WORKS.filter(x => x.y <= y).at(-1); return `${y}\n${w ? `${w.who}, ${w.what}` : "在本单元的作品之前"}`; }
      case 'marti': { const p = M.martiU(M.U(s, 'marti')); return p.line > 0.9 ? "“los árboles se han de poner en fila”\nthe giant stops" : "“el pueblo de hojas”\nscattered by every wind"; }
      case 'roosevelt': { const p = M.rooseveltU(M.U(s, 'roosevelt')); return p.god > 0.5 ? "“falta una cosa: Dios!”" : p.am > 0.05 ? "“Mas la América nuestra…”\nthe answer" : "“Eres los Estados Unidos”\napostrophe to the hunter"; }
      case 'machado': { const p = M.machadoU(M.U(s, 'machado')); return `八音节诗行：${M.SYL} 个音节中的第 ${Math.min(Math.floor(p.count + 0.001), M.SYL)} 个
偶数行的元音韵 ${M.ASSONANCE}`; }
      case 'unamuno': { const k = Math.min(Math.floor(M.unamunoU(M.U(s, 'unamuno')).frames + 0.001), M.FRAMES.length); return k ? `第 ${k} 层框架：${M.FRAMES[k - 1]}` : "谁在讲这个故事？"; }
      case 'quiroga': { const t = M.quirogaT(M.U(s, 'quiroga')); return `${M.hm(t)}\n${t < M.TIMES.shot ? "儿子在丛林里打猎" : t < M.TIMES.half ? "一声枪响；父亲继续干活" : t < M.TIMES.three - 30 ? "父亲去找" : t < M.DAY[1] - 10 ? "与儿子“一起”走回家" : "“Pues ese padre va solo.”"}`; }
      case 'skill': { const p = M.skillU(M.U(s, 'skill')); return p.claim > 0.5 ? "证据 → 作者、时期 → 主题\n按内容 + 语言评分" : `已收集 ${Math.min(Math.floor(p.go), M.SKILL_MARKS)} / ${M.SKILL_MARKS} 个短语`; }
    }
    return '';
  },
});
