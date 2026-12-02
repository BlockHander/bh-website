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
      case 'sarcomere': { const L = M.lenAt(M.U(s, 'sarcomere')), b = M.bands(L); return `đơn vị co cơ ${L.toFixed(2)} · đới A ${b.A.toFixed(2)} · đới I ${b.I.toFixed(2)} · vùng H ${b.H.toFixed(2)}
đơn vị minh họa: đới A không đổi, đới I và vùng H nhỏ lại`; }
      case 'crossbridge': { const k = M.stepAt(M.U(s, 'crossbridge')); return `bước ${k + 1} trên ${M.STEPS.length}
${M.STEPS[k].say}`; }
      case 'twitch': { const t = M.U(s, 'twitch'); return `${t.toFixed(2)} s: lực căng ${M.tensionAt(t).toFixed(2)} × một cơn co đơn lẻ
${M.phaseAt(t)} (minh họa)`; }
      case 'energy': { const t = M.SPAN * M.U(s, 'energy'); let b = M.SOURCES[0]; for (const x of M.SOURCES) if (x.f(t) > b.f(t)) b = x; return `${Math.round(t)} s làm việc gắng sức
nguồn chính: ${b.name.toLowerCase()} (minh họa)`; }
      case 'lever': return `khuỷu tay gập ${Math.round(M.angleAt(M.U(s, 'lever')))}°
lực tác dụng ${Math.round(M.EFFORT_N)} N giữ một vật nặng ${Math.round(M.LOAD_N)} N (cánh tay nằm ngang)`;
    }
    return '';
  },
});
