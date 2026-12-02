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
      case 'components': { const c = M.COMPONENTS[M.cycle(s, 'components', M.COMPONENTS.length).k]; return `${c.name}（${c.kind}関連）
テスト：${c.test}`; }
      case 'overload': { const t = M.DAYS * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'overload')); return `${f(t, 1)} 日目：パフォーマンスは開始時の ${f(M.perfAt(t), 2)} 倍
${t < M.STOP ? "2日ごとにトレーニング、負荷は上昇" : "トレーニングをやめた"}（例示）`; }
      case 'fitt': { const m = M.smooth(0.42, 0.56, M.U(s, 'fitt')) * (1 - M.smooth(0.9, 0.99, M.U(s, 'fitt'))), p = m < 0.5 ? M.PLAN_A : M.PLAN_B; return `${p.name}：${M.sessions(p)} × ${p.min} 分 = 週 ${M.weekMin(p)} 分
最大心拍数の ${p.hr[0]}〜${p.hr[1]}%`; }
      case 'zones': { const t = M.ZRUN * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'zones')); return `${f(t, 1)} 分：${Math.round(M.hrAt(t))} bpm
目標 ${Math.round(M.karvonen(M.TARGET[0]))}〜${Math.round(M.karvonen(M.TARGET[1]))} bpm（カルボーネン）`; }
      case 'methods': { const m = M.METHODS[M.cycle(s, 'methods', 3).k]; return `${m.name}\n${m.is}`; }
      case 'circuit': { const k = M.cycle(s, 'circuit', M.STATIONS.length).k; return `${M.STATIONS.length} 中の ${k + 1} 番目のステーション：${M.STATIONS[k].toLowerCase()}
${M.WORK_S} s 運動、${M.REST_S} s 移動 · 合計 ${M.CIRCUIT_MIN} 分`; }
      case 'period': { const w = M.WEEKS * 0.999 * M.U(s, 'period'); return `${Math.floor(w) + 1} 週目：${M.phaseAt(w).name.toLowerCase()}
量 ${f(M.volAt(w), 2)} · 強度 ${f(M.intAt(w), 2)}（例示）`; }
      case 'warm': { const t = 60 * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'warm')), p = M.SESSION.find(x => t >= x.from && t < x.to) ?? M.SESSION[2]; return `${f(t, 0)} 分：${p.name.toLowerCase()}
${Math.round(M.sessHr(t))} bpm（例示）`; }
      case 'benefits': { const d = 7 * 0.999 * M.smooth(0.03, 0.85, M.U(s, 'benefits')); return `ここまでの中強度の活動 ${Math.round(M.cumAt(d))} 分
WHO：週 ${M.WHO.adults.moderate[0]}〜${M.WHO.adults.moderate[1]} 分`; }
      case 'heart': return M.HEARTS.map(h => `${h.name.toLowerCase()}：${h.hr} × ${h.sv} mL = ${f(M.Q(h), 2)} L/min`).join('\n');
      case 'groups': { const g = M.GROUPS[M.cycle(s, 'groups', 3).k]; return g.name; }
    }
    return '';
  },
});
