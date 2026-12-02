// Chapter 6: the sustained investigation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const rule = (s, row) => { const c = M.cycle(s, `row${row}`, M.CASES[row].length), x = M.CASES[row][c.k], n = M.stopAt(x.ans); return `${x.ans.slice(0, n + 1).map(a => a ? 'yes' : 'no').join(' → ')}
第 ${row} 行：得分 ${M.score(row, x.ans)}`; };

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['tags'], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wall': { const k = M.wallShown(M.U(s, 'wall')); return k ? `第 ${k} 张图像，共 ${M.SI.images} 张：${M.WALL[k - 1].kind}
占得分的 ${M.SI.share}%` : `${M.SI.images} 张图像
占得分的 ${M.SI.share}%`; }
      case 'sort': { const st = M.STATEMENTS[M.cycle(s, 'sort', M.STATEMENTS.length).k]; return `${st.inquiry ? 'inquiry' : "主题或题材：A 行得 1 分"}\n${st.why}`; }
      case 'qtree': { const i = Math.min(Math.floor(M.U(s, 'qtree') / 0.3), M.QUESTS.length - 1); return `探究的第 ${i + 1} 版（${M.QUESTS[i].when}）
假设示例`; }
      case 'thumbs': return `${M.THUMBS} 种可能 · ${M.RANKED.length} 种排了名次 · 1 种继续深入
假设示例`;
      case 'select': return `${M.MATERIAL.name}
材料 → 过程与想法方面的问题`;
      case 'per': return `${M.perPhase(M.U(s, 'per'))}
一次只改变一个变量`;
      case 'doc': return `过程图像和细节图像：尺寸不适用
成品：${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} 英寸`;
      case 'mpi': { const k = M.mpiAt(M.U(s, 'mpi')).k; return `C 行：${k + 1}
${M.MPI_STATES[k]}`; }
      case 'rowA': return rule(s, 'A');
      case 'rowB': return rule(s, 'B');
      case 'rowCD': return `${rule(s, 'C').split('\n')[1]} · ${rule(s, 'D').split('\n')[1]}
只看视觉证据`;
      case 'weights': { const p = M.PORTFOLIOS[M.cycle(s, 'weights', M.PORTFOLIOS.length).k]; return `${M.ROWS.map(r => `${r} ${p.s[r]}`).join('  ')}\nweights ${M.ROWS.map(r => `${M.WEIGHT[r]}%`).join(' · ')}`; }
      case 'write': return `提示：每个 ${M.SI.prompt} 个字符
每张图像：${M.FIELDS.filter(f => f.max).map(f => f.max).join(' · ')}`;
      case 'ai': { const i = Math.round(Math.min(Math.max((M.U(s, 'ai') - 0.04) / 0.76, 0), 1) * (M.PHASES.length - 1)); return `${M.PHASES[i]}
生成式 AI ${M.genAllowed(i) ? 'allowed' : 'prohibited'} · 允许非生成式编辑`; }
      case 'year': { const k = M.yearMonth(M.U(s, 'year')); return `${M.PLAN[k].m}：${M.PLAN_CUM[k]} / ${M.SI.images} 张图像
截止日期 ${M.DEADLINE}`; }
    }
    return '';
  },
});
