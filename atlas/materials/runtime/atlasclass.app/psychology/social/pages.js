// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; made-up examples are labelled as such.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const pc1 = x => `${(100 * x).toFixed(1)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sg = x => `${x > 0 ? '+' : x < 0 ? '−' : ''}${Math.abs(x).toFixed(2)}`;
const A = M.ASCH, L = M.MIL, F = M.FC;
const fc = k => F.rows.find(r => r.key === k);

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Social psychology and personality', sub: 'situations, attitudes, personality, motivation and emotion',
    body: `
      <p class="lede">Social psychology studies how we explain, judge and influence one another, and how the situation we are in shapes what we do. Personality psychology asks the opposite question: what stays the same in a person from one situation to the next?</p>
      <p>The figure shows the most famous collision of the two. Seven people judge which of three lines matches a fourth. Six are actors, told to give the same wrong answer; the one real participant answers sixth. Alone, people get this right almost every time. With the group, about a third of answers went with the group.</p>
      <p>This chapter covers, in order: how we explain behavior (attribution) and perceive people; how attitudes form and change; conformity, obedience and behavior in groups; the psychodynamic, humanistic, social-cognitive and trait theories of personality; motivation; and emotion.</p>
      <p>The AP exam gives this unit 15–25% of its weight. Most questions describe a scenario and ask which concept it shows, or describe a study and ask about its design and results.</p>`,
    cam: { target: [ST.asch - 0.4, 2.6, 0], az: -18, el: 12, dist: 51 }, lit: 'subject', look: {}, scene: 'asch',
    fig: 'One against the group',
  },
  {
    kicker: '4.1', title: 'Attribution: person or situation?', sub: 'dispositional and situational causes, and the biases in choosing',
    body: `
      <p class="lede"><b>Attribution theory</b> (Fritz Heider) describes how we explain behavior: by the person, or by the situation.</p>
      <ul>
        <li>A <b>dispositional</b> (internal) attribution puts the cause in the person: traits, ability, effort, attitudes.</li>
        <li>A <b>situational</b> (external) attribution puts it in the circumstances: luck, other people, the task, the setting.</li>
      </ul>
      <p>We do not weigh the two fairly. In the figure, the same trip is explained twice. Watching someone else, the observer loads the person’s side of the balance; explaining their own trip, the actor loads the situation’s.</p>
      <ul>
        <li><b>Fundamental attribution error</b>: when explaining others’ behavior, we overestimate dispositions and underestimate the situation. In a classic study (Jones and Harris, 1967), readers judged that the writers of pro-Castro essays favored Castro even when told the writers had been assigned their side.</li>
        <li><b>Actor–observer bias</b>: we explain our own actions by the situation (we can see it) and others’ actions by their dispositions (we see them, not their situation).</li>
        <li><b>Self-serving bias</b>: we take credit for success (‘I studied hard’) and blame failure on the situation (‘the test was unfair’), and tend to see ourselves as better than average.</li>
      </ul>
      <p>The fundamental attribution error tends to be stronger in individualist cultures, which stress the person; people in collectivist cultures pay more attention to the situation and to roles.</p>`,
    cam: { target: [ST.attrib, 2.8, 0], az: -8, el: 10, dist: 40 }, lit: 'person', look: {}, scene: 'attrib',
    fig: 'Weighing the person and the situation',
  },
  {
    kicker: '4.1', title: 'Explanatory style and locus of control', sub: 'how people habitually explain what happens to them',
    body: `
      <p class="lede">People show a predictable pattern in how they explain the good and bad events in their own lives and in others’: their <b>explanatory style</b>, optimistic or pessimistic. The difference predicts how they cope.</p>
      <p><b>Explanatory style</b> (Martin Seligman) sorts explanations of a bad event on three dimensions, shown in the figure:</p>
      ${tbl(['dimension', 'pessimistic', 'optimistic'], M.STYLE.map(d => [d.key, d.bad, d.good]))}
      <p>A student who fails a test and says ‘I’m stupid, I’ll never get this, and I’m bad at school in general’ has a <b>pessimistic explanatory style</b>: internal, stable, global. One who says ‘I didn’t study enough for this test, on this unit’ has an <b>optimistic</b> one. The pessimistic style is linked to giving up (learned helplessness) and to depression; the optimistic one to persistence and better health.</p>
      <p><b>Locus of control</b> (Julian Rotter) is the belief about who controls outcomes:</p>
      <ul>
        <li>an <b>internal locus</b>: outcomes depend on my own effort and choices;</li>
        <li>an <b>external locus</b>: outcomes depend on luck, fate or powerful others.</li>
      </ul>
      <p>People with an internal locus tend to achieve more, cope better with stress and take better care of their health. Note the difference: locus of control is a general belief about control; explanatory style is how a person explains particular events, especially bad ones.</p>`,
    cam: { target: [ST.locus + 0.6, 2.9, 0], az: 0, el: 6, dist: 43 }, lit: 'explain', look: {}, scene: 'locus',
    fig: 'Three ways to explain a failure',
  },
  {
    kicker: '4.1', title: 'Person perception', sub: 'mere exposure, self-fulfilling prophecy, social comparison',
    body: `
      <p class="lede">How we perceive people, ourselves included, depends on familiarity, on expectations and on whom we compare with.</p>
      <ul>
        <li><b>Mere exposure effect</b> (Robert Zajonc): repeated exposure to a stimulus increases liking for it. Unfamiliar faces, words and songs are rated more pleasant after being seen or heard several times.</li>
        <li><b>Self-fulfilling prophecy</b>: an expectation leads to behavior that makes it come true. Rosenthal and Jacobson (1968) told teachers that certain students, in fact picked at random, were about to bloom intellectually; those students, especially in the early grades, gained more on an IQ test by the end of the year. Teachers’ expectations changed how they treated the students.</li>
        <li><b>Social comparison</b> (Leon Festinger): we judge our own abilities and opinions by comparing with others. <b>Upward social comparison</b> (with those better off) can motivate or discourage; <b>downward social comparison</b> (with those worse off) protects self-esteem.</li>
        <li><b>Relative deprivation</b>: the sense of being worse off than those we compare ourselves with, whatever our actual situation.</li>
      </ul>
      <p>In the figure (made-up numbers), your pay stays at $${M.COMP.you}k a year throughout. Against a comparison group averaging $${M.mean(M.COMP.down)}k you feel well off; against one averaging $${Math.round(M.mean(M.COMP.up))}k the same pay feels like a loss.</p>`,
    cam: { target: [ST.compare, 2.8, 0], az: -16, el: 14, dist: 43 }, lit: 'others', look: {}, scene: 'compare',
    fig: 'The same pay, two comparisons',
  },
  {
    kicker: '4.2', title: 'Stereotypes, prejudice and discrimination', sub: 'thinking, feeling and acting toward groups',
    body: `
      <p class="lede">Attitudes toward groups have three parts: what we believe, what we feel and what we do.</p>
      <ul>
        <li>A <b>stereotype</b> is a generalized belief about a group of people (cognitive). Stereotypes can reduce cognitive load when making judgments; they can be the cause or the result of biased perceptions and experiences, and are often the basis of prejudice and discrimination.</li>
        <li><b>Prejudice</b> is an unjustified, usually negative attitude toward a group and its members (affective).</li>
        <li><b>Discrimination</b> is unjustified negative behavior toward a group or its members (behavioral).</li>
      </ul>
      <p>Attitudes can be <b>explicit</b> (conscious, reportable) or <b>implicit</b>: held without being aware of them, or without acknowledging them. The biases below are studied as implicit negative evaluations of others. Implicit attitudes are measured indirectly, for example by how quickly people pair groups with good or bad words (the Implicit Association Test).</p>
      <p>Several biases sustain prejudice:</p>
      <ul>
        <li><b>In-group bias</b>: favoring our own group (‘us’) over others (‘them’), even when the groups are formed arbitrarily.</li>
        <li><b>Out-group homogeneity bias</b>: seeing members of other groups as more alike than members of our own. In the figure, the out-group is as varied as the in-group, but is seen as all alike.</li>
        <li><b>Ethnocentrism</b>: judging other cultures by the standards of one’s own, and seeing one’s own as superior.</li>
        <li><b>Just-world phenomenon</b>: the belief that the world is fair, so people get what they deserve; it leads to blaming victims for their misfortune.</li>
      </ul>
      <p>Stereotypes also persist through <b>confirmation bias</b> (noticing what fits) and <b>belief perseverance</b> (holding a belief after its basis is discredited).</p>`,
    cam: { target: [ST.groups, 1.2, 0], az: -6, el: 28, dist: 40 }, lit: 'outgroup', look: {}, scene: 'groups',
    fig: '“They are all alike”',
  },
  {
    kicker: '4.2', title: 'Cognitive dissonance', sub: 'when actions and attitudes disagree, attitudes often move',
    body: `
      <p class="lede">Attitudes guide behavior, but behavior also shapes attitudes. <b>Cognitive dissonance theory</b> (Leon Festinger) says we feel tension when two of our thoughts, or a thought and an action, are inconsistent, and we act to reduce it, often by changing the attitude.</p>
      <p><b>Festinger and Carlsmith (1959).</b> Male Stanford students spent an hour on dull tasks: loading spools onto a tray, turning pegs a quarter turn at a time. Then most were paid either $1 or $20 to tell the next participant (a confederate) that the tasks were enjoyable. A control group did the tasks but told no one anything. Afterwards, everyone rated how enjoyable the tasks had been, from −5 to +5:</p>
      ${tbl(['condition', 'rating'], F.rows.map(r => [r.paid ? `paid ${r.name} to lie` : 'control (no lie)', sg(r.rating)]))}
      <p>The $20 group had enough <b>external justification</b> for the lie: ‘I did it for the money.’ Their rating (${sg(fc('twenty').rating)}) stayed near the control group’s (${sg(fc('control').rating)}). The $1 group had too little: to make their words and beliefs agree, they came to believe the tasks were fairly enjoyable (${sg(fc('one').rating)}). <b>The smaller reward produced the larger change in attitude.</b></p>
      <p>Dissonance is reduced by changing the attitude, changing the behavior, or adding a justification (‘everyone does it’). It explains why people value what they suffered to get, and why, after a hard choice, they rate the chosen option higher.</p>`,
    cam: { target: [ST.dissonance, 3.9, 0], az: -8, el: 6, dist: 34 }, lit: 'one', look: {}, scene: 'dissonance',
    fig: 'A small reward, a big change',
  },
  {
    kicker: '4.3', title: 'Persuasion', sub: 'the elaboration likelihood model, and getting a yes',
    body: `
      <p class="lede"><b>Persuasion</b> is the use of techniques to convince oneself or others of particular ideas, actions or beliefs. It depends on the route a message takes and on how it is presented.</p>
      <p>The <b>elaboration likelihood model</b> (Richard Petty and John Cacioppo) says a message persuades by one of two routes, depending on how much the audience thinks about it.</p>
      <ul>
        <li><b>Central route</b>: when people are motivated and able to think about the message, they weigh its arguments. Strong arguments produce attitude change that lasts, resists counterargument and predicts behavior.</li>
        <li><b>Peripheral route</b>: when they are distracted, uninterested or unable, they respond to cues: an attractive or famous speaker, a confident tone, the sheer number of arguments. The change is quicker but more temporary.</li>
      </ul>
      <p>In the figure, the red message stops at each gate (is the audience motivated? able? are the arguments strong?) and builds a lasting change; the blue one runs past the cues and its change fades.</p>
      <p>The <b>halo effect</b> is an example of the peripheral route: one good trait, such as attractiveness, colors our judgment of others, such as honesty or competence.</p>
      <p>Two techniques for winning compliance:</p>
      <ul>
        <li><b>Foot-in-the-door</b>: get agreement to a small request first; a larger one is then more likely to be accepted.</li>
        <li><b>Door-in-the-face</b>: make a large request that will be refused, then a smaller one, which now seems a concession to be reciprocated.</li>
      </ul>`,
    cam: { target: [ST.elm, 1.0, 0], az: -10, el: 32, dist: 46 }, lit: 'arg', look: {}, scene: 'elm',
    fig: 'Two routes to persuasion',
  },
  {
    kicker: '4.3', title: 'Conformity', sub: 'Asch’s lines, and why people go along',
    body: `
      <p class="lede"><b>Conformity</b> is adjusting our behavior or thinking to match a group standard.</p>
      <p><b>Solomon Asch</b> (1950s) seated a participant at a table with others he believed were participants too; all but him were confederates. On each trial everyone said aloud which of three lines matched a standard line. On ${A.critical} of ${A.trials} trials, the confederates all gave the same wrong answer.</p>
      <ul>
        <li>Alone, people made errors on under ${pc(A.alone)} of these judgments.</li>
        <li>With the group, ${pc1(A.conform)} of answers on the critical trials went with the wrong majority.</li>
        <li>About ${pc(A.once)} of participants conformed at least once; about ${pc(A.never)} never did.</li>
      </ul>
      <p>Conformity rose with the size of a unanimous majority up to about three or four, then leveled off; a single other person giving the right answer cut it sharply. It was higher when answers were given aloud than in writing.</p>
      <p><b>Social influence theory</b> proposes that social pressure to behave or think in certain ways is of two kinds:</p>
      <ul>
        <li><b>Normative social influence</b>: going along to be liked and accepted, or to avoid rejection. Asch’s participants mostly knew the right answer.</li>
        <li><b>Informational social influence</b>: accepting others’ opinions as evidence about reality. It is strongest when the situation is ambiguous, as in Muzafer Sherif’s studies, where groups converged on a shared estimate of how far a stationary point of light in a dark room seemed to move.</li>
      </ul>
      <p><b>Social norms</b>, the shared rules for expected behavior, guide both. Conformity in Asch-type studies has tended to be higher in collectivist cultures than in individualist ones.</p>`,
    cam: { target: [ST.asch, 2.8, 0], az: 10, el: 10, dist: 42 }, lit: 'group', look: {}, scene: 'asch',
    fig: 'Which line matches?',
  },
  {
    kicker: '4.3', title: 'Obedience', sub: 'Milgram’s shock generator',
    body: `
      <p class="lede"><b>Obedience</b> is following the orders of an authority. Stanley Milgram asked how far ordinary people would go.</p>
      <p><b>Milgram (1963).</b> ${L.n} men aged 20 to 50 from the New Haven area answered an ad for a study of memory at Yale. A rigged draw made each the ‘teacher’; the ‘learner’ was a confederate strapped into a chair in the next room. For each wrong answer the teacher was to give a stronger shock from a generator with ${M.MIL_SW} switches, from ${L.step} to ${L.max} volts in ${L.step}-volt steps, labeled from ‘${L.bands[0]}’ to ‘${L.bands[L.bands.length - 2]}’ and ‘${L.bands[L.bands.length - 1]}’. No real shocks were given. When the teacher hesitated, the experimenter used a fixed series of prods to continue.</p>
      ${tbl(['volts', 'stopped here', 'still obeying'], L.stops.map(([v, k]) => [v, k, M.milLeft(v)]).concat([[`${L.max}`, '—', M.MIL_FULL]]))}
      <p>All ${L.n} went to at least ${L.stops[0][0]} volts, where the learner pounded on the wall. ${M.MIL_DEFY} stopped between ${L.stops[0][0]} and ${L.stops[L.stops.length - 1][0]} volts; ${M.MIL_FULL} of ${L.n} (${pc(M.MIL_FULL / L.n)}) obeyed to the last switch, ${L.max} volts. Many sweated, trembled and protested, but continued.</p>
      <p>In later variations, obedience fell when the learner was in the same room, when the experimenter gave orders by telephone, and when other ‘teachers’ refused; it stayed high when the authority was close and seemed legitimate.</p>
      <p>The study’s deception and the stress it caused helped shape today’s ethics rules: informed consent, the right to withdraw, debriefing and review by an institutional review board.</p>`,
    cam: { target: [ST.milgram, 2.6, 0], az: -6, el: 6, dist: 53 }, lit: 'obey', look: {}, scene: 'milgram',
    fig: 'How far they went',
  },
  {
    kicker: '4.3', title: 'Others in the room', sub: 'social facilitation, loafing, deindividuation and the bystander effect',
    body: `
      <p class="lede">The mere presence of other people changes how hard we try, how we behave and whether we help.</p>
      <ul>
        <li><b>Social facilitation</b>: others’ presence raises arousal, which improves performance on simple or well-learned tasks and impairs it on difficult or new ones (Robert Zajonc). Norman Triplett (1898) found cyclists rode faster with others than alone.</li>
        <li><b>Social loafing</b>: people exert less effort working in a group toward a shared goal than alone, when their own contribution cannot be identified.</li>
        <li><b>Deindividuation</b>: the loss of self-awareness and self-restraint in groups that bring arousal and anonymity, as in crowds and online.</li>
      </ul>
      <p>The <b>bystander effect</b>: a person is less likely to help in an emergency when others are present. The cause is <b>diffusion of responsibility</b>: each assumes someone else will act.</p>
      <p><b>Darley and Latané (1968)</b> had students talk over an intercom, each in a separate room. One voice, a recording, began to have a seizure. The participant believed the discussion group held two people (the participant and the victim), three or six:</p>
      ${tbl(['others listening', 'helped before the seizure ended'], M.BYS.map(b => [b.others ? `${b.others}` : 'none', pc(b.helped)]))}
      <p>To help, a bystander must notice the event, interpret it as an emergency, assume responsibility, then decide how to help and act. Others’ calm can stall the second step and their presence the third.</p>`,
    cam: { target: [ST.bystander, 1.7, 0], az: -8, el: 8, dist: 40 }, lit: 'help', look: {}, scene: 'bystander',
    fig: 'The more listeners, the fewer helped',
  },
  {
    kicker: '4.3', title: 'Group decisions and culture', sub: 'group polarization, groupthink, false consensus',
    body: `
      <p class="lede">Groups do not simply average their members’ views.</p>
      <ul>
        <li><b>Group polarization</b>: discussion among like-minded people strengthens the view the group already leaned toward. In the figure (made-up attitudes on a −3 to +3 scale), a group leaning in favor ends more in favor, and one leaning against ends more against, so the two groups move apart.</li>
        <li><b>Groupthink</b> (Irving Janis): the wish for harmony in a decision-making group overrides a realistic look at alternatives. Signs: an illusion of invulnerability and of unanimity, self-censorship, pressure on dissenters. Janis’s examples included the failed Bay of Pigs invasion (1961). Remedies: a leader who withholds an opinion at first, a devil’s advocate, outside experts.</li>
        <li><b>False consensus effect</b>: overestimating how much others share our opinions and behaviors.</li>
      </ul>
      <p>Culture sets the norms groups enforce:</p>
      <ul>
        <li><b>Individualism</b> gives priority to personal goals and defines identity by personal traits.</li>
        <li><b>Collectivism</b> gives priority to the goals of the group (family, community, workplace) and defines identity by belonging.</li>
        <li><b>Multiculturalism</b> is valuing and keeping several cultural identities within one society.</li>
      </ul>
      <p>Groups at work are the subject of <b>industrial-organizational (I/O) psychology</b>: how people perform in the workplace, best practices in managing work, relationships among people working together, and how people feel about work, including <b>burnout</b>.</p>`,
    cam: { target: [ST.polar, 1.5, 0], az: -4, el: 6, dist: 34 }, lit: 'pro', look: {}, scene: 'polar',
    fig: 'Talk, and drift apart',
  },
  {
    kicker: '4.3', title: 'Conflict and helping', sub: 'social traps, superordinate goals, altruism',
    body: `
      <p class="lede">A <b>social trap</b> is a situation in which each party, rationally pursuing its own interest, produces an outcome worse for everyone.</p>
      <p>In the <b>prisoner’s dilemma</b> (made-up sentences in the figure: years for you, years for the other) two suspects are questioned apart. Whatever the other does, confessing gives you less time: ${M.PD.dc[0]} rather than ${M.PD.cc[0]} if they stay silent, ${M.PD.dd[0]} rather than ${M.PD.cd[0]} if they confess. So both confess and get ${M.PD.dd[0]} years each, though both staying silent would have given ${M.PD.cc[0]} each. The <b>tragedy of the commons</b> is the same trap with a shared resource: each fisher’s extra catch empties the sea.</p>
      <p><b>Superordinate goals</b> are shared goals that override differences and need cooperation. In Muzafer Sherif’s <b>Robbers Cave</b> study (1954), 22 eleven-year-old boys at a summer camp were split into two groups, the Eagles and the Rattlers. Competitions turned them into enemies, and simply bringing them together did not help. Problems that needed both groups, such as restoring the camp’s water supply, reduced the hostility.</p>
      <p><b>Prosocial behavior</b> is behavior that benefits others:</p>
      <ul>
        <li><b>Altruism</b>: selfless regard for the welfare of others. Some researchers suggest people act prosocially because they incur a social debt, as the two norms below describe.</li>
        <li><b>Social exchange theory</b>: we help when the benefits to us outweigh the costs.</li>
        <li>The <b>reciprocity norm</b>: we should help those who have helped us.</li>
        <li>The <b>social responsibility norm</b>: we should help those who depend on us, whether or not they can repay.</li>
      </ul>`,
    cam: { target: [ST.matrix, 1.0, 0.4], az: -20, el: 34, dist: 37 }, lit: 'pdnow', look: {}, scene: 'matrix',
    fig: 'The trap of each for themselves',
  },
  {
    kicker: '4.4', title: 'Psychodynamic theories', sub: 'the unconscious, the id, ego and superego, and defense mechanisms',
    body: `
      <p class="lede">Sigmund Freud’s <b>psychodynamic</b> view: personality is shaped by unconscious motives and conflicts, many rooted in childhood. The mind is like an iceberg, mostly below the surface of awareness.</p>
      <ul>
        <li>The <b>id</b>: unconscious drives seeking immediate gratification (the pleasure principle).</li>
        <li>The <b>ego</b>: the mostly conscious executive, meeting the id’s demands in realistic ways (the reality principle).</li>
        <li>The <b>superego</b>: internalized ideals and standards, the conscience.</li>
      </ul>
      <p>When the id’s impulses conflict with the superego or reality, anxiety results. The ego protects itself with <b>defense mechanisms</b>, unconscious distortions of reality:</p>
      <ul>
        <li><b>Repression</b>: pushing threatening thoughts out of awareness (the basis of the others).</li>
        <li><b>Denial</b>: refusing to accept a painful reality.</li>
        <li><b>Displacement</b>: shifting an impulse onto a safer target (angry at the boss, yelling at the dog).</li>
        <li><b>Projection</b>: seeing one’s own unacceptable impulses in others.</li>
        <li><b>Rationalization</b>: self-justifying excuses for one’s behavior.</li>
        <li><b>Reaction formation</b>: expressing the opposite of an unacceptable feeling.</li>
        <li><b>Regression</b>: retreating to an earlier, more childish stage.</li>
        <li><b>Sublimation</b>: channeling an impulse into a socially valued activity.</li>
      </ul>
      <p><b>Projective tests</b> try to probe the preconscious and unconscious mind through responses to ambiguous stimuli: the <b>Rorschach</b> inkblots, the <b>Thematic Apperception Test</b> (stories about ambiguous pictures). Critics point to their weak reliability and validity, and to the difficulty of testing Freud’s theory at all. Later research supports some of its themes in modern form: much mental life is unconscious, and people do defend their self-esteem.</p>`,
    cam: { target: [ST.iceberg + 0.6, -1.4, 0], az: -10, el: 6, dist: 40 }, lit: 'impulse', look: {}, scene: 'iceberg',
    fig: 'Below the surface',
  },
  {
    kicker: '4.4', title: 'Humanistic theories', sub: 'Maslow, Rogers and the self',
    body: `
      <p class="lede">Humanistic psychologists turned from what goes wrong to how healthy people grow. They stress free will, the self and the drive toward <b>self-actualization</b>: fulfilling one’s potential.</p>
      <p><b>Abraham Maslow</b> (his hierarchy is outside the scope of the AP exam, but it frames the self-actualizing tendency the exam does cover) arranged needs in a <b>hierarchy</b>: ${M.MASLOW.join(', ')}. In general, lower needs must be met before higher ones motivate us; the figure fills them from the bottom. Self-actualizing people, in his studies, were self-accepting, problem-centered and open, with a few deep relationships.</p>
      <p><b>Carl Rogers</b>’s person-centered view: people grow toward their potential in a climate of</p>
      <ul>
        <li><b>unconditional positive regard</b>: acceptance whatever one’s faults;</li>
        <li><b>genuineness</b>: openness about one’s own feelings;</li>
        <li><b>empathy</b>: understanding and reflecting another’s feelings.</li>
      </ul>
      <p>The center of personality is the <b>self-concept</b>, our answers to ‘who am I?’. When acceptance comes only with conditions of worth, the self-concept and actual experience diverge, and anxiety follows; when the self-concept matches experience, the person is <b>congruent</b>.</p>
      <p>Assessment uses questionnaires and interviews about the self, such as comparing the actual self with the ideal self. Critics call the concepts vague and hard to test, and the view too optimistic about human nature.</p>`,
    cam: { target: [ST.pyramid + 1.2, 2.4, 0], az: -14, el: 14, dist: 34 }, lit: 'met', look: {}, scene: 'pyramid',
    fig: 'From the bottom up',
  },
  {
    kicker: '4.5', title: 'Social-cognitive theories', sub: 'reciprocal determinism and self-efficacy',
    body: `
      <p class="lede">The <b>social-cognitive</b> view (Albert Bandura) sees behavior as learned through conditioning and observation, and shaped by how we think about our situations.</p>
      <p><b>Reciprocal determinism</b>: behavior, personal factors (thoughts, beliefs, feelings, traits) and the environment all influence one another. In the figure the influence runs both ways along every side. A student who believes she is good at math (person) joins the math club (behavior), where she meets friends who challenge her (environment), which strengthens her belief.</p>
      <ul>
        <li><b>Self-efficacy</b>: belief in one’s ability to succeed at a specific task. High self-efficacy leads to more effort and persistence; it grows with past success, watching others like us succeed, encouragement, and calm.</li>
        <li><b>Self-concept</b>: how we view ourselves, and ourselves in relation to others. Self-efficacy and <b>self-esteem</b> (feelings of self-worth) both contribute to it.</li>
        <li>Locus of control (page 4.1) is a social-cognitive idea too.</li>
      </ul>
      <p>Social-cognitive researchers assess people in realistic situations, on the principle that the best predictor of future behavior is past behavior in similar situations. Critics say the theory pays too little attention to emotion and to biological influences on personality.</p>`,
    cam: { target: [ST.triad, 2.6, 0], az: -6, el: 8, dist: 34 }, lit: 'influence', look: {}, scene: 'triad',
    fig: 'Each acting on the others',
  },
  {
    kicker: '4.5', title: 'Trait theories', sub: 'the Big Five and personality inventories',
    body: `
      <p class="lede">Trait theories describe personality as a set of enduring characteristics, <b>traits</b>, that lead to typical responses to stimuli.</p>
      <p><b>Factor analysis</b>, a statistical method, finds clusters of test items that go together, reducing hundreds of trait words to a few basic dimensions. The best supported is the <b>Big Five</b> (five-factor model, Robert McCrae and Paul Costa):</p>
      <ul>
        <li><b>Openness to experience</b>: imaginative, curious, preferring variety;</li>
        <li><b>Conscientiousness</b>: organized, careful, disciplined;</li>
        <li><b>Extraversion</b>: sociable, outgoing, energized by others;</li>
        <li><b>Agreeableness</b>: soft-hearted, trusting, helpful;</li>
        <li><b>Neuroticism</b> (low emotional stability): anxious, insecure, self-pitying.</li>
      </ul>
      <p>Each is a dimension, not a type: everyone falls somewhere along all five. In the figure, two made-up profiles in percentiles: ${M.PROF.map(p => `${p.name.toLowerCase()} high in ${M.BIG5.filter((_, i) => p.p[i] >= 70).map(n => n.toLowerCase()).join(' and ')}`).join('; ')}.</p>
      <p><b>Personality inventories</b> are long questionnaires on which people report their typical feelings and behaviors, scored objectively; the Minnesota Multiphasic Personality Inventory (MMPI) is the most widely researched. Good inventories must be <b>reliable</b> (consistent results) and <b>valid</b> (measure what they claim to).</p>
      <p>Traits are fairly stable in adulthood and influenced by genes as well as environment. They predict average behavior across many situations better than any single act, a point in the long debate over persons and situations.</p>`,
    cam: { target: [ST.big5, 2.6, 0], az: -6, el: 6, dist: 34 }, lit: 'profile', look: {}, scene: 'big5',
    fig: 'Five dimensions of a person',
  },
  {
    kicker: '4.6', title: 'Theories of motivation', sub: 'drives, arousal, incentives and needs',
    body: `
      <p class="lede"><b>Motivation</b> is a need or desire that energizes and directs behavior. Each theory explains some motives better than others.</p>
      <ul>
        <li><b>Instinct theory</b>: behavior driven by <b>instincts</b>, innate, typically fixed patterns of behavior in response to certain stimuli. Many non-human animals are motivated by instincts; humans do not seem to show instinctual behavior.</li>
        <li><b>Drive-reduction theory</b>: a physiological need (for food, water) creates an aroused state, a <b>drive</b>, that pushes us to reduce it, keeping a steady internal state, <b>homeostasis</b>.</li>
        <li><b>Arousal theory</b>: we seek an optimal level of arousal, so we also act to raise it (curiosity, play) when bored. <b>Sensation-seeking theory</b> (Marvin Zuckerman): one’s level of need for varied, novel experiences is the basis of motivation. Its types are experience seeking, thrill or adventure seeking, disinhibition and boredom susceptibility.</li>
        <li><b>Incentive theory</b>: positive or negative stimuli in the environment pull behavior. <b>Extrinsic motivation</b> is doing something for an outside reward or to avoid punishment; <b>intrinsic motivation</b> is doing it for its own sake. Rewarding an activity already enjoyed can undermine intrinsic motivation (the <b>overjustification effect</b>).</li>
        <li><b>Self-determination theory</b> (Edward Deci and Richard Ryan): people are motivated by intrinsic (internal) or extrinsic (external) motivations, and are most self-motivated when three needs are met: <b>autonomy</b>, <b>competence</b> and <b>relatedness</b>.</li>
      </ul>
      <p>The <b>Yerkes–Dodson law</b>: performance rises with arousal up to an optimal level, then falls. The best level is lower for difficult tasks and higher for easy or well-practiced ones. The figure draws the law schematically: two inverted U’s, the red difficult task peaking at lower arousal than the blue easy one.</p>`,
    cam: { target: [ST.yd, 2.8, 0], az: -4, el: 6, dist: 43 }, lit: 'hard', look: {}, scene: 'yd',
    fig: 'Arousal and performance',
  },
  {
    kicker: '4.6', title: 'Hunger and motivational conflicts', sub: 'the body’s signals, and choices that pull two ways',
    body: `
      <p class="lede">Hunger shows how biology, the mind and culture combine in one motive.</p>
      <ul>
        <li><b>Ghrelin</b>, a hormone secreted by an empty stomach, signals hunger to the brain.</li>
        <li><b>Leptin</b>, secreted by fat cells, signals the brain to reduce appetite and increase metabolism; it tracks the body’s longer-term fat stores.</li>
        <li><b>Insulin</b>, from the pancreas, controls blood glucose.</li>
        <li>The <b>hypothalamus</b> integrates these signals and regulates hunger and body weight.</li>
      </ul>
      <p>External factors matter too: the presence of food, the time of day and social gatherings around meals all influence eating, and we learn taste preferences from our culture.</p>
      <p><b>Belongingness</b>, the need to form and keep close relationships with others, also motivates behavior: people seek acceptance and feel distress when excluded.</p>
      <p>Kurt Lewin described the <b>motivational conflicts</b> of choosing:</p>
      <ul>
        <li><b>Approach–approach</b>: choosing between two attractive options (two good colleges). Usually resolved fairly easily.</li>
        <li><b>Avoidance–avoidance</b>: choosing between two unattractive options (study for a test you dread or fail it). People waver, stuck between them.</li>
        <li><b>Approach–avoidance</b>: one goal with both attractive and unattractive features (a well-paid job in a city you dislike). Close up, the drawbacks loom larger, so people approach and retreat.</li>
      </ul>
      <p>The figure runs the three in turn: red arrows pull toward attractive goals, blue arrows push away from unattractive ones.</p>`,
    cam: { target: [ST.lewin, 1.6, 0], az: -8, el: 14, dist: 34 }, lit: 'forces', look: {}, scene: 'lewin',
    fig: 'Pulled and pushed',
  },
  {
    kicker: '4.7', title: 'Emotion', sub: 'theories, expression and culture',
    body: `
      <p class="lede">An <b>emotion</b>, or affect, is a complex psychological process, distinct from reasoning or knowledge, that reflects internal and external factors. It combines physiological arousal, expressive behavior and conscious experience. Early 20th-century theories disagree about the order of the physiological and cognitive parts: in succession, at the same time, or with a cognitive label required. In the figure, each in turn (the exam asks about the ideas, not the theories’ names):</p>
      <ul>
        <li><b>James–Lange theory</b>: we feel emotion because we notice our body’s response. The stimulus causes arousal; the awareness of the arousal is the emotion (‘I tremble, so I am afraid’).</li>
        <li><b>Cannon–Bard theory</b>: the stimulus sets off arousal and the felt emotion at the same time, independently.</li>
        <li><b>Schachter–Singer two-factor theory</b>: emotion needs physiological arousal plus a cognitive label for it. In their 1962 study, participants injected with epinephrine who were not told its effects tended to take on the mood of a euphoric or an angry confederate.</li>
        <li><b>Lazarus’s cognitive appraisal theory</b>: we first appraise what an event means for us; the appraisal produces the arousal and the emotion. Others (Robert Zajonc, Joseph LeDoux) showed some emotional reactions come before any conscious thought, through a fast pathway to the amygdala.</li>
      </ul>
      <p>Expressing emotion:</p>
      <ul>
        <li><b>Facial expressions</b> of some basic emotions (happiness, sadness, fear, anger, surprise, disgust) are recognized across cultures (Paul Ekman), though research on how universal emotions are shows mixed results.</li>
        <li><b>Display rules</b> are norms for when and how much to show an emotion. They and the <b>elicitors</b> of emotion (what sets it off) differ among cultures, and within a culture can differ by gender, age and socioeconomic class.</li>
        <li><b>Facial-feedback hypothesis</b>: making an expression can strengthen the matching feeling, which supports theories in which the physiological experience comes before the cognitive one; research testing it has produced mixed results.</li>
        <li><b>Broaden-and-build theory</b> (Barbara Fredrickson): positive emotions broaden awareness and encourage new thoughts and actions, and over time build lasting resources such as skills and relationships; negative emotions narrow awareness, thinking and action.</li>
      </ul>`,
    cam: { target: [ST.emotion - 0.4, 2.4, 0], az: -6, el: 6, dist: 43 }, lit: 'path', look: {}, scene: 'emotion',
    fig: 'What comes first?',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const asch = s => M.U(s, 'asch');
const milV = s => M.milV(M.U(s, 'milgram'));
export const PLATES = {
  table: { text: 'The table: seven people, six of them confederates, answering aloud one after another.', facts: () => [['seated', `${A.n}`], ['real participants', '1']] },
  standard: { text: 'The standard line. Each trial asks which comparison line matches it.', facts: () => [['trials', `${A.trials}`], ['critical trials', `${A.critical}`]] },
  comparison: { text: 'The comparison lines. One plainly matches; the others differ visibly. The lengths here are an illustration.', facts: () => [['right answer', A.right], ['the group’s answer', A.wrong], ['errors alone', `under ${pc(A.alone)}`]] },
  group: { text: 'The confederates: actors instructed to give the same wrong answer on the critical trials.', facts: s => [['answered so far', `${Math.min([...Array(A.n).keys()].filter(i => i !== A.subject && M.aschSays(i, asch(s))).length, A.n - 1)} of ${A.n - 1}`]] },
  subject: { text: 'The one real participant, answering sixth. Will he trust his eyes or the group?', facts: () => [['conformed (critical answers)', pc1(A.conform)], ['at least once', `about ${pc(A.once)}`], ['never', `about ${pc(A.never)}`]] },
  balance: { text: 'An explanation of behavior, weighing the person against the situation.', facts: s => [['now', M.U(s, 'attrib') < 0.5 ? `the ${M.ATTR[0].who}` : `the ${M.ATTR[1].who}`]] },
  person: { text: 'A dispositional (internal) attribution: the cause is in the person. Observers lean this way: the fundamental attribution error.', facts: () => [['examples', 'traits, ability, effort']] },
  situation: { text: 'A situational (external) attribution: the cause is in the circumstances. Actors explaining themselves lean this way.', facts: () => [['examples', 'luck, the task, other people']] },
  tracks: { text: 'The three dimensions of explanatory style (Seligman).', facts: () => M.STYLE.map(d => [d.key, `${d.bad.split(':')[0]} or ${d.good.split(':')[0]}`]) },
  explain: { text: 'The explanation for a bad event, moving between a pessimistic and an optimistic style.', facts: s => [['style', M.styleW(M.clk(s, 'locus')) < 0.5 ? 'pessimistic' : 'optimistic']] },
  you: { text: 'Your pay, the same throughout (a made-up figure).', facts: () => [['pay', `$${M.COMP.you}k a year`]] },
  others: { text: 'The comparison group. Measured against them, the same pay feels better or worse.', facts: s => { const w = M.compW(M.clk(s, 'compare')); return [['their average', `$${Math.round(M.mean(M.COMP.down.map((d, i) => d + (M.COMP.up[i] - d) * w)))}k`], ['comparison', w < 0.5 ? 'downward' : 'upward']]; } },
  ingroup: { text: 'The in-group, ‘us’: seen as a set of varied individuals.', facts: () => [['bias', 'in-group bias: favoring us']] },
  outgroup: { text: 'The out-group, ‘them’: as varied as the in-group, but perceived as all alike.', facts: () => [['bias', 'out-group homogeneity']] },
  control: { text: 'The control group did the dull tasks and told no one they were fun.', facts: () => [['rating', sg(fc('control').rating)]] },
  one: { text: 'Paid $1 to say the dull tasks were enjoyable: too little to justify the lie, so they changed their attitude instead.', facts: () => [['rating', sg(fc('one').rating)], ['scale', '−5 to +5']] },
  twenty: { text: 'Paid $20 to say the tasks were enjoyable: the money justified the lie, so their attitude stayed put.', facts: () => [['rating', sg(fc('twenty').rating)]] },
  message: { text: 'A persuasive message.', facts: () => [['model', 'elaboration likelihood (Petty and Cacioppo)']] },
  routes: { text: 'The central route needs motivation and ability to think; the peripheral route runs on cues.', facts: () => [['central', M.ELM.central.join('; ')], ['peripheral cues', M.ELM.peripheral.join('; ')]] },
  attitude: { text: 'The resulting attitude change: lasting by the central route, brief by the peripheral.', facts: () => [['central', 'durable, predicts behavior'], ['peripheral', 'temporary']] },
  arg: { text: 'The message on its way, by one route or the other.', facts: s => [['now', M.U(s, 'elm') < 0.48 ? 'central route' : 'peripheral route']] },
  obey: { text: `Participants still obeying at each voltage: all ${L.n} to ${L.stops[0][0]} V, then ${M.MIL_DEFY} refusals, leaving ${M.MIL_FULL}.`, facts: s => [['volts', `${Math.round(milV(s) / L.step) * L.step}`], ['still obeying', `${M.milLeft(milV(s))} of ${L.n}`]] },
  generator: { text: `The shock generator: ${M.MIL_SW} switches in ${L.step}-volt steps. The learner was a confederate and received no shocks.`, facts: s => { const k = Math.max(Math.floor(milV(s) / L.step) - 1, 0); return [['pressed', `${Math.floor(milV(s) / L.step)} of ${M.MIL_SW}`], ['label', L.bands[M.milBand(k)]]]; } },
  help: { text: 'The share who went for help before the seizure ended, by how many others they believed were listening.', facts: () => M.BYS.map(b => [b.others ? (b.others > 1 ? `${b.others} others` : `${b.others} other`) : 'alone', pc(b.helped)]) },
  crowd: { text: 'The participant (red) and the others he believed were listening (blue, actually recordings).', facts: () => [['cause', 'diffusion of responsibility']] },
  pro: { text: 'A group leaning in favor: after discussion among themselves, more strongly in favor (made-up attitudes).', facts: s => [['average', `+${M.mean(M.POL.pro.map(x => M.polAt(x, M.polW(M.clk(s, 'polar'))))).toFixed(1)}`]] },
  con: { text: 'A group leaning against: after discussion, more strongly against (made-up attitudes).', facts: s => [['average', `−${Math.abs(M.mean(M.POL.con.map(x => M.polAt(x, M.polW(M.clk(s, 'polar')))))).toFixed(1)}`]] },
  payoffs: { text: 'The payoff matrix: each pair of choices, and the years each suspect serves (made up).', facts: () => [['both silent', `${M.PD.cc[0]} and ${M.PD.cc[1]}`], ['both confess', `${M.PD.dd[0]} and ${M.PD.dd[1]}`]] },
  pdyou: { text: 'Your years in prison for each outcome.', facts: () => [['best for you', `${M.PD.dc[0]}: you confess, they stay silent`]] },
  pdother: { text: 'The other suspect’s years for each outcome.', facts: () => [['best for them', `${M.PD.cd[1]}: they confess, you stay silent`]] },
  pdnow: { text: 'Where the choices land, step by step: each suspect’s best move leads both into the worse outcome.', facts: s => { const [k, t] = M.PD_PATH[M.pdAt(s).k]; return [['now', t], ['years', `${M.PD[k][0]} and ${M.PD[k][1]}`]]; } },
  water: { text: 'The surface of awareness. In Freud’s picture, most of the mind lies below it.', facts: () => [['above', 'conscious'], ['below', 'preconscious, unconscious']] },
  mind: { text: 'The levels of awareness: conscious, preconscious (retrievable), unconscious.', facts: () => [['largest', 'the unconscious']] },
  ego: { text: 'The ego, working by the reality principle, turns impulses aside with defense mechanisms.', facts: s => [['defense now', M.DEF[M.defAt(s).k].name]] },
  outlet: { text: 'A socially accepted outlet, such as art, sport or work: where sublimation sends the impulse.', facts: () => [['defense', 'sublimation']] },
  impulse: { text: 'An impulse from the id, which works by the pleasure principle and seeks satisfaction now.', facts: s => [['meets', `${M.DEF[M.defAt(s).k].name}: ${M.DEF[M.defAt(s).k].text}`]] },
  needs: { text: 'Maslow’s hierarchy of needs, from physiological at the base to self-actualization at the top.', facts: () => [['levels', `${M.MASLOW.length}`]] },
  met: { text: 'The needs met so far: a level motivates once those below it are satisfied.', facts: s => { const f = Math.floor(M.maslowFill(M.U(s, 'pyramid')) + 1e-9); return [['met', f ? M.MASLOW.slice(0, f).join(', ') : 'none yet']]; } },
  rd0: { text: 'Personal factors: thoughts, beliefs, expectations, self-efficacy, traits.', facts: () => [['acts on', 'behavior and environment']] },
  rd1: { text: 'Behavior: what the person actually does.', facts: () => [['acts on', 'person and environment']] },
  rd2: { text: 'The environment: the situation, other people, rewards and punishments.', facts: () => [['acts on', 'person and behavior']] },
  influence: { text: 'Reciprocal determinism (Bandura): each of the three influences the other two, in both directions.', facts: () => [['theory', 'social-cognitive']] },
  profile: { text: 'A Big Five profile, in percentiles (made-up people).', facts: s => { const w = M.big5W(M.clk(s, 'big5')); return M.BIG5.map((n, i) => [n, `${Math.round(M.PROF[0].p[i] + (M.PROF[1].p[i] - M.PROF[0].p[i]) * w)}`]); } },
  average: { text: 'The 50th percentile: half of people score below it.', facts: () => [['percentile', '50']] },
  hard: { text: 'A difficult task: performance peaks at a lower level of arousal (schematic).', facts: s => { const x = M.ydX(M.clk(s, 'yd')); return [['arousal', x.toFixed(1)], ['performance', `${pc(M.ydPerf(x, M.YD.hard))} of best`]]; } },
  easy: { text: 'An easy or well-practiced task: performance peaks at a higher level of arousal (schematic).', facts: s => { const x = M.ydX(M.clk(s, 'yd')); return [['arousal', x.toFixed(1)], ['performance', `${pc(M.ydPerf(x, M.YD.easy))} of best`]]; } },
  chooser: { text: 'A person facing a choice.', facts: s => [['conflict', M.LEWIN[M.lewinAt(s).k].name]] },
  goals: { text: 'The options: red for what attracts, blue for what repels.', facts: s => [['now', M.LEWIN[M.lewinAt(s).k].text]] },
  forces: { text: 'Approach (red) pulls toward a goal; avoidance (blue) pushes away from one.', facts: s => [['conflict', M.LEWIN[M.lewinAt(s).k].name]] },
  stim: { text: 'The stimulus: an event, such as a snarling dog.', facts: () => [['example', 'a snarling dog']] },
  arousal: { text: 'Physiological arousal: the sympathetic nervous system’s racing heart, fast breathing, sweating.', facts: () => [['system', 'sympathetic nervous system']] },
  cognition: { text: 'Cognition: appraising the event and labeling the arousal.', facts: () => [['key in', 'Schachter–Singer, Lazarus']] },
  emotion: { text: 'The emotion, consciously felt.', facts: () => [['example', 'fear']] },
  path: { text: 'The order of events, as each theory has it.', facts: s => { const t = M.EMO[M.emoAt(s).k]; return [['theory', t.name], ['', t.text]]; } },
};
