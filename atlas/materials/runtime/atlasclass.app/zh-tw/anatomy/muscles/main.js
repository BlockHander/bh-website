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
      case 'sarcomere': { const L = M.lenAt(M.U(s, 'sarcomere')), b = M.bands(L); return `肌節 ${L.toFixed(2)} · A 帶 ${b.A.toFixed(2)} · I 帶 ${b.I.toFixed(2)} · H 區 ${b.H.toFixed(2)}
示意單位:A 帶不變,I 帶與 H 區縮小`; }
      case 'crossbridge': { const k = M.stepAt(M.U(s, 'crossbridge')); return `第 ${k + 1} 步,共 ${M.STEPS.length} 步
${M.STEPS[k].say}`; }
      case 'twitch': { const t = M.U(s, 'twitch'); return `${t.toFixed(2)} s:張力是一次單收縮的 ${M.tensionAt(t).toFixed(2)} 倍
${M.phaseAt(t)}(示意)`; }
      case 'energy': { const t = M.SPAN * M.U(s, 'energy'); let b = M.SOURCES[0]; for (const x of M.SOURCES) if (x.f(t) > b.f(t)) b = x; return `激烈運動 ${Math.round(t)} s
主要來源:${b.name.toLowerCase()}(示意)`; }
      case 'lever': return `手肘彎曲 ${Math.round(M.angleAt(M.U(s, 'lever')))}°
施力 ${Math.round(M.EFFORT_N)} N 撐住 ${Math.round(M.LOAD_N)} N 的負荷(手臂水平)`;
    }
    return '';
  },
});
