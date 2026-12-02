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
      case 'map': return `${M.WAR.start}: 스페인이 잃는 것은 ${M.WAR.lost.slice(0, 2).join(' and ')}
그리고 ${M.WAR.lost.slice(2).join(' and ')}`;
      case 'movements': { const y = Math.floor(M.tlYear(M.U(s, 'movements'))), w = M.WORKS.filter(x => x.y <= y).at(-1); return `${y}\n${w ? `${w.who}, ${w.what}` : "이 단원의 작품들 이전"}`; }
      case 'marti': { const p = M.martiU(M.U(s, 'marti')); return p.line > 0.9 ? "“los árboles se han de poner en fila”\n거인이 멈춘다" : "“el pueblo de hojas”\n바람마다 흩어진다"; }
      case 'roosevelt': { const p = M.rooseveltU(M.U(s, 'roosevelt')); return p.god > 0.5 ? "“falta una cosa: Dios!”" : p.am > 0.05 ? "“Mas la América nuestra…”\n대답" : "“Eres los Estados Unidos”\n사냥꾼을 향한 돈호법"; }
      case 'machado': { const p = M.machadoU(M.U(s, 'machado')); return `octosílabo: ${M.SYL}음절 중 ${Math.min(Math.floor(p.count + 0.001), M.SYL)}음절
짝수 행에 유운 ${M.ASSONANCE}`; }
      case 'unamuno': { const k = Math.min(Math.floor(M.unamunoU(M.U(s, 'unamuno')).frames + 0.001), M.FRAMES.length); return k ? `틀 ${k}: ${M.FRAMES[k - 1]}` : "누가 이야기를 하는가?"; }
      case 'quiroga': { const t = M.quirogaT(M.U(s, 'quiroga')); return `${M.hm(t)}\n${t < M.TIMES.shot ? "아들이 monte에서 사냥한다" : t < M.TIMES.half ? "한 발의 총성, 아버지는 계속 일한다" : t < M.TIMES.three - 30 ? "아버지가 찾아 나선다" : t < M.DAY[1] - 10 ? "아들과 “함께” 집으로 걸어간다" : "“Pues ese padre va solo.”"}`; }
      case 'skill': { const p = M.skillU(M.U(s, 'skill')); return p.claim > 0.5 ? "근거 → 작가, 시기 → 주제\n내용 + 언어로 채점" : `구절 ${M.SKILL_MARKS}개 중 ${Math.min(Math.floor(p.go), M.SKILL_MARKS)}개 수집`; }
    }
    return '';
  },
});
