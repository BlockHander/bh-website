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
      case 'table': return page.look.score ? `評分項目 A 1 · 評分項目 B 4 · 評分項目 C 1
${M.EXAM.points} / ${M.EXAM.points}` : `${M.SOURCES.length} 個來源中有 ${M.tableN(M.U(s, 'table'))} 個與立場相連
至少需要 ${M.EXAM.minSources} 個`;
      case 'prompt': { const t = M.TOPICS[M.promptAt(s).k]; return t.from; }
      case 'timing': { const m = M.timeMin(M.U(s, 'timing')); return `第 ${Math.floor(m)} 分鐘,共 ${M.EXAM.sectionMin} 分鐘:${M.SEGS[M.segAt(m)].name}
${M.planAt(m)}`; }
      case 'sources': { const t = M.SOURCES[M.srcAt(s).k]; return `來源 ${t.key}:${t.short}`; }
      case 'sort': return ['for', 'complicates', 'against'].map(st => `${M.STANCE[st]}: ${M.SOURCES.filter(x => x.stance === st).map(x => x.key).join(', ')}`).join('\n');
      case 'pin': { const t = M.THESES[M.pinAt(s).k]; return `${t.name}: ${t.pts} ${t.pts === 1 ? 'point' : 'points'}`; }
      case 'threads': return M.threadsU(M.U(s, 'threads')).tie < 0.5 ? "摘要:證據懸著沒有著落" : "評析:證據撐住了主張";
      case 'cite': { const c = M.CITE[M.citeAt(s).k]; return `${c.name},引用 ${c.tag}`; }
      case 'line': { const u = M.U(s, 'line'); return `${M.LINE_N} 條線中有 ${M.lineShown(u)} 條
引用了 ${M.lineSources(u)} 個來源 · 需要 ${M.EXAM.minSources} 個`; }
      case 'chart': return M.CHART.cats.map((c, i) => `${c}: ${M.n0(M.CHART.before[i])} → ${M.n0(M.CHART.during[i])}, +${M.pct(M.CH_PCT[i])}`).join('\n');
      case 'counter': return M.counterStep(M.U(s, 'counter'));
      case 'stair': { const b = M.ROWB[M.stairAt(s).k]; return `評分項目 B:${b.pts} / 4`; }
      case 'context': return "更多訪客 (B) 對上一條進入的途徑 (F)\n公共街道是為誰而設";
    }
    return '';
  },
});
