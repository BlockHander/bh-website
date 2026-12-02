// Chapter 12: injury, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f;
startBook({
  no: 12, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'risk': { const r = M.RISKS[M.cycle(s, 'risk', M.RISKS.length).k]; return `${r.name}: ${r.kind}\n${r.why}`; }
      case 'overuse': { const d = Math.floor(M.DAYS * M.smooth(0.45, 0.9, M.U(s, 'overuse'))); return `急性：許容量の ${M.SPIKE} 倍の負荷が1回
使い過ぎ：${d} 日目、許容量 ${f(M.capAfter(d), 2)}、負荷 ${M.REP.load}`; }
      case 'soft': { const g = M.GRADES[M.cycle(s, 'soft', 3).k]; return `grade ${g.g}\n${g.is}`; }
      case 'bone': { const x = M.FRACTURES[M.cycle(s, 'bone', M.FRACTURES.length).k]; return `${x.name} fracture\n${x.is}`; }
      case 'knee': { const t = M.transAt(M.U(s, 'knee')); return `脛骨が ${f(t.mm, 1)} mm 前方へ（例示）
前十字靱帯 ${t.torn ? 'torn' : 'intact'}`; }
      case 'concussion': return `${M.RTS.length} 段階の段階的復帰、1段階あたり ${M.STEP_H} 時間以上
迷ったら、休ませる`;
      case 'warm': return `破断までに吸収されるエネルギー（例示）
冷えた筋 ${f(M.E_COLD, 2)} · 温まった筋 ${f(M.E_WARM, 2)}：+${f(100 * M.E_GAIN)}%`;
      case 'acwr': { const w = M.weekAt(M.U(s, 'acwr')); return `${w + 1} 週目：${M.WEEKS[w]} ÷ ${f(M.chronicAt(w))} = ${f(M.acwrAt(w), 2)}
${M.zoneOf(M.acwrAt(w))}`; }
      case 'healing': { const d = M.dayAt(M.U(s, 'healing')); let b = M.PHASES[0]; for (const p of M.PHASES) if (M.activity(p, d) > M.activity(b, d)) b = p; return `${f(d, 1)} 日目：${b.name.toLowerCase()}
${b.is}`; }
      case 'rehab': { const k = M.stageAt(M.U(s, 'rehab')); return `${M.STAGES.length} 段階中 ${k + 1} 段階目：${M.STAGES[k].name.toLowerCase()}
ホップテスト LSI ${f(M.LSI, 1)}%（合格 ${M.LSI_MIN}% 以上）`; }
    }
    return '';
  },
});
