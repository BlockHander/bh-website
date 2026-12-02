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
      case 'strip': { const c = M.CHOICES[M.beat(s, 'strip', M.CHOICES.length).k]; return `文${c.n}：ルーズベルトは${c.name}
理由：${c.why}`; }
      case 'prompt': return `背景 → 修辞的状況
${M.FACTS.map(f => f.name).join(' · ')}`;
      case 'situation': { const u = M.U(s, 'situation'); return u < 0.24 ? "exigence（切迫した要因）：恐慌" : u < 0.6 ? "書き手が応える：メッセージ" : "目的：自信、そして行動"; }
      case 'thesis': { const t = M.THESES[M.beat(s, 'thesis', 3).k]; return `A行：${t.ok ? "1点" : "0点"}
${t.why}`; }
      case 'organize': return M.orgW(M.U(s, 'organize')) < 0.5 ? `動きごと：${M.MOVES.length}段階を順に` : "選択ごと：段落ごとに1つの選択";
      case 'evidence': return M.U(s, 'evidence') < 0.5 ? `埋め込み：${M.EMBED_WORDS}語、自分の文の中に` : "放り込み：文の外にあるブロック";
      case 'chain': { const k = Math.min(3, Math.floor(Math.max(0, M.U(s, 'chain') - 0.08) / 0.2)); return M.CHAIN.slice(0, k + 1).map(c => c.name).join(' → '); }
      case 'bands': { const b = M.BANDS[M.beat(s, 'bands', M.BANDS.length).k]; return `B行：4点中${b.pts}点`; }
      case 'tension': return `率直さ ⟷ 自信
蝶番：“${M.TENSION.hinge}”`;
      case 'essay': { const p = M.ESSAY[M.beat(s, 'essay', M.ESSAY.length).k]; return `${p.text.split(/\s+/).length}語
文${p.s.join(', ')}を引用`; }
      case 'score': return `A ${M.SCORE[0].pts} + B ${M.SCORE[1].pts} + C ${M.SCORE[2].pts} = ${M.EXAM.points}点中${M.TOTAL}点`;
      case 'traps': { const t = M.TRAPS[M.beat(s, 'traps', M.TRAPS.length).k]; return `${t.name}\nfix: ${t.fix}`; }
    }
    return '';
  },
});
