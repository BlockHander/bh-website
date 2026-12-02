// Unit 2 of AP European History: the Age of Reformation, c. 1450–1648, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const last = a => a.length ? a[a.length - 1] : null;

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 26 : clock }),   // 26 s: the cover near 1600, the Protestant north at full stretch
  readout({ c }, page) {
    switch (page.scene) {
      case 'conf': { const y = M.confYear(c), r = M.FAITH_NOW(y), lost = M.protLost(y); return `${Math.round(y)}\n${r.length ? `最新のプロテスタント：${last(r)}` : "西方キリスト教世界はまだ一つの教会"}${lost.length ? `
取り戻した：${last(lost)}` : ''}`; }
      case 'ctx': { const y = M.ctxYear(c), e = M.ctxEvent(y); return `${Math.round(y)}${e ? `\n${e.name}, ${e.y}: ${e.note}` : ''}`; }
      case 'luther': return `${Math.round(M.pressYear(c))}
ルターのドイツ語の著作、${M.PRINT.span[0]}〜${M.PRINT.span[1]}年：次の${M.PRINT.rivals}人の著作者を合わせたより多い`;
      case 'branch': { const y = M.branchYear(c); return `${Math.round(y)}\n${['lut', 'ref', 'ang'].map(k => `${M.BRANCHES[k].name} ${M.branchNow(k, y).length}`).join(' · ')} lands`; }
      case 'wars': { const y = M.warYear(c), b = M.battleAt(y); return `${Math.round(y)}${b ? `\n${b.name}, ${b.y} (${b.war})` : ''}`; }
      case 'trent': { const y = M.trentYear(c), d = M.decreeAt(y); return `${Math.round(y)} · 第${M.sessionAt(y)}会期（全${M.TRENT.sessions}会期）${d ? `
第${d.s}会期：${d.name}` : ''}`; }
      case 'soc': { const m = M.monthOf(c); return `${M.MONTHS[Math.min(11, Math.floor(m))]}\n${M.seasonAt(m).name}`; }
      case 'art': return `マニエリスムの人物：身長 ×${M.stretch(c).toFixed(2)}
天蓋：${M.art('bernini').when}`;
      case 'cause': return `${M.NODES.length}の展開 · ${M.EDGES.length}のつながり`;
      default: return '';
    }
  },
});
