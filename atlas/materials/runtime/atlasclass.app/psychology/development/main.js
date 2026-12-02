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
      case 'stairs': { const a = M.stairAge(M.U(s, 'stairs')); return `age ${f0(a)}\nstage: ${M.PIAGET[M.piagetAt(a)].name.toLowerCase()}`; }
      case 'methods': { const p = M.methU(M.U(s, 'methods')); return p.long > 0.02 ? `longitudinal: born ${M.METH.born}\ntested ${M.METH.tests.join(', ')}` : `cross-sectional: tested ${M.METH.year}\nages ${M.METH.ages.join(', ')}`; }
      case 'prenatal': { const w = M.preWeek(M.U(s, 'prenatal')), p = M.PRENATAL[M.preStage(w)]; return `week ${f0(w)}: ${p.name.toLowerCase()}\n${p.text}`; }
      case 'motor': { const m = M.motorMonth(M.U(s, 'motor')); return `${m.toFixed(1)} months\nwindows opened: ${M.MOTOR.filter(x => x.from <= m).length} of ${M.MOTOR.length}`; }
      case 'brain': return `age ${f0(M.brainAge(M.U(s, 'brain')))}\nschematic, not measured`;
      case 'gender': return 'biology · social learning · gender schemas\n→ gender identity';
      case 'piaget': { const k = Math.min(3, Math.floor(4 * M.smooth(0.04, 0.86, M.U(s, 'piaget')))), p = M.PIAGET[k]; return `${p.name}, ${p.to ? `${p.from}–${p.to}` : `${p.from}+`} years\n${p.text}`; }
      case 'conserve': { const p = M.consU(M.U(s, 'conserve')); return p.pour < 0.02 ? 'two equal glasses of water' : p.pour < 0.98 ? 'pouring' : `same water, ${M.CONS_RATIO}× as high`; }
      case 'zpd': return 'alone · with help (ZPD) · not yet\nscaffolding comes down as skill grows';
      case 'fluid': return `age ${f0(M.fluidAge(M.U(s, 'fluid')))}\nschematic, not measured`;
      case 'language': { const m = M.langMonth(M.U(s, 'language')), k = M.langAt(m); return `${f0(m)} months\n${k < 0 ? 'cooing, crying' : M.LANG[k].name.toLowerCase()}`; }
      case 'eco': return 'a parent’s job (exosystem)\n→ the family (microsystem) → the child';
      case 'attach': { const p = M.harlowU(M.U(s, 'attach')), t = p.go * (1 - p.back); return t > 0.5 ? 'feeding at the wire mother' : p.fright > 0.3 ? 'afraid: clinging to the cloth mother' : 'with the cloth mother'; }
      case 'erikson': { const e = M.ERIKSON[M.eriksonAt(s).k]; return `${e.name}\n${e.age}`; }
      case 'pavlov': return M.trialText(M.TRIALS[M.pavAt(s).k]);
      case 'acq': return `${M.acqPhase(M.acqT(M.U(s, 'acq')))}\nillustrative`;
      case 'quad': return 'add (+) or remove (−) a stimulus\nbehavior up: reinforcement · down: punishment';
      case 'sched': { const t = M.schedT(M.U(s, 'sched')); return `${f0(t)} s · ${Object.entries(M.SCH).map(([k, c]) => `${k} ${f0(c.y(t))}`).join(' · ')}\ncumulative responses (illustrative)`; }
      case 'bandura': return M.banU(M.U(s, 'bandura')).walk > 0.5 ? 'the child imitates the model' : 'the child watches the model';
      case 'latent': { const d = M.latDay(M.U(s, 'latent')); return `day ${f0(d)} · errors: every day ${M.latRewarded(d).toFixed(1)}, never ${M.latNever(d).toFixed(1)}\nfrom day ${M.LAT.rewardDay} ${M.latDelayed(d).toFixed(1)} (illustrative)`; }
    }
    return '';
  },
});
