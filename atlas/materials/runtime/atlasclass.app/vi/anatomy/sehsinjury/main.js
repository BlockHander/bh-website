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
      case 'overuse': { const d = Math.floor(M.DAYS * M.smooth(0.45, 0.9, M.U(s, 'overuse'))); return `cấp tính: một lần tải bằng ${M.SPIKE} × khả năng chịu
quá tải: ngày ${d}, khả năng chịu ${f(M.capAfter(d), 2)} so với tải ${M.REP.load}`; }
      case 'soft': { const g = M.GRADES[M.cycle(s, 'soft', 3).k]; return `grade ${g.g}\n${g.is}`; }
      case 'bone': { const x = M.FRACTURES[M.cycle(s, 'bone', M.FRACTURES.length).k]; return `${x.name} fracture\n${x.is}`; }
      case 'knee': { const t = M.transAt(M.U(s, 'knee')); return `xương chày ${f(t.mm, 1)} mm ra trước (minh họa)
ACL ${t.torn ? 'torn' : 'intact'}`; }
      case 'concussion': return `quay lại theo ${M.RTS.length} bước tăng dần, ≥ ${M.STEP_H} giờ mỗi bước
nếu còn nghi ngờ, hãy cho nghỉ`;
      case 'warm': return `năng lượng hấp thụ trước khi đứt (minh họa)
lạnh ${f(M.E_COLD, 2)} · đã khởi động ${f(M.E_WARM, 2)}: +${f(100 * M.E_GAIN)}%`;
      case 'acwr': { const w = M.weekAt(M.U(s, 'acwr')); return `tuần ${w + 1}: ${M.WEEKS[w]} ÷ ${f(M.chronicAt(w))} = ${f(M.acwrAt(w), 2)}
${M.zoneOf(M.acwrAt(w))}`; }
      case 'healing': { const d = M.dayAt(M.U(s, 'healing')); let b = M.PHASES[0]; for (const p of M.PHASES) if (M.activity(p, d) > M.activity(b, d)) b = p; return `ngày ${f(d, 1)}: ${b.name.toLowerCase()}
${b.is}`; }
      case 'rehab': { const k = M.stageAt(M.U(s, 'rehab')); return `giai đoạn ${k + 1} trên ${M.STAGES.length}: ${M.STAGES[k].name.toLowerCase()}
chỉ số đối xứng chi (LSI) của bài nhảy ${f(M.LSI, 1)}% (đạt ≥ ${M.LSI_MIN}%)`; }
    }
    return '';
  },
});
