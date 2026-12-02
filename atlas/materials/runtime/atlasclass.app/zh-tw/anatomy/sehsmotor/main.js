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
依賴 ${k.uses.map(i => M.ABILITIES[i].toLowerCase()).join(', ')}`; }
      case 'classify': { const k = M.CSKILLS[M.cycle(s, 'classify', M.CSKILLS.length).k]; return `${k.name}\n${M.CONTINUA.map((c, i) => k.at[i] < 0.5 ? c.ends[0] : c.ends[1]).join(' · ')}`; }
      case 'ipm': return "輸入 → 知覺 → 決策 → 輸出\n回饋回到輸入";
      case 'hick': { const n = Math.round(M.hickN(M.U(s, 'hick'))); return `N = ${n}：RT = ${M.HICK.a} + ${M.HICK.b} × ${f(Math.log2(n), 2)} = ${f(M.rt(n), 2)} s
簡單反應時 ${f(M.rt(1), 2)} s`; }
      case 'memory': return `感覺記憶：不到一秒 · 短時記憶：${M.STM_ITEMS} ± 2 項，20–30 s
長時記憶：幾乎沒有限制`;
      case 'stages': { const n = M.SESSIONS * 0.999 * M.smooth(0.04, 0.88, M.U(s, 'stages')); return `${f(n)} 次練習：${M.STAGES[M.stageOf(n)].name.toLowerCase()}階段
表現為最大值的 ${f(100 * M.perfAt(n))}%（示意）`; }
      case 'practice': return `集中練習 ${M.total(M.MASSED)} min · 分散練習 ${M.DIST.blocks} × ${M.DIST.work} min
中間休息 ${M.DIST.rest} min（共 ${M.total(M.DIST)} min）`;
      case 'transfer': { const t = M.TRANSFER[M.cycle(s, 'transfer', 3).k]; return `${t.name} transfer\n${t.is}`; }
      case 'feedback': return `KR：短了 ${f(100 * M.PUTT.short)} cm
KP：擊球時拍面開了 ${M.PUTT.face}°`;
      case 'curves': { const c = M.CURVES[M.cycle(s, 'curves', M.CURVES.length).k]; return `${c.name}\n${c.is}`; }
      case 'selective': return `${M.CUES.filter(c => c.on).length} 條相關線索通過
${M.CUES.filter(c => !c.on).length} 條無關線索被過濾掉`;
      case 'nideffer': { const n = M.NIDEFFER[M.cycle(s, 'nideffer', 4).k]; return `${n.name}\n${n.ex}`; }
    }
    return '';
  },
});
