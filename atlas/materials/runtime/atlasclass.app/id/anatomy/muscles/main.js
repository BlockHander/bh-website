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
      case 'sarcomere': { const L = M.lenAt(M.U(s, 'sarcomere')), b = M.bands(L); return `sarkomer ${L.toFixed(2)} · pita A ${b.A.toFixed(2)} · pita I ${b.I.toFixed(2)} · zona H ${b.H.toFixed(2)}
satuan ilustrasi: pita A tetap, pita I dan zona H menyusut`; }
      case 'crossbridge': { const k = M.stepAt(M.U(s, 'crossbridge')); return `langkah ${k + 1} dari ${M.STEPS.length}
${M.STEPS[k].say}`; }
      case 'twitch': { const t = M.U(s, 'twitch'); return `${t.toFixed(2)} s: tegangan ${M.tensionAt(t).toFixed(2)} × satu kedutan
${M.phaseAt(t)} (ilustrasi)`; }
      case 'energy': { const t = M.SPAN * M.U(s, 'energy'); let b = M.SOURCES[0]; for (const x of M.SOURCES) if (x.f(t) > b.f(t)) b = x; return `${Math.round(t)} s kerja keras
sumber utama: ${b.name.toLowerCase()} (ilustrasi)`; }
      case 'lever': return `siku menekuk ${Math.round(M.angleAt(M.U(s, 'lever')))}°
usaha ${Math.round(M.EFFORT_N)} N menahan beban ${Math.round(M.LOAD_N)} N (lengan mendatar)`;
    }
    return '';
  },
});
