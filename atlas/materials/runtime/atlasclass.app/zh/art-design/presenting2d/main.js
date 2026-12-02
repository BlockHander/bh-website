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
      case 'wall': { const k = M.cycle(s, 'wall', M.SW.works).k; return `第 ${k + 1} 件作品，共 ${M.SW.works} 件${(page.look.rel || 0) > 0.5 ? (k < 3 ? "：相关（红色圆圈）" : "：不相关") : ''}
精选作品：占得分的 ${M.SW.weight}%`; }
      case 'synth': return `${M.STAGES[M.synthStage(M.U(s, 'synth'))]}
材料 · 过程 · 想法`;
      case 'rubric': { const c = M.caseAt(s); return `文字：${M.WRITTEN_SHORT[c.written]}
${c.level} 处的证据 → 得分 ${c.score}${c.capped ? ' (capped)' : ''}`; }
      case 'fields': { const p = M.fieldsAt(M.U(s, 'fields')), e = p.strong ? M.STRONG : M.WEAK; return `${p.strong ? 'strong' : 'weak'} 条填写内容（假设）
${M.SW_FIELDS.slice(0, 3).map(f => `${f.key} ${M.LEN(e[f.key])}/${f.max}`).join(' · ')}`; }
      case 'source': return `注明出处，并加以转化
图像出处：最多 ${M.limit('citation')} 个字符`;
      case 'critique': return (page.look.ctx || 0) > 0.5 ? `语境：${M.CONTEXT.join(', ')}
作品的创作与观看` : `${M.STEPS[M.cycle(s, 'critique', M.STEPS.length).k].name}
描述 → 分析 → 诠释 → 评价`;
      case 'photo': { const p = M.photoU(M.U(s, 'photo')); return `${M.photoStep(M.U(s, 'photo'))}\n${p.two > 0.5 ? `两盏灯：边缘为中心的 ${pc(M.TWO_LAMP)}` : `一盏灯：远边为近边的 ${pc(M.ONE_LAMP)}`}`; }
      case 'score': return `精选作品 ${M.SW.weight}% · 持续探究 ${M.SI.weight}%
2025 年：${M.PASS}% 得 3 分或更高`;
      case 'choose': return `选中：作品 ${M.CHOSEN.map(i => i + 1).join(', ')}
技能 + 综合，想法清晰可见`;
    }
    return '';
  },
});
