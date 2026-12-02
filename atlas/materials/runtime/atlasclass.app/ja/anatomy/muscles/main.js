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
      case 'sarcomere': { const L = M.lenAt(M.U(s, 'sarcomere')), b = M.bands(L); return `サルコメア ${L.toFixed(2)} · A 帯 ${b.A.toFixed(2)} · I 帯 ${b.I.toFixed(2)} · H 帯 ${b.H.toFixed(2)}
説明用の単位：A 帯は一定。I 帯と H 帯は縮む`; }
      case 'crossbridge': { const k = M.stepAt(M.U(s, 'crossbridge')); return `手順 ${M.STEPS.length} 中 ${k + 1}
${M.STEPS[k].say}`; }
      case 'twitch': { const t = M.U(s, 'twitch'); return `${t.toFixed(2)} s：張力は単収縮の ${M.tensionAt(t).toFixed(2)} 倍
${M.phaseAt(t)}（説明用）`; }
      case 'energy': { const t = M.SPAN * M.U(s, 'energy'); let b = M.SOURCES[0]; for (const x of M.SOURCES) if (x.f(t) > b.f(t)) b = x; return `激しい運動 ${Math.round(t)} s
おもな供給源：${b.name.toLowerCase()}（説明用）`; }
      case 'lever': return `肘の屈曲 ${Math.round(M.angleAt(M.U(s, 'lever')))}°
力 ${Math.round(M.EFFORT_N)} N で、${Math.round(M.LOAD_N)} N の荷重を支える（腕は水平）`;
    }
    return '';
  },
});
