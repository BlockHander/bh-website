// Chapter 3: development and learning, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f0 = x => `${Math.floor(x)}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'stairs': { const a = M.stairAge(M.U(s, 'stairs')); return `edad ${f0(a)}
etapa: ${M.PIAGET[M.piagetAt(a)].name.toLowerCase()}`; }
      case 'methods': { const p = M.methU(M.U(s, 'methods')); return p.long > 0.02 ? `longitudinal: nació en ${M.METH.born}
evaluado en ${M.METH.tests.join(', ')}` : `transversal: evaluado en ${M.METH.year}
edades ${M.METH.ages.join(', ')}`; }
      case 'prenatal': { const w = M.preWeek(M.U(s, 'prenatal')), p = M.PRENATAL[M.preStage(w)]; return `semana ${f0(w)}: ${p.name.toLowerCase()}
${p.text}`; }
      case 'motor': { const m = M.motorMonth(M.U(s, 'motor')); return `${m.toFixed(1)} meses
ventanas abiertas: ${M.MOTOR.filter(x => x.from <= m).length} de ${M.MOTOR.length}`; }
      case 'brain': return `edad ${f0(M.brainAge(M.U(s, 'brain')))}
esquemático, no medido`;
      case 'gender': return "biología · aprendizaje social · esquemas de género\n→ identidad de género";
      case 'piaget': { const k = Math.min(3, Math.floor(4 * M.smooth(0.04, 0.86, M.U(s, 'piaget')))), p = M.PIAGET[k]; return `${p.name}, ${p.to ? `${p.from}–${p.to}` : `${p.from}+`} años
${p.text}`; }
      case 'conserve': { const p = M.consU(M.U(s, 'conserve')); return p.pour < 0.02 ? "dos vasos iguales de agua" : p.pour < 0.98 ? 'pouring' : `la misma agua, ${M.CONS_RATIO}× más alta`; }
      case 'zpd': return "solo · con ayuda (ZDP) · todavía no\nel andamiaje se retira a medida que crece la habilidad";
      case 'fluid': return `edad ${f0(M.fluidAge(M.U(s, 'fluid')))}
esquemático, no medido`;
      case 'language': { const m = M.langMonth(M.U(s, 'language')), k = M.langAt(m); return `${f0(m)} months\n${k < 0 ? "arrullos, llanto" : M.LANG[k].name.toLowerCase()}`; }
      case 'eco': return "el trabajo de un padre o madre (exosistema)\n→ la familia (microsistema) → el niño";
      case 'attach': { const p = M.harlowU(M.U(s, 'attach')), t = p.go * (1 - p.back); return t > 0.5 ? "comiendo con la madre de alambre" : p.fright > 0.3 ? "con miedo: aferrado a la madre de tela" : "con la madre de tela"; }
      case 'erikson': { const e = M.ERIKSON[M.eriksonAt(s).k]; return `${e.name}\n${e.age}`; }
      case 'pavlov': return M.trialText(M.TRIALS[M.pavAt(s).k]);
      case 'acq': return `${M.acqPhase(M.acqT(M.U(s, 'acq')))}\nillustrative`;
      case 'quad': return "agregar (+) o quitar (−) un estímulo\nconducta en aumento: reforzamiento · en descenso: castigo";
      case 'sched': { const t = M.schedT(M.U(s, 'sched')); return `${f0(t)} s · ${Object.entries(M.SCH).map(([k, c]) => `${k} ${f0(c.y(t))}`).join(' · ')}
respuestas acumuladas (ilustrativo)`; }
      case 'bandura': return M.banU(M.U(s, 'bandura')).walk > 0.5 ? "el niño imita al modelo" : "el niño observa al modelo";
      case 'latent': { const d = M.latDay(M.U(s, 'latent')); return `día ${f0(d)} · errores: todos los días ${M.latRewarded(d).toFixed(1)}, nunca ${M.latNever(d).toFixed(1)}
a partir del día ${M.LAT.rewardDay} ${M.latDelayed(d).toFixed(1)} (ilustrativo)`; }
    }
    return '';
  },
});
