// Chapter 2: setting, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const hm = m => { const t = 210 + m; return `${Math.floor(t / 60) % 12 || 12}:${String(Math.round(t % 60)).padStart(2, '0')}`; };

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['walk'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'contrast': { const u = M.U(s, 'contrast'); return `Catherine: ${u < 0.4 ? "afuera, en el páramo" : u < 0.6 ? `${M.GRANGE_WEEKS} semanas en Grange` : "de vuelta en casa, cambiada"}
tormenta y salvajismo · refugio y buenos modales`; }
      case 'nest': { const p = M.nestU(M.U(s, 'nest')), k = p.tier.filter(t => t > 0.6).length; return `dónde: ${k ? M.PLACES[k - 1] : '…'}
cuándo: ${p.lamps > 0.5 ? M.TIMES[2] : M.TIMES[1]}`; }
      case 'slope': return page.look.walk ? "colina abajo, al anochecer\nde la fiesta a la casa del muerto" : "cuesta arriba: los Sheridan\nal pie: el callejón";
      case 'usher': { const k = Math.min(Math.floor(M.usherU(M.U(s, 'usher')).go), M.USHER_MARKS); return `${k} de ${M.USHER_MARKS} frases en acción
ánimo: ${k < M.USHER_MARKS ? 'gathering' : 'gloom'}`; }
      case 'heath': { const t = M.heathT(M.U(s, 'heath')); return `${hm(t)} p. m.
cielo ${Math.round(100 * M.skyB(t))}% · páramo ${Math.round(100 * M.heathB(t))}%`; }
      case 'room': { const k = Math.min(Math.floor(M.roomU(M.U(s, 'room')).go + 0.2), M.ROOM.length); return k ? `${M.ROOM[k - 1].what}\n→ ${M.ROOM[k - 1].says}` : "la habitación\n→ la mujer que la habita"; }
      case 'tree': { const p = M.treeU(M.U(s, 'tree')); return p.view > 0.5 ? "arriba\n“a vast and awesome world”" : `subiendo: ${Math.round(100 * p.climb)}%
el roble, luego el pino`; }
      case 'city': return M.U(s, 'city') < 0.5 ? `Wordsworth, ${M.POEM_YEARS.wordsworth}: el amanecer, desde el puente
“A sight so touching in its majesty”` : `Blake, ${M.POEM_YEARS.blake}: la medianoche, en las calles
“Marks of weakness, marks of woe”`;
      case 'fog': return M.fogU(M.U(s, 'fog')).sym > 0.5 ? "la niebla representa\nla confusión del tribunal" : "“Fog everywhere”\nmás densa en el tribunal";
      case 'woods': { const p = M.woodsU(M.U(s, 'woods')); return p.leave > 0.05 ? "“miles to go before I sleep”\nel camino: el deber" : "“The darkest evening of the year”\nel bosque: el descanso"; }
      case 'stage': return "Trifles (1916), el comienzo\nlos hombres: la estufa · las mujeres: la puerta";
      case 'claim': { const p = M.claimU(M.U(s, 'claim')); return p.claim > 0.5 ? "detalle → función → afirmación\nuna interpretación defendible" : `${Math.min(Math.floor(p.go), M.CLAIM_MARKS)} de ${M.CLAIM_MARKS} detalles reunidos`; }
    }
    return '';
  },
});
