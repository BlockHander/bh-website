// Chapter 7: the argument essay (free-response question 3), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mm = m => `${Math.floor(m)}`.padStart(2, '0') + ':' + `${Math.floor(60 * (m % 1))}`.padStart(2, '0');

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'building': return M.windStep(M.U(s, 'building'));
      case 'prompt': return `${M.STABLE}\n${M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].subject}`;
      case 'terms': return "關鍵詞：value · simplifying\n先定義它們，立場自然隨之而來";
      case 'roofs': { const t = M.THESES[M.turn(s, 'roofs', M.THESES.length).k]; return `“${t.text}”
Row A:${t.verdict}`; }
      case 'sources': return `${M.SOURCES.length} 個證據抽屜
目前：${M.SOURCES[M.turn(s, 'sources', M.SOURCES.length).k].name}`;
      case 'footing': return M.footU(M.U(s, 'footing')).crack > 0.5 && M.footU(M.U(s, 'footing')).back < 0.5 ? "籠統的基座裂開了\n具體的基座撐住了" : "兩個基座承受相同的重量";
      case 'plan': { const m = M.planMin(M.U(s, 'plan')); return `${M.planStep(m)}
第 ${mm(m)} 分鐘，共 ${M.PLAN_MIN}:00`; }
      case 'column': return M.colStep(M.U(s, 'column'));
      case 'trim': { const p = M.trimU(M.U(s, 'trim')); return p.wide > 0.2 ? `“${M.QUAL.absolute}”
比它的主張涵蓋得更廣` : `經過限定，與主張相符`; }
      case 'bands': { const b = M.BANDS[M.turn(s, 'bands', M.BANDS.length).k]; return `Row B，滿分 4 分，得 ${b.pts} 分：證據 ${b.evidence}
評述 ${b.commentary}`; }
      case 'context': return "Row C：精煉度（sophistication），0 或 1 分\n把論證放進更寬廣的框架";
      case 'essay': return `約 ${M.PLAN[1].min} 分鐘寫 ${M.PARTS.length} 個段落
論點出現在第一段，並在最後一段延伸`;
      case 'score': { const n = M.scoreN(M.U(s, 'score')); return `範例作文：${n} / ${M.MAX}
A ${M.SAMPLE.A} · B ${M.SAMPLE.B} · C ${M.SAMPLE.C}`; }
    }
    return '';
  },
});
