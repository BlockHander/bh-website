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
      case 'arch': return page.lit === 'bare' ? "考察のない根拠は\n主張を支えない" : "論旨 ← 主張 ← 根拠\n考察が、それぞれを次につなぐ";
      case 'claim': return M.U(s, 'claim') < 0.44 ? "要約:語り直す、一行ずつ" : `主張:${M.CHARIOT_EV.length}個の細部を組み合わせて築かれる`;
      case 'defend': { const st = M.STATEMENTS[M.stateAt(s).k]; return `${st.key === 'claim' ? 'interpretation' : st.key === 'taste' ? 'preference' : st.key === 'wrong' ? 'misreading' : 'fact'}\n${st.verdict}`; }
      case 'para': { const n = Math.min(Math.floor(M.U(s, 'para') / 0.86 * M.PARA.length), M.PARA.length - 1); return `文 ${n + 1}/${M.PARA.length}:${M.PARA[n].role}`; }
      case 'loop': { const p = M.loopU(M.U(s, 'loop')); return p.turn < 0.5 ? (p.test > 0 ? "テキストが、その読みに抵抗する" : "根拠 → 最初の読み → テキストに戻る") : "読みが修正され、根拠が合う"; }
      case 'thesis': return "左:技法を並べる\n右:部分が次につながる主張";
      case 'path': return `${M.PATH.length}個の主張が順に → 論旨`;
      case 'embed': { const u = M.USES[M.useAt(s)]; return `根拠は${u.key}ことができる:
${u.how}`; }
      case 'cohere': return page.lit === 'punct' ? M.PUNCT.map(p => `${p.mark} ${p.name}`).join(' · ') : "and, but:対等 · although, because:対等でない";
      case 'clock': { const m = M.clockMin(M.U(s, 'clock')), c = M.CLOCK[M.phaseAt(m)]; return `${Math.floor(m)}/${M.CLOCK_MIN}分目
${c.name}(${c.min}分)`; }
      case 'prompt': return `散文の文章:${M.LEN.prose[0]}–${M.LEN.prose[1]}語
赤:毎年変わる部分`;
      case 'whole': return M.wholeU(M.U(s, 'whole')).tie < 0.05 ? "要約:そして…そして…" : `${M.WHOLE.length}個の場面 → 作品全体の1つの解釈`;
      case 'rubric': { const e = M.ESSAYS[M.essayAt(s).k]; return `${e.name}:${M.MAX}点中${M.total(e)}点
論旨 ${e.s[0]} · 根拠と考察 ${e.s[1]} · 洗練 ${e.s[2]}`; }
    }
    return '';
  },
});
