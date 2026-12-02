// Chapter 6: literary argument, on the shared book.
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
      case 'arch': return page.lit === 'bare' ? "沒有評述的證據\n撐不起一個主張" : "論點 ← 主張 ← 證據\n評述把每一個與下一個連起來";
      case 'claim': return M.U(s, 'claim') < 0.44 ? "摘要:一行接一行地複述" : `主張:由 ${M.CHARIOT_EV.length} 個細節組合而成`;
      case 'defend': { const st = M.STATEMENTS[M.stateAt(s).k]; return `${st.key === 'claim' ? 'interpretation' : st.key === 'taste' ? 'preference' : st.key === 'wrong' ? 'misreading' : 'fact'}\n${st.verdict}`; }
      case 'para': { const n = Math.min(Math.floor(M.U(s, 'para') / 0.86 * M.PARA.length), M.PARA.length - 1); return `第 ${n + 1} 句，共 ${M.PARA.length} 句:${M.PARA[n].role}`; }
      case 'loop': { const p = M.loopU(M.U(s, 'loop')); return p.turn < 0.5 ? (p.test > 0 ? "文本抗拒這個解讀" : "證據 → 初步解讀 → 回到文本") : "解讀已修正;證據吻合"; }
      case 'thesis': return "左:列舉手法\n右:各部分層層推進的主張";
      case 'path': return `${M.PATH.length} 個主張依序排列 → 論點`;
      case 'embed': { const u = M.USES[M.useAt(s)]; return `證據可以${u.key}:
${u.how}`; }
      case 'cohere': return page.lit === 'punct' ? M.PUNCT.map(p => `${p.mark} ${p.name}`).join(' · ') : "and, but:對等 · although, because:不對等";
      case 'clock': { const m = M.clockMin(M.U(s, 'clock')), c = M.CLOCK[M.phaseAt(m)]; return `第 ${Math.floor(m)} 分鐘，共 ${M.CLOCK_MIN} 分鐘
${c.name}(${c.min} 分鐘)`; }
      case 'prompt': return `散文選文:${M.LEN.prose[0]}–${M.LEN.prose[1]} 字
紅色:每年改變的部分`;
      case 'whole': return M.wholeU(M.U(s, 'whole')).tie < 0.05 ? "摘要: and then … and then …" : `${M.WHOLE.length} 個片段 → 對整部作品的一種詮釋`;
      case 'rubric': { const e = M.ESSAYS[M.essayAt(s).k]; return `${e.name}:${M.MAX} 分中的 ${M.total(e)} 分
論點 ${e.s[0]} · 證據與評述 ${e.s[1]} · 老練度 ${e.s[2]}`; }
    }
    return '';
  },
});
