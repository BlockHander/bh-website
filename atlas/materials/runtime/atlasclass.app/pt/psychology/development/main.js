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
      case 'stairs': { const a = M.stairAge(M.U(s, 'stairs')); return `idade ${f0(a)}
estágio: ${M.PIAGET[M.piagetAt(a)].name.toLowerCase()}`; }
      case 'methods': { const p = M.methU(M.U(s, 'methods')); return p.long > 0.02 ? `longitudinal: nascidos em ${M.METH.born}
testados em ${M.METH.tests.join(', ')}` : `transversal: testados em ${M.METH.year}
idades ${M.METH.ages.join(', ')}`; }
      case 'prenatal': { const w = M.preWeek(M.U(s, 'prenatal')), p = M.PRENATAL[M.preStage(w)]; return `semana ${f0(w)}: ${p.name.toLowerCase()}
${p.text}`; }
      case 'motor': { const m = M.motorMonth(M.U(s, 'motor')); return `${m.toFixed(1)} meses
janelas abertas: ${M.MOTOR.filter(x => x.from <= m).length} de ${M.MOTOR.length}`; }
      case 'brain': return `idade ${f0(M.brainAge(M.U(s, 'brain')))}
esquemático, não medido`;
      case 'gender': return "biologia · aprendizagem social · esquemas de gênero\n→ identidade de gênero";
      case 'piaget': { const k = Math.min(3, Math.floor(4 * M.smooth(0.04, 0.86, M.U(s, 'piaget')))), p = M.PIAGET[k]; return `${p.name}, ${p.to ? `${p.from}–${p.to}` : `${p.from}+`} anos
${p.text}`; }
      case 'conserve': { const p = M.consU(M.U(s, 'conserve')); return p.pour < 0.02 ? "dois copos iguais de água" : p.pour < 0.98 ? 'pouring' : `a mesma água, ${M.CONS_RATIO}× mais alta`; }
      case 'zpd': return "sozinho · com ajuda (ZDP) · ainda não\no andaime sai conforme a habilidade cresce";
      case 'fluid': return `idade ${f0(M.fluidAge(M.U(s, 'fluid')))}
esquemático, não medido`;
      case 'language': { const m = M.langMonth(M.U(s, 'language')), k = M.langAt(m); return `${f0(m)} months\n${k < 0 ? "arrulhos, choro" : M.LANG[k].name.toLowerCase()}`; }
      case 'eco': return "o trabalho de um dos pais (exossistema)\n→ a família (microssistema) → a criança";
      case 'attach': { const p = M.harlowU(M.U(s, 'attach')), t = p.go * (1 - p.back); return t > 0.5 ? "mamando na mãe de arame" : p.fright > 0.3 ? "com medo: agarrado à mãe de pano" : "com a mãe de pano"; }
      case 'erikson': { const e = M.ERIKSON[M.eriksonAt(s).k]; return `${e.name}\n${e.age}`; }
      case 'pavlov': return M.trialText(M.TRIALS[M.pavAt(s).k]);
      case 'acq': return `${M.acqPhase(M.acqT(M.U(s, 'acq')))}\nillustrative`;
      case 'quad': return "adicionar (+) ou remover (−) um estímulo\ncomportamento aumenta: reforço · diminui: punição";
      case 'sched': { const t = M.schedT(M.U(s, 'sched')); return `${f0(t)} s · ${Object.entries(M.SCH).map(([k, c]) => `${k} ${f0(c.y(t))}`).join(' · ')}`; }
      case 'bandura': return M.banU(M.U(s, 'bandura')).walk > 0.5 ? "a criança imita o modelo" : "a criança observa o modelo";
      case 'latent': { const d = M.latDay(M.U(s, 'latent')); return `dia ${f0(d)} · erros: todos os dias ${M.latRewarded(d).toFixed(1)}, nunca ${M.latNever(d).toFixed(1)}
a partir do dia ${M.LAT.rewardDay} ${M.latDelayed(d).toFixed(1)} (ilustrativo)`; }
    }
    return '';
  },
});
