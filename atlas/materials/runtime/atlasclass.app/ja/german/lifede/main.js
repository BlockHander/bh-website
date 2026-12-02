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
店:平日 ${M.clock(M.DAYS.work.shops[0])}–${M.clock(M.DAYS.work.shops[1])} · 日曜は閉店`; }
      case 'infer': return `示されたこと: ${M.STORY.infer[0].says}
推測したこと: ${M.STORY.infer[0].means}`;
      case 'chart': return `${M.BIKE.rows[0][0]}:${M.BIKE.rows[0][1]}% → ${M.BIKE.rows.at(-1)[0]}:${M.BIKE.rows.at(-1)[1]}%
グラーツの学校(仮のもの)`;
      case 'guide': { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return `${M.STEPS.length}段階のうち${n}
${n > M.STEP_INFER ? `ステップ${M.STEP_INFER + 1}:理由を推論する` : "丁寧な命令形、順に"}`; }
      case 'clause': { const j = M.JOIN[M.turn(s, 'clause', M.JOIN.length).k]; return `${M.MAIN} ${j.w} ${(j.end ? [M.CLAUSE[0], M.CLAUSE[2], M.CLAUSE[1]] : M.CLAUSE).join(' ')}.\n${j.kind}`; }
      case 'modal': { const k = M.turn(s, 'modal', 6).k; return `${M.PERSONS[k]}:${M.MODALS.map(m => m.f[k]).join(' · ')}
話法の助動詞は2番目、不定詞は最後`; }
      case 'wechsel': { const p = M.wechselU(M.U(s, 'wechsel')), q = M.PUT[p.rest > 0.5 ? 1 : 0]; return `${q.words.join(' ')}\n${q.q} ${q.kase}`; }
      case 'future': return `現在形 + 時を表す語:${M.PLANS[0].de}
werden + 不定詞:${M.PLANS[2].de}`;
      case 'register': { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return `${t.who}\n${t.open} … ${t.close}`; }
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
