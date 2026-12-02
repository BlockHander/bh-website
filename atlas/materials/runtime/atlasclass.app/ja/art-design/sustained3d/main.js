// Chapter 5: the Sustained Investigation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const kind = p => p.kind === 'work' ? 'work' : p.kind === 'process' ? "制作過程の記録" : 'detail';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wall': { const k = M.wallCount(M.U(s, 'wall')); return `${M.N_IMAGES}枚中${k}枚${k ? `: ${kind(M.PLAN[k - 1])}` : ''}
ポートフォリオの得点の${Math.round(100 * M.SHARE.si)}%`; }
      case 'fields': { const w = M.fieldsU(M.U(s, 'fields')), [n, max] = M.FIELDS[1]; return `${n.toLowerCase()}:${max}文字中${Math.round(M.EX_LEN[n] * w)}文字
サイズ ${M.sizeStr(M.PLAN[M.EX_I])}`; }
      case 'practice': { const a = M.pracAt(M.U(s, 'practice')); return `${M.WOB.length}回中${a.k + 1}回目、コイル ${M.COILS}本中${a.coils}本目
ぶれ ±${M.WOB[a.k]} mm`; }
      case 'experiment': return `${M.TESTS[M.testAt(s).k].q}
対照はそのまま`;
      case 'revise': { const u = M.U(s, 'revise'); return `${M.reviseStep(u)}
望ましい状態との差 ${Math.round(100 * M.gapOf(u))}%`; }
      case 'path': { const k = M.pathAt(M.U(s, 'path')), p = M.PLAN[k]; return `画像 ${M.N_IMAGES}枚中${k + 1}枚目:${kind(p)}
サイズ ${M.sizeStr(p)}`; }
      case 'writing': { const u = M.U(s, 'writing'); return M.DRAFTS.map((d, j) => `プロンプト${j + 1}:${M.PROMPT_MAX}文字中${M.charsAt(d, u)}文字`).join('\n'); }
      case 'rubric': { const { k, u } = M.rubAt(s); return `${M.ROWS.map(r => `${r.key} ${M.tokenAt(r, k, u).drop > 0.9 ? M.tokenAt(r, k, u).sc : '·'}`).join('  ')}
各行は1~3で、行ごとに採点`; }
      case 'ai': { const k = M.aiAt(s).k; return k < M.STAGES.length ? `${M.STAGES[k]}での生成AI:可
出典を明記し、プロンプトの中で説明する` : "最終作品での生成AI:不可\n生徒自身が作った部分だけを採点"; }
    }
    return '';
  },
});
