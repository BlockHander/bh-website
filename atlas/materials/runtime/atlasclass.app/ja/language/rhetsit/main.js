// Chapter 1: the rhetorical situation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['appeal'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'stage': return `${M.stageStep(M.U(s, 'stage'))}
exigence → 書き手 → メッセージ → 聞き手、背景の中で`;
      case 'spark': return M.frac(M.clk(s, 'spark') / M.RING_P) < M.WRITER_D / M.RING_R ? "exigence：まだ\n答えられていない出来事" : "exigenceが書き手に届く\n文章が始まる";
      case 'aim': { const t = M.turn(s, 'aim', M.AIMS.length); return `目的${M.AIMS.length}個中${t.k + 1}個目：${M.AIMS[t.k].name}
これまでの目的は達成されたまま`; }
      case 'crowd': return page.look.appeal ? `${M.CROWD_N}人中${M.SHARE}人が訴えられた価値観をもつ
メッセージのほうを向く` : `${M.GROUPS.length}グループ${M.CROWD_N}人
共有された価値観と個人の価値観`;
      case 'context': { const c = M.CONTEXTS[M.ctxAt(s).k]; return `${c.time} · ${c.place}\n${c.occasion}: ${c.form}`; }
      case 'writer': return M.writerStep(M.U(s, 'writer'));
      case 'bridge': { const b = M.BRIDGES[M.bridgeAt(s).k]; return `${b.name}\n${b.holds ? "持ちこたえる：メッセージが渡る" : "足場がない：落ちる"}`; }
      case 'two': return `1つの主張
${M.AUDS.map(a => `${a.name}: ${a.register}`).join(' · ')}`;
      case 'frame': return M.frameStep(M.U(s, 'frame')) || "もう一度";
      case 'objection': { const k = M.objAt(s).k; return `反論${M.OBJ.n}件中${k + 1}件目：“${M.OBJECTIONS[k]}”
答え：${M.ANSWERS[k]}`; }
      case 'fit': { const i = [0, 1, 3, 2][M.fitAt(s).k]; return `試している（${M.CANDS[i]}）
${i === M.FIT_KEY ? "目的と聞き手に合う" : "よい文だが、役割が違う"}`; }
    }
    return '';
  },
});
