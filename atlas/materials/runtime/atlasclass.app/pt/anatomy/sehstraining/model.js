// Training: every number the pages quote and the figure draws. Training science is the standard textbook account
// (components of fitness, principles of training, FITT, methods, periodization); the resistance-training ranges are
// the NSCA's (Essentials of Strength Training and Conditioning, 4th ed.); activity guidelines are the WHO's (2020).
// The athlete profile, the fitness response, the plans, the heart-rate traces and the season are hypothetical or
// illustrative, and the text says so. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { components: 22, overload: 16, fitt: 16, zones: 16, methods: 15, circuit: 16, period: 16, warm: 16, benefits: 14, heart: 12, groups: 15 };
export const STILL = { components: 1, overload: 13.5, fitt: 12, zones: 12, methods: 6, circuit: 3, period: 9, warm: 9, benefits: 12, heart: 3, groups: 7 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);

// ---------- components of fitness; score: a hypothetical soccer midfielder's profile out of 10 ----------
export const COMPONENTS = [
  { key: 'cardio', name: "Resistência cardiorrespiratória", kind: 'health', is: "fornecer oxigênio aos músculos em atividade por muito tempo", test: "teste de aptidão multiestágio", score: 9 },
  { key: 'strength', name: "Força muscular", kind: 'health', is: "a maior força que um músculo consegue exercer uma vez", test: "uma repetição máxima (1RM)", score: 6 },
  { key: 'mendure', name: "Resistência muscular", kind: 'health', is: "repetir contrações sem se cansar", test: "flexões de braço ou abdominais em 60 s", score: 8 },
  { key: 'flex', name: "Flexibilidade", kind: 'health', is: "a amplitude de movimento de uma articulação", test: 'sit-and-reach', score: 5 },
  { key: 'bodycomp', name: "Composição corporal", kind: 'health', is: "a proporção de gordura e massa magra", test: "dobras cutâneas ou bioimpedância", score: 7 },
  { key: 'agility', name: "Agilidade", kind: 'skill', is: "mudar de direção rapidamente com controle", test: "corrida de agilidade de Illinois", score: 8 },
  { key: 'balance', name: "Balança", kind: 'skill', is: "manter o centro de massa sobre a base de apoio", test: "apoio de cegonha", score: 6 },
  { key: 'coord', name: "Coordenação", kind: 'skill', is: "mover partes do corpo de forma fluida e coordenada", test: "arremesso alternado na parede", score: 7 },
  { key: 'power', name: "Potência", kind: 'skill', is: "força exercida rapidamente (força × velocidade)", test: "salto vertical", score: 6 },
  { key: 'reaction', name: "Tempo de reação", kind: 'skill', is: "o tempo do estímulo até o início da resposta", test: "queda da régua", score: 7 },
  { key: 'speed', name: "Velocidade", kind: 'skill', is: "mover o corpo ou uma parte dele com rapidez", test: "corrida de 30 m", score: 7 },
];

// ---------- principles of training; an illustrative fitness response (a fitness–fatigue model) ----------
export const PRINCIPLES = [
  { key: 'spec', name: "Especificidade", is: "as adaptações correspondem ao treino: o sistema energético, os músculos e os movimentos usados" },
  { key: 'prog', name: "Progressão", is: "aumentar a carga aos poucos conforme o corpo se adapta" },
  { key: 'over', name: "Sobrecarga", is: "trabalhar mais duro do que o corpo está acostumado, em frequência, intensidade ou tempo" },
  { key: 'rev', name: "Reversibilidade", is: "parar de treinar e as adaptações se perdem (destreinamento)" },
  { key: 'var', name: "Variedade", is: "mudar as sessões para manter a motivação e evitar a sobrecarga" },
  { key: 'rec', name: "Recuperação", is: "a adaptação acontece no descanso entre as sessões" },
];
export const FF = { gain: 0.1, tauFit: 6, cost: 0.18, tauFat: 1.2 };        // illustrative constants, days
export const SESSIONS = [0, 2, 4, 6, 8, 10, 12].map((d, i) => ({ d, w: 1 + 0.15 * i }));   // progressive overload
export const STOP = 14, DAYS = 26;
export const perfAt = t => 1 + SESSIONS.reduce((a, { d, w }) => t < d ? a : a + w * (FF.gain * Math.exp(-(t - d) / FF.tauFit) - FF.cost * Math.exp(-(t - d) / FF.tauFat)), 0);

