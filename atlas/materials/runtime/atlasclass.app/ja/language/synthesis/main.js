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
      case 'table': return page.look.score ? `行 A 1 · 行 B 4 · 行 C 1
${M.EXAM.points} 件中 ${M.EXAM.points} 件` : `${M.SOURCES.length} 件の資料のうち ${M.tableN(M.U(s, 'table'))} 件が立場に結ばれている
少なくとも ${M.EXAM.minSources} 件が必要`;
      case 'prompt': { const t = M.TOPICS[M.promptAt(s).k]; return t.from; }
      case 'timing': { const m = M.timeMin(M.U(s, 'timing')); return `${M.EXAM.sectionMin} 分のうち ${Math.floor(m)} 分目：${M.SEGS[M.segAt(m)].name}
${M.planAt(m)}`; }
      case 'sources': { const t = M.SOURCES[M.srcAt(s).k]; return `Source ${t.key}：${t.short}`; }
      case 'sort': return ['for', 'complicates', 'against'].map(st => `${M.STANCE[st]}: ${M.SOURCES.filter(x => x.stance === st).map(x => x.key).join(', ')}`).join('\n');
      case 'pin': { const t = M.THESES[M.pinAt(s).k]; return `${t.name}: ${t.pts} ${t.pts === 1 ? 'point' : 'points'}`; }
      case 'threads': return M.threadsU(M.U(s, 'threads')).tie < 0.5 ? "要約：根拠がゆるく垂れている" : "解説：根拠が主張を支えている";
      case 'cite': { const c = M.CITE[M.citeAt(s).k]; return `${c.name}、${c.tag} で引用`; }
      case 'line': { const u = M.U(s, 'line'); return `${M.LINE_N} 本の糸のうち ${M.lineShown(u)} 本
${M.lineSources(u)} 件の資料を引用 · ${M.EXAM.minSources} 件が必要`; }
      case 'chart': return M.CHART.cats.map((c, i) => `${c}: ${M.n0(M.CHART.before[i])} → ${M.n0(M.CHART.during[i])}, +${M.pct(M.CH_PCT[i])}`).join('\n');
      case 'counter': return M.counterStep(M.U(s, 'counter'));
      case 'stair': { const b = M.ROWB[M.stairAt(s).k]; return `行 B：4点中 ${b.pts} 点`; }
      case 'context': return "より多い来訪者（B）に対して入る手段（F）\n公共の道がだれのためのものか";
    }
    return '';
  },
});
