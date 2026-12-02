// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const f = M.f;
const TS_EX = M.tend(M.NACH, M.PS_EX), DRIVE_P = M.DRIVE_EX.h * M.DRIVE_EX.d;
const lastW = M.CET.weeks;

export const PAGES = [
  {
    kicker: 'Chapter 14', title: 'Sports psychology', sub: 'personality: traits and situations',
    body: `
      <p class="lede">Personality is the set of characteristics that make a person unique and shape how they tend to think, feel and behave. Sport psychologists ask whether it predicts who plays sport and who succeeds at it.</p>
      <ul>
        <li><b>Trait theories</b> say behavior comes from stable, enduring traits inside the person. Eysenck described two dimensions: <b>introversion–extroversion</b> and <b>stability–neuroticism</b>. Their four corners match the old temperaments:</li>
      </ul>
      ${tbl(['type', 'meaning'], M.QUADS.map(q => [q.name, q.is]))}
      <p>Trait theories predict behavior poorly: a trait describes what someone usually does, not what they will do on a given day. A player who is calm in training may be aggressive in a final.</p>
      <p>The <b>interactionist view</b> combines both: behavior is a function of the person and the environment, <b>B = f(P, E)</b>. In the figure the blue dot is a hypothetical rugby player’s trait position; the red dot is the behavior that results in each of ${M.SITUATIONS.length} situations. Coaches use this view when they predict how an athlete will react under pressure, rather than relying on a personality test alone.</p>`,
    cam: { target: [ST.traits + 1, 5.2, 0], az: -6, el: 8, dist: 54 }, lit: 'behavior', look: {}, scene: 'traits',
    fig: 'Trait and situation',
  },
  {
    kicker: 'C.1.1 · IB SEHS HL', title: 'Learning a personality', sub: 'social learning and personality change',
    body: `
      <p class="lede">Social learning theory (Bandura) says behavior, including much of what we call personality, is learned by watching others and copying what is reinforced.</p>
      ${tbl(['process', 'what happens'], M.BANDURA.map(b => [b.name, b.is]))}
      <p>In the figure the blue arc is a skilled model’s shot. The observer pays attention, retains it, tries to reproduce it and is motivated to keep trying: each attempt keeps ${f(100 * M.MISS_R)}% of the previous error, so by the fourth the error is ${f(100 * M.miss(3) / M.MISS0)}% of the first (illustrative).</p>
      <p>Models are copied most when they are <b>high status</b> (a professional, a captain), <b>similar</b> to the observer (age, gender, sport) and <b>rewarded</b> for what they do. This is how aggression, sportsmanship or a pre-shot routine spreads through a team.</p>
      <p><b>Personality change</b>: traits are fairly stable, but not fixed. Personality can shift through maturation, through new roles and experiences (becoming captain, an injury), and through social learning. Long-term sport participation may build traits such as conscientiousness and emotional stability, though it is hard to separate this from people with those traits choosing sport.</p>`,
    cam: { target: [ST.social - 1.5, 5, 0], az: -6, el: 8, dist: 60 }, lit: 'observer', look: {}, scene: 'social',
    fig: 'Social learning',
  },
  {
    kicker: 'C.1.2 · IB SEHS', title: 'Mental toughness', sub: 'the 4Cs',
    body: `
      <p class="lede">Mental toughness is a collection of attitudes and values that lets an athlete keep performing well under pressure, persist through setbacks and handle challenges. One widely used model describes it with four components, the 4Cs:</p>
      ${tbl(['component', 'meaning'], M.FOURC.map(c => [c.name, c.is]))}
      <p>The figure compares two hypothetical athletes as pressure rises. Both start at ${f(100 * M.TOUGH.top)}% of their best; at maximum pressure the tougher athlete still reaches ${f(100 * M.toughPerf(M.TOUGH.hi, 1))}%, the less tough one ${f(100 * M.toughPerf(M.TOUGH.lo, 1))}% (illustrative).</p>
      <p>Mental toughness is partly a disposition and partly developed: through experience of pressure, supportive coaching, and psychological skills such as goal setting, imagery and self-talk. It is measured with questionnaires, which rely on honest self-report.</p>`,
    cam: { target: [ST.tough, 5, 0], az: -6, el: 8, dist: 54 }, lit: 'toughcurve', look: {}, scene: 'tough',
    fig: 'Performance under pressure',
  },
  {
    kicker: 'C.1.2 · IB SEHS HL', title: 'The self-fulfilling prophecy', sub: 'expectations that come true',
    body: `
      <p class="lede">A self-fulfilling prophecy is an expectation that causes itself to come true. A coach’s belief about an athlete changes how the athlete is treated, and the treatment changes the athlete.</p>
      ${tbl(['stage', 'what happens'], M.PROPHECY.map(p => [p.name, p.is]))}
      <p>In the figure two hypothetical athletes start at the same score, ${M.PROPH.start}. One is expected to do well and gains ${M.PROPH.up} points a lap of the loop; the other is expected to struggle and loses ${M.PROPH.down}. After ${M.PROPH.laps} laps they are at ${M.prophHi(M.PROPH.laps)} and ${M.prophLo(M.PROPH.laps)}: a gap of ${M.prophHi(M.PROPH.laps) - M.prophLo(M.PROPH.laps)} points that began as a belief (illustrative).</p>
      <p>Athletes do it to themselves too: an athlete who expects to fail may train less and give up sooner. Coaches can avoid the negative cycle by basing expectations on evidence, giving every athlete feedback and praise for effort, and reviewing first impressions.</p>
      <p><b>Health outcomes</b>: mental toughness is linked with better coping with stress, lower anxiety and depression, and better adherence to rehabilitation; but a “tough” culture that discourages admitting pain or distress can make athletes hide injuries and mental health problems.</p>`,
    cam: { target: [ST.prophecy - 0.5, 5.4, 0], az: -6, el: 8, dist: 58 }, lit: 'loop', look: {}, scene: 'prophecy',
    fig: 'The self-fulfilling prophecy',
  },
  {
    kicker: 'C.1.2 · IB SEHS HL', title: 'Attribution theory', sub: 'explaining wins and losses',
    body: `
      <p class="lede">Attributions are the reasons people give for their results. Weiner classified them by <b>locus of causality</b> (internal or external), <b>stability</b> (stable or unstable) and <b>controllability</b>.</p>
      ${tbl(['cause', 'locus', 'stability', 'control'], M.CAUSES.map(c => [c.name, c.locus, c.stab, c.ctrl]))}
      <p>The figure sends each explanation to its cell. Athletes tend to show a <b>self-serving bias</b>: wins put down to internal causes (ability, effort), losses to external ones (luck, the opponent), which protects self-esteem.</p>
      <p>Attributions shape what happens next. Putting a loss down to a <b>stable</b> cause predicts the same result next time; putting it down to an <b>internal, stable, uncontrollable</b> cause (“I’m just not good enough”), again and again, can lead to <b>learned helplessness</b>: the belief that failure is inevitable. <b>Attribution retraining</b> teaches athletes to explain failure with controllable, unstable causes, mainly effort and strategy, which keeps motivation alive.</p>`,
    cam: { target: [ST.attrib - 1, 6, 0], az: -6, el: 8, dist: 56 }, lit: 'event', look: {}, scene: 'attrib',
    fig: 'Weiner’s attributions',
  },
  {
    kicker: 'C.3.1 · IB SEHS', title: 'Achievement motivation', sub: 'approach success or avoid failure',
    body: `
      <p class="lede">Motivation is the direction and intensity of effort. Atkinson’s achievement motivation theory says every athlete has two motives at once: the <b>need to achieve</b> (NAch, Ms) and the <b>need to avoid failure</b> (NAF, Maf).</p>
      <p>The tendency to approach a task depends on the motives, the probability of success Ps and the incentive value of success, 1 − Ps (beating a hard task feels better):</p>
      <p class="eq">T = (Ms − Maf) × Ps × (1 − Ps)</p>
      <p>Worked example: an athlete with Ms = ${M.NACH.ms} and Maf = ${M.NACH.maf} faces a task with Ps = ${M.PS_EX}. T = ${f(M.NACH.ms - M.NACH.maf, 1)} × ${M.PS_EX} × ${f(1 - M.PS_EX, 1)} = ${f(TS_EX, 3)}. At Ps = 0.5 it would be ${f(M.tend(M.NACH, 0.5), 3)}, the most this athlete ever feels.</p>
      <ul>
        <li><b>High NAch</b> (red): seeks challenge, prefers tasks near 50:50, persists after failure, takes risks, welcomes feedback.</li>
        <li><b>High NAF</b> (blue): T is negative; most reluctant at 50:50, so picks very easy tasks (success is sure) or impossibly hard ones (failure is no shame), and gives up quickly.</li>
      </ul>
      <p>Coaches raise NAch by setting tasks of moderate, achievable difficulty, rewarding effort and reducing the punishment of failure.</p>`,
    cam: { target: [ST.achieve - 0.5, 5, 0], az: -6, el: 8, dist: 54 }, lit: 'nach', look: {}, scene: 'achieve',
    fig: 'Achievement motivation',
  },
  {
    kicker: 'C.3.1 · IB SEHS HL', title: 'Task and ego orientation', sub: 'what counts as success',
    body: `
      <p class="lede">Achievement goal theory says athletes differ in how they judge success. <b>Task-oriented</b> athletes judge it against themselves: learning, improving, personal bests. <b>Ego-oriented</b> athletes judge it against others: winning, beating rivals, looking more able. The two are independent: an athlete can be high in both.</p>
      <p>The figure shows one hypothetical 5000 m runner’s season of ${M.RACES.length} races. Her time falls from ${M.mmss(M.RACES[0].t)} to ${M.mmss(M.RACES[M.RACES.length - 1].t)}, an improvement of ${M.GAIN} s; but the field gets stronger, and her place drifts from ${M.RACES[0].place} to ${M.RACES[M.RACES.length - 1].place}.</p>
      <ul>
        <li>Read task-oriented (red), the season is a steady success.</li>
        <li>Read ego-oriented (blue), it looks like failure, and with low perceived ability that invites anxiety, avoidance of challenge and dropout.</li>
      </ul>
      <p>Task orientation is linked to persistence, effort, enjoyment and sportsmanship; high ego orientation, especially with low confidence, to anxiety and a higher risk of cheating. High task with high ego is often the profile of elite performers.</p>`,
    cam: { target: [ST.orient - 1, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'times', look: {}, scene: 'orient',
    fig: 'One season, two readings',
  },
  {
    kicker: 'C.3.2 · IB SEHS', title: 'Self-determination', sub: 'intrinsic and extrinsic motivation',
    body: `
      <p class="lede"><b>Intrinsic motivation</b> comes from within: playing for the enjoyment, interest or challenge of the activity. <b>Extrinsic motivation</b> comes from outside: rewards, trophies, praise, money, or avoiding punishment.</p>
      <p>Self-determination theory (Deci and Ryan) treats motivation as a <b>continuum</b> of how self-determined it is:</p>
      ${tbl(['regulation', 'the athlete plays…'], M.SDT.map(r => [r.name, r.is]))}
      <p>Movement toward the intrinsic end depends on three <b>basic psychological needs</b>: <b>autonomy</b> (choice), <b>competence</b> (feeling capable) and <b>relatedness</b> (belonging). In the figure the three needs fill through a season and the athlete’s motivation slides along the continuum with them.</p>
      <p>More self-determined motivation predicts more effort, persistence, enjoyment and well-being, and less dropout. Coaches support it by offering choices, explaining reasons, giving informative feedback and building team bonds.</p>`,
    cam: { target: [ST.sdt - 0.5, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'regmark', look: {}, scene: 'sdt',
    fig: 'The self-determination continuum',
  },
  {
    kicker: 'C.3.2 · IB SEHS HL', title: 'Six mini-theories', sub: 'the parts of self-determination theory',
    body: `
      <p class="lede">Self-determination theory is built from six mini-theories, each explaining one part of motivation.</p>
      ${tbl(['mini-theory', 'explains'], M.MINI.map(m => [m.name, m.is]))}
      <p>The figure shows <b>cognitive evaluation theory</b> at work. Two hypothetical groups start with an interest score of ${M.CET.start}. At week ${M.CET.reward} both get the same reward. Where it is felt as <b>informational</b> (it tells the athlete they are competent), interest rises toward ${M.CET.info}; where it is felt as <b>controlling</b> (“you play for this”), it falls toward ${M.CET.ctrl}. By week ${lastW} they stand at ${f(M.cet(M.CET.info, lastW))} and ${f(M.cet(M.CET.ctrl, lastW))} (illustrative).</p>
      <p>So the same trophy, scholarship or praise can raise or lower intrinsic motivation, depending on how it is given and perceived. <b>Organismic integration theory</b> explains how extrinsic reasons can become internalized, as when a junior who trained for a parent’s approval comes to value fitness for herself.</p>`,
    cam: { target: [ST.mini - 1, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'info', look: {}, scene: 'mini',
    fig: 'Cognitive evaluation theory',
  },
  {
    kicker: 'C.3.3 · IB SEHS', title: 'Motivational climate', sub: 'mastery or performance',
    body: `
      <p class="lede">The motivational climate is the atmosphere the coach (and parents and teammates) create about what counts as success.</p>
      <ul>
        <li>A <b>mastery</b> (task-involving) climate rewards effort, improvement and cooperation; mistakes are part of learning; every player has a role.</li>
        <li>A <b>performance</b> (ego-involving) climate rewards winning and being the best; mistakes are punished; attention goes to the most able; players are compared.</li>
      </ul>
      <p>In the figure the coach’s climate slides between the two and four outcomes follow (illustrative scores out of 100):</p>
      ${tbl(['outcome', 'performance climate', 'mastery climate'], M.OUTCOMES.map(o => [o.name, o.lo, o.hi]))}
      <p>A mastery climate is consistently linked to more enjoyment, effort and persistence and less anxiety and dropout, especially in young athletes. One framework for building it is TARGET: how <b>T</b>asks, <b>A</b>uthority, <b>R</b>ecognition, <b>G</b>rouping, <b>E</b>valuation and <b>T</b>ime are organized.</p>`,
    cam: { target: [ST.climate - 0.5, 5.5, 0], az: -6, el: 8, dist: 60 }, lit: 'slider', look: {}, scene: 'climate',
    fig: 'Motivational climate',
  },
  {
    kicker: 'C.4.1 · IB SEHS', title: 'Arousal and anxiety', sub: 'cognitive and somatic',
    body: `
      <p class="lede"><b>Arousal</b> is a general physical and mental activation, from deep sleep to intense excitement. It is neutral. <b>Anxiety</b> is a negative emotional state of worry and nervousness that comes with high arousal.</p>
      <ul>
        <li><b>Trait anxiety</b>: a stable tendency to see situations as threatening. <b>State anxiety</b>: how anxious one is right now, which changes from moment to moment.</li>
        <li><b>Cognitive anxiety</b>: the mental part, worry and negative thoughts about performing.</li>
        <li><b>Somatic anxiety</b>: the physical part, the perceived body response: raised heart rate, butterflies, sweaty palms, muscle tension.</li>
      </ul>
      <p>Multidimensional anxiety theory says the two behave differently. The figure (illustrative) runs through the week before a match: cognitive anxiety is high days ahead and climbs slowly; somatic anxiety stays low until shortly before the start, peaks, then falls once play begins. Self-confidence is shown steady.</p>
      <p>The theory predicts that performance falls steadily as cognitive anxiety rises, follows an inverted-U with somatic anxiety, and rises with self-confidence. Anxiety is measured with questionnaires (self-report), physiological measures (heart rate, cortisol) or observation.</p>`,
    cam: { target: [ST.anxiety - 0.5, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'cog', look: {}, scene: 'anxiety',
    fig: 'The week before a match',
  },
  {
    kicker: 'C.4.1 · IB SEHS', title: 'Drive theory and the inverted-U', sub: 'arousal and performance',
    body: `
      <p class="lede">Two older theories link arousal to performance.</p>
      <p><b>Drive theory</b>: performance = habit × drive, <b>P = H × D</b>. Rising arousal makes the <b>dominant response</b> (the best-learned one) more likely. For an expert that response is correct, so performance keeps rising; for a novice it is often wrong, so arousal makes things worse (left graph, illustrative). Example: H = ${M.DRIVE_EX.h} and D = ${M.DRIVE_EX.d} give P = ${f(DRIVE_P, 2)}. The theory cannot explain experts who choke at very high arousal.</p>
      <p>The <b>inverted-U hypothesis</b>: performance improves as arousal rises to a moderate, <b>optimal</b> level, then declines. The optimum depends on the task and the performer (right graph):</p>
      ${tbl(['task', 'optimum', 'why'], M.TASKS.map(t => [t.name, t.opt < 0.4 ? 'low' : t.opt < 0.6 ? 'moderate' : 'high', t.is]))}
      <p>Experts and extroverts tend to cope with higher arousal than beginners and introverts. Criticisms: the decline after the peak is shown as gradual and symmetrical, and arousal is treated as one thing, ignoring the difference between cognitive and somatic anxiety.</p>`,
    cam: { target: [ST.arousal - 0.5, 5.2, 0], az: -6, el: 8, dist: 74 }, lit: 'performer', look: {}, scene: 'arousal',
    fig: 'Drive theory and the inverted-U',
  },
  {
    kicker: 'C.4.1 · IB SEHS', title: 'Catastrophe theory', sub: 'when performance collapses',
    body: `
      <p class="lede">Catastrophe theory (Hardy and Fazey) adds cognitive anxiety to the inverted-U. Performance depends on physiological arousal <i>and</i> cognitive anxiety together.</p>
      <ul>
        <li>With <b>low cognitive anxiety</b> (gray), arousal and performance follow a gentle inverted-U.</li>
        <li>With <b>high cognitive anxiety</b> (red), rising arousal at first improves performance, even beyond the calm curve; but past a point there is a sudden, large drop, the <b>catastrophe</b>, not a gradual decline.</li>
      </ul>
      <p>Follow the performer in the figure: up the upper curve, the collapse at arousal ${M.CAT.peak}, then on the lower branch. Lowering arousal a little does not bring performance back: arousal must fall well below the point of collapse (here to ${M.CAT.back}) before the performer can rejoin the upper curve. This lag is called <b>hysteresis</b>.</p>
      <p>Practical lesson: in a catastrophe, an athlete needs to relax physically (breathing, muscle relaxation) and restructure their thinking (reduce worry) before recovering; it explains “choking”, when a skilled performer suddenly falls apart under pressure.</p>`,
    cam: { target: [ST.catastrophe, 5, 0], az: -6, el: 8, dist: 52 }, lit: 'catperf', look: {}, scene: 'catastrophe',
    fig: 'Catastrophe theory',
  },
  {
    kicker: 'C.4.1 · IB SEHS', title: 'Zones of optimal functioning', sub: 'individual zones (IZOF)',
    body: `
      <p class="lede">Hanin’s individual zones of optimal functioning (IZOF) model says each athlete has their own <b>zone</b> of pre-competition anxiety in which they perform best. It is a band, not a single point, and it can be anywhere from low to high.</p>
      ${tbl(['athlete', 'zone (20–80 scale)'], M.ATHLETES.map(a => [a.name, `${a.zone[0]}–${a.zone[1]}`]))}
      <p>In the figure one anxiety reading sweeps along the scale for three hypothetical athletes; each dot lights red only inside that athlete’s zone. A reading of ${M.IZ_EX} is ideal for the ${M.ATHLETES.filter(a => M.inZone(a, M.IZ_EX)).map(a => a.name.toLowerCase()).join(', ')}, but far too high for the ${M.ATHLETES[0].name.toLowerCase()} and too low for the ${M.ATHLETES[2].name.toLowerCase()}.</p>
      <p>Unlike the inverted-U, IZOF does not assume a moderate optimum for everyone. A coach finds each athlete’s zone from their anxiety scores before their best and worst performances, then helps them raise or lower anxiety into it. Later versions include positive and negative emotions, not only anxiety.</p>`,
    cam: { target: [ST.izof + 0.5, 5, 0], az: -6, el: 8, dist: 58 }, lit: 'reading', look: {}, scene: 'izof',
    fig: 'Individual zones',
  },
  {
    kicker: 'C.4.2 · IB SEHS', title: 'Coping', sub: 'problem-focused and emotion-focused',
    body: `
      <p class="lede">Stress arises when an athlete perceives that the demands on them outweigh their resources to meet them. It depends on appraisal: the same final is a threat to one player and a challenge to another.</p>
      <p>In the figure demands pile onto one side of the beam (${M.DEMANDS.join(', ').toLowerCase()}) and tip it into stress; then resources and coping (${M.RESOURCES.join(', ').toLowerCase()}) bring it back level.</p>
      <p><b>Coping</b> is the conscious effort to manage those demands:</p>
      ${tbl(['strategy', 'acts', 'examples'], M.COPE.map(c => [c.name, c.acts, c.ex]))}
      <p>Most athletes use a mix. Coping skills can be learned and practiced, just like physical skills, for example by rehearsing a breathing routine in training before relying on it in competition.</p>`,
    cam: { target: [ST.coping, 5, 0], az: -6, el: 8, dist: 58 }, lit: 'beam', look: {}, scene: 'coping',
    fig: 'Demands and resources',
  },
  {
    kicker: 'C.4.2 · IB SEHS HL', title: 'Coping that fits', sub: 'controllable and uncontrollable stressors',
    body: `
      <p class="lede">No coping strategy is best in every situation. Its effectiveness depends on whether the stressor can be changed: the <b>goodness-of-fit</b> idea.</p>
      <ul>
        <li><b>Controllable</b> stressors (a weak skill, not knowing an opponent’s tactics): <b>problem-focused</b> coping works best, because acting on the cause removes it.</li>
        <li><b>Uncontrollable</b> stressors (the weather, a referee’s decisions, an injury already done): <b>emotion-focused</b> coping works best, because the cause cannot be changed but the reaction to it can.</li>
      </ul>
      <p>The figure sorts ${M.STRESSORS.length} stressors in turn:</p>
      ${tbl(['stressor', 'controllable?', 'best fit'], M.STRESSORS.map(z => [z.name, z.ctrl ? 'yes' : 'no', z.ctrl ? 'problem-focused' : 'emotion-focused']))}
      <p>A mismatch tends to fail: trying to argue a referee into changing a decision wastes energy and raises frustration; only relaxing about a weak serve leaves it weak. Coping effectiveness is also judged by whether it reduces stress, protects performance and is good for long-term health; avoidance can help briefly but often harms in the long run.</p>`,
    cam: { target: [ST.match - 1, 6, 0], az: -6, el: 8, dist: 60 }, lit: 'stressor', look: {}, scene: 'match',
    fig: 'Matching coping to the stressor',
  },
  {
    kicker: 'C.5.1 · IB SEHS', title: 'Goal setting', sub: 'SMART goals at three levels',
    body: `
      <p class="lede">Goal setting directs attention, mobilizes effort, increases persistence and encourages new strategies. Goals are most useful when they are <b>SMART</b>: ${M.SMART.map(s => s[1].toLowerCase()).join(', ')}.</p>
      ${tbl(['level', 'judged on', 'a 5000 m runner’s'], M.LEVELS.map(l => [l.name, l.is, l.ex]))}
      <p>Outcome goals motivate but depend on others, so on their own they can raise anxiety. Performance and process goals are under the athlete’s control and can be checked during the event.</p>
      <p>Worked example: a goal time of ${M.mmss(M.RUN5K.goal)} for ${M.RUN5K.d} m is ${M.RUN5K.goal} s over ${M.LAPS} laps of ${M.RUN5K.lap} m, so the process goal is ${M.RUN5K.goal} ÷ ${M.LAPS} = ${f(M.LAP_T, 1)} s a lap, or ${f(M.KM_T)} s (${M.mmss(M.KM_T)}) a kilometer. In the figure her first ${M.SPLITS.length} hypothetical lap splits stay within ${f(Math.max(...M.SPLITS.map(t => Math.abs(t - M.LAP_T))), 1)} s of the goal pace.</p>
      <p>Long-term goals are reached through a ladder of short-term ones, and goals work best when written down, shared, supported and reviewed.</p>`,
    cam: { target: [ST.goals - 1.5, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'splits', look: {}, scene: 'goals',
    fig: 'Goal pace, lap by lap',
  },
  {
    kicker: 'C.5.1 · IB SEHS HL', title: 'The goal-setting paradox', sub: 'when goals backfire, and adjusting them',
    body: `
      <p class="lede">Specific, difficult goals generally lead to better performance than easy goals or “do your best”. Yet the same goals can also harm: this tension is the goal-setting paradox.</p>
      <ul>
        <li>Goals that are too easy produce little effort.</li>
        <li>Goals that become unrealistic lower commitment: when the goal looks out of reach, effort and confidence fall, and missing it again and again damages motivation.</li>
        <li>Outcome goals can raise anxiety and narrow attention onto the result rather than the skill; in a complex task still being learned, a hard performance goal can even slow learning.</li>
      </ul>
      <p>The figure (illustrative) sweeps goal difficulty: performance rises with difficulty while commitment stays high, then falls once difficulty passes ${M.GOAL.knee}, where commitment collapses.</p>
      <p><b>Goal adjustment</b> resolves much of the paradox: goals are reviewed regularly and moved down after illness, injury or a plateau, up after rapid progress, and switched toward process goals when anxiety is high. Flexible, monitored goals keep the athlete in the hard-but-realistic zone.</p>`,
    cam: { target: [ST.paradox, 5, 0], az: -6, el: 8, dist: 52 }, lit: 'perf', look: {}, scene: 'paradox',
    fig: 'Goal difficulty and commitment',
  },
  {
    kicker: 'C.5.2 · IB SEHS HL', title: 'Imagery', sub: 'PETTLEP, internal and external',
    body: `
      <p class="lede">Imagery is creating or re-creating an experience in the mind, using all the senses: seeing, hearing, feeling the movement (kinesthetic), even smell. Athletes use it to learn and rehearse skills, plan strategy, prepare for competition, control arousal and build confidence.</p>
      <p>It works partly because imaging a movement activates many of the same brain areas as doing it, strengthening the motor program, and partly through its effect on confidence and anxiety.</p>
      <p>The <b>PETTLEP</b> model gives seven guidelines for making imagery as close to the real thing as possible:</p>
      ${tbl(['', 'guideline'], M.PETTLEP.map(([n, is]) => [n, is]))}
      <p><b>Perspective</b>: <b>internal</b> imagery is ${M.VIEWS[0].is}; <b>external</b> imagery is ${M.VIEWS[1].is}. In the figure the viewpoint moves from the athlete’s eyes out to a viewer’s position. Internal suits feeling timing and kinesthetic cues; external suits checking form and shape (a gymnast’s line). If the real routine takes ${M.SHOT.real} s, the imaged one should too (timing).</p>`,
    cam: { target: [ST.imagery - 0.5, 5.5, 0], az: -6, el: 8, dist: 62 }, lit: 'eye', look: {}, scene: 'imagery',
    fig: 'Imagery',
  },
];

const fact = (t, ...facts) => ({ text: t, facts: () => facts });
export const PLATES = {
  eysenck: fact('Eysenck’s two dimensions of personality.', ['across', 'introvert to extrovert'], ['up', 'stable to neurotic']),
  trait: fact('The trait: where the player usually sits.', ['position', `${M.TRAIT[0]}, ${M.TRAIT[1]}`]),
  behavior: { text: 'Behavior: the trait shifted by the situation, B = f(P, E).', facts: s => [['situation', M.SITUATIONS[M.cycle(s, 'traits', 3).k].name]] },
  ...Object.fromEntries(M.SITUATIONS.map((st, i) => [`sit${i}`, fact(`${st.name}: one environment the player meets.`, ['shift', `${st.d[0]}, ${st.d[1]}`])])),
  hoop: fact('The hoop: the target of the shot.', ['aim', 'the same for model and observer']),
  model: fact('The model’s shot: the behavior to copy.', ['model', 'skilled, high status, similar']),
  observer: { text: 'The observer’s attempt.', facts: s => { const k = M.cycle(s, 'social', 4).k; return [['attempt', k + 1], ['error', `${f(100 * M.miss(k) / M.MISS0)}% of the first`]]; } },
  ...Object.fromEntries(M.BANDURA.map(b => [b.key, fact(`${b.name}: ${b.is}.`, ['process', b.name])])),
  toughcurve: fact('A mentally tough athlete: performance holds under pressure.', ['at maximum pressure', `${f(100 * M.toughPerf(M.TOUGH.hi, 1))}%`]),
  lesscurve: fact('A less tough athlete: performance falls away.', ['at maximum pressure', `${f(100 * M.toughPerf(M.TOUGH.lo, 1))}%`]),
  ...Object.fromEntries(M.FOURC.map((c, i) => [`c${i}`, fact(`${c.name}: ${c.is}.`, ['one of', 'the 4Cs'])])),
  ...Object.fromEntries(M.PROPHECY.map(p => [p.key, fact(`${p.name}: ${p.is}.`, ['stage', p.name])])),
  loop: fact('The loop: each lap strengthens the expectation.', ['laps shown', M.PROPH.laps]),
  scores: fact('Two athletes from the same start.', ['start', M.PROPH.start], ['after the loop', `${M.prophHi(M.PROPH.laps)} and ${M.prophLo(M.PROPH.laps)}`]),
  ...Object.fromEntries(M.CAUSES.map(c => [c.key, fact(`${c.name}: an attribution.`, ['locus', c.locus], ['stability', c.stab], ['control', c.ctrl])])),
  event: { text: 'An athlete’s explanation of a result.', facts: s => { const e = M.EVENTS[M.cycle(s, 'attrib', M.EVENTS.length).k]; return [['result', e.win ? 'win' : 'loss'], ['cause', M.CAUSES[e.cause].name]]; } },
  nach: fact('High need to achieve.', ['Ms, Maf', `${M.NACH.ms}, ${M.NACH.maf}`], ['strongest at', 'Ps = 0.5']),
  naf: fact('High need to avoid failure.', ['Ms, Maf', `${M.NAF.ms}, ${M.NAF.maf}`], ['least reluctant', 'very easy or very hard tasks']),
  times: fact('Task orientation: her times.', ['improved by', `${M.GAIN} s`]),
  places: fact('Ego orientation: her places.', ['first race', M.RACES[0].place], ['last race', M.RACES[M.RACES.length - 1].place]),
  ...Object.fromEntries(M.SDT.map((r, i) => [`reg${i}`, fact(`${r.name} regulation: ${r.is}.`, ['type', r.type])])),
  regmark: { text: 'The athlete’s motivation on the continuum.', facts: s => [['now', M.SDT[M.regIdx(M.regAt(M.U(s, 'sdt')))].name]] },
  needs: { text: 'The three basic needs.', facts: s => M.NEEDS.map((n, i) => [n.toLowerCase(), `${f(100 * M.needs(M.U(s, 'sdt'))[i])}% met`]) },
  info: fact('A reward felt as informational.', [`week ${lastW}`, f(M.cet(M.CET.info, lastW))]),
  ctrl: fact('A reward felt as controlling.', [`week ${lastW}`, f(M.cet(M.CET.ctrl, lastW))]),
  reward: fact('The reward is introduced.', ['week', M.CET.reward]),
  slider: { text: 'The climate the coach creates.', facts: s => [['mastery', `${f(100 * M.climateAt(M.U(s, 'climate')))}%`]] },
  outcomes: { text: 'What the athletes report (illustrative).', facts: s => { const m = M.climateAt(M.U(s, 'climate')); return M.OUTCOMES.map(o => [o.name.toLowerCase(), f(M.outcome(o, m))]); } },
  cog: fact('Cognitive anxiety: worry.', ['pattern', 'high days ahead, rising slowly']),
  som: fact('Somatic anxiety: the body’s response.', ['pattern', 'peaks just before the start, then falls']),
  conf: fact('Self-confidence.', ['here', 'steady']),
  today: { text: 'Today.', facts: s => [['days to the match', f(-M.dayAt(M.U(s, 'anxiety')), 1)]] },
  drive: fact('Drive theory: P = H × D.', ['example', `${M.DRIVE_EX.h} × ${M.DRIVE_EX.d} = ${f(DRIVE_P, 2)}`]),
  invu: { text: 'The inverted-U for the task named.', facts: s => { const t = M.TASKS[M.cycle(s, 'arousal', M.TASKS.length).k]; return [['task', t.name], ['optimum', t.is.split(': ')[1]]]; } },
  performer: fact('The performer’s arousal, rising and falling.', ['best', 'at the optimum']),
  calm: fact('Low cognitive anxiety: a gentle inverted-U.', ['peak', 'moderate arousal']),
  upper: fact('High cognitive anxiety.', ['collapse at', `arousal ${M.CAT.peak}`]),
  fall: fact('The catastrophe and the way back.', ['drop at', M.CAT.peak], ['recovery at', M.CAT.back]),
  catperf: { text: 'The performer under high cognitive anxiety.', facts: s => [['arousal', f(M.catPath(M.U(s, 'catastrophe')).a, 2)]] },
  ...Object.fromEntries(M.ATHLETES.map((a, i) => [`ath${i}`, fact(`${a.name}: the zone of optimal functioning.`, ['zone', `${a.zone[0]}–${a.zone[1]}`])])),
  reading: { text: 'The pre-competition anxiety reading.', facts: s => [['score', f(M.anxAt(M.U(s, 'izof')))]] },
  pivot: fact('The athlete’s appraisal.', ['stress when', 'demands outweigh resources']),
  beam: fact('The balance of demands and resources.', ['coping', 'levels it']),
  demands: fact('Perceived demands.', ['here', M.DEMANDS.length]),
  resources: fact('Perceived resources and coping.', ['here', M.RESOURCES.length]),
  cellcp: fact('Controllable stressor, problem-focused coping.', ['fit', 'good']),
  cellce: fact('Controllable stressor, emotion-focused coping.', ['fit', 'poor']),
  cellup: fact('Uncontrollable stressor, problem-focused coping.', ['fit', 'poor']),
  cellue: fact('Uncontrollable stressor, emotion-focused coping.', ['fit', 'good']),
  stressor: { text: 'A stressor.', facts: s => { const z = M.STRESSORS[M.cycle(s, 'match', M.STRESSORS.length).k]; return [['stressor', z.name], ['controllable', z.ctrl ? 'yes' : 'no']]; } },
  pace: fact('The goal pace.', ['per lap', `${f(M.LAP_T, 1)} s`], ['per km', M.mmss(M.KM_T)]),
  splits: fact('Her lap splits (hypothetical).', ['laps', M.SPLITS.length]),
  ...Object.fromEntries(M.LEVELS.map((l, i) => [`lvl${i}`, fact(`${l.name}: ${l.is}.`, ['example', l.ex])])),
  unreal: fact('Unrealistic goals.', ['beyond', `difficulty ${M.GOAL.knee}`]),
  perf: fact('Performance against goal difficulty (illustrative).', ['best at', `difficulty ${M.GOAL.knee}`]),
  commit: fact('Commitment to the goal.', ['falls after', `difficulty ${M.GOAL.knee}`]),
  athlete: fact('The athlete imaging a free throw.', ['routine', `${M.SHOT.real} s`]),
  hoop2: fact('The hoop.', ['imaged', 'as in the real venue']),
  ball: fact('The imaged shot.', ['speed', 'real time']),
  eye: { text: 'The imagery perspective.', facts: s => [['now', M.VIEWS[M.U(s, 'imagery') < 0.5 ? 0 : 1].name]] },
  ...Object.fromEntries(M.PETTLEP.map(([n, is], i) => [`pl${i}`, fact(`${n}: ${is}.`, ['letter', n[0]])])),
};
