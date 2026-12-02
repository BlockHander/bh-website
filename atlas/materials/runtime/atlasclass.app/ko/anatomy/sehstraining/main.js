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
      case 'components': { const c = M.COMPONENTS[M.cycle(s, 'components', M.COMPONENTS.length).k]; return `${c.name} (${c.kind} 관련)
검사: ${c.test}`; }
      case 'overload': { const t = M.DAYS * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'overload')); return `${f(t, 1)}일째: 수행은 처음의 ${f(M.perfAt(t), 2)}배
${t < M.STOP ? "2일마다 훈련, 부하 증가" : "훈련 중단"} (예시)`; }
      case 'fitt': { const m = M.smooth(0.42, 0.56, M.U(s, 'fitt')) * (1 - M.smooth(0.9, 0.99, M.U(s, 'fitt'))), p = m < 0.5 ? M.PLAN_A : M.PLAN_B; return `${p.name}: ${M.sessions(p)} × ${p.min}분 = 주당 ${M.weekMin(p)}분
최대 심박수의 ${p.hr[0]}–${p.hr[1]}%`; }
      case 'zones': { const t = M.ZRUN * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'zones')); return `${f(t, 1)}분: ${Math.round(M.hrAt(t))} bpm
목표 ${Math.round(M.karvonen(M.TARGET[0]))}–${Math.round(M.karvonen(M.TARGET[1]))} bpm (카보넨)`; }
      case 'methods': { const m = M.METHODS[M.cycle(s, 'methods', 3).k]; return `${m.name}\n${m.is}`; }
      case 'circuit': { const k = M.cycle(s, 'circuit', M.STATIONS.length).k; return `${M.STATIONS.length}개 스테이션 중 ${k + 1}번째: ${M.STATIONS[k].toLowerCase()}
${M.WORK_S} s 운동, ${M.REST_S} s 이동 · 총 ${M.CIRCUIT_MIN}분`; }
      case 'period': { const w = M.WEEKS * 0.999 * M.U(s, 'period'); return `${Math.floor(w) + 1}주차: ${M.phaseAt(w).name.toLowerCase()}
훈련량 ${f(M.volAt(w), 2)} · 강도 ${f(M.intAt(w), 2)} (예시)`; }
      case 'warm': { const t = 60 * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'warm')), p = M.SESSION.find(x => t >= x.from && t < x.to) ?? M.SESSION[2]; return `${f(t, 0)}분: ${p.name.toLowerCase()}
${Math.round(M.sessHr(t))} bpm (예시)`; }
      case 'benefits': { const d = 7 * 0.999 * M.smooth(0.03, 0.85, M.U(s, 'benefits')); return `지금까지 중간 강도 활동 ${Math.round(M.cumAt(d))}분
WHO: 주당 ${M.WHO.adults.moderate[0]}–${M.WHO.adults.moderate[1]}분`; }
      case 'heart': return M.HEARTS.map(h => `${h.name.toLowerCase()}: ${h.hr} × ${h.sv} mL = ${f(M.Q(h), 2)} L/min`).join('\n');
      case 'groups': { const g = M.GROUPS[M.cycle(s, 'groups', 3).k]; return g.name; }
    }
    return '';
  },
});
