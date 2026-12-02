// Chapter 6: training, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f;
startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'components': { const c = M.COMPONENTS[M.cycle(s, 'components', M.COMPONENTS.length).k]; return `${c.name} (liên quan ${c.kind})
kiểm tra: ${c.test}`; }
      case 'overload': { const t = M.DAYS * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'overload')); return `ngày ${f(t, 1)}: thành tích ${f(M.perfAt(t), 2)} × ban đầu
${t < M.STOP ? "tập luyện cứ 2 ngày một lần, tải tăng dần" : "ngừng tập luyện"} (minh họa)`; }
      case 'fitt': { const m = M.smooth(0.42, 0.56, M.U(s, 'fitt')) * (1 - M.smooth(0.9, 0.99, M.U(s, 'fitt'))), p = m < 0.5 ? M.PLAN_A : M.PLAN_B; return `${p.name}: ${M.sessions(p)} × ${p.min} phút = ${M.weekMin(p)} phút mỗi tuần
ở ${p.hr[0]}–${p.hr[1]}% HRmax`; }
      case 'zones': { const t = M.ZRUN * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'zones')); return `${f(t, 1)} phút: ${Math.round(M.hrAt(t))} bpm
mục tiêu ${Math.round(M.karvonen(M.TARGET[0]))}–${Math.round(M.karvonen(M.TARGET[1]))} bpm (Karvonen)`; }
      case 'methods': { const m = M.METHODS[M.cycle(s, 'methods', 3).k]; return `${m.name}\n${m.is}`; }
      case 'circuit': { const k = M.cycle(s, 'circuit', M.STATIONS.length).k; return `trạm ${k + 1} trên ${M.STATIONS.length}: ${M.STATIONS[k].toLowerCase()}
${M.WORK_S} s tập, ${M.REST_S} s di chuyển · tổng ${M.CIRCUIT_MIN} phút`; }
      case 'period': { const w = M.WEEKS * 0.999 * M.U(s, 'period'); return `tuần ${Math.floor(w) + 1}: ${M.phaseAt(w).name.toLowerCase()}
khối lượng ${f(M.volAt(w), 2)} · cường độ ${f(M.intAt(w), 2)} (minh họa)`; }
      case 'warm': { const t = 60 * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'warm')), p = M.SESSION.find(x => t >= x.from && t < x.to) ?? M.SESSION[2]; return `${f(t, 0)} phút: ${p.name.toLowerCase()}
${Math.round(M.sessHr(t))} bpm (minh họa)`; }
      case 'benefits': { const d = 7 * 0.999 * M.smooth(0.03, 0.85, M.U(s, 'benefits')); return `${Math.round(M.cumAt(d))} phút hoạt động vừa phải cho đến nay
WHO: ${M.WHO.adults.moderate[0]}–${M.WHO.adults.moderate[1]} phút mỗi tuần`; }
      case 'heart': return M.HEARTS.map(h => `${h.name.toLowerCase()}: ${h.hr} × ${h.sv} mL = ${f(M.Q(h), 2)} L/min`).join('\n');
      case 'groups': { const g = M.GROUPS[M.cycle(s, 'groups', 3).k]; return g.name; }
    }
    return '';
  },
});
