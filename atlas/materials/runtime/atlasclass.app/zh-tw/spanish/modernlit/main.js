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
以及 ${M.WAR.lost.slice(2).join(' and ')}`;
      case 'movements': { const y = Math.floor(M.tlYear(M.U(s, 'movements'))), w = M.WORKS.filter(x => x.y <= y).at(-1); return `${y}\n${w ? `${w.who}, ${w.what}` : "在本單元的作品之前"}`; }
      case 'marti': { const p = M.martiU(M.U(s, 'marti')); return p.line > 0.9 ? "“los árboles se han de poner en fila”\n巨人停下了" : "“el pueblo de hojas”\n被每一陣風吹散"; }
      case 'roosevelt': { const p = M.rooseveltU(M.U(s, 'roosevelt')); return p.god > 0.5 ? "“falta una cosa: Dios!”" : p.am > 0.05 ? "“Mas la América nuestra…”\n回答" : "“Eres los Estados Unidos”\n對獵人的頓呼"; }
      case 'machado': { const p = M.machadoU(M.U(s, 'machado')); return `octosílabo：${M.SYL} 個音節中的第 ${Math.min(Math.floor(p.count + 0.001), M.SYL)} 個
偶數行的半諧音 ${M.ASSONANCE}`; }
      case 'unamuno': { const k = Math.min(Math.floor(M.unamunoU(M.U(s, 'unamuno')).frames + 0.001), M.FRAMES.length); return k ? `框架 ${k}：${M.FRAMES[k - 1]}` : "是誰在講這個故事？"; }
      case 'quiroga': { const t = M.quirogaT(M.U(s, 'quiroga')); return `${M.hm(t)}\n${t < M.TIMES.shot ? "兒子在 monte 打獵" : t < M.TIMES.half ? "一聲槍響；父親繼續工作" : t < M.TIMES.three - 30 ? "父親去尋找" : t < M.DAY[1] - 10 ? "與兒子“一起”走路回家" : "“Pues ese padre va solo.”"}`; }
      case 'skill': { const p = M.skillU(M.U(s, 'skill')); return p.claim > 0.5 ? "證據 → 作者、時期 → 主題\n以內容 + 語言計分" : `已收集 ${Math.min(Math.floor(p.go), M.SKILL_MARKS)} / ${M.SKILL_MARKS} 條詞句`; }
    }
    return '';
  },
});
