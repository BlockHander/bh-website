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
      case 'table': return page.look.score ? `A행 1 · B행 4 · C행 1
${M.EXAM.points}개 중 ${M.EXAM.points}` : `출처 ${M.SOURCES.length}개 중 ${M.tableN(M.U(s, 'table'))}개가 입장과 연결됨
최소 ${M.EXAM.minSources}개 필요`;
      case 'prompt': { const t = M.TOPICS[M.promptAt(s).k]; return t.from; }
      case 'timing': { const m = M.timeMin(M.U(s, 'timing')); return `${M.EXAM.sectionMin}분 중 ${Math.floor(m)}분째: ${M.SEGS[M.segAt(m)].name}
${M.planAt(m)}`; }
      case 'sources': { const t = M.SOURCES[M.srcAt(s).k]; return `Source ${t.key}: ${t.short}`; }
      case 'sort': return ['for', 'complicates', 'against'].map(st => `${M.STANCE[st]}: ${M.SOURCES.filter(x => x.stance === st).map(x => x.key).join(', ')}`).join('\n');
      case 'pin': { const t = M.THESES[M.pinAt(s).k]; return `${t.name}: ${t.pts} ${t.pts === 1 ? 'point' : 'points'}`; }
      case 'threads': return M.threadsU(M.U(s, 'threads')).tie < 0.5 ? "요약: 증거가 느슨하게 매달림" : "해설: 증거가 주장을 떠받침";
      case 'cite': { const c = M.CITE[M.citeAt(s).k]; return `${c.name}, 인용 ${c.tag}`; }
      case 'line': { const u = M.U(s, 'line'); return `${M.LINE_N}개 중 ${M.lineShown(u)}개 실
인용한 출처 ${M.lineSources(u)}개 · 필요 ${M.EXAM.minSources}개`; }
      case 'chart': return M.CHART.cats.map((c, i) => `${c}: ${M.n0(M.CHART.before[i])} → ${M.n0(M.CHART.during[i])}, +${M.pct(M.CH_PCT[i])}`).join('\n');
      case 'counter': return M.counterStep(M.U(s, 'counter'));
      case 'stair': { const b = M.ROWB[M.stairAt(s).k]; return `B행: 4점 중 ${b.pts}점`; }
      case 'context': return "방문객 증가(B) 대 접근 통로(F)\n공공 도로는 누구를 위한 것인가";
    }
    return '';
  },
});
