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
      case 'sarcomere': { const L = M.lenAt(M.U(s, 'sarcomere')), b = M.bands(L); return `肌节 ${L.toFixed(2)} · A 带 ${b.A.toFixed(2)} · I 带 ${b.I.toFixed(2)} · H 区 ${b.H.toFixed(2)}
示意单位:A 带不变,I 带和 H 区缩短`; }
      case 'crossbridge': { const k = M.stepAt(M.U(s, 'crossbridge')); return `第 ${k + 1} 步，共 ${M.STEPS.length} 步
${M.STEPS[k].say}`; }
      case 'twitch': { const t = M.U(s, 'twitch'); return `${t.toFixed(2)} s:张力是单次抽搐的 ${M.tensionAt(t).toFixed(2)} 倍
${M.phaseAt(t)}(示意)`; }
      case 'energy': { const t = M.SPAN * M.U(s, 'energy'); let b = M.SOURCES[0]; for (const x of M.SOURCES) if (x.f(t) > b.f(t)) b = x; return `剧烈活动 ${Math.round(t)} s
主要来源:${b.name.toLowerCase()}(示意)`; }
      case 'lever': return `肘部屈曲 ${Math.round(M.angleAt(M.U(s, 'lever')))}°
用力 ${Math.round(M.EFFORT_N)} N 托住 ${Math.round(M.LOAD_N)} N 的重物(手臂水平)`;
    }
    return '';
  },
});
