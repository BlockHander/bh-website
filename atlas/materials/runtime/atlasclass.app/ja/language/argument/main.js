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
      case 'terms': return "キーワード：value · simplifying\n定義すれば、立場は決まる";
      case 'roofs': { const t = M.THESES[M.turn(s, 'roofs', M.THESES.length).k]; return `“${t.text}”
Row A：${t.verdict}`; }
      case 'sources': return `根拠の引き出し ${M.SOURCES.length} 個
いま：${M.SOURCES[M.turn(s, 'sources', M.SOURCES.length).k].name}`;
      case 'footing': return M.footU(M.U(s, 'footing')).crack > 0.5 && M.footU(M.U(s, 'footing')).back < 0.5 ? "一般的な土台にはひびが入る\n具体的な土台はもつ" : "どちらの土台にも同じ荷重";
      case 'plan': { const m = M.planMin(M.U(s, 'plan')); return `${M.PLAN_MIN}:00 のうち ${mm(m)}
${M.planStep(m)}`; }
      case 'column': return M.colStep(M.U(s, 'column'));
      case 'trim': { const p = M.trimU(M.U(s, 'trim')); return p.wide > 0.2 ? `“${M.QUAL.absolute}”
論点よりも広すぎる` : `論点に合わせて限定した`; }
      case 'bands': { const b = M.BANDS[M.turn(s, 'bands', M.BANDS.length).k]; return `Row B、4点中 ${b.pts} 点：根拠 ${b.evidence}
commentary ${b.commentary}`; }
      case 'context': return "Row C：sophistication、0か1\nより広い枠組みの中の論証";
      case 'essay': return `約 ${M.PLAN[1].min} 分で書く ${M.PARTS.length} 段落
thesis は最初の段落に、広げた形で最後の段落に`;
      case 'score': { const n = M.scoreN(M.U(s, 'score')); return `見本エッセイ：${M.MAX} 点中 ${n} 点
A ${M.SAMPLE.A} · B ${M.SAMPLE.B} · C ${M.SAMPLE.C}`; }
    }
    return '';
  },
});
