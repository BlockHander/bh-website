// Chapter 3: plot and structure, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n0 = n => n.toLocaleString('en-US');

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['reveal', 'irony'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'curve': { const k = M.curveAt(M.U(s, 'curve')); return k ? `第 ${k} 場，共 ${M.OED.length} 場：${M.OED[k - 1].name}
${k > M.CLIMAX ? "高潮之後：張力下降" : "張力上升"}` : "Oedipus the King"; }
      case 'chain': { const p = M.chainP(M.U(s, 'chain')), k = Math.min(Math.round(p), M.NECK.length - 1); return `第 ${k + 1} 件事，共 ${M.NECK.length} 件：${M.NECK[k].name}
每一件都由前一件造成`; }
      case 'expo': return `${M.HOUR.paras.length} 個段落
在第 1 段埋下，在第 ${M.HOUR.end + 1} 段收回`;
      case 'conflict': return "外部：男人對抗女人\n內部：法律對抗同情";
      case 'order': return M.orderW(M.U(s, 'order')) < 0.5 ? "書頁上的順序：I, II, III\n第 II 部分是倒敘" : "故事中的順序：II, I, III\n第 III 部分發生在一瞬間";
      case 'pace': return `${n0(M.OWL_WORDS)} 字中的 ${n0(M.OWL[2].words)} 字
用於墜落的那一瞬間`;
      case 'doors': return "兩扇門；一扇打開\n故事在我們看見之前就結束了";
      case 'fold': return "第 1–8 行：絕望\n第 9 行，“Yet”：第 9–14 行，喜悅";
      case 'contrast': return `對照（antithesis）：${M.TWO.length} 組平衡的成對
矛盾修辭（paradox）：“${M.OXY[M.oxyAt(s).k].join(' ')}”`;
      case 'pattern': return `她輸掉的 ${M.S130.length} 個比較
接著 “And yet”`;
      case 'lines': { const r = M.linesU(M.U(s, 'lines')); return `第 ${r.line + 1} 行：以 “${M.stopOf(M.FROST[r.line])}” 結尾
${M.FROST.length} 行中有 ${M.FROST.filter(M.FULL).length} 個句號`; }
      case 'sonnet': return `封閉：${M.SON73.length} 行，4 + 4 + 4 + 2
開放：${M.WHIT.length} 行，沒有固定格式`;
    }
    return '';
  },
});
