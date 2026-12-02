// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = 'Listen') => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Contemporary life', sub: 'daily life, and comparing it across communities',
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${it(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${M.MEALS.it.it} (red) and ${it(M.MEALS.us.it)} (blue). The meals land at different hours. In Italy ${it('il pranzo')} comes at about ${M.clock(M.MEALS.it.meals[1][1])} and ${it('la cena')} around ${M.clock(M.MEALS.it.meals[3][1])}, with a ${it('merenda')} (an afternoon snack, a fixture of children’s days) between; in many US towns lunch is at noon and dinner by ${M.clock(M.MEALS.us.meals[2][1])}. These are typical times, not rules: dinner tends to be later in the South than in the North, and families differ.</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a meal shared at the table says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'italy', look: {}, scene: 'day',
    fig: 'One day, two communities',
  },
  {
    kicker: '5.1 · inferring implied meaning', title: 'Reading between the lines', sub: 'a literary text: what it shows but never says',
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), 'Listen to the story', 'lecture')}
      <p>It is told in the ${it('passato remoto')} (${it('lasciò, guardò, parlò, disse')}), the usual tense of written stories; recognize it as a past event, as you would the passato prossimo.</p>
      <p>The story never says that Giulia is emigrating, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>sentence ${r.line + 1}: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>Inference questions look like ${it('Che cosa si può dedurre da…?')}, ${it('Che cosa suggerisce la frase…?')} or ${it('Perché nessuno parlò in macchina?')} The right answer is never stated in the text, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${it('Solo andata')} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: 'What the story implies',
  },
  {
    kicker: '5.2 · drawing conclusions', title: 'Drawing conclusions from two sources', sub: 'a chart, a report, and what follows from both',
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${M.SPORT.place}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="it">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : '%'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas):</p>
      ${say(M.REPORT, 'Listen to the report', 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]}% to ${M.SPORT.rows.at(-1)[1]}%. The report gives a cause: university and a weekend job (${it('non ce la facevo più con gli orari')}, I couldn’t manage the schedule any more). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose late-evening teams.</p>
      <p>A logical conclusion stays inside the evidence. ${it('I giovani bolognesi odiano lo sport')} goes far beyond it; ${it('gli orari di studio e di lavoro influiscono sull’abbandono dello sport')} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: 'The trend through the bars',
  },
  {
    kicker: '5.3 · instructional guidance', title: 'Instructional guidance', sub: 'a set of instructions, heard: what to do, and why',
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. Questions ask what to do, in what order, and the reason behind a step.</p>
      <p>A race organizer’s message (written for Atlas):</p>
      ${say(M.STEPS.map(st => ['A', st.it]), 'Listen to the guide', 'announcement')}
      ${rows(M.STEPS, st => `<tr><td lang="it">${st.it}</td><td>${st.en}</td></tr>`)}
      <p>The steps are <b>commands</b> (${it('iscriviti, ritira, bevi, fermati, avvisa')}); the negative tu command is ${it('non')} + the infinitive (${it('non mettere')}). Listen for the words that order them: ${it('prima, entro, poi, infine, se…')}.</p>
      <p>The red step needs an inference. ${it(M.STEPS[M.STEP_INFER].it)} gives no reason; you supply it: new shoes can cause blisters, so wear shoes you have already broken in. A question like ${it('Perché si consiglia di non mettere scarpe nuove?')} expects exactly that step from the instruction to its purpose.</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: 'Five steps, one to read between',
  },
  {
    kicker: '5.4 · the subjunctive after opinion and doubt', title: 'Opinion, doubt and certainty', sub: 'the trigger chooses the mood',
    body: `
      <p class="lede">The same clause changes mood with the verb in front of it. In Italian, certainty keeps the indicative, and opinion and doubt both take the subjunctive (${it('il congiuntivo')}).</p>
      <p>Each lever in the figure is a trigger; as it is thrown, the clause’s verb flips:</p>
      ${rows(M.DOUBT, d => `<tr><td lang="it">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} the diet is healthy</td><td>${d.mood === 'subj' ? 'congiuntivo' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Congiuntivo</b>: ${M.MORE_DOUBT.subj.map(it).join(', ')}.</li>
        <li><b>Indicative</b>: ${M.MORE_DOUBT.ind.map(it).join(', ')}.</li>
      </ul>
      <p>The surprise for English and Spanish speakers is ${it('credo che')} and ${it('penso che')}: an opinion is not presented as fact, so standard Italian puts it in the subjunctive: ${it('Credo che sia vero')}. You will hear the indicative in casual speech, but on the exam the congiuntivo shows control. ${it('Secondo me')} avoids the question altogether: ${it('Secondo me la dieta è sana')}.</p>
      <p>Opinion tasks need this constantly: ${it('Non penso che il telefono sia il problema; credo che il problema sia…')}</p>`,
    cam: { target: [ST.doubt, 0.8, 0], az: 0, el: 40, dist: 34 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: 'A lever flips the clause',
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: 'Feelings about others', sub: 'che + subjunctive, or di + infinitive',
    body: `
      <p class="lede">When you react to what someone else does, the clause takes the subjunctive. When you react to what you yourself do, use ${it('di')} + the infinitive.</p>
      <ul>
        <li>${it(M.EMOTION.two.words.join(' ') + '.')} (${M.EMOTION.two.en}) Two subjects, ${it('io')} feels and ${it('tu')} comes: ${it('che')} + congiuntivo (red).</li>
        <li>${it(M.EMOTION.one.words.join(' ') + '.')} (${M.EMOTION.one.en}) One subject: ${it('di')} + infinitive (blue).</li>
      </ul>
      <p>Triggers of emotion and judgment:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="it">${a}…</td><td>${b}…</td></tr>`)}
      <p>Present subjunctive forms swap the vowel: <i>-are</i> verbs take <i>i</i> (${it('parlare → parli')}), <i>-ere/-ire</i> verbs take <i>a</i> (${it('prendere → prenda; dormire → dorma')}), built on the io form (${it('venire → vengo → venga; fare → faccio → faccia')}). The three singular forms are the same, which is why ${it('che tu venga')} keeps its ${it('tu')}.</p>
      <p>In the Project Q&A, reacting with ${it('Mi ha sorpreso che…')} or ${it('È un peccato che…')} shows the variety of structures the language-control row rewards.</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: 'Two subjects or one',
  },
  {
    kicker: '5.6 · future and conditional', title: 'Plans and hypotheses', sub: 'what will happen, and what would',
    body: `
      <p class="lede">The future places a plan on the time line; the conditional floats a possibility above it.</p>
      <p>In the figure, two plans land on the strip (blue) and a hypothesis hovers over it (red):</p>
      ${rows(M.PLANS, q => `<tr><td lang="it">${q.it}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>Both are built on the infinitive (-are verbs change their <i>a</i> to <i>e</i>: ${it('parlare → parler-')}), with one set of endings each:</p>
      ${rows([['', 'futuro', 'condizionale'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="it">${c}</td>`).join('')}</tr>`)}
      <p>A few verbs shorten the stem in both: ${M.STEMS.map(([a, b]) => it(`${a} → ${b}`)).join(', ')} (${it('avrò, avrei')}). Spelling keeps the sound: ${it('cercare → cercherò')}, ${it('mangiare → mangerò')}.</p>
      <p>Two Italian habits: everyday speech often uses the present for the near future (${it('Domani parto')}), and the conditional softens a request (${it('Vorrei un caffè')}, ${it('Potrebbe ripetere?')}). For a hypothesis, ${it('se')} + congiuntivo imperfetto, then the conditional: ${it(M.PLANS[2].it)}</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: 'Plans on the line, a wish above it',
  },
  {
    kicker: '5.7 · prepositions', title: 'Prepositions of place', sub: 'a, in, da, per, and the article that joins them',
    body: `
      <p class="lede">Italian’s small words of place go by what follows them, not by meaning alone: ${it('a Roma')} but ${it('in Italia')}.</p>
      <p>In the figure a traveler leaves ${it('da Milano')}, passes ${it('per Firenze')} (blue, the path) and arrives ${it('a Napoli')} (red, the destination):</p>
      ${rows(M.PREP, ([w, use, a, b]) => `<tr><td lang="it">${w}</td><td>${use}</td><td lang="it">${a}</td><td>${b}</td></tr>`)}
      <p>Before a definite article, five prepositions fuse with it into one word (${it('le preposizioni articolate')}):</p>
      ${rows([['', ...M.ART], ...M.ARTIC], r => `<tr>${r.map(c => `<td lang="it">${c}</td>`).join('')}</tr>`)}
      <p>So ${it('vado al cinema')}, ${it('torno dall’ufficio')}, ${it('il libro della professoressa')}, ${it('nel 2027')}. A region or country with an adjective or a qualifier takes the article too: ${it('in Italia')} but ${it('nell’Italia del Sud')}.</p>
      <p>Fixed expressions worth learning whole: ${it('a casa')}, ${it('in centro')}, ${it('da solo')}, ${it('per esempio')}, ${it('di solito')}.</p>`,
    cam: { target: [ST.porpara, 1, 0.6], az: -8, el: 30, dist: 54 }, lit: 'goal', look: {}, scene: 'porpara',
    fig: 'From, through, to',
  },
  {
    kicker: '5.8 · register', title: 'Register', sub: 'how close you stand to the person you address',
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="it">${s.it}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${it('tu')} or ${it('Lei')}. It is also vocabulary (${it('Mi potrebbe dire…?')} against ${it('Mi dici…?')}), greetings (${it('Buongiorno')} and ${it('ArrivederLa')} against ${it('Ciao')}), titles (${it('professore, dottoressa, avvocato')}) and how much slang you use.</p>
      <p>In Italian schools students use ${it('Lei')} with their teachers, and teachers usually use ${it('tu')} with students; at university both sides use ${it('Lei')}. When you are unsure with an adult you don’t know, ${it('Lei')} is the safe choice.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${it('tu')} and ${it('Lei')} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: 'Close for a friend, far for an interviewer',
  },
  {
    kicker: '5.9 · self-correction and fluency', title: 'Fixing a slip out loud', sub: 'monitoring, repair, and natural fillers',
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${it('ho andato')} (red), hears it, says ${it('scusa')} and repairs it with the right helper (blue): ${it('andare')} is a verb of motion, so it takes ${it('essere')}.</p>
      <p>${it(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), 'Listen: a slip and its repair')}
      <p>The repair is worth making when it is an error a listener notices, like the wrong helper or a wrong person. A tiny slip that changes nothing, let it go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, an Italian filler sounds natural where <i>umm</i> does not:</p>
      <p>${M.FILLERS.map(it).join(' · ')}</p>
      <p>The rubric’s lowest fluency level names frequent repetition and filler words like <i>umm</i>; one ${it('allora')} before a thought is not that.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: 'A slip, noticed and repaired',
  },
  {
    kicker: '5.10 · citing sources aloud', title: 'Citing sources when you speak', sub: 'naming where each idea comes from',
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`)}
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${it('Come hai trovato le informazioni?')} or ${it('Quale fonte ti è stata più utile?')} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for: details drawn from what you found.</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${it('un’intervista a un musicista della comunità, quindi un’opinione di prima mano')}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: 'Each source threaded to the speaker',
  },
  {
    kicker: '5.11 · cultural comparison', title: 'Making a cultural comparison', sub: 'two communities, row by row',
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', 'Italy', 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two lunches, not a lunch and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${it('mentre, invece, a differenza di, come, sia… sia…')}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${it('In Italia molti ragazzi pranzano a casa con la famiglia, mentre nella mia scuola il pranzo è una pausa veloce tra una lezione e l’altra; questo mostra che…')}</li>
      </ul>
      <p>School days differ across Italy too: some schools run full days with a ${it('mensa')} (a school canteen), especially in primary school. Compare, don’t rank: ${it('la loro abitudine è migliore')} is an opinion; ${it('la loro abitudine riflette un altro modo di dare valore al tempo')} is understanding.</p>`,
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
      <p>Question 3 above asks for the comparison outright; the rubric needs it in at least one answer, so if no question asks, bring it in yourself. Question 4 (${it('sarà ancora…?')}) invites the future; a “what if” invites the conditional; ${it('Penso che…')} invites the congiuntivo.</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: 'A question, then 40 seconds',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  italy: { text: 'A typical day in Italy: breakfast, lunch around one, an afternoon snack, dinner around half past eight. Times vary by family and region.', facts: () => M.MEALS.it.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: 'A typical day in a US town, for comparison.', facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: 'A story written for Atlas. It never says Giulia is emigrating, or that anyone is sad: it shows both.', facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? 'the inference and its clues' : p.clue > 0.5 && p.back < 0.5 ? 'the line that implies it' : 'nothing yet']]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: 'The conclusion the chart supports: the share falls with age. The report supplies the cause.', facts: () => [['from', `${M.SPORT.rows[0][1]}%`], ['to', `${M.SPORT.rows.at(-1)[1]}%`]] },
  radio: { text: 'The audio report: a reporter and a student from Bologna (written for Atlas).', facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: 'A race guide as five steps, each a command. The red one leaves its reason for you to infer.', facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [['steps out', `${n} of ${M.STEPS.length}`], ['inferred', 'break new shoes in first']]; } },
  levers: { text: 'Triggers. Thrown for certainty, the clause stays indicative; for an opinion or a doubt, it takes the congiuntivo.', facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'congiuntivo' : 'indicative']]; } },
  clause: { text: 'The clause: the same words each time, only the verb changes mood.', facts: () => [['indicative', M.CLAUSE.ind], ['congiuntivo', M.CLAUSE.sub]] },
  two: { text: 'Two subjects: one person feels, another acts. Che + congiuntivo.', facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: 'One subject: the same person feels and acts. Di + infinitive.', facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: 'Time, from a little before now to later.', facts: () => [['futuro', 'plans: will'], ['condizionale', 'hypotheses: would']] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? 'A plan, in the future' : 'A hypothesis, in the conditional, above the line because it may not happen'}.`, facts: () => [[q.it, q.en]] }])),
  road: { text: 'The way there: da (from) where the journey starts, per (through) the city it passes.', facts: () => M.PREP.filter(r => r[0] === 'da' || r[0] === 'per').map(r => [r[1], r[2]]) },
  goal: { text: 'The destination: a before a city, in before a country or region.', facts: () => M.PREP.filter(r => r[0] === 'a' || r[0] === 'in').map(r => [r[1], r[2]]) },
  pair: { text: 'You and the person you address. The gap is the register: close for tu, farther for Lei.', facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: 'A spoken sentence: the slip stays (it was said), and the repair follows it.', facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: 'Your sources: an article, an interview, a chart.', facts: () => [['sources', '3']] },
  speaker: { text: 'You, presenting: each idea arrives with the name of its source.', facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: 'A citation said aloud.', facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `A cultural comparison: ${M.COMPARE.left} against ${M.COMPARE.right}, tied row by row.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: 'The interlocutor (recorded) and you.', facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: 'The four questions, each heard twice, never seen in advance.', facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: 'Forty seconds for each answer: about four sentences.', facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
