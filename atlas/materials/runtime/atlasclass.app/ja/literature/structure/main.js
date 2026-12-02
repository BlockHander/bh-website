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
      case 'curve': { const k = M.curveAt(M.U(s, 'curve')); return k ? `場面 ${M.OED.length} 中 ${k}:${M.OED[k - 1].name}
${k > M.CLIMAX ? "クライマックスのあと:緊張が下がる" : "緊張が高まる"}` : "Oedipus the King"; }
      case 'chain': { const p = M.chainP(M.U(s, 'chain')), k = Math.min(Math.round(p), M.NECK.length - 1); return `出来事 ${M.NECK.length} 中 ${k + 1}:${M.NECK[k].name}
どれも直前のものが原因`; }
      case 'expo': return `${M.HOUR.paras.length} 段落
1つ目に仕込まれ、${M.HOUR.end + 1} 個目で回収される`;
      case 'conflict': return "外的:男たち対女たち\n内的:法対同情";
      case 'order': return M.orderW(M.U(s, 'order')) < 0.5 ? "ページ上の順序:I, II, III\nPart II は flashback" : "物語の順序:II, I, III\nIII は一瞬の出来事";
      case 'pace': return `${n0(M.OWL_WORDS)} 語中 ${n0(M.OWL[2].words)} 語
落下の一瞬のために`;
      case 'doors': return "2つの扉、1つが開く\n物語は私たちが見る前に終わる";
      case 'fold': return "1–8行目:絶望\n9行目、“Yet”:9–14行目、喜び";
      case 'contrast': return `antithesis:つり合う対 ${M.TWO.length} 組
paradox:“${M.OXY[M.oxyAt(s).k].join(' ')}”`;
      case 'pattern': return `彼女が負ける比較 ${M.S130.length} 個
そして “And yet”`;
      case 'lines': { const r = M.linesU(M.U(s, 'lines')); return `${r.line + 1}行目:“${M.stopOf(M.FROST[r.line])}” で終わる
${M.FROST.length}行中、句点 ${M.FROST.filter(M.FULL).length} 個`; }
      case 'sonnet': return `閉じた:${M.SON73.length}行、4 + 4 + 4 + 2
開いた:${M.WHIT.length}行、決まった型なし`;
    }
    return '';
  },
});
