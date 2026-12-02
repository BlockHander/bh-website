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
${k.uses.map(i => M.ABILITIES[i].toLowerCase()).join(', ')} を利用する`; }
      case 'classify': { const k = M.CSKILLS[M.cycle(s, 'classify', M.CSKILLS.length).k]; return `${k.name}\n${M.CONTINUA.map((c, i) => k.at[i] < 0.5 ? c.ends[0] : c.ends[1]).join(' · ')}`; }
      case 'ipm': return "入力 → 知覚 → 意思決定 → 出力\nフィードバックが入力に戻る";
      case 'hick': { const n = Math.round(M.hickN(M.U(s, 'hick'))); return `N = ${n}：RT = ${M.HICK.a} + ${M.HICK.b} × ${f(Math.log2(n), 2)} = ${f(M.rt(n), 2)} s
単純反応時間 ${f(M.rt(1), 2)} s`; }
      case 'memory': return `感覚貯蔵：1秒未満 · 短期記憶：${M.STM_ITEMS} ± 2 項目、20〜30 s
長期記憶：事実上無制限`;
      case 'stages': { const n = M.SESSIONS * 0.999 * M.smooth(0.04, 0.88, M.U(s, 'stages')); return `${f(n)} セッション：${M.STAGES[M.stageOf(n)].name.toLowerCase()} 段階
パフォーマンスは最大の ${f(100 * M.perfAt(n))}%（例示）`; }
      case 'practice': return `集中 ${M.total(M.MASSED)} 分 · 分散 ${M.DIST.blocks} × ${M.DIST.work} 分
${M.DIST.rest} 分の休みをはさんで（合計 ${M.total(M.DIST)} 分）`;
      case 'transfer': { const t = M.TRANSFER[M.cycle(s, 'transfer', 3).k]; return `${t.name} transfer\n${t.is}`; }
      case 'feedback': return `結果の知識：${f(100 * M.PUTT.short)} cm 手前
パフォーマンスの知識：インパクト時にフェースが ${M.PUTT.face}° 開いていた`;
      case 'curves': { const c = M.CURVES[M.cycle(s, 'curves', M.CURVES.length).k]; return `${c.name}\n${c.is}`; }
      case 'selective': return `${M.CUES.filter(c => c.on).length} 個の関連する手がかりが通る
${M.CUES.filter(c => !c.on).length} 個の無関係な手がかりは除かれる`;
      case 'nideffer': { const n = M.NIDEFFER[M.cycle(s, 'nideffer', 4).k]; return `${n.name}\n${n.ex}`; }
    }
    return '';
  },
});
