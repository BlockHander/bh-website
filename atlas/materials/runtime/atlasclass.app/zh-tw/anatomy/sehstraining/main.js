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
      case 'components': { const c = M.COMPONENTS[M.cycle(s, 'components', M.COMPONENTS.length).k]; return `${c.name}（與${c.kind}相關）
測試：${c.test}`; }
      case 'overload': { const t = M.DAYS * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'overload')); return `第 ${f(t, 1)} 天：表現為起點的 ${f(M.perfAt(t), 2)} 倍
${t < M.STOP ? "每 2 天訓練一次，負荷不斷增加" : "訓練停止"}（示意）`; }
      case 'fitt': { const m = M.smooth(0.42, 0.56, M.U(s, 'fitt')) * (1 - M.smooth(0.9, 0.99, M.U(s, 'fitt'))), p = m < 0.5 ? M.PLAN_A : M.PLAN_B; return `${p.name}：${M.sessions(p)} × ${p.min} min = 每週 ${M.weekMin(p)} min
在 ${p.hr[0]}–${p.hr[1]}% HRmax`; }
      case 'zones': { const t = M.ZRUN * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'zones')); return `${f(t, 1)} min：${Math.round(M.hrAt(t))} bpm
目標 ${Math.round(M.karvonen(M.TARGET[0]))}–${Math.round(M.karvonen(M.TARGET[1]))} bpm（卡沃寧法）`; }
      case 'methods': { const m = M.METHODS[M.cycle(s, 'methods', 3).k]; return `${m.name}\n${m.is}`; }
      case 'circuit': { const k = M.cycle(s, 'circuit', M.STATIONS.length).k; return `第 ${k + 1} 站，共 ${M.STATIONS.length} 站：${M.STATIONS[k].toLowerCase()}
練習 ${M.WORK_S} s，轉換 ${M.REST_S} s · 共 ${M.CIRCUIT_MIN} min`; }
      case 'period': { const w = M.WEEKS * 0.999 * M.U(s, 'period'); return `第 ${Math.floor(w) + 1} 週：${M.phaseAt(w).name.toLowerCase()}
訓練量 ${f(M.volAt(w), 2)} · 強度 ${f(M.intAt(w), 2)}（示意）`; }
      case 'warm': { const t = 60 * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'warm')), p = M.SESSION.find(x => t >= x.from && t < x.to) ?? M.SESSION[2]; return `${f(t, 0)} min：${p.name.toLowerCase()}
${Math.round(M.sessHr(t))} bpm（示意）`; }
      case 'benefits': { const d = 7 * 0.999 * M.smooth(0.03, 0.85, M.U(s, 'benefits')); return `到目前為止中等強度活動 ${Math.round(M.cumAt(d))} min
世界衛生組織：每週 ${M.WHO.adults.moderate[0]}–${M.WHO.adults.moderate[1]} min`; }
      case 'heart': return M.HEARTS.map(h => `${h.name.toLowerCase()}：${h.hr} × ${h.sv} mL = ${f(M.Q(h), 2)} L/min`).join('\n');
      case 'groups': { const g = M.GROUPS[M.cycle(s, 'groups', 3).k]; return g.name; }
    }
    return '';
  },
});
