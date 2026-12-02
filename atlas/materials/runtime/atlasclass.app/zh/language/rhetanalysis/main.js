// Chapter 6: the rhetorical analysis essay (AP English Language, free-response question 2), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'strip': { const c = M.CHOICES[M.beat(s, 'strip', M.CHOICES.length).k]; return `第 ${c.n} 句:罗斯福${c.name}
原因:${c.why}`; }
      case 'prompt': return `背景 → 修辞情境
${M.FACTS.map(f => f.name).join(' · ')}`;
      case 'situation': { const u = M.U(s, 'situation'); return u < 0.24 ? "缘起:大萧条" : u < 0.6 ? "作者作答:一条信息" : "目的:先是信心,然后是行动"; }
      case 'thesis': { const t = M.THESES[M.beat(s, 'thesis', 3).k]; return `A 行:${t.ok ? "1 分" : "0 分"}
${t.why}`; }
      case 'organize': return M.orgW(M.U(s, 'organize')) < 0.5 ? `按推进阶段:${M.MOVES.length} 个阶段,依次排列` : "按选择:每段一个选择";
      case 'evidence': return M.U(s, 'evidence') < 0.5 ? `嵌入式:${M.EMBED_WORDS} 个词,放在你自己的句子里` : "单独列出:一整块,放在句子之外";
      case 'chain': { const k = Math.min(3, Math.floor(Math.max(0, M.U(s, 'chain') - 0.08) / 0.2)); return M.CHAIN.slice(0, k + 1).map(c => c.name).join(' → '); }
      case 'bands': { const b = M.BANDS[M.beat(s, 'bands', M.BANDS.length).k]; return `B 行:${b.pts} / 4`; }
      case 'tension': return `坦诚 ⟷ 信心
铰链:“${M.TENSION.hinge}”`;
      case 'essay': { const p = M.ESSAY[M.beat(s, 'essay', M.ESSAY.length).k]; return `${p.text.split(/\s+/).length} 个词
引用的句子 ${p.s.join(', ')}`; }
      case 'score': return `A ${M.SCORE[0].pts} + B ${M.SCORE[1].pts} + C ${M.SCORE[2].pts} = ${M.TOTAL} / ${M.EXAM.points}`;
      case 'traps': { const t = M.TRAPS[M.beat(s, 'traps', M.TRAPS.length).k]; return `${t.name}\nfix: ${t.fix}`; }
    }
    return '';
  },
});
