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
${M.MEALS.it.name}：pranzo ${M.clock(M.MEALS.it.meals[1][1])} · ${M.MEALS.us.name}：午餐 ${M.clock(M.MEALS.us.meals[1][1])}`; }
      case 'infer': return `明說的：${M.STORY.infer[0].says}
推論出的：${M.STORY.infer[0].means}`;
      case 'chart': return `${M.SPORT.rows[0][0]}：${M.SPORT.rows[0][1]}% → ${M.SPORT.rows.at(-1)[0]}：${M.SPORT.rows.at(-1)[1]}%
${M.SPORT.n} 年輕人（假設的）`;
      case 'guide': { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return `${M.STEPS.length} 個步驟中的第 ${n} 個
${n > M.STEP_INFER ? "第 3 步：推論原因" : "命令，依序"}`; }
      case 'doubt': { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return `${d.t} ${M.CLAUSE.subj} ${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind} ${M.CLAUSE.rest}\n${d.mood === 'subj' ? "意見或懷疑：congiuntivo" : "確定：直陳式"}`; }
      case 'emotion': { const p = M.emoU(M.U(s, 'emotion')); return p.b > 0.5 ? `${M.EMOTION.one.words.join(' ')}
一個主詞：di + 不定式` : `${M.EMOTION.two.words.join(' ')}
兩個主詞：che + congiuntivo`; }
      case 'future': return `未來式：${M.FUT[0]} · 條件式：${M.COND[0]}
計畫在時間軸上，假設在它上方`;
      case 'porpara': return "da Milano · per Firenze · a Napoli\n從 · 經過 · 到";
      case 'register': { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return `${t.who}\n${t.form}`; }
      case 'fix': { const p = M.fixU(M.U(s, 'fix')); return p.repair > 0.5 && p.back < 0.5 ? `${M.FIX.words.join(' ')}\nrepaired` : "一個口誤\n被聽到，然後被修正"; }
      case 'cite': return `${M.CITES[M.citeU(M.U(s, 'cite')).k][0]}
使用時說出每個來源的名稱`;
      case 'compare': return `${M.COMPARE.left} · ${M.COMPARE.right}
產品 · 習俗 · 觀點`;
      case 'qa': { const q = M.qaU(M.U(s, 'qa')); return `第 ${q.k + 1} 題，共 ${M.QA.qs.length} 題 · ${Math.round(M.QA.seconds * q.sweep)} / ${M.QA.seconds} 秒
聽了 ${M.QA.plays} 次`; }
    }
    return '';
  },
});
