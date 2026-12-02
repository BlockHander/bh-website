// Chapter 1: the body's plan, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'levels': { const l = M.LEVELS[M.cycle(s, 'levels', M.LEVELS.length).k]; return `${l.name} level\n${l.ex}`; }
      case 'terms': { const t = M.TERMS[M.cycle(s, 'terms', M.TERMS.length).k]; return `${t.a} ↔ ${t.b}\n${t.say}`; }
      case 'planes': { const p = M.PLANES[M.cycle(s, 'planes', 3).k]; return `${p.name}
하위 구조: ${p.cuts}`; }
      case 'cavities': { const c = M.CAVITIES[M.cycle(s, 'cavities', M.CAVITIES.length).k]; return `${c.name} (${c.side})
구성 요소: ${c.holds}`; }
      case 'tissues': { const t = M.TISSUES[M.cycle(s, 'tissues', 4).k]; return `${t.name} tissue\n${t.does}`; }
      case 'negative': { const u = M.U(s, 'negative'); return `${Math.round(M.TEMP.span * u)} 최저 체온: ${M.tempAt(u).toFixed(1)} °C (설정점 ${M.SET} °C)
${M.effectorAt(u)} (예시)`; }
      case 'positive': return `${M.laborStep(M.U(s, 'positive'))}
양성 되먹임: 반응이 변화를 더 키웁니다`;
      case 'systems': { const x = M.SYSTEMS[M.cycle(s, 'systems', M.SYSTEMS.length).k]; return `${x.name} system\n${x.does}`; }
    }
    return '';
  },
});
