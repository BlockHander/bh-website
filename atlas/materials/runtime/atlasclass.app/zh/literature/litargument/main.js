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
      case 'arch': return page.lit === 'bare' ? "没有评述的证据\n撑不住论断" : "论点 ← 论断 ← 证据\n评述把每一层连到下一层";
      case 'claim': return M.U(s, 'claim') < 0.44 ? "概述：一行一行地复述" : `论断：由 ${M.CHARIOT_EV.length} 个细节组合而成`;
      case 'defend': { const st = M.STATEMENTS[M.stateAt(s).k]; return `${st.key === 'claim' ? 'interpretation' : st.key === 'taste' ? 'preference' : st.key === 'wrong' ? 'misreading' : 'fact'}\n${st.verdict}`; }
      case 'para': { const n = Math.min(Math.floor(M.U(s, 'para') / 0.86 * M.PARA.length), M.PARA.length - 1); return `第 ${n + 1} / ${M.PARA.length} 句：${M.PARA[n].role}`; }
      case 'loop': { const p = M.loopU(M.U(s, 'loop')); return p.turn < 0.5 ? (p.test > 0 ? "文本抵制这种解读" : "证据 → 初步解读 → 回到文本") : "解读已修改；证据对得上了"; }
      case 'thesis': return "左：只点出手法\n右：各部分层层递进的论断";
      case 'path': return `${M.PATH.length} 个依次排列的论断 → 论点`;
      case 'embed': { const u = M.USES[M.useAt(s)]; return `证据的一种作用，${u.key}：
${u.how}`; }
      case 'cohere': return page.lit === 'punct' ? M.PUNCT.map(p => `${p.mark} ${p.name}`).join(' · ') : "and、but：地位相等 · although、because：地位不等";
      case 'clock': { const m = M.clockMin(M.U(s, 'clock')), c = M.CLOCK[M.phaseAt(m)]; return `第 ${Math.floor(m)} / ${M.CLOCK_MIN} 分钟
${c.name}（${c.min} 分钟）`; }
      case 'prompt': return `散文选文：${M.LEN.prose[0]}–${M.LEN.prose[1]} 词
红色：每年变化的部分`;
      case 'whole': return M.wholeU(M.U(s, 'whole')).tie < 0.05 ? "概述：然后…… 然后……" : `${M.WHOLE.length} 个时刻 → 对整体的一种解读`;
      case 'rubric': { const e = M.ESSAYS[M.essayAt(s).k]; return `${e.name}：${M.MAX} 分中的 ${M.total(e)} 分
论点 ${e.s[0]} · 证据与评述 ${e.s[1]} · 深度见解 ${e.s[2]}`; }
    }
    return '';
  },
});
