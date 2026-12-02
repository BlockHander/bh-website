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
      case 'map': return `${M.WAR.start}:スペインは${M.WAR.lost.slice(0, 2).join(' and ')}を失う
そして${M.WAR.lost.slice(2).join(' and ')}`;
      case 'movements': { const y = Math.floor(M.tlYear(M.U(s, 'movements'))), w = M.WORKS.filter(x => x.y <= y).at(-1); return `${y}\n${w ? `${w.who}, ${w.what}` : "この単元の作品より前"}`; }
      case 'marti': { const p = M.martiU(M.U(s, 'marti')); return p.line > 0.9 ? "“los árboles se han de poner en fila”\n巨人は足を止める" : "“el pueblo de hojas”\nあらゆる風に散らされる"; }
      case 'roosevelt': { const p = M.rooseveltU(M.U(s, 'roosevelt')); return p.god > 0.5 ? "“falta una cosa: Dios!”" : p.am > 0.05 ? "“Mas la América nuestra…”\n答え" : "“Eres los Estados Unidos”\n狩人への頓呼法"; }
      case 'machado': { const p = M.machadoU(M.U(s, 'machado')); return `octosílabo:${Math.min(Math.floor(p.count + 0.001), M.SYL)} / ${M.SYL} 音節
偶数行の半諧音 ${M.ASSONANCE}`; }
      case 'unamuno': { const k = Math.min(Math.floor(M.unamunoU(M.U(s, 'unamuno')).frames + 0.001), M.FRAMES.length); return k ? `枠 ${k}:${M.FRAMES[k - 1]}` : "だれが物語を語っているのか。"; }
      case 'quiroga': { const t = M.quirogaT(M.U(s, 'quiroga')); return `${M.hm(t)}\n${t < M.TIMES.shot ? "息子はモンテで猟をする" : t < M.TIMES.half ? "銃声が1発。父は仕事を続ける" : t < M.TIMES.three - 30 ? "父が探す" : t < M.DAY[1] - 10 ? "息子と“いっしょに”家へ歩く" : "“Pues ese padre va solo.”"}`; }
      case 'skill': { const p = M.skillU(M.U(s, 'skill')); return p.claim > 0.5 ? "根拠 → 作者、時代 → 主題\n内容 + 言語で採点" : `${Math.min(Math.floor(p.go), M.SKILL_MARKS)} / ${M.SKILL_MARKS} の語句を集めた`; }
    }
    return '';
  },
});
