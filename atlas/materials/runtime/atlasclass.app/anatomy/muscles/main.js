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
      case 'sarcomere': { const L = M.lenAt(M.U(s, 'sarcomere')), b = M.bands(L); return `sarcomere ${L.toFixed(2)} · A band ${b.A.toFixed(2)} · I band ${b.I.toFixed(2)} · H zone ${b.H.toFixed(2)}\nillustrative units: A band constant, I band and H zone shrink`; }
      case 'crossbridge': { const k = M.stepAt(M.U(s, 'crossbridge')); return `step ${k + 1} of ${M.STEPS.length}\n${M.STEPS[k].say}`; }
      case 'twitch': { const t = M.U(s, 'twitch'); return `${t.toFixed(2)} s: tension ${M.tensionAt(t).toFixed(2)} × one twitch\n${M.phaseAt(t)} (illustrative)`; }
      case 'energy': { const t = M.SPAN * M.U(s, 'energy'); let b = M.SOURCES[0]; for (const x of M.SOURCES) if (x.f(t) > b.f(t)) b = x; return `${Math.round(t)} s of hard work\nmain source: ${b.name.toLowerCase()} (illustrative)`; }
      case 'lever': return `elbow flexed ${Math.round(M.angleAt(M.U(s, 'lever')))}°\neffort ${Math.round(M.EFFORT_N)} N holds a load of ${Math.round(M.LOAD_N)} N (arm horizontal)`;
    }
    return '';
  },
});
