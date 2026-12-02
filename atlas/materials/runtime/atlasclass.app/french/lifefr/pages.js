// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = 'Listen') => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Contemporary life', sub: 'daily life, and comparing it across communities',
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${fr(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${fr(M.MEALS.fr.fr)} (red) and ${fr(M.MEALS.us.fr)} (blue). In France lunch, ${fr('le déjeuner')}, is usually around ${M.clock(M.MEALS.fr.meals[1][1])} and is often a sit-down meal; children have ${fr('le goûter')}, an afternoon snack, around ${M.clock(M.MEALS.fr.meals[2][1])} after school; and ${fr('le dîner')} comes late by US standards, around ${M.clock(M.MEALS.fr.meals[3][1])}. In many US towns dinner is over by ${M.clock(M.MEALS.us.meals[2][1] + 1)}. These are typical times, not rules; they vary by family, region and country (in Quebec and in Belgium, ${fr('le dîner')} is the midday meal and ${fr('le souper')} the evening one).</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a protected lunch hour says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'paris', look: {}, scene: 'day',
    fig: 'One day, two communities',
  },
  {
    kicker: '5.1 · inferring implied meaning', title: 'Reading between the lines', sub: 'a literary text: what it shows but never says',
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas and set in Dakar, Senegal:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), 'Listen to the story', 'lecture')}
      <p>The story never says that Awa is leaving for good, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>sentence ${r.line + 1}: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>The verbs ${fr('posa, parla, serra')} are the <b>passé simple</b>, the literary past tense. You will not need to produce it, but literary texts on the exam use it, so recognize it as an ordinary past: ${fr('il parla')} means ${fr('il a parlé')}.</p>
      <p>Inference questions look like ${fr('Que peut-on déduire de… ?')}, ${fr('Que suggère la phrase… ?')} or ${fr('Pourquoi personne ne parle-t-il dans la voiture ?')} The right answer is never stated, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${fr('Un aller simple')} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: 'What the story implies',
  },
  {
    kicker: '5.2 · drawing conclusions', title: 'Drawing conclusions from two sources', sub: 'a chart, a report, and what follows from both',
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${fr(M.SPORT.place)}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="fr">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : ' %'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas; Quebec voices):</p>
      ${say(M.REPORT, 'Listen to the report', 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]} % to ${M.SPORT.rows.at(-1)[1]} %. The report gives a cause: college and a weekend job (${fr('je n’avais plus le temps')}). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose evening leagues.</p>
      <p>Listen for Quebec words: ${fr('le cégep')} is the college most Quebec students attend after secondary school, ${fr('une job')} is a job (feminine in Quebec, ${fr('un job')} in France), ${fr('la fin de semaine')} is the weekend (${fr('le week-end')} in France), and ${fr('le soccer')} is football. Note also that French writes a space before %.</p>
      <p>A logical conclusion stays inside the evidence. ${fr('Les jeunes Québécois détestent le sport')} goes far beyond it; ${fr('les horaires d’études et de travail expliquent en partie l’abandon du sport')} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: 'The trend through the bars',
  },
  {
    kicker: '5.3 · instructional guidance', title: 'Instructional guidance', sub: 'a set of instructions, heard: what to do, and why',
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. Questions ask what to do, in what order, and the reason behind a step.</p>
      <p>A race organizer’s message for a fun run in Dakar (written for Atlas; a Senegalese voice):</p>
      ${say(M.STEPS.map(st => ['A', st.fr]), 'Listen to the guide', 'announcement', M.GUIDE_LANG)}
      ${rows(M.STEPS, st => `<tr><td lang="fr">${st.fr}</td><td>${st.en}</td></tr>`)}
      <p>The steps are <b>commands</b> in the ${fr('vous')} form, which is simply the present tense without the subject: ${fr('vous buvez → buvez')}, ${fr('vous récupérez → récupérez')}. A reflexive verb keeps its pronoun after the verb, joined by a hyphen (${fr('inscrivez-vous, arrêtez-vous')}); in the negative it moves back in front (${fr('ne vous arrêtez pas')}). Listen for the words that order the steps: ${fr('d’abord, avant de, ensuite, enfin, si…')}.</p>
      <p>The red step needs an inference. ${fr(M.STEPS[M.STEP_INFER].fr)} gives no reason; you supply it: new shoes can cause blisters, so run in shoes you have already broken in. A question like ${fr('Pourquoi conseille-t-on de ne pas courir avec des chaussures neuves ?')} expects exactly that step from the instruction to its purpose.</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: 'Five steps, one to read between',
  },
  {
    kicker: '5.4 · the subjunctive after doubt', title: 'Doubt and certainty', sub: 'the trigger chooses the mood',
    body: `
      <p class="lede">The same clause changes mood with the verb in front of it. Certainty keeps the indicative; doubt and denial take the subjunctive.</p>
      <p>Each lever in the figure is a trigger; as it is thrown, the clause’s verb flips:</p>
      ${rows(M.DOUBT, d => `<tr><td lang="fr">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} this schedule is reasonable</td><td>${d.mood === 'subj' ? 'subjunctive' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Subjunctive</b>: ${M.MORE_DOUBT.subj.map(fr).join(', ')}.</li>
        <li><b>Indicative</b>: ${M.MORE_DOUBT.ind.map(fr).join(', ')}.</li>
      </ul>
      <p>The trap is the negative: ${fr('je crois qu’il est')} but ${fr('je ne crois pas qu’il soit')}. Ask whether the speaker presents the clause as true. If yes, indicative; if it is doubted, denied or only possible, subjunctive.</p>
      <p>Two pairs catch even strong students: ${fr('il est possible que')} takes the subjunctive but ${fr('il est probable que')} the indicative; and ${fr('espérer que')}, though it sounds like a wish, takes the indicative (${fr('j’espère qu’il viendra')}).</p>
      <p>Opinion tasks need this constantly: ${fr('Je ne pense pas que le portable soit le problème ; je pense que le problème, c’est…')}</p>`,
    cam: { target: [ST.doubt, 0.8, 0.6], az: 0, el: 40, dist: 44 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: 'A lever flips the clause',
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: 'Feelings about others', sub: 'que + subjunctive, or de + infinitive',
    body: `
      <p class="lede">When you react to what someone else does, the clause takes the subjunctive. When you react to what you yourself do, use ${fr('de')} + the infinitive.</p>
      <ul>
        <li>${fr(M.EMOTION.two.words.join(' ') + '.')} (${M.EMOTION.two.en}) Two subjects, ${fr('je')} feels and ${fr('tu')} come: ${fr('que')} + subjunctive (red).</li>
        <li>${fr(M.EMOTION.one.words.join(' ') + '.')} (${M.EMOTION.one.en}) One subject: ${fr('de')} + infinitive (blue).</li>
      </ul>
      <p>Triggers of emotion and judgment:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="fr">${a}…</td><td>${b}…</td></tr>`)}
      <p>The present subjunctive is built on the ${fr('ils')} form of the present: drop ${fr('-ent')} and add ${M.SUBJ_END.map(fr).join(', ')}. ${fr('Ils finissent → que je finisse')}; ${fr('ils viennent → que tu viennes')} (but ${fr('que nous venions')}, from the ${fr('nous')} form). A few verbs are irregular: ${M.SUBJ_IRR.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join(', ')}.</p>
      <p>After ${fr('avoir peur que')}, careful French often adds a ${fr('ne')} that does not negate, the <i>ne explétif</i>: ${fr('J’ai peur qu’il ne pleuve')} means “I’m afraid it will rain”. You will read it; you don’t have to use it.</p>
      <p>In the Project Q&A, reacting with ${fr('J’ai été surpris que…')} or ${fr('C’est dommage que…')} shows the variety of structures the language-control row rewards.</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: 'Two subjects or one',
  },
  {
    kicker: '5.6 · future and conditional', title: 'Plans and hypotheses', sub: 'what will happen, and what would',
    body: `
      <p class="lede">The future places a plan on the time line; the conditional floats a possibility above it.</p>
      <p>In the figure, two plans land on the strip (blue) and a hypothesis hovers over it (red):</p>
      ${rows(M.PLANS, q => `<tr><td lang="fr">${q.fr}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>Both are built on the infinitive (an <i>-re</i> verb drops its <i>e</i>: ${fr('prendre → je prendrai')}). The future takes the endings of ${fr('avoir')}; the conditional takes the endings of the imperfect:</p>
      ${rows([['', 'future', 'conditional'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="fr">${c}</td>`).join('')}</tr>`)}
      <p>Irregular stems are shared by both: ${M.STEMS.map(([a, b]) => fr(`${a} → ${b}`)).join(', ')} (${fr('j’aurai, j’aurais')}).</p>
      <p>Two rules English doesn’t have. After ${fr('si')}, never the future or the conditional: ${fr(M.PLANS[2].fr)} (${fr('si')} + imperfect, then the conditional). After ${fr('quand')} for the future, French uses the future where English uses the present: ${fr('Quand j’arriverai, je t’appellerai')} (When I arrive, I’ll call you).</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: 'Plans on the line, a wish above it',
  },
  {
    kicker: '5.7 · depuis, pendant, il y a', title: 'How long, and how long ago', sub: 'three ways to measure time',
    body: `
      <p class="lede">English says <i>for</i> in two different situations; French separates them, and adds a third word for <i>ago</i>.</p>
      <p>The figure lays one life on a strip of years, now at the right:</p>
      ${rows(M.TIMES, t => `<tr><td lang="fr">${t.fr}</td><td>${t.en}</td><td>${t.tense}</td></tr>`)}
      <ul>
        <li>${fr('Pendant')} (blue) measures a stretch that is over, with the passé composé: the Dakar years are finished.</li>
        <li>${fr('Il y a')} (blue post) places a moment in the past: <i>ago</i>.</li>
        <li>${fr('Depuis')} (red) measures a stretch still running, and so takes the <b>present</b>: ${fr('J’habite à Lyon depuis trois ans')}, where English says “I have lived”. Saying ${fr('j’ai habité… depuis')} is the classic error.</li>
      </ul>
      <p>The same idea has two other forms you will hear: ${fr('Ça fait trois ans que j’habite à Lyon')} and ${fr('Il y a trois ans que j’habite à Lyon')} (both with the present). ${fr('Depuis')} also answers ${fr('depuis quand ?')} with a starting point: ${fr('depuis 2023, depuis septembre')}.</p>
      ${one(M.TIMES.map(t => t.fr).join(' '), 'Listen: three ways to measure time')}`,
    cam: { target: [ST.depuis - 1, 1.2, 0.4], az: -6, el: 30, dist: 40 }, lit: 'depuis', look: {}, scene: 'depuis',
    fig: 'Over, ago, still running',
  },
  {
    kicker: '5.8 · register', title: 'Register', sub: 'how close you stand to the person you address',
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="fr">${s.fr}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${fr('tu')} or ${fr('vous')}. It is also how much of the sentence you keep. Casual speech drops and shortens; careful speech keeps every word:</p>
      ${rows([['casual', 'careful'], ...M.CASUAL], ([a, b]) => `<tr><td lang="fr">${a}</td><td lang="fr">${b}</td></tr>`)}
      <p>Where ${fr('tu')} begins depends on the community. In Quebec, ${fr('le tutoiement')} is common well beyond family and friends, including in many workplaces; in France, students say ${fr('vous')} to their teachers, and adults meeting at work start with ${fr('vous')} until one of them suggests ${fr('on se tutoie ?')}; in much of West Africa, ${fr('vous')} with an older person is a mark of respect. When you are unsure, ${fr('vous')} is the safe choice with an adult you don’t know.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${fr('tu')} and ${fr('vous')} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: 'Close for a friend, far for an interviewer',
  },
  {
    kicker: '5.9 · self-correction and fluency', title: 'Fixing a slip out loud', sub: 'monitoring, repair, and natural fillers',
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${fr('j’ai allé')} (red), hears the wrong auxiliary, says ${fr('pardon')} and repairs it (blue):</p>
      <p>${fr(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), 'Listen: a slip and its repair')}
      <p>Repair what a listener will notice: the wrong auxiliary (${fr('aller')} takes ${fr('être')}), a wrong tense, a word that changes the meaning. A tiny slip that is barely heard, let go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, a French connector buys it naturally:</p>
      <p>${M.FILLERS.map(fr).join(' · ')}</p>
      <p>${fr('Euh')} is the French <i>umm</i>; the fluency row’s lowest level names “frequent repetition, filler words (e.g., umm, uh)”. One ${fr('bon…')} before a thought is not that; a ${fr('euh')} in every sentence is.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: 'A slip, noticed and repaired',
  },
  {
    kicker: '5.10 · citing sources aloud', title: 'Citing sources when you speak', sub: 'naming where each idea comes from',
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`)}
      <p>(In Quebec an interview is ${fr('une entrevue')}; in France ${fr('une interview')} or ${fr('un entretien')}.)</p>
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${fr('Comment avez-vous trouvé les informations ?')} or ${fr('Quelle source vous a le plus aidé ?')} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for (details “drawn from” your research).</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${fr('une interview avec un musicien de la communauté, donc un témoignage de première main')}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: 'Each source threaded to the speaker',
  },
  {
    kicker: '5.11 · cultural comparison', title: 'Making a cultural comparison', sub: 'two communities, row by row',
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', 'France', 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>French school canteens follow national nutrition rules (an order of 30 September 2011 sets the four or five courses and how often each kind of dish may be served), which is itself a product that shows the perspective.</p>
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two school lunches, not a lunch and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${fr('alors que, tandis que, par contre, contrairement à, comme, de même que')}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${fr('En France, le déjeuner à la cantine fait partie de l’éducation, alors que dans mon lycée, c’est une pause rapide entre deux cours ; cela montre que…')}</li>
      </ul>
      <p>Compare, don’t rank. ${fr('Leur coutume est meilleure')} is an opinion; ${fr('leur coutume reflète une autre façon de valoriser le temps')} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: 'Two columns, tied row by row',
  },
  {
    kicker: '5.12 · the Project Q&A', title: 'The Project Q&A, in depth', sub: 'four questions, 40 seconds each, 9 points',
    body: `
      <p class="lede">After your presentation, a recorded interlocutor asks ${M.QA.qs.length} questions you have not seen. You hear each ${M.QA.plays} times, then answer for ${M.QA.seconds} seconds. It is 15% of the exam and ${M.QA.points} points.</p>
      ${say(M.QA.intro, 'Listen: the introduction', 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `Question ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The scoring guidelines’ four rows:</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>A shape for every answer, about four sentences in ${M.QA.seconds} seconds: ${M.QA.shape.join(' → ')}. Answer the question in the first sentence; give one reason; one example from your research (cite it); connect back, ideally to a perspective or to your own community.</p>
      <p>Question 3 above asks for the comparison outright; the rubric needs it in at least one answer, so if no question asks, bring it in yourself. Question 4 (${fr('sera-t-elle toujours… ?')}) invites the future; a “what if” invites ${fr('si')} + imperfect and the conditional.</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: 'A question, then 40 seconds',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  paris: { text: 'A typical day in Paris: breakfast, lunch around half past twelve, an afternoon snack for children, dinner around eight. Times vary by family.', facts: () => M.MEALS.fr.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: 'A typical day in a US town, for comparison.', facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: 'A story written for Atlas, set in Dakar. It never says Awa is leaving for good, or that anyone is sad: it shows both.', facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? 'the inference and its clues' : p.clue > 0.5 && p.back < 0.5 ? 'the line that implies it' : 'nothing yet']]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b} %`]) },
  trend: { text: 'The conclusion the chart supports: the share falls with age. The report supplies the cause.', facts: () => [['from', `${M.SPORT.rows[0][1]} %`], ['to', `${M.SPORT.rows.at(-1)[1]} %`]] },
  radio: { text: 'The audio report: a reporter and a student from Quebec City (written for Atlas).', facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: 'A race guide as five steps, each a command. The red one leaves its reason for you to infer.', facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [['steps out', `${n} of ${M.STEPS.length}`], ['inferred', 'break new shoes in first']]; } },
  levers: { text: 'Triggers. Thrown for certainty, the clause stays indicative; for doubt or denial, it takes the subjunctive.', facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'subjunctive' : 'indicative']]; } },
  clause: { text: 'The clause: the same words each time, only the verb changes mood.', facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.sub]] },
  two: { text: 'Two subjects: one person feels, another acts. Que + subjunctive.', facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: 'One subject: the same person feels and acts. De + infinitive.', facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: 'Time, from a little before now to later.', facts: () => [['future', 'plans: will'], ['conditional', 'hypotheses: would']] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? 'A plan, in the future' : 'A hypothesis, in the conditional, above the line because it may not happen'}.`, facts: () => [[q.fr, q.en]] }])),
  life: { text: 'One life on a strip of years, now at the right.', facts: () => [['from', `${-M.SPAN.from} years ago`], ['to', 'now']] },
  pendant: { text: 'Pendant: a stretch that is over, with the passé composé.', facts: () => [[M.TIMES[0].fr, M.TIMES[0].en]] },
  ilya: { text: 'Il y a: a moment in the past, ago.', facts: () => [[M.TIMES[1].fr, M.TIMES[1].en]] },
  depuis: { text: 'Depuis: a stretch still running into now, so the verb is in the present.', facts: () => [[M.TIMES[2].fr, M.TIMES[2].en]] },
  pair: { text: 'You and the person you address. The gap is the register: close for tu, farther for vous.', facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: 'A spoken sentence: the slip stays (it was said), and the repair follows it.', facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: 'Your sources: an article, an interview, a chart.', facts: () => [['sources', '3']] },
  speaker: { text: 'You, presenting: each idea arrives with the name of its source.', facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: 'A citation said aloud.', facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `A cultural comparison: ${M.COMPARE.left} against ${M.COMPARE.right}, tied row by row.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: 'The interlocutor (recorded) and you.', facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: 'The four questions, each heard twice, never seen in advance.', facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: 'Forty seconds for each answer: about four sentences.', facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
