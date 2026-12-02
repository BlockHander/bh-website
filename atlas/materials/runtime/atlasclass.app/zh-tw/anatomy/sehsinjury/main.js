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
      case 'overuse': { const d = Math.floor(M.DAYS * M.smooth(0.45, 0.9, M.U(s, 'overuse'))); return `急性：一次負荷為承載能力的 ${M.SPIKE} 倍
過度使用：第 ${d} 天，承載能力 ${f(M.capAfter(d), 2)}，負荷 ${M.REP.load}`; }
      case 'soft': { const g = M.GRADES[M.cycle(s, 'soft', 3).k]; return `grade ${g.g}\n${g.is}`; }
      case 'bone': { const x = M.FRACTURES[M.cycle(s, 'bone', M.FRACTURES.length).k]; return `${x.name} fracture\n${x.is}`; }
      case 'knee': { const t = M.transAt(M.U(s, 'knee')); return `脛骨向前 ${f(t.mm, 1)} mm（示意）
ACL ${t.torn ? 'torn' : 'intact'}`; }
      case 'concussion': return `${M.RTS.length} 步漸進式迴歸，每步至少 ${M.STEP_H} h
有疑問，就先停下`;
      case 'warm': return `斷裂前吸收的能量（示意）
冷 ${f(M.E_COLD, 2)} · 熱 ${f(M.E_WARM, 2)}：+${f(100 * M.E_GAIN)}%`;
      case 'acwr': { const w = M.weekAt(M.U(s, 'acwr')); return `第 ${w + 1} 週：${M.WEEKS[w]} ÷ ${f(M.chronicAt(w))} = ${f(M.acwrAt(w), 2)}
${M.zoneOf(M.acwrAt(w))}`; }
      case 'healing': { const d = M.dayAt(M.U(s, 'healing')); let b = M.PHASES[0]; for (const p of M.PHASES) if (M.activity(p, d) > M.activity(b, d)) b = p; return `第 ${f(d, 1)} 天：${b.name.toLowerCase()}
${b.is}`; }
      case 'rehab': { const k = M.stageAt(M.U(s, 'rehab')); return `第 ${k + 1} 階段，共 ${M.STAGES.length} 個：${M.STAGES[k].name.toLowerCase()}
單腿跳測試 LSI ${f(M.LSI, 1)}%（及格 ≥ ${M.LSI_MIN}%）`; }
    }
    return '';
  },
});
