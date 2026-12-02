// Development and learning: every number the pages quote and the figure draws. Stage ages are the textbook ones
// (Piaget, Erikson, the prenatal periods); the motor windows are the WHO Multicentre Growth Reference Study's
// (Acta Paediatrica 2006, Suppl. 450: 1st to 99th percentile). Curves marked schematic or illustrative (brain
// maturation, fluid and crystallized intelligence, conditioning strength, the cumulative records, the maze errors)
// show the published shape, not measured values, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { stairs: 18, methods: 16, prenatal: 16, motor: 16, brain: 16, gender: 12, piaget: 20, conserve: 16, zpd: 16, fluid: 16, language: 18, eco: 15, attach: 16, erikson: 24, pavlov: 24, acq: 20, quad: 12, sched: 24, bandura: 16, latent: 18 };
export const STILL = { stairs: 11, methods: 11.5, prenatal: 6.2, motor: 9.5, brain: 9, gender: 2, piaget: 9, conserve: 11, zpd: 7, fluid: 10, language: 13, eco: 7, attach: 4, erikson: 13, pavlov: 21.5, acq: 15.5, quad: 6.5, sched: 17, bandura: 12, latent: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a value swept from 0 to 1 across [a, b] of the run, then faded back at its end
export const sweepOut = (u, a = 0.04, b = 0.86) => smooth(a, b, u);
export const fadeOut = u => 1 - smooth(0.92, 1, u);

// ---------- 3.4 Piaget's four stages (ages in years; the last open-ended) ----------
export const PIAGET = [
  { key: 'sensorimotor', name: "Sensório-motor", from: 0, to: 2, mark: "permanência do objeto", text: "conhece o mundo pelos sentidos e pelas ações" },
  { key: 'preop', name: "Pré-operatório", from: 2, to: 7, mark: "símbolos e brincadeira de faz de conta; egocentrismo; sem conservação", text: "usa palavras e imagens, mas não a lógica" },
  { key: 'concrete', name: "Operatório concreto", from: 7, to: 11, mark: "conservação; lógica sobre eventos concretos", text: "raciocina logicamente sobre coisas reais" },
  { key: 'formal', name: "Operatório formal", from: 12, to: null, mark: "raciocínio abstrato e hipotético", text: "raciocina sobre ideias e possibilidades" },
];
export const piagetAt = age => PIAGET.reduce((k, p, i) => age >= p.from ? i : k, 0);

// ---------- 3.1 continuity or stages: the same 16 years, a ramp and a staircase ----------
export const STAIR = { years: 16 };
export const stairAge = u => STAIR.years * smooth(0.04, 0.86, u);
export const ramp = a => 1 + 3 * a / STAIR.years;               // continuous: a little more each day
export const steps = a => 1 + piagetAt(a);                        // stages: flat, then a jump

// ---------- 3.1 cross-sectional and longitudinal designs (hypothetical studies) ----------
export const METH = { year: 2020, ages: [20, 40, 60, 80], born: 1960, tests: [1980, 2000, 2020, 2040], cohorts: [1940, 1960, 1980, 2000] };
export const methU = u => ({ cross: smooth(0.04, 0.4, u), long: smooth(0.5, 0.86, u), out: smooth(0.92, 1, u) });

// ---------- 3.2 the prenatal periods, in weeks after conception ----------
export const PRENATAL = [
  { key: 'zygote', name: "Zigoto", from: 0, to: 2, text: "o óvulo fertilizado se divide e se implanta na parede do útero" },
  { key: 'embryo', name: "Embrião", from: 2, to: 8, text: "os órgãos começam a se formar: o período mais sensível aos teratógenos" },
  { key: 'fetus', name: "Feto", from: 9, to: 38, text: "os órgãos crescem e começam a funcionar" },
];
export const TERM = 38;                                           // weeks after conception (about 40 from the last period)
export const preWeek = u => TERM * smooth(0.04, 0.86, u);
export const preStage = w => w < PRENATAL[1].from ? 0 : w < PRENATAL[2].from ? 1 : 2;

// ---------- 3.2 motor milestones: WHO windows of achievement, months (1st–99th percentile) ----------
export const MOTOR = [
  { name: "Sentar sem apoio", from: 3.8, to: 9.2 },
  { name: "Ficar de pé com ajuda", from: 4.8, to: 11.4 },
  { name: "Engatinhar", from: 5.2, to: 13.5 },
  { name: "Andar com ajuda", from: 5.9, to: 13.7 },
  { name: "Ficar de pé sozinho", from: 6.9, to: 16.9 },
  { name: "Andar sozinho", from: 8.2, to: 17.6 },
];
export const MOTOR_SPAN = 20;
export const motorMonth = u => MOTOR_SPAN * smooth(0.04, 0.86, u);

// ---------- 3.2 the adolescent brain: emotion and reward early, control late (schematic) ----------
export const sig = (a, mid, k) => 1 / (1 + Math.exp(-(a - mid) / k));
export const BRAIN = { span: 30, limbic: { mid: 11, k: 1.6 }, pfc: { mid: 17, k: 3.0 } };
export const limbic = a => sig(a, BRAIN.limbic.mid, BRAIN.limbic.k);
export const pfc = a => sig(a, BRAIN.pfc.mid, BRAIN.pfc.k);
export const brainAge = u => BRAIN.span * smooth(0.04, 0.86, u);

// ---------- 3.3 three sources of gender ----------
export const GENDER = [
  { key: 'bio', name: "Biologia", text: "cromossomos sexuais, hormônios pré-natais e da puberdade" },
  { key: 'social', name: "Aprendizagem social", text: "modelos para imitar; reforço e punição de comportamentos típicos de gênero" },
  { key: 'schema', name: "Esquemas de gênero", text: "os próprios conceitos da criança sobre o que meninos e meninas são e fazem" },
];
export const GEN_P = 3;                                           // seconds per wave of influence; divides RUN.gender

// ---------- 3.4 conservation of liquid: the same volume in a wide glass and a tall one ----------
export const CONS = { vol: 5.4, rWide: 1.2, rTall: 0.6 };
export const consH = r => CONS.vol / (Math.PI * r * r);
export const CONS_RATIO = (CONS.rWide / CONS.rTall) ** 2;          // heights go as 1/r²: 4
export const consU = u => ({ show: smooth(0, 0.06, u), pour: smooth(0.24, 0.56, u), ask: smooth(0.62, 0.7, u), out: smooth(0.92, 1, u) });

// ---------- 3.4 the zone of proximal development: what is learned with help moves inward ----------
export const ZPD = { alone0: 1.6, alone1: 2.8, zone: 1.4, outer: 5.6 };
export const zpdW = u => smooth(0.12, 0.8, u) * (1 - smooth(0.9, 1, u));

// ---------- 3.4 fluid and crystallized intelligence across adulthood (schematic) ----------
export const FLUID = { from: 20, to: 80 };
export const fluid = a => 0.82 - 0.55 * smooth(25, 80, a);
export const cryst = a => 0.38 + 0.42 * smooth(20, 62, a) - 0.1 * smooth(68, 80, a);
export const fluidAge = u => FLUID.from + (FLUID.to - FLUID.from) * smooth(0.04, 0.86, u);

// ---------- 3.5 language milestones (months; typical ages, which vary) ----------
export const LANG = [
  { key: 'babble', name: "Balbucio", at: 6, ex: 'ba-da-ma', text: "sons espontâneos, no início de todas as línguas" },
  { key: 'one', name: "Estágio de uma palavra", at: 12, ex: 'Doggy!', text: "palavras isoladas, cada uma valendo por uma frase" },
  { key: 'two', name: "Estágio de duas palavras", at: 24, ex: "Quer leite.", text: "fala telegráfica: principalmente substantivos e verbos" },
  { key: 'more', name: "Frases completas", at: 30, ex: "Eu fazi lá fora.", text: "a gramática chega rápido, com supergeneralização no início" },
];
export const LANG_SPAN = 36;
export const langMonth = u => LANG_SPAN * smooth(0.04, 0.86, u);
export const langAt = m => LANG.reduce((k, l, i) => m >= l.at ? i : k, -1);

// ---------- 3.6 Bronfenbrenner's systems, inner to outer ----------
export const ECO = [
  { key: 'micro', name: "Microssistema", ex: "família, escola, colegas", r: 2.2 },
  { key: 'meso', name: "Mesossistema", ex: "ligações entre os microssistemas: pais e professores", r: 3.4 },
  { key: 'exo', name: "Exossistema", ex: "ambientes dos quais a criança não participa: o local de trabalho de um dos pais, o governo local", r: 4.6 },
  { key: 'macro', name: "Macrossistema", ex: "cultura: valores, leis, costumes", r: 5.8 },
];
export const ecoU = u => ({ hit: smooth(0.08, 0.3, u), down: smooth(0.32, 0.62, u), out: smooth(0.85, 1, u) });

// ---------- 3.6 Harlow: an infant monkey, a wire mother with milk and a cloth mother ----------
// the loop: on the cloth mother, a short trip to feed at the wire one, back; then a fright, and it clings to cloth
export const harlowU = u => ({ go: smooth(0.12, 0.24, u), feed: smooth(0.24, 0.38, u), back: smooth(0.38, 0.5, u), fright: smooth(0.62, 0.7, u) * (1 - smooth(0.86, 0.94, u)) });

// ---------- 3.6 Erikson's eight stages (ages in years; the last open-ended, drawn to 80) ----------
export const ERIKSON = [
  { name: "Confiança vs. desconfiança", from: 0, to: 1, age: "primeira infância (até 1 ano)", q: "Posso confiar que o mundo atenderá às minhas necessidades?" },
  { name: "Autonomia vs. vergonha e dúvida", from: 1, to: 3, age: "primeiros passos (1–3)", q: "Posso fazer as coisas sozinho?" },
  { name: "Iniciativa vs. culpa", from: 3, to: 6, age: "pré-escola (3–6)", q: "Posso começar coisas e levar planos até o fim?" },
  { name: "Produtividade vs. inferioridade", from: 6, to: 12, age: "ensino fundamental (6 anos até a puberdade)", q: "Sou capaz de fazer bem as coisas?" },
  { name: "Identidade vs. confusão de papéis", from: 12, to: 20, age: "adolescência (da adolescência até os 20 e poucos anos)", q: "Quem sou eu?" },
  { name: "Intimidade vs. isolamento", from: 20, to: 40, age: "início da vida adulta (20 a 40 e poucos anos)", q: "Consigo formar relações próximas e duradouras?" },
  { name: "Generatividade vs. estagnação", from: 40, to: 65, age: "meia-idade (40 a 60 e poucos anos)", q: "Estou contribuindo para a próxima geração?" },
  { name: "Integridade vs. desespero", from: 65, to: 80, age: "velhice (a partir dos 60 e poucos anos)", q: "Minha vida teve sentido?" },
];
export const ERIK_SPAN = 80;
// the walk: each stage gets an equal share of the run, so the short early ones can be read
export const eriksonAt = s => { const n = ERIKSON.length, c = clk(s, 'erikson') % RUN.erikson, k = Math.floor(c / (RUN.erikson / n)); return { k, u: c / (RUN.erikson / n) - k }; };

// ---------- 3.7 Pavlov's procedure, trial by trial ----------
// tone: the neutral stimulus that becomes the CS; food: the UCS; drool: the response (0 none, 1 full)
export const TRIALS = [
  { tone: 1, food: 0, drool: 0, phase: 'before' }, { tone: 0, food: 1, drool: 1, phase: 'before' },
  { tone: 1, food: 1, drool: 1, phase: 'during' }, { tone: 1, food: 1, drool: 1, phase: 'during' }, { tone: 1, food: 1, drool: 1, phase: 'during' },
  { tone: 1, food: 1, drool: 1, phase: 'during' }, { tone: 1, food: 1, drool: 1, phase: 'during' },
  { tone: 1, food: 0, drool: 0.7, phase: 'after' }, { tone: 1, food: 0, drool: 0.7, phase: 'after' },
];
export const TRIAL_T = RUN.pavlov / (TRIALS.length + 1);          // one blank slot to wipe the record
export const pavAt = s => { const c = clk(s, 'pavlov') % RUN.pavlov, k = Math.floor(c / TRIAL_T); return { k, u: c / TRIAL_T - k }; };
export const trialText = t => !t ? "o registro é apagado" : t.phase === 'before' ? (t.tone ? "antes: só o som (EN) → sem salivação" : "antes: comida (EI) → salivação (RI)")
  : t.phase === 'during' ? "durante: som (EN) + comida (EI) → salivação (RI)" : "depois: só o som (EC) → salivação (RC)";

// ---------- 3.7 acquisition, extinction, a rest, spontaneous recovery (illustrative) ----------
export const ACQ = { acq: 10, ext: 20, rest: 23, end: 30, k: 2.6, rec: 0.45 };
export const crAt = t => {
  const A = ACQ, a = 1 - Math.exp(-t / A.k);
  if (t <= A.acq) return a;
  const top = 1 - Math.exp(-A.acq / A.k);
  if (t <= A.ext) return top * Math.exp(-(t - A.acq) / A.k);
  if (t < A.rest) return NaN;                                      // the rest: no trials, nothing plotted
  return A.rec * Math.exp(-(t - A.rest) / (A.k * 0.8));
};
export const acqT = u => ACQ.end * smooth(0.04, 0.86, u);
export const acqPhase = t => t <= ACQ.acq ? "aquisição: EC pareado com EI" : t <= ACQ.ext ? "extinção: só o EC" : t < ACQ.rest ? "uma pausa, sem tentativas" : "recuperação espontânea, depois extinção de novo";

// ---------- 3.8 reinforcement and punishment: add or take away, behavior up or down ----------
export const QUAD = [
  { key: 'posR', name: "Reforço positivo", add: true, up: true, ex: "um petisco quando o cão senta" },
  { key: 'negR', name: "Reforço negativo", add: false, up: true, ex: "o alerta do cinto de segurança para quando você o afivela" },
  { key: 'posP', name: "Punição positiva", add: true, up: false, ex: "uma bronca por correr no corredor" },
  { key: 'negP', name: "Punição negativa", add: false, up: false, ex: "o celular tirado por desrespeitar o horário de chegar em casa" },
];
export const quadU = u => ({ act: smooth(0.06, 0.22, u), stim: smooth(0.26, 0.46, u), beh: smooth(0.5, 0.82, u), out: smooth(0.9, 1, u) });

// ---------- 3.8 the four partial schedules as cumulative records (illustrative rates) ----------
// time in seconds of a session, responses counted up; a reinforcer is a tick on the record
export const SCHED = { span: 60, FR: { n: 10, rate: 1.4, pause: 2.5 }, VR: { rate: 1.05, counts: [6, 14, 9, 12, 5, 11, 13, 8] }, FI: { every: 10, per: 5, pow: 2.6 }, VI: { rate: 0.5, at: [4, 17, 22, 35, 41, 55] } };
const FRc = SCHED.FR.pause + SCHED.FR.n / SCHED.FR.rate;
export const SCH = {
  FR: { name: "Razão fixa", short: 'FR', pal: 'red', y: t => { const k = Math.floor(t / FRc), r = t - k * FRc; return k * SCHED.FR.n + Math.min(SCHED.FR.n, Math.max(0, r - SCHED.FR.pause) * SCHED.FR.rate); } },
  VR: { name: "Razão variável", short: 'VR', pal: 'ink', y: t => SCHED.VR.rate * t },
  FI: { name: "Intervalo fixo", short: 'FI', pal: 'blue', y: t => { const k = Math.floor(t / SCHED.FI.every), r = t / SCHED.FI.every - k; return SCHED.FI.per * (k + Math.pow(r, SCHED.FI.pow)); } },
  VI: { name: "Intervalo variável", short: 'VI', pal: 'dark', y: t => SCHED.VI.rate * t },
};
// when each schedule pays: FR at the end of each run, VR after a varying count, FI at each interval, VI at varying times
const cum = a => a.reduce((o, v) => (o.push((o.at(-1) || 0) + v), o), []);
export const SCH_R = {
  FR: Array.from({ length: Math.floor(SCHED.span / FRc) }, (_, k) => (k + 1) * FRc),
  VR: cum(SCHED.VR.counts).map(c => c / SCHED.VR.rate).filter(t => t <= SCHED.span),
  FI: Array.from({ length: SCHED.span / SCHED.FI.every }, (_, k) => (k + 1) * SCHED.FI.every),
  VI: SCHED.VI.at,
};
export const VR_MEAN = SCHED.VR.counts.reduce((a, b) => a + b) / SCHED.VR.counts.length;   // 9.75, about 10
export const schedT = u => SCHED.span * smooth(0.04, 0.86, u);

// ---------- 3.9 Bandura: the model acts, the child watches, then the child does the same ----------
export const banU = u => ({ hit: u < 0.45 ? frac(u / 0.45 * 3) : 0, model: 1 - smooth(0.45, 0.52, u), walk: smooth(0.52, 0.64, u), copy: u > 0.64 && u < 0.92 ? frac((u - 0.64) / 0.28 * 2) : 0, out: smooth(0.92, 1, u) });
export const BANDURA = ["Atenção", "Retenção", "Reprodução", "Motivação"];

// ---------- 3.9 latent learning: maze errors over days, Tolman and Honzik (1930); shape, values illustrative ----------
export const LAT = { days: 17, rewardDay: 11, start: 9 };
export const latRewarded = d => 2 + (LAT.start - 2) * Math.exp(-(d - 1) / 3.2);
export const latNever = d => 6.2 + (LAT.start - 6.2) * Math.exp(-(d - 1) / 4);
export const latDelayed = d => d <= LAT.rewardDay ? latNever(d) : 1.6 + (latNever(LAT.rewardDay) - 1.6) * Math.exp(-(d - LAT.rewardDay) / 0.7);
export const latDay = u => 1 + (LAT.days - 1) * smooth(0.04, 0.86, u);
