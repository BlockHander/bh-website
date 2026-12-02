// Chapter 5: contemporary life, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'day': { const h = M.hourAt(M.U(s, 'day')); return `${M.clock(h)}
${M.MEALS.it.name}:pranzo ${M.clock(M.MEALS.it.meals[1][1])} · ${M.MEALS.us.name}:午餐 ${M.clock(M.MEALS.us.meals[1][1])}`; }
      case 'infer': return `明说：${M.STORY.infer[0].says}
推断：${M.STORY.infer[0].means}`;
      case 'chart': return `${M.SPORT.rows[0][0]}：${M.SPORT.rows[0][1]}% → ${M.SPORT.rows.at(-1)[0]}：${M.SPORT.rows.at(-1)[1]}%
${M.SPORT.n} 年轻人（虚构）`;
      case 'guide': { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return `第 ${n} 步，共 ${M.STEPS.length} 步
${n > M.STEP_INFER ? "第 3 步：推断原因" : "命令，按顺序"}`; }
      case 'doubt': { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return `${d.t} ${M.CLAUSE.subj} ${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind} ${M.CLAUSE.rest}\n${d.mood === 'subj' ? "意见或怀疑:congiuntivo" : "确定：陈述式"}`; }
      case 'emotion': { const p = M.emoU(M.U(s, 'emotion')); return p.b > 0.5 ? `${M.EMOTION.one.words.join(' ')}
一个主语:di + 不定式` : `${M.EMOTION.two.words.join(' ')}
两个主语:che + congiuntivo`; }
      case 'future': return `将来时：${M.FUT[0]} · 条件式：${M.COND[0]}
计划在线上，假设在上方`;
      case 'porpara': return "da Milano · per Firenze · a Napoli\n从 · 经过 · 到";
      case 'register': { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return `${t.who}\n${t.form}`; }
      case 'fix': { const p = M.fixU(M.U(s, 'fix')); return p.repair > 0.5 && p.back < 0.5 ? `${M.FIX.words.join(' ')}\nrepaired` : "一个口误\n听到，然后修正"; }
      case 'cite': return `${M.CITES[M.citeU(M.U(s, 'cite')).k][0]}
使用每份资料时点明它的名称`;
      case 'compare': return `${M.COMPARE.left} · ${M.COMPARE.right}
产品 · 实践 · 观念`;
      case 'qa': { const q = M.qaU(M.U(s, 'qa')); return `第 ${q.k + 1} 题，共 ${M.QA.qs.length} 题 · ${M.QA.seconds} 秒中的第 ${Math.round(M.QA.seconds * q.sweep)} 秒
听了 ${M.QA.plays} 遍`; }
    }
    return '';
  },
});
