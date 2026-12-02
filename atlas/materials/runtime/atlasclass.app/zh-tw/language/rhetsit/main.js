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
急迫情境 → 作者 → 訊息 → 受眾，處在時空背景之中`;
      case 'spark': return M.frac(M.clk(s, 'spark') / M.RING_P) < M.WRITER_D / M.RING_R ? "急迫情境：一件事發生了\n尚未回應" : "急迫情境傳到作者身上\n文本開始了";
      case 'aim': { const t = M.turn(s, 'aim', M.AIMS.length); return `目的 ${t.k + 1} / ${M.AIMS.length}：${M.AIMS[t.k].name}
先前的目的仍保持達成`; }
      case 'crowd': return page.look.appeal ? `${M.CROWD_N} 人中有 ${M.SHARE} 人持有受訴求的價值
他們轉向訊息` : `${M.GROUPS.length} 個群體中共有 ${M.CROWD_N} 人
有共同的價值，也有個人的價值`;
      case 'context': { const c = M.CONTEXTS[M.ctxAt(s).k]; return `${c.time} · ${c.place}\n${c.occasion}: ${c.form}`; }
      case 'writer': return M.writerStep(M.U(s, 'writer'));
      case 'bridge': { const b = M.BRIDGES[M.bridgeAt(s).k]; return `${b.name}\n${b.holds ? "撐得住：訊息通過了" : "沒有可立足之處：它倒了"}`; }
      case 'two': return `一項主張
${M.AUDS.map(a => `${a.name}: ${a.register}`).join(' · ')}`;
      case 'frame': return M.frameStep(M.U(s, 'frame')) || "再一次";
      case 'objection': { const k = M.objAt(s).k; return `反對意見 ${k + 1} / ${M.OBJ.n}：“${M.OBJECTIONS[k]}”
回應：${M.ANSWERS[k]}`; }
      case 'fit': { const i = [0, 1, 3, 2][M.fitAt(s).k]; return `試放 (${M.CANDS[i]})
${i === M.FIT_KEY ? "符合目的與受眾" : "是個好句子，卻放在錯的位置"}`; }
    }
    return '';
  },
});
