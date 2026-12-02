// Chapter 13: motor learning, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f;
startBook({
  no: 13, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ability': { const k = M.SKILLS[M.cycle(s, 'ability', M.SKILLS.length).k]; return `${k.name}
依赖 ${k.uses.map(i => M.ABILITIES[i].toLowerCase()).join(', ')}`; }
      case 'classify': { const k = M.CSKILLS[M.cycle(s, 'classify', M.CSKILLS.length).k]; return `${k.name}\n${M.CONTINUA.map((c, i) => k.at[i] < 0.5 ? c.ends[0] : c.ends[1]).join(' · ')}`; }
      case 'ipm': return "输入 → 知觉 → 决策 → 输出\n反馈回到输入";
      case 'hick': { const n = Math.round(M.hickN(M.U(s, 'hick'))); return `N = ${n}：RT = ${M.HICK.a} + ${M.HICK.b} × ${f(Math.log2(n), 2)} = ${f(M.rt(n), 2)} s
简单反应时 ${f(M.rt(1), 2)} s`; }
      case 'memory': return `感觉记忆：不到一秒 · 短时记忆：${M.STM_ITEMS} ± 2 项，20–30 s
长时记忆：几乎没有限制`;
      case 'stages': { const n = M.SESSIONS * 0.999 * M.smooth(0.04, 0.88, M.U(s, 'stages')); return `${f(n)} 次练习：${M.STAGES[M.stageOf(n)].name.toLowerCase()}阶段
表现为最大值的 ${f(100 * M.perfAt(n))}%（示意）`; }
      case 'practice': return `集中练习 ${M.total(M.MASSED)} min · 分散练习 ${M.DIST.blocks} × ${M.DIST.work} min
中间休息 ${M.DIST.rest} min（共 ${M.total(M.DIST)} min）`;
      case 'transfer': { const t = M.TRANSFER[M.cycle(s, 'transfer', 3).k]; return `${t.name} transfer\n${t.is}`; }
      case 'feedback': return `KR：短了 ${f(100 * M.PUTT.short)} cm
KP：击球时拍面开了 ${M.PUTT.face}°`;
      case 'curves': { const c = M.CURVES[M.cycle(s, 'curves', M.CURVES.length).k]; return `${c.name}\n${c.is}`; }
      case 'selective': return `${M.CUES.filter(c => c.on).length} 条相关线索通过
${M.CUES.filter(c => !c.on).length} 条无关线索被过滤掉`;
      case 'nideffer': { const n = M.NIDEFFER[M.cycle(s, 'nideffer', 4).k]; return `${n.name}\n${n.ex}`; }
    }
    return '';
  },
});
