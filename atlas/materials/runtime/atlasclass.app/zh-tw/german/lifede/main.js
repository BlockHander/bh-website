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
商店：工作日 ${M.clock(M.DAYS.work.shops[0])}–${M.clock(M.DAYS.work.shops[1])} · 星期日休息`; }
      case 'infer': return `明說的：${M.STORY.infer[0].says}
推論出的：${M.STORY.infer[0].means}`;
      case 'chart': return `${M.BIKE.rows[0][0]}：${M.BIKE.rows[0][1]}% → ${M.BIKE.rows.at(-1)[0]}：${M.BIKE.rows.at(-1)[1]}%
格拉茨的學校（虛構）`;
      case 'guide': { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return `${M.STEPS.length} 個步驟中的第 ${n} 個
${n > M.STEP_INFER ? `第 ${M.STEP_INFER + 1} 步：推論原因` : "正式命令句，依序排列"}`; }
      case 'clause': { const j = M.JOIN[M.turn(s, 'clause', M.JOIN.length).k]; return `${M.MAIN} ${j.w} ${(j.end ? [M.CLAUSE[0], M.CLAUSE[2], M.CLAUSE[1]] : M.CLAUSE).join(' ')}.\n${j.kind}`; }
      case 'modal': { const k = M.turn(s, 'modal', 6).k; return `${M.PERSONS[k]}：${M.MODALS.map(m => m.f[k]).join(' · ')}
情態動詞第二位，不定式最後`; }
      case 'wechsel': { const p = M.wechselU(M.U(s, 'wechsel')), q = M.PUT[p.rest > 0.5 ? 1 : 0]; return `${q.words.join(' ')}\n${q.q} ${q.kase}`; }
      case 'future': return `現在式 + 時間詞：${M.PLANS[0].de}
werden + 不定式：${M.PLANS[2].de}`;
      case 'register': { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return `${t.who}\n${t.open} … ${t.close}`; }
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
