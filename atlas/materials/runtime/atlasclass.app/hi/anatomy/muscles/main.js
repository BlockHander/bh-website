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
      case 'sarcomere': { const L = M.lenAt(M.U(s, 'sarcomere')), b = M.bands(L); return `सार्कोमियर ${L.toFixed(2)} · A पट्टी ${b.A.toFixed(2)} · I पट्टी ${b.I.toFixed(2)} · H क्षेत्र ${b.H.toFixed(2)}
उदाहरण इकाइयाँ: A पट्टी स्थिर, I पट्टी और H क्षेत्र घटते हैं`; }
      case 'crossbridge': { const k = M.stepAt(M.U(s, 'crossbridge')); return `चरण ${M.STEPS.length} में से ${k + 1}
${M.STEPS[k].say}`; }
      case 'twitch': { const t = M.U(s, 'twitch'); return `${t.toFixed(2)} s: तनाव ${M.tensionAt(t).toFixed(2)} × एक ऐंठन
${M.phaseAt(t)} (उदाहरण)`; }
      case 'energy': { const t = M.SPAN * M.U(s, 'energy'); let b = M.SOURCES[0]; for (const x of M.SOURCES) if (x.f(t) > b.f(t)) b = x; return `कठिन काम के ${Math.round(t)} s
मुख्य स्रोत: ${b.name.toLowerCase()} (उदाहरण)`; }
      case 'lever': return `कोहनी ${Math.round(M.angleAt(M.U(s, 'lever')))}° मुड़ी हुई
प्रयास ${Math.round(M.EFFORT_N)} N, ${Math.round(M.LOAD_N)} N का भार थामता है (भुजा क्षैतिज)`;
    }
    return '';
  },
});
