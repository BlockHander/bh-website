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
${M.MEALS.it.name}：pranzo ${M.clock(M.MEALS.it.meals[1][1])} · ${M.MEALS.us.name}：昼食 ${M.clock(M.MEALS.us.meals[1][1])}`; }
      case 'infer': return `示されたこと: ${M.STORY.infer[0].says}
推測したこと: ${M.STORY.infer[0].means}`;
      case 'chart': return `${M.SPORT.rows[0][0]}: ${M.SPORT.rows[0][1]}% → ${M.SPORT.rows.at(-1)[0]}: ${M.SPORT.rows.at(-1)[1]}%
${M.SPORT.n}の若者(仮想)`;
      case 'guide': { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return `${M.STEPS.length}段階のうち${n}
${n > M.STEP_INFER ? "段階3: 理由を推測する" : "順番に並んだ命令"}`; }
      case 'doubt': { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return `${d.t} ${M.CLAUSE.subj} ${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind} ${M.CLAUSE.rest}\n${d.mood === 'subj' ? "意見または疑い：congiuntivo" : "確信: 直説法"}`; }
      case 'emotion': { const p = M.emoU(M.U(s, 'emotion')); return p.b > 0.5 ? `${M.EMOTION.one.words.join(' ')}
主語が1つ：di ＋ 不定詞` : `${M.EMOTION.two.words.join(' ')}
主語が2つ：che ＋ congiuntivo`; }
      case 'future': return `未来: ${M.FUT[0]} · 条件法: ${M.COND[0]}
時間軸の上の計画と、その上の仮説`;
      case 'porpara': return "da Milano · per Firenze · a Napoli\n〜から · 〜を通って · 〜へ";
      case 'register': { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return `${t.who}\n${t.form}`; }
      case 'fix': { const p = M.fixU(M.U(s, 'fix')); return p.repair > 0.5 && p.back < 0.5 ? `${M.FIX.words.join(' ')}\nrepaired` : "言い間違い\n聞こえて、そして直される"; }
      case 'cite': return `${M.CITES[M.citeU(M.U(s, 'cite')).k][0]}
資料を使うたびに、その名前を言う`;
      case 'compare': return `${M.COMPARE.left} · ${M.COMPARE.right}
産物 · 実践 · 視点`;
      case 'qa': { const q = M.qaU(M.U(s, 'qa')); return `質問${M.QA.qs.length}のうち${q.k + 1} · ${M.QA.seconds} 秒のうち${Math.round(M.QA.seconds * q.sweep)} 秒
${M.QA.plays}回聞く`; }
    }
    return '';
  },
});
