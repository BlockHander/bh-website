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
dựa trên ${k.uses.map(i => M.ABILITIES[i].toLowerCase()).join(', ')}`; }
      case 'classify': { const k = M.CSKILLS[M.cycle(s, 'classify', M.CSKILLS.length).k]; return `${k.name}\n${M.CONTINUA.map((c, i) => k.at[i] < 0.5 ? c.ends[0] : c.ends[1]).join(' · ')}`; }
      case 'ipm': return "đầu vào → tri giác → quyết định → đầu ra\nphản hồi quay về đầu vào";
      case 'hick': { const n = Math.round(M.hickN(M.U(s, 'hick'))); return `N = ${n}: RT = ${M.HICK.a} + ${M.HICK.b} × ${f(Math.log2(n), 2)} = ${f(M.rt(n), 2)} s
RT đơn giản ${f(M.rt(1), 2)} s`; }
      case 'memory': return `giác quan: dưới một giây · STM: ${M.STM_ITEMS} ± 2 mục, 20–30 s
LTM: gần như không giới hạn`;
      case 'stages': { const n = M.SESSIONS * 0.999 * M.smooth(0.04, 0.88, M.U(s, 'stages')); return `${f(n)} buổi: giai đoạn ${M.STAGES[M.stageOf(n)].name.toLowerCase()}
thành tích ${f(100 * M.perfAt(n))}% mức tối đa (minh họa)`; }
      case 'practice': return `tập trung ${M.total(M.MASSED)} phút · phân tán ${M.DIST.blocks} × ${M.DIST.work} phút
xen ${M.DIST.rest} phút nghỉ (tổng ${M.total(M.DIST)} phút)`;
      case 'transfer': { const t = M.TRANSFER[M.cycle(s, 'transfer', 3).k]; return `${t.name} transfer\n${t.is}`; }
      case 'feedback': return `KR: ngắn ${f(100 * M.PUTT.short)} cm
KP: mặt gậy mở ${M.PUTT.face}° lúc chạm bóng`;
      case 'curves': { const c = M.CURVES[M.cycle(s, 'curves', M.CURVES.length).k]; return `${c.name}\n${c.is}`; }
      case 'selective': return `${M.CUES.filter(c => c.on).length} tín hiệu liên quan đi qua
${M.CUES.filter(c => !c.on).length} tín hiệu không liên quan bị lọc bỏ`;
      case 'nideffer': { const n = M.NIDEFFER[M.cycle(s, 'nideffer', 4).k]; return `${n.name}\n${n.ex}`; }
    }
    return '';
  },
});
