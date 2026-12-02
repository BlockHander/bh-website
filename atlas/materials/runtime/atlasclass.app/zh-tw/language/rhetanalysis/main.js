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
      case 'strip': { const c = M.CHOICES[M.beat(s, 'strip', M.CHOICES.length).k]; return `第 ${c.n} 句：羅斯福 ${c.name}
原因：${c.why}`; }
      case 'prompt': return `背景 → 修辭情境
${M.FACTS.map(f => f.name).join(' · ')}`;
      case 'situation': { const u = M.U(s, 'situation'); return u < 0.24 ? "急迫情境（exigence）：經濟大蕭條" : u < 0.6 ? "作者的回應：一則訊息" : "目的：先建立信心，再採取行動"; }
      case 'thesis': { const t = M.THESES[M.beat(s, 'thesis', 3).k]; return `A 列：${t.ok ? "1 分" : "0 分"}
${t.why}`; }
      case 'organize': return M.orgW(M.U(s, 'organize')) < 0.5 ? `依推進順序：${M.MOVES.length} 個階段，依序排列` : "依選擇：每個段落一項選擇";
      case 'evidence': return M.U(s, 'evidence') < 0.5 ? `嵌入：${M.EMBED_WORDS} 個字，放在你自己的句子裡` : "獨立引用：一整塊，放在句子外";
      case 'chain': { const k = Math.min(3, Math.floor(Math.max(0, M.U(s, 'chain') - 0.08) / 0.2)); return M.CHAIN.slice(0, k + 1).map(c => c.name).join(' → '); }
      case 'bands': { const b = M.BANDS[M.beat(s, 'bands', M.BANDS.length).k]; return `B 列：4 分中的 ${b.pts} 分`; }
      case 'tension': return `坦誠 ⟷ 信心
鉸鏈：“${M.TENSION.hinge}”`;
      case 'essay': { const p = M.ESSAY[M.beat(s, 'essay', M.ESSAY.length).k]; return `${p.text.split(/\s+/).length} 個字
引用第 ${p.s.join(', ')} 句`; }
      case 'score': return `A ${M.SCORE[0].pts} + B ${M.SCORE[1].pts} + C ${M.SCORE[2].pts} = ${M.TOTAL} / ${M.EXAM.points}`;
      case 'traps': { const t = M.TRAPS[M.beat(s, 'traps', M.TRAPS.length).k]; return `${t.name}\nfix: ${t.fix}`; }
    }
    return '';
  },
});
