// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const kv = p => Math.round(M.karvonen(p));
const zt = s => M.ZRUN * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'zones'));
const pw = s => M.WEEKS * 0.999 * M.U(s, 'period');
const comp = k => M.COMPONENTS.find(c => c.key === k);

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Training', sub: 'the components of fitness, and how training improves them',
    body: `
      <p class="lede">Fitness is not one thing. A marathon runner, a gymnast and a goalkeeper are all fit, in different ways. Training starts by naming which components matter for the sport and the person.</p>
      ${tbl(['component', 'what it is', 'a common test'], M.COMPONENTS.map(c => [`${c.name}${c.kind === 'skill' ? ' (skill)' : ''}`, c.is, c.test]))}
      <p><b>Health-related</b> components (the first five, blue in the figure) affect how well the body works and the risk of disease. <b>Skill-related</b> components (marked “skill”) affect how well a person performs movements in sport; they depend more on the nervous system and are partly inherited.</p>
      <p>A <b>fitness profile</b> scores a player on each component; comparing it with the demands of the sport shows what to train. The figure gives a hypothetical soccer midfielder: high cardiorespiratory endurance (${comp('cardio').score}/10) for 10 km or more of running a match, and lower flexibility (${comp('flex').score}/10).</p>
      <p>The next pages are about how training should be planned: the <b>principles</b> that make it work, the <b>FITT</b> variables, the <b>methods</b>, and the <b>periodization</b> of a season.</p>`,
    cam: { target: [ST.components, 4.2, 0], az: -8, el: 12, dist: 58 }, lit: 'cardio', look: {}, scene: 'components',
    fig: 'A fitness profile',
  },
  {
    kicker: 'A.3.1 · IB SEHS', title: 'Principles of training', sub: 'overload, progression, specificity, recovery, variety, reversibility',
    body: `
      <p class="lede">The body adapts to the demands placed on it, but only to the demands placed on it, and only if it has time to recover.</p>
      ${tbl(['principle', 'meaning'], M.PRINCIPLES.map(p => [p.name, p.is]))}
      <p>The figure shows an illustrative response. Each session (blue) causes <b>fatigue</b> straight away, so performance dips. During <b>recovery</b> the body repairs and over-builds: performance rebounds above where it started (<b>supercompensation</b>). The next session, a little harder (<b>progressive overload</b>), lands on that higher level, and fitness climbs session by session.</p>
      <ul>
        <li>Too little overload, and there is nothing to adapt to. Too much, or too little recovery, and fatigue piles up: the path to overtraining.</li>
        <li><b>Specificity</b>: a sprinter’s sessions train the ATP–CP system and fast fibers; a distance runner’s train the aerobic system. A swimmer’s VO₂max improves most when tested swimming.</li>
        <li><b>Reversibility</b>: when training stops on day ${M.STOP}, the gains fade. Aerobic adaptations are lost within weeks; strength fades more slowly.</li>
        <li><b>Variety</b> keeps training interesting and spreads the stress across tissues, reducing overuse injuries.</li>
      </ul>`,
    cam: { target: [ST.overload, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'perf', look: {}, scene: 'overload',
    fig: 'Overload, recovery and reversibility',
  },
  {
    kicker: 'A.3.1 · IB SEHS', title: 'FITT', sub: 'frequency, intensity, time and type',
    body: `
      <p class="lede">Overload is applied through four variables, remembered as FITT.</p>
      <ul>
        <li><b>Frequency</b>: how often, in sessions a week.</li>
        <li><b>Intensity</b>: how hard, as % of maximum heart rate or heart-rate reserve, % of 1RM, speed, or a rating of perceived exertion.</li>
        <li><b>Time</b>: how long each session (or the total volume).</li>
        <li><b>Type</b>: what kind of activity, chosen for specificity.</li>
      </ul>
      <p>The figure shows a hypothetical beginner’s plan and the same person’s plan eight weeks later:</p>
      ${tbl(['', M.PLAN_A.name, M.PLAN_B.name], [['frequency', `${M.sessions(M.PLAN_A)} a week`, `${M.sessions(M.PLAN_B)} a week`], ['intensity', `${M.PLAN_A.hr[0]}–${M.PLAN_A.hr[1]}% HRmax`, `${M.PLAN_B.hr[0]}–${M.PLAN_B.hr[1]}% HRmax`], ['time', `${M.PLAN_A.min} min`, `${M.PLAN_B.min} min`], ['type', M.PLAN_A.type, M.PLAN_B.type], ['minutes a week', M.weekMin(M.PLAN_A), M.weekMin(M.PLAN_B)]])}
      <p>All four variables went up, but gradually: the weekly volume rose from ${M.weekMin(M.PLAN_A)} to ${M.weekMin(M.PLAN_B)} minutes over eight weeks. Raising one variable at a time, and keeping weekly increases modest, applies overload while leaving time to recover.</p>
      <p>Sessions are also spread through the week, so that hard days are followed by easier ones.</p>`,
    cam: { target: [ST.fitt, 3.6, 0], az: -10, el: 14, dist: 52 }, lit: 'plan', look: {}, scene: 'fitt',
    fig: 'A weekly plan, progressed',
  },
  {
    kicker: 'A.3.1 · IB SEHS', title: 'Heart-rate zones', sub: 'setting intensity with the Karvonen method',
    body: `
      <p class="lede">Heart rate rises in step with oxygen uptake, so it is a convenient way to set and monitor aerobic intensity.</p>
      <p>Maximum heart rate is commonly estimated as 220 − age (individuals differ from this by 10 bpm or more). The <b>Karvonen method</b> also uses the resting heart rate, and works with the <b>heart-rate reserve</b> (HRR), the range between rest and maximum:</p>
      <div class="eq">${tex(String.raw`\text{target HR} = \text{HR}_\text{rest} + p \times (\text{HR}_\text{max} - \text{HR}_\text{rest})`)}</div>
      <p>For a hypothetical ${M.AGE}-year-old with a resting heart rate of ${M.HR_REST} bpm, training at ${100 * M.TARGET[0]}–${100 * M.TARGET[1]}% of HRR:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{HR}_\text{max} &= 220 - ${M.AGE} = ${M.HR_MAX}\ \text{bpm} \qquad \text{HRR} = ${M.HR_MAX} - ${M.HR_REST} = ${M.HRR}\ \text{bpm}\\ ${100 * M.TARGET[0]}\% &: ${M.HR_REST} + ${M.TARGET[0]} \times ${M.HRR} = ${f(M.karvonen(M.TARGET[0]), 1)} \approx ${kv(M.TARGET[0])}\ \text{bpm}\\ ${100 * M.TARGET[1]}\% &: ${M.HR_REST} + ${M.TARGET[1]} \times ${M.HRR} = ${f(M.karvonen(M.TARGET[1]), 1)} \approx ${kv(M.TARGET[1])}\ \text{bpm}\end{aligned}`)}</div>
      <p>The simpler <b>%HRmax method</b> would give ${Math.round(M.pctMax(M.TARGET[0]))}–${Math.round(M.pctMax(M.TARGET[1]))} bpm for the same percentages: lower, because it ignores the resting rate. A fitter person with a lower resting rate gets a different zone from Karvonen, which is its advantage.</p>
      ${tbl(['zone (% HRR)', 'bpm here', 'training effect'], M.ZONES.map(z => [`${100 * z.p[0]}–${100 * z.p[1]}%`, `${kv(z.p[0])}–${kv(z.p[1])}`, z.name]))}
      <p>That five-zone scheme is one common convention; coaches label zones in several ways. Heart rate is affected by heat, dehydration, caffeine, stress and some medicines, so it is often checked against a rating of perceived exertion (RPE).</p>`,
    cam: { target: [ST.zones, 3.6, 0], az: -6, el: 6, dist: 50 }, lit: 'target', look: {}, scene: 'zones',
    fig: 'Heart-rate zones',
  },
  {
    kicker: 'A.3.1 · IB SEHS', title: 'Training methods: continuous, interval, fartlek', sub: 'how intensity is arranged across a session',
    body: `
      <p class="lede">The same total work can be arranged in very different ways, and the arrangement decides what improves.</p>
      ${tbl(['method', 'what it is'], M.METHODS.map(m => [m.name, m.is]))}
      <ul>
        <li><b>Continuous</b> training (a steady 30-minute run, a long ride) mainly develops the aerobic system and muscular endurance. It is simple and suits beginners, but it can be monotonous and is not specific to stop-start sports.</li>
        <li><b>Interval</b> training alternates work and planned rest. Because the rests allow recovery, more total time is spent at high intensity than could be held continuously. The work:rest ratio and the length of each bout target the energy system: short, maximal bouts with long rests (about 1:5 or more) for the ATP–CP system; 30 s to 2 min bouts with about 1:2 rests for anaerobic glycolysis; longer bouts with short rests (1:1 or less) for the aerobic system.</li>
        <li><b>Fartlek</b> (Swedish for “speed play”) mixes paces freely, often over varied terrain. It trains aerobic and anaerobic systems together and suits games players, but its intensity is hard to control and record.</li>
      </ul>
      <p>In the figure, the blue dot runs through a ${M.MRUN}-minute session for each method; the lit one is described above it.</p>`,
    cam: { target: [ST.methods, 4.2, 0], az: -6, el: 6, dist: 42 }, lit: 'interval', look: {}, scene: 'methods',
    fig: 'Three ways to arrange a session',
  },
  {
    kicker: 'A.3.1 · IB SEHS', title: 'Circuit, resistance and plyometric training', sub: 'stations, sets and reps, and stretch-shortening',
    body: `
      <p class="lede">Some methods are defined by how the exercises are organized rather than by intensity over time.</p>
      <p><b>Circuit training</b> is a series of stations, each a different exercise, done one after another with little rest. The hypothetical circuit in the figure has ${M.STATIONS.length} stations, ${M.WORK_S} s of work and ${M.REST_S} s to move on, repeated for ${M.LAPS} laps: ${M.STATIONS.length} × ${M.LAPS} × (${M.WORK_S} + ${M.REST_S}) s = ${M.CIRCUIT_MIN} minutes. Alternating body parts lets one muscle group recover while another works; it develops muscular endurance and aerobic fitness and suits groups.</p>
      <p><b>Resistance training</b> uses weights, bands or body weight. Load is set as a percentage of the <b>one-repetition maximum (1RM)</b>, and the goal sets the reps and rest:</p>
      ${tbl(['goal', 'reps', 'load', 'sets', 'rest'], M.RESIST.map(r => [r.goal, r.reps, r.load, r.sets, r.rest]))}
      <p>For a hypothetical squat 1RM of ${M.ONE_RM} kg, strength work at ${M.LOAD_PCT}% uses ${M.ONE_RM} × ${M.LOAD_PCT / 100} = ${M.LOAD_KG} kg.</p>
      <p><b>Plyometric training</b> (bounding, hopping, depth jumps) uses the <b>stretch-shortening cycle</b>: a muscle stretched quickly under load (the eccentric phase) and then immediately shortened (concentric) contracts more forcefully, thanks to elastic energy stored in the tendon and the stretch reflex. Keeping the ground contact short is the point. It develops power for jumping and sprinting, but its high impact means it needs a base of strength and careful progression.</p>`,
    cam: { target: [ST.circuit, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'athlete', look: {}, scene: 'circuit',
    fig: 'A circuit',
  },
  {
    kicker: 'A.3.1 · IB SEHS', title: 'Periodization', sub: 'macrocycles, mesocycles and microcycles',
    body: `
      <p class="lede">An athlete cannot train hard all year and peak at every race. <b>Periodization</b> divides the training year into phases, each with its own aim, so that fitness peaks when it matters.</p>
      <ul>
        <li>A <b>macrocycle</b> is the whole plan, often a season or a year (four years for an Olympic cycle).</li>
        <li>A <b>mesocycle</b> is a block of a few weeks with one focus, such as aerobic base or speed.</li>
        <li>A <b>microcycle</b> is usually one week of sessions.</li>
      </ul>
      ${tbl(['phase', 'weeks (figure)', 'aim'], M.PHASES.map(p => [p.name, `${p.from}–${p.to}`, p.does]))}
      <p>The figure shows the classic illustrative pattern: <b>volume</b> (blue) is high early and falls; <b>intensity</b> (red) is low early and rises. Before the main competition (week ${M.PEAK_WEEK}) the athlete <b>tapers</b>: volume drops sharply for one to three weeks while intensity is kept, so fatigue clears and the gains of training show.</p>
      <p>Team sports with long seasons cannot peak once; they plan shorter cycles and maintenance training through the competition phase. Periodization also builds in recovery weeks, which guard against overtraining.</p>`,
    cam: { target: [ST.period, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'intensity', look: {}, scene: 'period',
    fig: 'A season, periodized',
  },
  {
    kicker: 'A.3.1 · IB SEHS', title: 'Warm-up and cool-down', sub: 'preparing for the session and recovering from it',
    body: `
      <p class="lede">A session starts by raising the body gradually toward the work ahead, and ends by bringing it gradually back down.</p>
      <p>A <b>warm-up</b> usually moves from a pulse-raiser (easy jogging), through mobility and dynamic stretches, to sport-specific drills at rising intensity. Its effects:</p>
      <ul>
        <li>raised muscle temperature: faster enzyme activity and nerve conduction, more elastic muscles and tendons, and hemoglobin releasing oxygen more readily;</li>
        <li>raised heart rate and blood flow to the working muscles, so the aerobic system is already running and the oxygen deficit is smaller;</li>
        <li>rehearsal of the skills and psychological readiness (arousal, focus).</li>
      </ul>
      <p>Warm-ups improve performance in most studies; the evidence that they prevent injury is moderate, strongest for structured programs (such as neuromuscular warm-ups in team sports). Long static stretches held just before explosive events can slightly reduce power, so dynamic stretching is usually preferred.</p>
      <p>A <b>cool-down</b> (easy activity, then stretching) lowers heart rate gradually and keeps the muscle pump returning blood to the heart, preventing blood pooling in the legs and dizziness. Active recovery clears blood lactate faster than resting. It is not shown to prevent delayed-onset muscle soreness.</p>`,
    cam: { target: [ST.warm, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'wu', look: {}, scene: 'warm',
    fig: 'A session, start to finish',
  },
  {
    kicker: 'A.3.2 · IB SEHS', title: 'Being active: how much', sub: 'the WHO guidelines',
    body: `
      <p class="lede">Physical activity is any movement that uses energy, from walking to school to a match. The World Health Organization (2020) recommends, for adults:</p>
      <ul>
        <li><b>${M.WHO.adults.moderate[0]}–${M.WHO.adults.moderate[1]} minutes</b> of moderate aerobic activity a week, or <b>${M.WHO.adults.vigorous[0]}–${M.WHO.adults.vigorous[1]} minutes</b> of vigorous activity, or a mix;</li>
        <li>muscle-strengthening activity on at least <b>${M.WHO.adults.strength} days</b> a week;</li>
        <li>less sedentary time: any activity is better than none, and more brings further benefit.</li>
      </ul>
      <p>For children and adolescents (5–17) it is an average of <b>${M.WHO.youth.daily} minutes a day</b> of moderate-to-vigorous activity, with vigorous and muscle- and bone-strengthening activity on at least ${M.WHO.youth.vigorousDays} days a week.</p>
      <p>The figure adds up a hypothetical week: ${M.ACTIVE.filter(m => m).length} days of ${M.ACTIVE.find(m => m)} minutes of brisk walking or cycling is ${M.ACTIVE_TOT} minutes, the bottom of the adult range. A minute of vigorous activity counts roughly as two of moderate, so ${M.WHO.adults.vigorous[0]} vigorous minutes do the same job.</p>
      <p><b>Moderate</b> activity raises breathing and heart rate noticeably (you can talk but not sing; about 3 to 6 times the resting energy use). <b>Vigorous</b> activity makes talking in sentences hard (about 6 or more times resting).</p>
      <p>Most adolescents and over a quarter of adults worldwide do not meet these guidelines, which is why physical inactivity is treated as a major public-health problem.</p>`,
    cam: { target: [ST.benefits, 3.6, 0], az: -6, el: 8, dist: 44 }, lit: 'total', look: {}, scene: 'benefits',
    fig: 'A week toward the guideline',
  },
  {
    kicker: 'A.3.2 · IB SEHS', title: 'Benefits of being active', sub: 'cardiovascular, metabolic and mental health',
    body: `
      <p class="lede">Regular activity changes almost every system in the body, and lowers the risk of the main chronic diseases.</p>
      <p><b>Cardiovascular.</b> Endurance training enlarges the left ventricle and increases blood volume, so each beat ejects more blood. At rest the body needs about the same cardiac output, so the heart beats less often (<b>resting bradycardia</b>). With hypothetical values:</p>
      <div class="eq">${tex(String.raw`Q = \text{HR} \times \text{SV}: \quad ${M.HEARTS[0].hr} \times ${M.HEARTS[0].sv}\ \text{mL} = ${f(M.Q(M.HEARTS[0]), 2)}\ \text{L/min} \qquad ${M.HEARTS[1].hr} \times ${M.HEARTS[1].sv}\ \text{mL} = ${f(M.Q(M.HEARTS[1]), 2)}\ \text{L/min}`)}</div>
      <p>Activity also lowers resting blood pressure, raises HDL cholesterol, and improves the function of the vessel walls, reducing the risk of coronary heart disease and stroke.</p>
      <p><b>Metabolic.</b> Working muscle takes up glucose, and training increases insulin sensitivity, lowering the risk of type 2 diabetes. Activity helps control body fat (energy balance) and strengthens bones, reducing osteoporosis risk; it also lowers the risk of some cancers (colon, breast).</p>
      <p><b>Mental.</b> Regular activity reduces symptoms of depression and anxiety, improves mood, sleep and self-esteem, and supports cognitive function, including in older age. Team sport adds social contact.</p>
      <p>These benefits follow a dose-response pattern: the biggest gains come from moving from inactive to a little active.</p>`,
    cam: { target: [ST.heart, 3.4, 0], az: -6, el: 8, dist: 48 }, lit: 'trained', look: {}, scene: 'heart',
    fig: 'Fewer, bigger beats',
  },
  {
    kicker: 'A.3.2 · IB SEHS HL', title: 'Prescribing exercise for specific groups', sub: 'children, older adults and people with chronic conditions',
    body: `
      <p class="lede">An exercise prescription applies FITT to one person. The principles stay the same; the starting point, the risks and the goals differ.</p>
      ${tbl(['group', 'emphasis'], M.GROUPS.map(g => [g.name, g.rx]))}
      <ul>
        <li><b>Screening</b> comes first: a questionnaire such as the PAR-Q+ identifies people who need medical advice before starting.</li>
        <li><b>Children and adolescents</b>: play and varied sport; resistance training is safe with good supervision and technique. They regulate heat less well than adults, so they need rest and fluids in the heat.</li>
        <li><b>Older adults</b>: strength and balance work to slow the loss of muscle (sarcopenia) and bone and to prevent falls; weight-bearing activity; longer warm-ups.</li>
        <li><b>Pregnancy</b>: at least ${M.WHO.adults.moderate[0]} minutes a week of moderate activity is recommended for women without complications; avoid contact sports and lying flat on the back for long in later pregnancy.</li>
        <li><b>Chronic conditions</b> (type 2 diabetes, hypertension, heart disease, obesity): start low and progress slowly; for diabetes, check blood glucose around sessions; avoid holding the breath when lifting with hypertension.</li>
      </ul>
      <p>When heart rate is unreliable (beta-blocker medication, pregnancy, older age), intensity is set by the <b>Borg RPE scale</b> (${M.BORG[0]}–${M.BORG[1]}) or the <b>talk test</b>. Prescriptions are reviewed and progressed as the person adapts.</p>`,
    cam: { target: [ST.groups, 4.4, 0], az: -8, el: 8, dist: 54 }, lit: 'older', look: {}, scene: 'groups',
    fig: 'Three prescriptions',
  },
];

const cp = k => { const c = comp(k); return { text: `${c.name} (${c.kind}-related): ${c.is}.`, facts: () => [['test', c.test], ['profile score', `${c.score}/10 (hypothetical)`]] }; };
const meth = k => { const m = M.METHODS.find(x => x.key === k); return { text: `${m.name} training: ${m.is}.`, facts: s => { const t = M.MRUN * M.frac(M.clk(s, 'methods') / M.RUN.methods); return [['minute', f(t, 1)], ['intensity', `${Math.round(m.f(t))}% of max`]]; } }; };
const phase = k => { const p = M.SESSION.find(x => x.key === k); return { text: `${p.name}: ${p.from}–${p.to} minutes of the session (illustrative).`, facts: () => [['heart rate at the end', `${Math.round(M.sessHr(p.to - 0.01))} bpm`]] }; };
const heart = k => { const h = M.HEARTS.find(x => x.key === k); return { text: `${h.name} heart at rest (hypothetical values).`, facts: () => [['heart rate', `${h.hr} bpm`], ['stroke volume', `${h.sv} mL`], ['cardiac output', `${f(M.Q(h), 2)} L/min`]] }; };
const grp = k => { const g = M.GROUPS.find(x => x.key === k); return { text: `${g.name}: ${g.rx}.`, facts: () => [['first', 'screen (PAR-Q+)']] }; };
export const PLATES = {
  ...Object.fromEntries(M.COMPONENTS.map(c => [c.key, cp(c.key)])),
  sessions: { text: 'Training sessions, each a little harder than the last: progressive overload.', facts: () => [['sessions', `${M.SESSIONS.length}, every 2 days`], ['last load', `${f(M.SESSIONS[M.SESSIONS.length - 1].w, 2)} × the first`]] },
  baseline: { text: 'Performance before training began.', facts: () => [['level', '1.00']] },
  perf: { text: 'Performance: fitness gained minus fatigue (illustrative model). It dips after each session and supercompensates.', facts: s => { const t = M.DAYS * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'overload')); return [['day', f(t, 1)], ['performance', f(M.perfAt(t), 2)]]; } },
  week: { text: 'One microcycle: a week of sessions.', facts: () => [['days', '7']] },
  plan: { text: 'The sessions, height for time. They turn red when the intensity rises to 70–80% HRmax.', facts: () => [['before', `${M.sessions(M.PLAN_A)} × ${M.PLAN_A.min} min`], ['after', `${M.sessions(M.PLAN_B)} × ${M.PLAN_B.min} min`]] },
  zonesband: { text: 'The five zones, each 10% of heart-rate reserve wide.', facts: () => [['HRmax', `${M.HR_MAX} bpm`], ['HRR', `${M.HRR} bpm`]] },
  target: { text: `The target zone, ${100 * M.TARGET[0]}–${100 * M.TARGET[1]}% of heart-rate reserve.`, facts: () => [['lower', `${kv(M.TARGET[0])} bpm`], ['upper', `${kv(M.TARGET[1])} bpm`]] },
  hr: { text: 'Heart rate on a steady run (illustrative): it climbs over the first minutes, then holds in the zone.', facts: s => [['minute', f(zt(s), 1)], ['heart rate', `${Math.round(M.hrAt(zt(s)))} bpm`]] },
  continuous: meth('continuous'), interval: meth('interval'), fartlek: meth('fartlek'),
  floor: { text: 'A circuit of stations, each a different exercise, alternating body parts.', facts: () => [['total time', `${M.CIRCUIT_MIN} min`]] },
  ...Object.fromEntries(M.STATIONS.map((n, i) => [`st${i}`, { text: `Station ${i + 1}: ${n.toLowerCase()}.`, facts: () => [['work', `${M.WORK_S} s`], ['then', `${M.REST_S} s to move on`]] }])),
  athlete: { text: 'The athlete works at each station, then moves straight to the next.', facts: s => [['station now', M.STATIONS[M.cycle(s, 'circuit', M.STATIONS.length).k]]] },
  phases: { text: 'The phases of one macrocycle (illustrative season).', facts: s => [['week', `${Math.floor(pw(s)) + 1}`], ['phase', M.phaseAt(pw(s)).name]] },
  volume: { text: 'Volume: how much training. High in preparation, cut in the taper.', facts: s => [['now', f(M.volAt(pw(s)), 2)]] },
  intensity: { text: 'Intensity: how hard. It rises toward the competition phase.', facts: s => [['now', f(M.intAt(pw(s)), 2)]] },
  thisweek: { text: 'One week: a microcycle.', facts: s => [['week', `${Math.floor(pw(s)) + 1}`], ['aim', M.phaseAt(pw(s)).does]] },
  wu: phase('wu'), main: phase('main'), cd: phase('cd'),
  sesshr: { text: 'Heart rate through the session (illustrative).', facts: () => [['peak', `${Math.round(Math.max(...Array.from({ length: 600 }, (_, i) => M.sessHr(i / 10))))} bpm`]] },
  daily: { text: 'Minutes of moderate activity each day (hypothetical).', facts: () => M.WEEK.map((d, i) => [`day ${i + 1}`, `${M.ACTIVE[i]} min`]) },
  total: { text: 'The running total for the week.', facts: () => [['week', `${M.ACTIVE_TOT} min`]] },
  guide: { text: `WHO (2020): ${M.WHO.adults.moderate[0]}–${M.WHO.adults.moderate[1]} min of moderate, or ${M.WHO.adults.vigorous[0]}–${M.WHO.adults.vigorous[1]} min of vigorous, activity a week for adults.`, facts: () => [['plus', `strength work ${M.WHO.adults.strength}+ days a week`]] },
  untrained: heart('untrained'), trained: heart('trained'),
  youth: grp('youth'), older: grp('older'), chronic: grp('chronic'),
};
