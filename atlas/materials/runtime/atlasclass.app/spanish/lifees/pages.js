// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = 'Listen') => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Contemporary life', sub: 'daily life, and comparing it across communities',
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${es(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${M.MEALS.es.es} (red) and ${M.MEALS.us.es} (blue). The meals land at different hours. In Spain the main meal, ${es('la comida')}, comes at about ${M.clock(M.MEALS.es.meals[1][1])} and dinner around ${M.clock(M.MEALS.es.meals[3][1])}, with a ${es('merienda')} (an afternoon snack) between; in many US towns lunch is at noon and dinner by ${M.clock(M.MEALS.us.meals[2][1])}. These are typical times, not rules, and they vary by family and region.</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a long midday meal says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'madrid', look: {}, scene: 'day',
    fig: 'One day, two communities',
  },
  {
    kicker: '5.1 · inferring implied meaning', title: 'Reading between the lines', sub: 'a literary text: what it shows but never says',
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), 'Listen to the story', 'lecture')}
      <p>The story never says that Lucía is emigrating, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>sentence ${r.line + 1}: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>Inference questions look like ${es('¿Qué se puede inferir de…?')}, ${es('¿Qué sugiere la frase…?')} or ${es('¿Por qué nadie habló en el coche?')} The right answer is never stated in the text, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${es('Solo ida')} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: 'What the story implies',
  },
  {
    kicker: '5.2 · drawing conclusions', title: 'Drawing conclusions from two sources', sub: 'a chart, a report, and what follows from both',
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${M.SPORT.place}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="es">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : '%'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas; Argentine voices):</p>
      ${say(M.REPORT, 'Listen to the report', 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]}% to ${M.SPORT.rows.at(-1)[1]}%. The report gives a cause: university and weekend jobs (${es('ya no me daban los tiempos')}, I didn’t have the time any more). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose evening clubs.</p>
      <p>A logical conclusion stays inside the evidence. ${es('Los jóvenes argentinos odian el deporte')} goes far beyond it; ${es('los horarios de estudio y trabajo influyen en el abandono del deporte')} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: 'The trend through the bars',
  },
  {
    kicker: '5.3 · instructional guidance', title: 'Instructional guidance', sub: 'a set of instructions, heard: what to do, and why',
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. Questions ask what to do, in what order, and the reason behind a step.</p>
      <p>A race organizer’s message (written for Atlas; voiced from Spain):</p>
      ${say(M.STEPS.map(st => ['A', st.es]), 'Listen to the guide', 'announcement')}
      ${rows(M.STEPS, st => `<tr><td lang="es">${st.es}</td><td>${st.en}</td></tr>`)}
      <p>The steps are <b>commands</b> (${es('inscríbete, recoge, bebe, para, avisa')}); a negative command uses the subjunctive form (${es('no estrenes')}). Listen for the sequence words that order them: ${es('primero, antes de, después, por último, si…')}.</p>
      <p>The red step needs an inference. ${es(M.STEPS[M.STEP_INFER].es)} gives no reason; you supply it: new shoes can cause blisters, so wear shoes you have already broken in. A question like ${es('¿Por qué se recomienda no estrenar zapatillas?')} expects exactly that step from the instruction to its purpose.</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: 'Five steps, one to read between',
  },
  {
    kicker: '5.4 · the subjunctive after doubt', title: 'Doubt and certainty', sub: 'the trigger chooses the mood',
    body: `
      <p class="lede">The same clause changes mood with the verb in front of it. Certainty keeps the indicative; doubt and denial take the subjunctive.</p>
      <p>Each lever in the figure is a trigger; as it is thrown, the clause’s verb flips:</p>
      ${rows(M.DOUBT, d => `<tr><td lang="es">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} the schedule is healthy</td><td>${d.mood === 'subj' ? 'subjunctive' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Subjunctive</b>: ${M.MORE_DOUBT.subj.map(es).join(', ')}.</li>
        <li><b>Indicative</b>: ${M.MORE_DOUBT.ind.map(es).join(', ')}.</li>
      </ul>
      <p>The trap is the negative: ${es('creo que es')} but ${es('no creo que sea')}; ${es('dudo que sea')} but ${es('no dudo que es')}. Ask whether the speaker presents the clause as true. If yes, indicative; if it is doubted, denied or only possible, subjunctive.</p>
      <p>Opinion tasks need this constantly: ${es('No creo que el móvil sea el problema; creo que el problema es…')}</p>`,
    cam: { target: [ST.doubt, 0.8, 0], az: 0, el: 40, dist: 34 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: 'A lever flips the clause',
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: 'Feelings about others', sub: 'que + subjunctive, or the infinitive',
    body: `
      <p class="lede">When you react to what someone else does, the clause takes the subjunctive. When you react to what you yourself do, use the infinitive.</p>
      <ul>
        <li>${es(M.EMOTION.two.words.join(' ') + '.')} (${M.EMOTION.two.en}) Two subjects, ${es('yo')} feels and ${es('tú')} comes: ${es('que')} + subjunctive (red).</li>
        <li>${es(M.EMOTION.one.words.join(' ') + '.')} (${M.EMOTION.one.en}) One subject: the infinitive (blue).</li>
      </ul>
      <p>Triggers of emotion and judgment:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="es">${a}…</td><td>${b}…</td></tr>`)}
      <p>Present subjunctive forms swap the vowel: <i>-ar</i> verbs take <i>e</i> (${es('hablar → hable, hables')}), <i>-er/-ir</i> verbs take <i>a</i> (${es('comer → coma; vivir → viva')}), built on the yo form (${es('tener → tengo → tenga; venir → vengo → venga')}).</p>
      <p>In the Project Q&A, reacting with ${es('Me sorprendió que…')} or ${es('Es una pena que…')} shows the variety of structures the language-control row rewards.</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: 'Two subjects or one',
  },
  {
    kicker: '5.6 · future and conditional', title: 'Plans and hypotheses', sub: 'what will happen, and what would',
    body: `
      <p class="lede">The future places a plan on the time line; the conditional floats a possibility above it.</p>
      <p>In the figure, two plans land on the strip (blue) and a hypothesis hovers over it (red):</p>
      ${rows(M.PLANS, q => `<tr><td lang="es">${q.es}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>Both are built on the whole infinitive, with one set of endings each:</p>
      ${rows([['', 'future', 'conditional'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="es">${c}</td>`).join('')}</tr>`)}
      <p>A few verbs shorten the stem in both: ${M.STEMS.map(([a, b]) => es(`${a} → ${b}`)).join(', ')} (${es('tendré, tendría')}).</p>
      <p>For a hypothesis about the present or future, the pattern is ${es('si')} + imperfect subjunctive, then the conditional: ${es(M.PLANS[2].es)} Use the future for what you are sure of (${es('En veinte años, la música seguirá…')}), the conditional for what you imagine, and you answer the Q&A’s “what if” questions in the right mood.</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: 'Plans on the line, a wish above it',
  },
  {
    kicker: '5.7 · por and para', title: 'Por and para', sub: 'the way through, and the goal',
    body: `
      <p class="lede">Both translate <i>for</i>, but they look in different directions: ${es('para')} points ahead to a goal; ${es('por')} looks at the path, the cause or the exchange.</p>
      <p>In the figure a traveler walks ${es('por el centro')} (blue, the path covered) on the way ${es('para Lima')} (red, the destination):</p>
      ${rows(M.PORPARA, ([w, use, a, b]) => `<tr><td lang="es">${w}</td><td>${use}</td><td lang="es">${a}</td><td>${b}</td></tr>`)}
      <p>A quick test: if you can say <i>in order to</i>, <i>toward</i> or <i>by (a deadline)</i>, it is ${es('para')}; if you can say <i>through</i>, <i>because of</i>, <i>in exchange for</i> or <i>by means of</i>, it is ${es('por')}.</p>
      <p>Fixed expressions with ${es('por')} are worth learning whole: ${es('por eso')} (that’s why), ${es('por ejemplo')}, ${es('por fin')}, ${es('por lo tanto')} (therefore), ${es('por un lado… por otro…')}. The last three are the cohesive devices the rubric looks for.</p>`,
    cam: { target: [ST.porpara, 1, 0.6], az: -8, el: 30, dist: 54 }, lit: 'goal', look: {}, scene: 'porpara',
    fig: 'Through the town, toward the goal',
  },
  {
    kicker: '5.8 · register', title: 'Register', sub: 'how close you stand to the person you address',
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="es">${s.es}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${es('tú')} or ${es('usted')}. It is also vocabulary (${es('¿Me podría decir…?')} against ${es('¿Me dices…?')}), greetings (${es('Buenos días')} against ${es('¿Qué tal?')}), and how much slang you use.</p>
      <p>Which form to use depends on the place and the relationship: in Spain many students say ${es('tú')} to their teachers; in much of Latin America ${es('usted')} is usual with teachers and older people, and some families use it with grandparents. When you are unsure, ${es('usted')} is the safe choice with an adult you don’t know.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${es('tú')} and ${es('usted')} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: 'Close for a friend, far for an interviewer',
  },
  {
    kicker: '5.9 · self-correction and fluency', title: 'Fixing a slip out loud', sub: 'monitoring, repair, and natural fillers',
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${es('fue')} (red) where ${es('fui')} was needed, hears it, says ${es('perdón')} and repairs it (blue):</p>
      <p>${es(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), 'Listen: a slip and its repair')}
      <p>The repair is worth making when it changes meaning (${es('fue')} means <i>he or she went</i>; ${es('fui')} means <i>I went</i>). A tiny slip that doesn’t, let it go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, a Spanish filler sounds natural where <i>umm</i> does not:</p>
      <p>${M.FILLERS.map(es).join(' · ')}</p>
      <p>The rubric’s lowest fluency level names “frequent repetition, filler words (e.g., umm, uh)”; one ${es('pues')} before a thought is not that.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: 'A slip, noticed and repaired',
  },
  {
    kicker: '5.10 · citing sources aloud', title: 'Citing sources when you speak', sub: 'naming where each idea comes from',
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`)}
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${es('¿Cómo encontraste la información?')} or ${es('¿Qué fuente te ayudó más?')} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for (“relevant details that are drawn from” research).</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${es('una entrevista con un músico de la comunidad, así que es una opinión de primera mano')}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: 'Each source threaded to the speaker',
  },
  {
    kicker: '5.11 · cultural comparison', title: 'Making a cultural comparison', sub: 'two communities, row by row',
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', 'Spain', 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two midday meals, not a meal and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${es('mientras que, en cambio, a diferencia de, al igual que, tanto… como…')}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${es('En España la comida es una pausa compartida, mientras que en mi instituto el almuerzo es un descanso rápido entre clases; esto muestra que…')}</li>
      </ul>
      <p>Compare, don’t rank. ${es('Su costumbre es mejor')} is an opinion; ${es('su costumbre refleja otra forma de valorar el tiempo')} is understanding.</p>`,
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
      <p>Question 3 above asks for the comparison outright; the rubric needs it in at least one answer, so if no question asks, bring it in yourself. Question 4 (${es('¿seguirá…?')}) invites the future; a “what if” invites the conditional.</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: 'A question, then 40 seconds',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  madrid: { text: 'A typical day in Madrid: breakfast, the main meal in mid-afternoon, an afternoon snack, a late dinner. Times vary by family.', facts: () => M.MEALS.es.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: 'A typical day in a US town, for comparison.', facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: 'A story written for Atlas. It never says Lucía is emigrating, or that anyone is sad: it shows both.', facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? 'the inference and its clues' : p.clue > 0.5 && p.back < 0.5 ? 'the line that implies it' : 'nothing yet']]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: 'The conclusion the chart supports: the share falls with age. The report supplies the cause.', facts: () => [['from', `${M.SPORT.rows[0][1]}%`], ['to', `${M.SPORT.rows.at(-1)[1]}%`]] },
  radio: { text: 'The audio report: a reporter and a student from Córdoba, Argentina (written for Atlas).', facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: 'A race guide as five steps, each a command. The red one leaves its reason for you to infer.', facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [['steps out', `${n} of ${M.STEPS.length}`], ['inferred', 'break new shoes in first']]; } },
  levers: { text: 'Triggers. Thrown for certainty, the clause stays indicative; for doubt or denial, it takes the subjunctive.', facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'subjunctive' : 'indicative']]; } },
  clause: { text: 'The clause: the same words each time, only the verb changes mood.', facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.sub]] },
  two: { text: 'Two subjects: one person feels, another acts. Que + subjunctive.', facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: 'One subject: the same person feels and acts. The infinitive.', facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: 'Time, from a little before now to later.', facts: () => [['future', 'plans: will'], ['conditional', 'hypotheses: would']] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? 'A plan, in the future' : 'A hypothesis, in the conditional, above the line because it may not happen'}.`, facts: () => [[q.es, q.en]] }])),
  road: { text: 'Por: the path through, the cause, the exchange, the means.', facts: () => M.PORPARA.filter(r => r[0] === 'por').map(r => [r[1], r[2]]) },
  goal: { text: 'Para: the destination, the purpose, the deadline, the recipient.', facts: () => M.PORPARA.filter(r => r[0] === 'para').map(r => [r[1], r[2]]) },
  pair: { text: 'You and the person you address. The gap is the register: close for tú, farther for usted.', facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: 'A spoken sentence: the slip stays (it was said), and the repair follows it.', facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: 'Your sources: an article, an interview, a chart.', facts: () => [['sources', '3']] },
  speaker: { text: 'You, presenting: each idea arrives with the name of its source.', facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: 'A citation said aloud.', facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `A cultural comparison: ${M.COMPARE.left} against ${M.COMPARE.right}, tied row by row.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: 'The interlocutor (recorded) and you.', facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: 'The four questions, each heard twice, never seen in advance.', facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: 'Forty seconds for each answer: about four sentences.', facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
