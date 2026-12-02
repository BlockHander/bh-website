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
      case 'sarcomere': { const L = M.lenAt(M.U(s, 'sarcomere')), b = M.bands(L); return `sarcômero ${L.toFixed(2)} · banda A ${b.A.toFixed(2)} · banda I ${b.I.toFixed(2)} · zona H ${b.H.toFixed(2)}
unidades ilustrativas: a banda A fica constante, a banda I e a zona H diminuem`; }
      case 'crossbridge': { const k = M.stepAt(M.U(s, 'crossbridge')); return `etapa ${k + 1} de ${M.STEPS.length}
${M.STEPS[k].say}`; }
      case 'twitch': { const t = M.U(s, 'twitch'); return `${t.toFixed(2)} s: tensão ${M.tensionAt(t).toFixed(2)} × um abalo
${M.phaseAt(t)} (ilustrativo)`; }
      case 'energy': { const t = M.SPAN * M.U(s, 'energy'); let b = M.SOURCES[0]; for (const x of M.SOURCES) if (x.f(t) > b.f(t)) b = x; return `${Math.round(t)} s de esforço intenso
fonte principal: ${b.name.toLowerCase()} (ilustrativo)`; }
      case 'lever': return `cotovelo flexionado ${Math.round(M.angleAt(M.U(s, 'lever')))}°
um esforço de ${Math.round(M.EFFORT_N)} N sustenta uma carga de ${Math.round(M.LOAD_N)} N (braço na horizontal)`;
    }
    return '';
  },
});
