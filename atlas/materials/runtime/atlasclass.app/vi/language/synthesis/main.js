// Chapter 5: the synthesis essay, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['score'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'table': return page.look.score ? `hàng A 1 · hàng B 4 · hàng C 1
${M.EXAM.points} trên ${M.EXAM.points}` : `${M.tableN(M.U(s, 'table'))} trên ${M.SOURCES.length} nguồn gắn với quan điểm
cần ít nhất ${M.EXAM.minSources}`;
      case 'prompt': { const t = M.TOPICS[M.promptAt(s).k]; return t.from; }
      case 'timing': { const m = M.timeMin(M.U(s, 'timing')); return `phút ${Math.floor(m)} trên ${M.EXAM.sectionMin}: ${M.SEGS[M.segAt(m)].name}
${M.planAt(m)}`; }
      case 'sources': { const t = M.SOURCES[M.srcAt(s).k]; return `Source ${t.key}: ${t.short}`; }
      case 'sort': return ['for', 'complicates', 'against'].map(st => `${M.STANCE[st]}: ${M.SOURCES.filter(x => x.stance === st).map(x => x.key).join(', ')}`).join('\n');
      case 'pin': { const t = M.THESES[M.pinAt(s).k]; return `${t.name}: ${t.pts} ${t.pts === 1 ? 'point' : 'points'}`; }
      case 'threads': return M.threadsU(M.U(s, 'threads')).tie < 0.5 ? "tóm tắt: dẫn chứng lơ lửng" : "bình luận: dẫn chứng giữ được luận điểm";
      case 'cite': { const c = M.CITE[M.citeAt(s).k]; return `${c.name}, được trích dẫn ${c.tag}`; }
      case 'line': { const u = M.U(s, 'line'); return `${M.lineShown(u)} trên ${M.LINE_N} sợi chỉ
${M.lineSources(u)} nguồn được trích dẫn · cần ${M.EXAM.minSources}`; }
      case 'chart': return M.CHART.cats.map((c, i) => `${c}: ${M.n0(M.CHART.before[i])} → ${M.n0(M.CHART.during[i])}, +${M.pct(M.CH_PCT[i])}`).join('\n');
      case 'counter': return M.counterStep(M.U(s, 'counter'));
      case 'stair': { const b = M.ROWB[M.stairAt(s).k]; return `hàng B: ${b.pts} trên 4`; }
      case 'context': return "nhiều khách hơn (B) so với lối vào (F)\nđường công cộng dành cho ai";
    }
    return '';
  },
});
