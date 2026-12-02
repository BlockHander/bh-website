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
      case 'curve': { const k = M.curveAt(M.U(s, 'curve')); return k ? `第 ${k} / ${M.OED.length} 场：${M.OED[k - 1].name}
${k > M.CLIMAX ? "高潮之后：张力下降" : "张力上升"}` : "Oedipus the King"; }
      case 'chain': { const p = M.chainP(M.U(s, 'chain')), k = Math.min(Math.round(p), M.NECK.length - 1); return `事件 ${k + 1} / ${M.NECK.length}：${M.NECK[k].name}
每一个都由前一个引起`; }
      case 'expo': return `${M.HOUR.paras.length} 个段落
在第 1 段埋下，在第 ${M.HOUR.end + 1} 段兑现`;
      case 'conflict': return "外部：男人们对女人们\n内部：法律对同情";
      case 'order': return M.orderW(M.U(s, 'order')) < 0.5 ? "页面上的顺序：I、II、III\n第 II 部分是闪回" : "故事里的顺序：II、I、III\nIII 发生在一瞬间";
      case 'pace': return `${n0(M.OWL[2].words)} / ${n0(M.OWL_WORDS)} 个词
用于坠落的那一瞬间`;
      case 'doors': return "两扇门；一扇打开\n故事在我们看到之前就结束了";
      case 'fold': return "第 1–8 行：绝望\n第 9 行，“Yet”：第 9–14 行，喜悦";
      case 'contrast': return `对照（antithesis）：${M.TWO.length} 对相互平衡的词组
悖论（paradox）：“${M.OXY[M.oxyAt(s).k].join(' ')}”`;
      case 'pattern': return `她输掉的 ${M.S130.length} 个比喻
然后是“And yet”`;
      case 'lines': { const r = M.linesU(M.U(s, 'lines')); return `第 ${r.line + 1} 行：以“${M.stopOf(M.FROST[r.line])}”结尾
${M.FROST.length} 行中有 ${M.FROST.filter(M.FULL).length} 个句号`; }
      case 'sonnet': return `封闭：${M.SON73.length} 行，4 + 4 + 4 + 2
开放：${M.WHIT.length} 行，没有固定格式`;
    }
    return '';
  },
});
