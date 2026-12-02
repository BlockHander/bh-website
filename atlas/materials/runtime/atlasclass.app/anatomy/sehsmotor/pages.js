// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const hickN = s => Math.round(M.hickN(M.U(s, 'hick')));
const sessions = s => M.SESSIONS * 0.999 * M.smooth(0.04, 0.88, M.U(s, 'stages'));

export const PAGES = [
  {
    kicker: 'Chapter 13', title: 'Motor learning', sub: 'skill and ability',
    body: `
      <p class="lede">Motor learning is the relatively permanent change in the ability to perform a skill that comes from practice and experience. It starts with telling skills apart from the abilities they are built on.</p>
      <ul>
        <li>An <b>ability</b> is an inherited, fairly stable trait that underlies performance: coordination, balance, reaction time, power, flexibility, manual dexterity. Abilities are largely fixed by adolescence.</li>
        <li>A <b>skill</b> is learned: a movement made with a goal, with the most efficiency and the least time and energy. Skilled performance is consistent, fluent, controlled and adaptable.</li>
      </ul>
      <p>Each skill draws on several abilities. In the figure each skill lights the abilities it needs:</p>
      ${tbl(['skill', 'abilities it draws on'], M.SKILLS.map(s => [s.name, s.uses.map(k => M.ABILITIES[k].toLowerCase()).join(', ')]))}
      <p>Two people with the same practice may reach different levels, because their abilities differ; and a person with high ability still has to learn the skill. Talent identification programs test abilities in young athletes to guess which sports suit them.</p>
      <p>Skills can be <b>motor</b> (movement), <b>perceptual</b> (reading the play), <b>cognitive</b> (deciding tactics), or, most often in sport, <b>perceptual-motor</b>: all three at once.</p>`,
    cam: { target: [ST.ability - 1, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'skill0', look: {}, scene: 'ability',
    fig: 'Abilities underlie skills',
  },
  {
    kicker: 'C.2.1 · IB SEHS', title: 'Classifying skills', sub: 'four continua',
    body: `
      <p class="lede">Skills are classified on continua, lines between two extremes, rather than in boxes, because most skills fall somewhere in between. Where a skill sits tells a coach how to teach it.</p>
      ${tbl(['continuum', 'from … to', 'what it measures'], M.CONTINUA.map(c => [c.name, `${c.ends[0]}${c.mid ? ` – ${c.mid}` : ''} – ${c.ends[1]}`, c.is]))}
      <ul>
        <li><b>Open–closed</b>: an open skill is done in a changing environment and must adapt (a pass in a game); a closed skill in a stable one, the same each time (a free throw).</li>
        <li><b>Discrete–serial–continuous</b>: discrete skills have a clear start and end (a kick); serial skills are a chain of discrete ones (a triple jump, a gymnastics routine); continuous ones have no clear start or end (running, swimming).</li>
        <li><b>Gross–fine</b>: large muscle groups (a sprint) or small, precise movements (a darts throw).</li>
        <li><b>Externally paced–self-paced</b>: the environment sets the timing (returning a serve) or the performer does (serving).</li>
      </ul>
      <p>The figure places six skills in turn on all four continua. Open, externally paced skills suit variable practice and decision-making drills; closed, self-paced skills suit repetition of a fixed technique.</p>`,
    cam: { target: [ST.classify, 5.0, 0], az: -6, el: 8, dist: 56 }, lit: 'marker', look: {}, scene: 'classify',
    fig: 'Skills on four continua',
  },
  {
    kicker: 'C.2.1 · IB SEHS', title: 'The information processing model', sub: 'input, decision, output, feedback',
    body: `
      <p class="lede">Information processing models treat the performer like a computer: information comes in, is processed, and a movement goes out. The model explains why decisions take time and how errors arise.</p>
      ${tbl(['stage', 'what happens'], M.IPM.map(x => [x.name, x.is]))}
      <p>The <b>display</b> is everything the performer could sense. <b>Perception</b> involves three steps: detection, comparison with past experience in memory, and recognition (DCR). <b>Selective attention</b> filters out what is irrelevant so that the limited capacity of short-term memory is not overloaded.</p>
      <p>In <b>decision making</b> the performer chooses a response and retrieves its <b>motor program</b>, a stored set of movement instructions, from long-term memory. The <b>output</b> sends the program to the muscles. <b>Feedback</b> then returns information about the movement, which is used to correct the next attempt.</p>
      <p>The model is a simplification: it treats processing as a series of separate stages, whereas expert performers anticipate, overlap stages and make some decisions before the stimulus appears.</p>`,
    cam: { target: [ST.ipm, 5.6, 0], az: -6, el: 8, dist: 62 }, lit: 'decision', look: {}, scene: 'ipm',
    fig: 'Information processing',
  },
  {
    kicker: 'C.2.1 · IB SEHS', title: 'Reaction time and Hick’s law', sub: 'simple and choice reaction time',
    body: `
      <p class="lede">Reaction time is the time from the onset of a stimulus to the start of the response. It is the decision-making stage made measurable.</p>
      <ul>
        <li><b>Simple reaction time</b>: one stimulus, one response (a sprinter and the gun).</li>
        <li><b>Choice reaction time</b>: several possible stimuli, each with its own response (a goalkeeper facing a penalty).</li>
        <li><b>Response time</b> = reaction time + movement time. With a reaction time of ${f(M.rt(1), 2)} s and a movement time of ${M.MOVE} s, the response time is ${f(M.rt(1) + M.MOVE, 2)} s.</li>
      </ul>
      <p><b>Hick’s law</b>: choice reaction time rises with the logarithm of the number of choices <i>N</i>, because each doubling adds one "bit" of information to process:</p>
      <div class="eq">${tex(String.raw`\text{RT} = a + b \log_2 N \qquad (a = ${M.HICK.a}\ \text{s},\ b = ${M.HICK.b}\ \text{s per bit, hypothetical})`)}</div>
      ${tbl(['choices N', 'log₂N (bits)', 'reaction time (s)'], M.NS.map(n => [n, Math.log2(n), f(M.rt(n), 2)]))}
      <p>Plotted against <i>N</i> the curve flattens; against log₂<i>N</i> it is a straight line. A player with many options disguises which one is coming, so the opponent’s reaction is slower. A simple field test is the <b>ruler drop</b>: a ruler that falls ${f(100 * M.RULER.d)} cm before it is caught took √(2 × ${M.RULER.d} / ${M.RULER.g}) = ${f(M.RULER_T, 3)} s.</p>
      <p>A second stimulus arriving very soon after the first (a deflection, a dummy) is processed only once the first is done: the <b>psychological refractory period</b>, the basis of a successful fake.</p>`,
    cam: { target: [ST.hick, 4.0, 0], az: -6, el: 8, dist: 58 }, lit: 'hick', look: {}, scene: 'hick',
    fig: 'Hick’s law',
  },
  {
    kicker: 'C.2.1 · IB SEHS', title: 'Memory', sub: 'sensory store, short-term and long-term memory',
    body: `
      <p class="lede">Memory is where the display is interpreted and where motor programs are kept. The multi-store model splits it into three stores, linked by attention and rehearsal.</p>
      ${tbl(['store', 'capacity', 'duration'], M.STORES.map(x => [x.name, x.holds, x.lasts]))}
      <ul>
        <li>The <b>sensory store</b> briefly holds everything the senses take in; most of it fades almost at once.</li>
        <li><b>Selective attention</b> passes the relevant few items on to <b>short-term memory</b>, the "working memory" where decisions are made. It holds about ${M.STM_ITEMS} ± 2 items for about 20–30 seconds; <b>chunking</b> (grouping several items as one, like a set play) stretches that capacity.</li>
        <li><b>Rehearsal</b> (practice) moves information into <b>long-term memory</b>, which holds learned motor programs and past experiences. Well-learned skills are hard to forget: you can ride a bike after years.</li>
      </ul>
      <p>In the figure most items fade in the sensory store; a few pass the attention filter, some are rehearsed and lost, and a few reach long-term memory, from which they are retrieved (blue) when needed. Coaches help storage by keeping instructions short, linking new skills to ones already known, making practice meaningful and rewarding success.</p>`,
    cam: { target: [ST.memory, 5.0, 0], az: -6, el: 8, dist: 58 }, lit: 'stm', look: {}, scene: 'memory',
    fig: 'Three memory stores',
  },
  {
    kicker: 'C.2.1 · IB SEHS', title: 'Stages of learning', sub: 'cognitive, associative, autonomous',
    body: `
      <p class="lede">Fitts and Posner described three stages that a learner passes through. They are phases on a continuum, not steps with clear edges.</p>
      ${tbl(['stage', 'what it looks like'], M.STAGES.map(x => [x.name, x.is]))}
      <p>The figure follows a hypothetical darts player: as practice goes on, the spread of her darts shrinks (an illustrative ${M.STAGES.map(x => `${f(x.sd, 1)} cm`).join(', then ')}) and her performance rises along a learning curve that is steep at first and then levels off.</p>
      <ul>
        <li><b>Cognitive</b>: the learner is trying to understand the task. Coaches use demonstrations, simple instructions and lots of positive, extrinsic feedback.</li>
        <li><b>Associative</b>: the motor program is forming. The learner practices, begins to feel errors (intrinsic feedback) and correct them. Many never leave this stage.</li>
        <li><b>Autonomous</b>: the skill is automatic. Attention is freed for tactics and the environment; performance holds up under pressure. Feedback becomes knowledge of performance, fine detail.</li>
      </ul>
      <p>An autonomous performer who changes technique may slip back to an earlier stage while the new pattern is learned.</p>`,
    cam: { target: [ST.stages - 1, 4.4, 0], az: -6, el: 8, dist: 54 }, lit: 'darts', look: {}, scene: 'stages',
    fig: 'Stages of learning',
  },
  {
    kicker: 'C.2.1 · IB SEHS', title: 'Types of practice', sub: 'massed and distributed, fixed and variable, whole and part',
    body: `
      <p class="lede">How practice is organized changes how well a skill is learned. The right type depends on the skill, the learner and the stage of learning.</p>
      ${tbl(['practice', 'what it is', 'best for'], M.PRACTICE.map(p => [p.name, p.is, p.when]))}
      <p>The figure lays out three plans for one session. Massed: ${M.MASSED.work} minutes straight. Distributed: ${M.DIST.blocks} blocks of ${M.DIST.work} minutes with ${M.DIST.rest}-minute rests (work:rest ${f(M.WORK_REST)}:1), the same ${M.DIST.blocks * M.DIST.work} minutes of practice spread over ${M.total(M.DIST)} minutes. Rests allow recovery and mental rehearsal, and fatigue is lower, so distributed practice usually suits beginners and tiring skills.</p>
      <p><b>Whole–part–whole</b>: the learner tries the whole skill, practices the weak part alone (here a tennis serve’s ball toss), then puts it back into the whole. <b>Progressive part</b> practice (chaining) adds parts one at a time.</p>
      <p><b>Variable practice</b> builds <b>schemas</b>: general rules that let the performer adapt a movement to new situations, essential for open skills. Mental practice (imagery) adds to physical practice, especially for experienced performers.</p>`,
    cam: { target: [ST.practice, 5.0, 0], az: -6, el: 8, dist: 54 }, lit: 'distributed', look: {}, scene: 'practice',
    fig: 'Three practice plans',
  },
  {
    kicker: 'C.2.1 · IB SEHS', title: 'Transfer', sub: 'how learning one skill affects another',
    body: `
      <p class="lede">Transfer is the effect that learning or performing one skill has on another. Coaches use it to speed learning and avoid habits that get in the way.</p>
      ${tbl(['transfer', 'example'], M.TRANSFER.map(t => [t.name, t.is]))}
      <p>The illustrative curves show learning a new skill B: with positive transfer the learner starts higher and improves faster; with negative transfer the old habit at first drags performance down, though it is overcome with practice.</p>
      <p>Other kinds:</p>
      <ul>
        <li><b>Bilateral</b>: from one limb to the other (learning to dribble with the weaker hand is quicker after the stronger).</li>
        <li><b>Proactive</b> (an earlier skill affects a later one) and <b>retroactive</b> (a new skill affects one learned before).</li>
        <li><b>Stage to stage</b>: from practice drills to the full game; drills should be as game-like as possible.</li>
      </ul>
      <p>Positive transfer is most likely when skills share elements (similar movements, cues and decisions) and when the coach points the similarity out. Negative transfer is most likely where the stimulus is similar but the response is different.</p>`,
    cam: { target: [ST.transfer, 4.4, 0], az: -6, el: 8, dist: 50 }, lit: 'tpos', look: {}, scene: 'transfer',
    fig: 'Transfer to a new skill',
  },
  {
    kicker: 'C.2.1 · IB SEHS', title: 'Feedback', sub: 'intrinsic and extrinsic; knowledge of results and of performance',
    body: `
      <p class="lede">Feedback is information about a movement that the performer uses to change the next one. It is what turns practice into learning.</p>
      ${tbl(['type', 'what it is'], M.FEEDBACK.map(x => [x.name, x.is]))}
      <p>In the figure a golfer putts from ${M.PUTT.dist} m and the ball stops ${f(100 * M.PUTT.short)} cm short. "${f(100 * M.PUTT.short)} cm short" is <b>knowledge of results</b> (KR): it says what happened but not why. "The face was ${M.PUTT.face}° open at impact" is <b>knowledge of performance</b> (KP): it says what to change in the movement.</p>
      <ul>
        <li>Beginners (cognitive stage) need simple, positive, extrinsic feedback and KR; too much information at once overloads them.</li>
        <li>Experts use intrinsic feedback (kinesthesis: they <i>feel</i> the error) and detailed KP, often from video.</li>
        <li>Feedback given after every attempt can create dependence; reducing it gradually (faded feedback) helps the learner rely on their own senses.</li>
      </ul>
      <p>Good feedback is accurate, specific, given soon after the movement, and limited to one or two points.</p>`,
    cam: { target: [ST.feedback, 3.0, 0], az: -8, el: 12, dist: 48 }, lit: 'kp', look: {}, scene: 'feedback',
    fig: 'Feedback on a putt',
  },
  {
    kicker: 'C.2.1 · IB SEHS', title: 'Learning curves', sub: 'shapes of improvement, and plateaus',
    body: `
      <p class="lede">A learning curve plots performance against practice. Its shape says something about the skill, the learner and the practice.</p>
      ${tbl(['curve', 'what it shows'], M.CURVES.map(c => [c.name, c.is]))}
      <p>The figure lights each shape in turn (illustrative). Curves for real learners are bumpy; these are smoothed.</p>
      <p>A <b>plateau</b> is a period with no improvement. Causes include fatigue, boredom, lack of motivation, reaching the limit of an ability, poor coaching, or a change in technique being consolidated. Coaches break plateaus by varying practice, setting new goals, resting, and giving fresh feedback.</p>
      <p>Performance is not the same as learning. A curve shows performance on the day, which can dip with fatigue or anxiety even while learning continues; learning is judged by <b>retention</b> (after a break) and <b>transfer</b> to new situations.</p>`,
    cam: { target: [ST.curves, 4.2, 0], az: -6, el: 8, dist: 48 }, lit: 'neg', look: {}, scene: 'curves',
    fig: 'Learning curves',
  },
  {
    kicker: 'C.2.2 · IB SEHS', title: 'Selective attention', sub: 'filtering the display',
    body: `
      <p class="lede">The display holds far more than a performer can process. Selective attention picks out the relevant cues and ignores the rest, so the limited capacity of short-term memory is spent on what matters.</p>
      <p>In the figure a tennis player receiving serve lets through ${M.CUES.filter(c => c.on).map(c => c.name).join(', ')} (red), and filters out ${M.CUES.filter(c => !c.on).map(c => c.name).join(', ')}.</p>
      <ul>
        <li>Good selective attention speeds reaction time, because fewer stimuli compete for processing, and lowers the chance of being distracted.</li>
        <li>Experts know <i>which</i> cues predict what will happen (a server’s toss, a penalty taker’s hips), so they attend to fewer, earlier cues and can anticipate.</li>
        <li>Attention is improved by practice, by making cues stand out (a bright ball), by coaches naming the cues to watch, and by staying at the right level of arousal: too high, and attention narrows so much that relevant cues are missed.</li>
      </ul>`,
    cam: { target: [ST.selective, 5.6, 0], az: -6, el: 8, dist: 56 }, lit: 'filter', look: {}, scene: 'selective',
    fig: 'Selective attention',
  },
  {
    kicker: 'C.2.2 · IB SEHS', title: 'Attentional styles: Nideffer', sub: 'broad or narrow, internal or external',
    body: `
      <p class="lede">Nideffer described attention on two dimensions: its <b>width</b> (broad, taking in many cues; narrow, one or two) and its <b>direction</b> (external, on the environment; internal, on one’s own thoughts and feelings). Together they give four styles.</p>
      ${tbl(['style', 'example'], M.NIDEFFER.map(n => [n.name, n.ex]))}
      <p>No style is best: performers must <b>shift</b> between them as the situation demands. A golfer goes broad external to read the wind and the green, broad internal to plan the shot, narrow internal to rehearse and settle, and narrow external to strike the ball. The figure’s spotlight moves round the four in that kind of sequence.</p>
      <p>Errors come from being in the wrong style or being stuck in one. Under high arousal attention tends to narrow and turn inward, so a player under pressure may miss an open teammate. Training includes attention-switching drills, routines that cue each style, and the relaxation and imagery skills of the psychology chapter.</p>`,
    cam: { target: [ST.nideffer, 5.4, 0], az: -6, el: 8, dist: 50 }, lit: 'spot', look: {}, scene: 'nideffer',
    fig: 'Nideffer’s attentional styles',
  },
];

const store = x => ({ text: `${x.name}: holds ${x.holds}; lasts ${x.lasts}.`, facts: () => [['capacity', x.holds], ['duration', x.lasts]] });
export const PLATES = {
  abilities: { text: 'Abilities: inherited, stable traits that skills are built on.', facts: () => [['examples', `${M.ABILITIES.length} shown`]] },
  ...Object.fromEntries(M.SKILLS.map((sk, i) => [`skill${i}`, { text: `${sk.name}: a learned skill.`, facts: () => [['draws on', sk.uses.map(k => M.ABILITIES[k].toLowerCase()).join(', ')]] }])),
  rails: { text: 'Four continua: environment, continuity, muscles, pacing.', facts: () => M.CONTINUA.map(c => [c.name.toLowerCase(), `${c.ends[0]} to ${c.ends[1]}`]) },
  marker: { text: 'Where the skill sits on each continuum.', facts: s => { const sk = M.CSKILLS[M.cycle(s, 'classify', M.CSKILLS.length).k]; return M.CONTINUA.map((c, i) => [c.name.toLowerCase(), sk.at[i] < 0.5 ? c.ends[0] : c.ends[1]]); } },
  ...Object.fromEntries(M.IPM.slice(0, 5).map(x => [x.key, { text: `${x.name}: ${x.is}.`, facts: () => [['stage', x.name]] }])),
  memorybox: { text: 'Memory: long-term memory is searched during perception and decision making.', facts: () => [['holds', 'motor programs, past experience']] },
  flow: { text: 'Information moving through the stages.', facts: () => [['order', 'input → perception → decision → output → feedback']] },
  lamps: { text: 'A choice reaction test: one of N lights comes on.', facts: s => [['choices now', hickN(s)]] },
  hick: { text: 'Hick’s law: RT = a + b log₂N.', facts: s => [['N', hickN(s)], ['reaction time', `${f(M.rt(hickN(s)), 2)} s`]] },
  bits: { text: 'Reaction time against bits of information: a straight line.', facts: () => [['slope', `${M.HICK.b} s per bit`], ['intercept', `${M.HICK.a} s`]] },
  sensory: store(M.STORES[0]), stm: store(M.STORES[1]), ltm: store(M.STORES[2]),
  attention: { text: 'Selective attention: a filter between the sensory store and short-term memory.', facts: () => [['passes', 'the relevant few items']] },
  rehearsal: { text: 'Rehearsal (practice) stores information in long-term memory; retrieval brings it back.', facts: () => [['helped by', 'repetition, meaning, chunking']] },
  dartboard: { text: 'The dartboard.', facts: () => [['darts shown', M.DARTS]] },
  darts: { text: 'The last twelve darts: their spread shrinks with practice (illustrative).', facts: s => [['stage', M.STAGES[M.stageOf(sessions(s))].name]] },
  stage: { text: 'The learning curve, with the three stages shaded.', facts: s => [['sessions', f(sessions(s))], ['performance', `${f(100 * M.perfAt(sessions(s)))}% of maximum`]] },
  massed: { text: 'Massed practice: no rest.', facts: () => [['plan', `${M.MASSED.work} min`]] },
  distributed: { text: 'Distributed practice: work broken up by rest.', facts: () => [['plan', `${M.DIST.blocks} × ${M.DIST.work} min, ${M.DIST.rest} min rests`], ['work:rest', `${f(M.WORK_REST)}:1`]] },
  wholepart: { text: 'Whole–part–whole: the weak part practiced alone, then put back.', facts: () => [['example', 'a tennis serve’s toss']] },
  now: { text: 'Time into the session.', facts: () => [['session', `${M.total(M.DIST)} min`]] },
  ...Object.fromEntries(M.TRANSFER.map(t => [`t${t.key}`, { text: `${t.name} transfer: ${t.is}.`, facts: () => [['effect at the start', t.shift > 0 ? 'higher' : t.shift < 0 ? 'lower' : 'none']] }])),
  green: { text: 'The green.', facts: () => [['putt', `${M.PUTT.dist} m`]] },
  putter: { text: 'The putter: its face angle at impact sets the line.', facts: () => [['face', `${M.PUTT.face}° open`]] },
  golfball: { text: 'The ball stops short.', facts: () => [['short by', `${f(100 * M.PUTT.short)} cm`]] },
  kr: { text: 'Knowledge of results: the outcome.', facts: () => [['here', `${f(100 * M.PUTT.short)} cm short`]] },
  kp: { text: 'Knowledge of performance: the movement that caused it.', facts: () => [['here', `face ${M.PUTT.face}° open`]] },
  ...Object.fromEntries(M.CURVES.map(c => [c.key, { text: `${c.name} learning curve: ${c.is}.`, facts: () => [['halfway through practice', `${f(100 * c.fn(0.5))}% of the final level`]] }])),
  learner: { text: 'A learner moving along the curve.', facts: s => [['curve', M.CURVES[M.cycle(s, 'curves', M.CURVES.length).k].name]] },
  filter: { text: 'Selective attention: the relevant cues pass, the rest are filtered out.', facts: () => [['relevant', `${M.CUES.filter(c => c.on).length} cues`], ['ignored', `${M.CUES.filter(c => !c.on).length} cues`]] },
  cues: { text: 'The display: every cue the receiver could notice.', facts: () => [['cues', M.CUES.length]] },
  ...Object.fromEntries(M.NIDEFFER.map(n => [n.key, { text: `${n.name}: ${n.ex}.`, facts: () => [['width', n.width], ['direction', n.dir]] }])),
  spot: { text: 'The focus of attention, shifting between styles.', facts: s => [['now', M.NIDEFFER[M.cycle(s, 'nideffer', 4).k].name]] },
};
