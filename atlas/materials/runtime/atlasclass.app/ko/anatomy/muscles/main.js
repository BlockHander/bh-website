// Chapter 3: muscles and movement, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'types': { const t = M.TYPES[M.cycle(s, 'types', 3).k]; return `${t.name} muscle: ${t.control}\n${t.where}`; }
      case 'hierarchy': { const l = M.LEVELS[M.cycle(s, 'hierarchy', M.LEVELS.length).k]; return `${l.name}\n${l.is}`; }
      case 'sarcomere': { const L = M.lenAt(M.U(s, 'sarcomere')), b = M.bands(L); return `근절 ${L.toFixed(2)} · A대 ${b.A.toFixed(2)} · I대 ${b.I.toFixed(2)} · H대 ${b.H.toFixed(2)}
예시 단위: A대는 일정, I대와 H대는 줄어듭니다`; }
      case 'crossbridge': { const k = M.stepAt(M.U(s, 'crossbridge')); return `${M.STEPS.length}단계 중 ${k + 1}단계
${M.STEPS[k].say}`; }
      case 'twitch': { const t = M.U(s, 'twitch'); return `${t.toFixed(2)} s: 장력은 단일 수축의 ${M.tensionAt(t).toFixed(2)}배
${M.phaseAt(t)} (예시)`; }
      case 'energy': { const t = M.SPAN * M.U(s, 'energy'); let b = M.SOURCES[0]; for (const x of M.SOURCES) if (x.f(t) > b.f(t)) b = x; return `힘든 운동 ${Math.round(t)} s
주된 공급원: ${b.name.toLowerCase()} (예시)`; }
      case 'lever': return `팔꿈치 ${Math.round(M.angleAt(M.U(s, 'lever')))}° 굽힘
힘 ${Math.round(M.EFFORT_N)} N으로 ${Math.round(M.LOAD_N)} N의 짐을 버팀(팔은 수평)`;
    }
    return '';
  },
});
