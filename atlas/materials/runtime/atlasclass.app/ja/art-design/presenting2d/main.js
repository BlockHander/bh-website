// Chapter 7: selected works and presenting, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: ['rel', 'ctx'], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wall': { const k = M.cycle(s, 'wall', M.SW.works).k; return `${M.SW.works}点中の作品${k + 1}${(page.look.rel || 0) > 0.5 ? (k < 3 ? "：関連している（赤い円）" : "：関連していない") : ''}
Selected Works：得点の${M.SW.weight}%`; }
      case 'synth': return `${M.STAGES[M.synthStage(M.U(s, 'synth'))]}
素材 · プロセス · アイデア`;
      case 'rubric': { const c = M.caseAt(s); return `文章：${M.WRITTEN_SHORT[c.written]}
${c.level}の水準の証拠 → 得点${c.score}${c.capped ? ' (capped)' : ''}`; }
      case 'fields': { const p = M.fieldsAt(M.U(s, 'fields')), e = p.strong ? M.STRONG : M.WEAK; return `${p.strong ? 'strong' : 'weak'}件の記入（仮想の例）
${M.SW_FIELDS.slice(0, 3).map(f => `${f.key} ${M.LEN(e[f.key])}/${f.max}`).join(' · ')}`; }
      case 'source': return `出典を示し、変化させる
画像の出典表記：最大${M.limit('citation')}文字`;
      case 'critique': return (page.look.ctx || 0) > 0.5 ? `コンテクスト：${M.CONTEXT.join(', ')}
作品がつくられ、見られた状況` : `${M.STEPS[M.cycle(s, 'critique', M.STEPS.length).k].name}
記述 → 分析 → 解釈 → 評価`;
      case 'photo': { const p = M.photoU(M.U(s, 'photo')); return `${M.photoStep(M.U(s, 'photo'))}\n${p.two > 0.5 ? `2つのランプ：縁は中心の${pc(M.TWO_LAMP)}` : `1つのランプ：遠い縁は近い縁の${pc(M.ONE_LAMP)}`}`; }
      case 'score': return `Selected Works ${M.SW.weight}% · Sustained Investigation ${M.SI.weight}%
2025年：${M.PASS}%が3以上の得点`;
      case 'choose': return `選んだもの：作品${M.CHOSEN.map(i => i + 1).join(', ')}
スキル + 統合、アイデアが見える`;
    }
    return '';
  },
});
