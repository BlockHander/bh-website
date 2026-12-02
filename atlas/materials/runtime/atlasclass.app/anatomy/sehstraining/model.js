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
  { key: 'cardio', name: 'Cardiorespiratory endurance', kind: 'health', is: 'supplying oxygen to working muscles over a long time', test: 'multistage fitness test', score: 9 },
  { key: 'strength', name: 'Muscular strength', kind: 'health', is: 'the greatest force a muscle can exert once', test: 'one-repetition maximum (1RM)', score: 6 },
  { key: 'mendure', name: 'Muscular endurance', kind: 'health', is: 'repeating contractions without tiring', test: 'push-ups or sit-ups in 60 s', score: 8 },
  { key: 'flex', name: 'Flexibility', kind: 'health', is: 'the range of motion at a joint', test: 'sit-and-reach', score: 5 },
  { key: 'bodycomp', name: 'Body composition', kind: 'health', is: 'the share of fat and lean mass', test: 'skinfolds or bioelectrical impedance', score: 7 },
  { key: 'agility', name: 'Agility', kind: 'skill', is: 'changing direction quickly under control', test: 'Illinois agility run', score: 8 },
  { key: 'balance', name: 'Balance', kind: 'skill', is: 'keeping the center of mass over the base of support', test: 'stork stand', score: 6 },
  { key: 'coord', name: 'Coordination', kind: 'skill', is: 'moving body parts smoothly together', test: 'alternate-hand wall toss', score: 7 },
  { key: 'power', name: 'Power', kind: 'skill', is: 'strength exerted quickly (force × speed)', test: 'vertical jump', score: 6 },
  { key: 'reaction', name: 'Reaction time', kind: 'skill', is: 'the time from a stimulus to the start of a response', test: 'ruler drop', score: 7 },
  { key: 'speed', name: 'Speed', kind: 'skill', is: 'moving the body or a part quickly', test: '30 m sprint', score: 7 },
];

// ---------- principles of training; an illustrative fitness response (a fitness–fatigue model) ----------
export const PRINCIPLES = [
  { key: 'spec', name: 'Specificity', is: 'adaptations match the training: the energy system, muscles and movements used' },
  { key: 'prog', name: 'Progression', is: 'increase the load gradually as the body adapts' },
  { key: 'over', name: 'Overload', is: 'work harder than the body is used to, by frequency, intensity or time' },
  { key: 'rev', name: 'Reversibility', is: 'stop training and the adaptations are lost (detraining)' },
  { key: 'var', name: 'Variety', is: 'change the sessions to keep motivation and avoid overuse' },
  { key: 'rec', name: 'Recovery', is: 'adaptation happens in the rest between sessions' },
];
export const FF = { gain: 0.1, tauFit: 6, cost: 0.18, tauFat: 1.2 };        // illustrative constants, days
export const SESSIONS = [0, 2, 4, 6, 8, 10, 12].map((d, i) => ({ d, w: 1 + 0.15 * i }));   // progressive overload
export const STOP = 14, DAYS = 26;
export const perfAt = t => 1 + SESSIONS.reduce((a, { d, w }) => t < d ? a : a + w * (FF.gain * Math.exp(-(t - d) / FF.tauFit) - FF.cost * Math.exp(-(t - d) / FF.tauFat)), 0);

// ---------- FITT: two hypothetical weekly plans ----------
export const WEEK = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
export const PLAN_A = { name: 'starting out', days: [1, 0, 1, 0, 1, 0, 0], min: 30, hr: [60, 70], type: 'brisk walking and easy cycling' };
export const PLAN_B = { name: 'eight weeks later', days: [1, 1, 0, 1, 0, 1, 0], min: 40, hr: [70, 80], type: 'running, with one interval session' };
export const weekMin = p => p.days.reduce((a, d) => a + d, 0) * p.min;
export const sessions = p => p.days.reduce((a, d) => a + d, 0);

// ---------- heart-rate zones by the Karvonen method (a hypothetical 17-year-old) ----------
export const AGE = 17, HR_REST = 60;
export const HR_MAX = 220 - AGE, HRR = HR_MAX - HR_REST;
export const karvonen = p => HR_REST + p * HRR;
export const TARGET = [0.6, 0.8];
export const ZONES = [
  { p: [0.5, 0.6], name: 'very light: recovery' }, { p: [0.6, 0.7], name: 'light: aerobic base' }, { p: [0.7, 0.8], name: 'moderate: aerobic fitness' },
  { p: [0.8, 0.9], name: 'hard: around the lactate threshold' }, { p: [0.9, 1.0], name: 'maximal: anaerobic, short efforts' },
];
export const pctMax = p => p * HR_MAX;                                     // the simpler %HRmax method, for comparison
export const ZRUN = 40;                                                    // minutes on the graph
export const hrAt = t => { const aim = karvonen(0.72); return HR_REST + 25 + (aim - HR_REST - 25) * (1 - Math.exp(-t / 3)) + 3 * Math.sin(2 * Math.PI * t / 8) * smooth(0, 6, t); };

