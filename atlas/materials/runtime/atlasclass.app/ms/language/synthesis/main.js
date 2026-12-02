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
      case 'table': return page.look.score ? `baris A 1 · baris B 4 · baris C 1
${M.EXAM.points} daripada ${M.EXAM.points}` : `${M.tableN(M.U(s, 'table'))} daripada ${M.SOURCES.length} sumber dikaitkan dengan pendirian
sekurang-kurangnya ${M.EXAM.minSources} diperlukan`;
      case 'prompt': { const t = M.TOPICS[M.promptAt(s).k]; return t.from; }
      case 'timing': { const m = M.timeMin(M.U(s, 'timing')); return `minit ${Math.floor(m)} daripada ${M.EXAM.sectionMin}: ${M.SEGS[M.segAt(m)].name}
${M.planAt(m)}`; }
      case 'sources': { const t = M.SOURCES[M.srcAt(s).k]; return `Source ${t.key}: ${t.short}`; }
      case 'sort': return ['for', 'complicates', 'against'].map(st => `${M.STANCE[st]}: ${M.SOURCES.filter(x => x.stance === st).map(x => x.key).join(', ')}`).join('\n');
      case 'pin': { const t = M.THESES[M.pinAt(s).k]; return `${t.name}: ${t.pts} ${t.pts === 1 ? 'point' : 'points'}`; }
      case 'threads': return M.threadsU(M.U(s, 'threads')).tie < 0.5 ? "ringkasan: bukti tergantung longgar" : "ulasan: bukti menyokong dakwaan";
      case 'cite': { const c = M.CITE[M.citeAt(s).k]; return `${c.name}, dipetik ${c.tag}`; }
      case 'line': { const u = M.U(s, 'line'); return `${M.lineShown(u)} daripada ${M.LINE_N} benang
${M.lineSources(u)} sumber dipetik · ${M.EXAM.minSources} diperlukan`; }
      case 'chart': return M.CHART.cats.map((c, i) => `${c}: ${M.n0(M.CHART.before[i])} → ${M.n0(M.CHART.during[i])}, +${M.pct(M.CH_PCT[i])}`).join('\n');
      case 'counter': return M.counterStep(M.U(s, 'counter'));
      case 'stair': { const b = M.ROWB[M.stairAt(s).k]; return `baris B: ${b.pts} daripada 4`; }
      case 'context': return "lebih ramai pengunjung (B) berbanding laluan masuk (F)\nuntuk siapa jalan awam";
    }
    return '';
  },
});