// ---------- FITT: two hypothetical weekly plans ----------
export const WEEK = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
export const PLAN_A = { name: "no início", days: [1, 0, 1, 0, 1, 0, 0], min: 30, hr: [60, 70], type: 'brisk walking and easy cycling' };
export const PLAN_B = { name: "oito semanas depois", days: [1, 1, 0, 1, 0, 1, 0], min: 40, hr: [70, 80], type: 'running, with one interval session' };
export const weekMin = p => p.days.reduce((a, d) => a + d, 0) * p.min;
export const sessions = p => p.days.reduce((a, d) => a + d, 0);

// ---------- heart-rate zones by the Karvonen method (a hypothetical 17-year-old) ----------
export const AGE = 17, HR_REST = 60;
export const HR_MAX = 220 - AGE, HRR = HR_MAX - HR_REST;
export const karvonen = p => HR_REST + p * HRR;
export const TARGET = [0.6, 0.8];
export const ZONES = [
  { p: [0.5, 0.6], name: "muito leve: recuperação" }, { p: [0.6, 0.7], name: "leve: base aeróbia" }, { p: [0.7, 0.8], name: "moderado: condicionamento aeróbio" },
  { p: [0.8, 0.9], name: "intenso: perto do limiar de lactato" }, { p: [0.9, 1.0], name: "máximo: anaeróbio, esforços curtos" },
];
export const pctMax = p => p * HR_MAX;                                     // the simpler %HRmax method, for comparison
export const ZRUN = 40;                                                    // minutes on the graph
export const hrAt = t => { const aim = karvonen(0.72); return HR_REST + 25 + (aim - HR_REST - 25) * (1 - Math.exp(-t / 3)) + 3 * Math.sin(2 * Math.PI * t / 8) * smooth(0, 6, t); };

// ---------- training methods: intensity (% of max) against time (minutes) ----------
export const MRUN = 30;
export const METHODS = [
  { key: 'continuous', name: "Contínuo", is: "trabalho constante e moderado por 20 minutos ou mais", f: () => 65 },
  { key: 'interval', name: "Intervalo", is: "períodos de trabalho intenso com descanso planejado: aqui 3 min de trabalho, 2 min de descanso", f: t => (t % 5) < 3 ? 90 : 40 },
  { key: 'fartlek', name: "Fartlek", is: "“jogo de velocidade”: mudanças de ritmo não planejadas em terreno variado", f: t => 68 + 12 * Math.sin(2 * Math.PI * t / 7) + 8 * Math.sin(2 * Math.PI * t / 2.3) },
];
export const RESIST = [
  { goal: "Força", reps: "6 ou menos", load: "85% de 1RM ou mais", sets: '2–6', rest: "2–5 min" },
  { goal: "Hipertrofia", reps: '6–12', load: "67–85% de 1RM", sets: '3–6', rest: "30–90 s" },
  { goal: "Resistência muscular", reps: "12 ou mais", load: "67% de 1RM ou menos", sets: '2–3', rest: "30 s ou menos" },
];
export const ONE_RM = 100, LOAD_PCT = 85;                                  // kg; a hypothetical squat
export const LOAD_KG = ONE_RM * LOAD_PCT / 100;
export const STATIONS = ["Agachamentos", 'Push-ups', 'Step-ups', "Tábua", "Burpees", "Afundos", 'Sit-ups', "Pular corda"];
export const WORK_S = 30, REST_S = 15, LAPS = 3;
export const CIRCUIT_MIN = STATIONS.length * LAPS * (WORK_S + REST_S) / 60;

