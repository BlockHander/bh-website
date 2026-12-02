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
      case 'wall': { const k = M.cycle(s, 'wall', M.SW.works).k; return `第 ${k + 1} 件作品，共 ${M.SW.works} 件${(page.look.rel || 0) > 0.5 ? (k < 3 ? "：相關（紅色圓圈）" : "：不相關") : ''}
Selected Works：佔分數的 ${M.SW.weight}%`; }
      case 'synth': return `${M.STAGES[M.synthStage(M.U(s, 'synth'))]}
媒材 · 過程 · 想法`;
      case 'rubric': { const c = M.caseAt(s); return `文字：${M.WRITTEN_SHORT[c.written]}
證據在 ${c.level} → 分數 ${c.score}${c.capped ? ' (capped)' : ''}`; }
      case 'fields': { const p = M.fieldsAt(M.U(s, 'fields')), e = p.strong ? M.STRONG : M.WEAK; return `${p.strong ? 'strong' : 'weak'} 個項目（假設的）
${M.SW_FIELDS.slice(0, 3).map(f => `${f.key} ${M.LEN(e[f.key])}/${f.max}`).join(' · ')}`; }
      case 'source': return `註明出處，並加以轉化
影像出處：最多 ${M.limit('citation')} 個字元`;
      case 'critique': return (page.look.ctx || 0) > 0.5 ? `脈絡：${M.CONTEXT.join(', ')}
一件被創作、也被觀看的作品` : `${M.STEPS[M.cycle(s, 'critique', M.STEPS.length).k].name}
描述 → 分析 → 詮釋 → 評估`;
      case 'photo': { const p = M.photoU(M.U(s, 'photo')); return `${M.photoStep(M.U(s, 'photo'))}\n${p.two > 0.5 ? `兩盞燈：邊緣是中心的 ${pc(M.TWO_LAMP)}` : `一盞燈：遠邊是近邊的 ${pc(M.ONE_LAMP)}`}`; }
      case 'score': return `Selected Works ${M.SW.weight}% · Sustained Investigation ${M.SI.weight}%
2025 年：${M.PASS}% 得 3 分或以上`;
      case 'choose': return `選中：作品 ${M.CHOSEN.map(i => i + 1).join(', ')}
技巧 + 綜合，想法看得見`;
    }
    return '';
  },
});
