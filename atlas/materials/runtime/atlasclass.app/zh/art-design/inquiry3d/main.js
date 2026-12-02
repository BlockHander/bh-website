// Chapter 4: inquiry and investigation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'path': { const k = M.pathK(M.U(s, 'path')); return `第${k + 1}件，共${M.PATH.length}件：打开了${pc(M.removed(M.PATH[k].v))}
一个探究贯穿所有作品`; }
      case 'doc': { const n = Math.min(Math.floor(M.docAt(M.U(s, 'doc')).n), M.FORMATS.length); return `已记录${n} / ${M.FORMATS.length}种方式
${n ? M.FORMATS[n - 1] : "一种体验"}`; }
      case 'theme': return `主题：“${M.THEME.name}”，无顺序
探究：基础${M.INQ.contact.map(pc).join(' → ')}`;
      case 'rank': return `${M.rankStep(M.U(s, 'rank'))}
最上面：15张中的第${M.QS[M.TOP].pot}张，“${M.QS[M.TOP].short}”`;
      case 'cycle': { const c = M.cycleAt(s); return `工作站：${M.STATIONS[c.k]}
第${c.lap + 1}圈，共${M.LAPS}圈`; }
      case 'context': { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return `同一件作品，×${c.scale}
观看${c.where}`; }
      case 'trad': { const d = M.TRAD[M.turn(s, 'trad', M.TRAD.length).k]; return `与${d.name}对照
${d.rel}`; }
      case 'select': { const p = M.PICKS[M.turn(s, 'select', M.PICKS.length).k]; return `${M.SEL.materials[p.m]} → ${M.SEL.processes[p.p]} → ${M.SEL.ideas[p.i]}
${M.COMBOS}种组合之一`; }
      case 'evaluate': return `${M.evalStep(M.U(s, 'evaluate'))}
${M.COMP.length}个组成部分，${M.LINKS}处联系`;
    }
    return '';
  },
});
