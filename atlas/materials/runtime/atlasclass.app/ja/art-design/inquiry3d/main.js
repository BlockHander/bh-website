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
      case 'path': { const k = M.pathK(M.U(s, 'path')); return `作品${k + 1}／${M.PATH.length}：${pc(M.removed(M.PATH[k].v))}が開いている
一つの探究がすべてを貫く`; }
      case 'doc': { const n = Math.min(Math.floor(M.docAt(M.U(s, 'doc')).n), M.FORMATS.length); return `${M.FORMATS.length}通りのうち${n}通りで記録
${n ? M.FORMATS[n - 1] : "体験"}`; }
      case 'theme': return `テーマ：「${M.THEME.name}」、順序なし
探究：土台${M.INQ.contact.map(pc).join(' → ')}`;
      case 'rank': return `${M.rankStep(M.U(s, 'rank'))}
一位：15のうち${M.QS[M.TOP].pot}、「${M.QS[M.TOP].short}」`;
      case 'cycle': { const c = M.cycleAt(s); return `ステーション：${M.STATIONS[c.k]}
${M.LAPS}周のうち${c.lap + 1}周目`; }
      case 'context': { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return `同じ作品、×${c.scale}
${c.where}から見る`; }
      case 'trad': { const d = M.TRAD[M.turn(s, 'trad', M.TRAD.length).k]; return `${d.name} と比べて
${d.rel}`; }
      case 'select': { const p = M.PICKS[M.turn(s, 'select', M.PICKS.length).k]; return `${M.SEL.materials[p.m]} → ${M.SEL.processes[p.p]} → ${M.SEL.ideas[p.i]}
${M.COMBOS} 通りの組み合わせのうちの1つ`; }
      case 'evaluate': return `${M.evalStep(M.U(s, 'evaluate'))}
構成要素 ${M.COMP.length}、つながり ${M.LINKS}`;
    }
    return '';
  },
});