// ---------- training methods: intensity (% of max) against time (minutes) ----------
export const MRUN = 30;
export const METHODS = [
  { key: 'continuous', name: 'Continuous', is: 'steady, moderate work for 20 minutes or more', f: () => 65 },
  { key: 'interval', name: 'Interval', is: 'hard work bouts with planned rest: here 3 min on, 2 min off', f: t => (t % 5) < 3 ? 90 : 40 },
  { key: 'fartlek', name: 'Fartlek', is: '“speed play”: unplanned changes of pace over varied ground', f: t => 68 + 12 * Math.sin(2 * Math.PI * t / 7) + 8 * Math.sin(2 * Math.PI * t / 2.3) },
];
export const RESIST = [
  { goal: 'Strength', reps: '6 or fewer', load: '85% of 1RM or more', sets: '2–6', rest: '2–5 min' },
  { goal: 'Hypertrophy', reps: '6–12', load: '67–85% of 1RM', sets: '3–6', rest: '30–90 s' },
  { goal: 'Muscular endurance', reps: '12 or more', load: '67% of 1RM or less', sets: '2–3', rest: '30 s or less' },
];
export const ONE_RM = 100, LOAD_PCT = 85;                                  // kg; a hypothetical squat
export const LOAD_KG = ONE_RM * LOAD_PCT / 100;
export const STATIONS = ['Squats', 'Push-ups', 'Step-ups', 'Plank', 'Burpees', 'Lunges', 'Sit-ups', 'Skipping'];
export const WORK_S = 30, REST_S = 15, LAPS = 3;
export const CIRCUIT_MIN = STATIONS.length * LAPS * (WORK_S + REST_S) / 60;

// ---------- periodization: one season of 52 weeks (illustrative) ----------
export const WEEKS = 52;
export const PHASES = [
  { key: 'gen', name: 'General preparation', from: 0, to: 14, does: 'high volume, lower intensity: build the aerobic base and general strength' },
  { key: 'specp', name: 'Specific preparation', from: 14, to: 26, does: 'more sport-specific work; intensity rises as volume starts to fall' },
  { key: 'comp', name: 'Competition', from: 26, to: 46, does: 'high intensity, lower volume; taper before the main event' },
  { key: 'trans', name: 'Transition', from: 46, to: 52, does: 'active rest: recover physically and mentally' },
];
export const PEAK_WEEK = 44;
export const volAt = w => w < 46 ? 0.9 - 0.35 * smooth(10, 30, w) - 0.25 * Math.exp(-((w - PEAK_WEEK + 0.5) ** 2) / 2) : 0.3;
export const intAt = w => w < 46 ? 0.35 + 0.5 * smooth(8, 30, w) : 0.25;
export const phaseAt = w => PHASES.find(p => w >= p.from && w < p.to) ?? PHASES[3];

// ---------- a session: warm-up, main set, cool-down (heart rate, illustrative) ----------
export const SESSION = [{ key: 'wu', name: 'Warm-up', from: 0, to: 12 }, { key: 'main', name: 'Main session', from: 12, to: 48 }, { key: 'cd', name: 'Cool-down', from: 48, to: 60 }];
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
  { key: 'untrained', name: 'Untrained', hr: 70, sv: 72 },
  { key: 'trained', name: 'Endurance-trained', hr: 50, sv: 100 },
];
export const Q = h => h.hr * h.sv / 1000;                                 // L/min
export const beatsIn = (h, s) => h.hr * s / 60;                            // whole beats per RUN.heart, so the loop closes

// ---------- HL: prescribing for specific groups ----------
export const GROUPS = [
  { key: 'youth', name: 'Children and adolescents (5–17)', scale: 0.72, rx: `an average of ${WHO.youth.daily} min a day of moderate-to-vigorous activity; vigorous and muscle- and bone-strengthening activity on at least ${WHO.youth.vigorousDays} days a week` },
  { key: 'older', name: 'Older adults (65+)', scale: 0.96, rx: `as for adults, plus balance and strength work on at least ${WHO.older.balanceDays} days a week to prevent falls` },
  { key: 'chronic', name: 'Adults with a chronic condition', scale: 1, rx: 'screened first; start low and progress slowly; intensity by RPE or the talk test if medication alters heart rate' },
];
export const BORG = [6, 20];
