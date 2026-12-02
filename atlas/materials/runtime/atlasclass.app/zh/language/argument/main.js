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
      case 'terms': return "关键词：value · simplifying\n先界定它们，立场随之而来";
      case 'roofs': { const t = M.THESES[M.turn(s, 'roofs', M.THESES.length).k]; return `“${t.text}”
Row A: ${t.verdict}`; }
      case 'sources': return `${M.SOURCES.length} 个论据抽屉
现在：${M.SOURCES[M.turn(s, 'sources', M.SOURCES.length).k].name}`;
      case 'footing': return M.footU(M.U(s, 'footing')).crack > 0.5 && M.footU(M.U(s, 'footing')).back < 0.5 ? "笼统的地基开裂\n具体的地基稳固" : "两块地基承受同样的重量";
      case 'plan': { const m = M.planMin(M.U(s, 'plan')); return `${mm(m)} / ${M.PLAN_MIN}:00
${M.planStep(m)}`; }
      case 'column': return M.colStep(M.U(s, 'column'));
      case 'trim': { const p = M.trimU(M.U(s, 'trim')); return p.wide > 0.2 ? `“${M.QUAL.absolute}”
比它的分论点更宽泛` : `经限定，与分论点相称`; }
      case 'bands': { const b = M.BANDS[M.turn(s, 'bands', M.BANDS.length).k]; return `Row B，${b.pts} / 4：论据 ${b.evidence}
评述 ${b.commentary}`; }
      case 'context': return "Row C：高阶表现（sophistication），0 或 1\n把论证放进更大的框架";
      case 'essay': return `约 ${M.PLAN[1].min} 分钟写作，共 ${M.PARTS.length} 段
中心论点出现在第一段，并在最后一段中得到延伸`;
      case 'score': { const n = M.scoreN(M.U(s, 'score')); return `范文：${n} / ${M.MAX}
A ${M.SAMPLE.A} · B ${M.SAMPLE.B} · C ${M.SAMPLE.C}`; }
    }
    return '';
  },
});