// ---------- periodization: one season of 52 weeks (illustrative) ----------
export const WEEKS = 52;
export const PHASES = [
  { key: 'gen', name: "Preparação geral", from: 0, to: 14, does: "volume alto, intensidade menor: construir a base aeróbica e a força geral" },
  { key: 'specp', name: "Preparação específica", from: 14, to: 26, does: "mais trabalho específico do esporte; a intensidade sobe conforme o volume começa a cair" },
  { key: 'comp', name: "Competição", from: 26, to: 46, does: "intensidade alta, volume menor; redução da carga (tapering) antes da prova principal" },
  { key: 'trans', name: "Transição", from: 46, to: 52, does: "descanso ativo: recuperar-se física e mentalmente" },
];
export const PEAK_WEEK = 44;
export const volAt = w => w < 46 ? 0.9 - 0.35 * smooth(10, 30, w) - 0.25 * Math.exp(-((w - PEAK_WEEK + 0.5) ** 2) / 2) : 0.3;
export const intAt = w => w < 46 ? 0.35 + 0.5 * smooth(8, 30, w) : 0.25;
export const phaseAt = w => PHASES.find(p => w >= p.from && w < p.to) ?? PHASES[3];

// ---------- a session: warm-up, main set, cool-down (heart rate, illustrative) ----------
export const SESSION = [{ key: 'wu', name: "Aquecimento", from: 0, to: 12 }, { key: 'main', name: "Parte principal", from: 12, to: 48 }, { key: 'cd', name: "Volta à calma", from: 48, to: 60 }];
export const sessHr = t => t < 12 ? 75 + 65 * smooth(0, 12, t) : t < 48 ? 150 + 18 * Math.sin(2 * Math.PI * (t - 12) / 12) ** 2 : 150 - 60 * smooth(48, 60, t);

// ---------- benefits: WHO (2020) guidelines and a hypothetical week of moderate activity ----------
export const WHO = {
  adults: { moderate: [150, 300], vigorous: [75, 150], strength: 2 },
  youth: { daily: 60, vigorousDays: 3 },
  older: { balanceDays: 3 },
};
export const ACTIVE = [30, 0, 30, 30, 0, 30, 30];                         // minutes of moderate activity each day
export const ACTIVE_TOT = ACTIVE.reduce((a, b) => a + b, 0);
export const cumAt = d => { let s = 0; for (let i = 0; i < ACTIVE.length; i++) s += ACTIVE[i] * Math.min(Math.max(d - i, 0), 1); return s; };

// ---------- the trained heart: the same cardiac output from fewer, bigger beats (hypothetical values) ----------
export const HEARTS = [
  { key: 'untrained', name: "Sem treinamento", hr: 70, sv: 72 },
  { key: 'trained', name: "Treinados em resistência", hr: 50, sv: 100 },
];
export const Q = h => h.hr * h.sv / 1000;                                 // L/min
export const beatsIn = (h, s) => h.hr * s / 60;                            // whole beats per RUN.heart, so the loop closes

// ---------- HL: prescribing for specific groups ----------
export const GROUPS = [
  { key: 'youth', name: "Crianças e adolescentes (5–17)", scale: 0.72, rx: `uma média de ${WHO.youth.daily} min por dia de atividade moderada a vigorosa; atividade vigorosa e de fortalecimento muscular e ósseo em pelo menos ${WHO.youth.vigorousDays} dias por semana` },
  { key: 'older', name: "Idosos (65+)", scale: 0.96, rx: `como para adultos, mais trabalho de equilíbrio e força em pelo menos ${WHO.older.balanceDays} dias por semana para prevenir quedas` },
  { key: 'chronic', name: "Adultos com uma condição crônica", scale: 1, rx: "avaliado primeiro; começar baixo e progredir devagar; intensidade pela PSE ou pelo teste da fala se a medicação alterar a frequência cardíaca" },
];
export const BORG = [6, 20];
