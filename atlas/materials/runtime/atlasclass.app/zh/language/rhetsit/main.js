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
缘起 → 作者 → 信息 → 受众,处在背景环境中`;
      case 'spark': return M.frac(M.clk(s, 'spark') / M.RING_P) < M.WRITER_D / M.RING_R ? "缘起:一个事件\n尚未得到回应" : "缘起到达作者\n一篇文本开始了";
      case 'aim': { const t = M.turn(s, 'aim', M.AIMS.length); return `目的 ${t.k + 1} / ${M.AIMS.length}:${M.AIMS[t.k].name}
之前的目的仍然保持达成`; }
      case 'crowd': return page.look.appeal ? `${M.CROWD_N} 个中有 ${M.SHARE} 个持有被诉诸的价值观
他们转向信息` : `${M.GROUPS.length} 个群体中共 ${M.CROWD_N} 人
共同的价值观和个人的价值观`;
      case 'context': { const c = M.CONTEXTS[M.ctxAt(s).k]; return `${c.time} · ${c.place}\n${c.occasion}: ${c.form}`; }
      case 'writer': return M.writerStep(M.U(s, 'writer'));
      case 'bridge': { const b = M.BRIDGES[M.bridgeAt(s).k]; return `${b.name}\n${b.holds ? "它稳住了:信息得以通过" : "没有可依托的东西:它掉下去了"}`; }
      case 'two': return `一个主张
${M.AUDS.map(a => `${a.name}: ${a.register}`).join(' · ')}`;
      case 'frame': return M.frameStep(M.U(s, 'frame')) || "再一次";
      case 'objection': { const k = M.objAt(s).k; return `反对意见 ${k + 1} / ${M.OBJ.n}:“${M.OBJECTIONS[k]}”
回答:${M.ANSWERS[k]}`; }
      case 'fit': { const i = [0, 1, 3, 2][M.fitAt(s).k]; return `试放(${M.CANDS[i]})
${i === M.FIT_KEY ? "符合目的和受众" : "一个好句子,放错了工作"}`; }
    }
    return '';
  },
});
