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
      case 'table': return page.look.score ? `A 行 1 · B 行 4 · C 行 1
${M.EXAM.points} / ${M.EXAM.points}` : `${M.SOURCES.length} 个来源中有 ${M.tableN(M.U(s, 'table'))} 个与立场相连
至少需要 ${M.EXAM.minSources} 个`;
      case 'prompt': { const t = M.TOPICS[M.promptAt(s).k]; return t.from; }
      case 'timing': { const m = M.timeMin(M.U(s, 'timing')); return `第 ${Math.floor(m)} 分钟,共 ${M.EXAM.sectionMin} 分钟:${M.SEGS[M.segAt(m)].name}
${M.planAt(m)}`; }
      case 'sources': { const t = M.SOURCES[M.srcAt(s).k]; return `Source ${t.key}: ${t.short}`; }
      case 'sort': return ['for', 'complicates', 'against'].map(st => `${M.STANCE[st]}: ${M.SOURCES.filter(x => x.stance === st).map(x => x.key).join(', ')}`).join('\n');
      case 'pin': { const t = M.THESES[M.pinAt(s).k]; return `${t.name}: ${t.pts} ${t.pts === 1 ? 'point' : 'points'}`; }
      case 'threads': return M.threadsU(M.U(s, 'threads')).tie < 0.5 ? "概述:证据悬在一边" : "评述:证据托住了主张";
      case 'cite': { const c = M.CITE[M.citeAt(s).k]; return `${c.name},引用情况:${c.tag}`; }
      case 'line': { const u = M.U(s, 'line'); return `${M.lineShown(u)} / ${M.LINE_N} 条线
已引用 ${M.lineSources(u)} 个来源 · 需要 ${M.EXAM.minSources} 个`; }
      case 'chart': return M.CHART.cats.map((c, i) => `${c}: ${M.n0(M.CHART.before[i])} → ${M.n0(M.CHART.during[i])}, +${M.pct(M.CH_PCT[i])}`).join('\n');
      case 'counter': return M.counterStep(M.U(s, 'counter'));
      case 'stair': { const b = M.ROWB[M.stairAt(s).k]; return `B 行:${b.pts} / 4`; }
      case 'context': return "更多访客(B)对比通行(F)\n公共街道是为谁而设";
    }
    return '';
  },
});
