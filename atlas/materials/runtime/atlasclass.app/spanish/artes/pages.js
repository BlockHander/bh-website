// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Bécquer's poems, quoted verbatim (source in model.js), all set inside lang="es" so translation
// leaves it alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = 'Listen') => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (lines, who) => `<blockquote lang="es">${lines.join('<br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed();

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Art and creativity', sub: 'what a community makes, and what it says',
    body: `
      <p class="lede">Unit 3 asks how art shapes daily life, how it reflects and challenges a culture’s perspectives, and how it records history.</p>
      <p>The figure pins five places of artistic heritage across the Spanish-speaking world:</p>
      <ul>${M.SITES.map(s => `<li>${es(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>The unit’s contexts are architecture, artistic heritage, beauty and aesthetics, fashion and design, literature, and the visual and performing arts. Its essential questions, in the CED’s Spanish: ${es('¿Qué impacto tienen el arte y la creatividad en la vida diaria?')} and ${es('¿De qué manera el arte desafía y refleja las perspectivas culturales?')}</p>
      <p>This unit matters twice. Its reading skills (data, trends, how a text is built) run through the whole multiple-choice section. And the College Board’s course project for 2026–27 draws on it, with music as the lens: the Project Presentation you give on exam day is built in this chapter.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'alhambra', look: {}, scene: 'map',
    fig: 'Five places of artistic heritage',
  },
  {
    kicker: '3.1 · art as a cultural product', title: 'An instrument as a product', sub: 'the cajón, the peña, and why they matter',
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has, and music the one this year’s project asks about.</p>
      <p>The figure builds one example from Peru:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${es(p.es)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The cajón was developed by Afro-Peruvian musicians on Peru’s coast. In ${M.CAJON.year} Peru’s Instituto Nacional de Cultura declared it ${es('Patrimonio Cultural de la Nación')}. That declaration is evidence of a perspective: a state saying that this music, long associated with one community, belongs to the whole country’s heritage.</p>
      <p>This is the move the presentation rubric rewards. ‘The cajón is a wooden box’ describes a product. ‘Peruvians play it at a peña, where music, food and dance are shared’ adds a practice. ‘It was declared national heritage, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one('El cajón nació en la costa del Perú, y hoy se toca en peñas de todo el país.', 'Listen: one sentence about the cajón')}`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: 'An instrument standing on a perspective',
  },
  {
    kicker: '3.2 · data points', title: 'Reading the data', sub: 'a chart and the report that talks about it',
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="es">${M.SURVEY.title}</th><th>%</th></tr>${M.SURVEY.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; voices from Spain):</p>
      ${say(M.REPORT, 'Listen to the report', 'report')}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${es('¿Qué porcentaje de jóvenes escucha rock?')} (${M.SURVEY.rows[2][1]}%).</li>
        <li><b>A comparison</b>: the report says pop and reggaeton are ${es('casi empatados')}, and the chart shows why: ${M.SURVEY.rows[0][1]}% against ${M.SURVEY.rows[1][1]}%, a gap of ${M.SURVEY.rows[0][1] - M.SURVEY.rows[1][1]} points.</li>
        <li><b>What the numbers don’t say</b>: the chart puts flamenco (red) at ${M.SURVEY.rows[M.CHART_KEY][1]}%; only the voice tells you young people know it through their families. A question that asks about both sources wants both halves.</li>
      </ul>
      <p>Respondents could choose more than one genre, so the bars add to more than 100%: read each as a share of all those asked.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: 'The bar the report talks about',
  },
  {
    kicker: '3.3 · patterns and trends', title: 'Patterns and trends', sub: 'what changes, and when it turns',
    body: `
      <p class="lede">A trend is the direction of many data points together. Trend questions ask which way, when it turned, and by how much.</p>
      <p>The figure shows six years of a city museum’s visitors, in thousands (hypothetical):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>Read it as a story with a turn. Visitors fell from ${T.v[0]} thousand to ${T.v[lo]} thousand in ${T.years[lo]} (red), then rose every year after, passing the ${T.years[0]} level in ${T.years[up]}.</p>
      <p>The Spanish of trends is worth learning as a set:</p>
      <ul>
        <li>${es('aumentar, subir, crecer')} (to rise); ${es('disminuir, bajar, caer')} (to fall); ${es('mantenerse estable')} (to hold steady).</li>
        <li>${es('alcanzar su punto más alto / más bajo')} (to peak / bottom out); ${es('superar')} (to surpass); ${es('recuperarse')} (to recover).</li>
        <li>${es('el doble, la mitad, un tercio')}; ${es('en un 20 %')} (by 20%); ${es('de cada diez, siete')}.</li>
      </ul>
      <p>A typical choice: ${es('El número de visitantes se recuperó y superó el nivel anterior.')} True here. Its traps: ${es('disminuyó de forma constante')} (it fell only once) and ${es('se mantuvo estable')} (it never did).</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: 'A fall, then a recovery',
  },
  {
    kicker: '3.4 · how an article is organized', title: 'How an article is built', sub: 'hook, background, development, voice, conclusion',
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${es('¿Cómo está organizado el artículo?')} or ${es('¿Qué función tiene el tercer párrafo?')}</p>
      <p>An article written for Atlas (the neighborhood and Marta are hypothetical; the muralists are real):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="es">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back in time to Mexican muralism of the 1920s, when Rivera, Orozco and Siqueiros painted public walls so that ‘todo el pueblo pudiera ver su propia historia’. Its function is not to tell you about Rivera; it gives the San Juan mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${es('primero… después… finalmente')}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: 'Each sentence and its job',
  },
  {
    kicker: '3.5 · literary text', title: 'A literary text', sub: 'Bécquer, and the shape of a poem',
    body: `
      <p class="lede">Literary Text is a reading task type: a poem, a story, a scene. The questions ask what it means and how it is built.</p>
      ${verse(M.POEM.lines, M.POEM.who)}
      <p>(“For a look, a world; for a smile, a heaven; for a kiss… I don’t know what I would give you for a kiss!”)</p>
      ${say(M.POEM.lines.map(l => ['A', l]), 'Listen to the poem', 'lecture')}
      <p>The structure is a <b>gradation</b>, drawn in the figure as steps: each line offers more for a greater gift (a look, a world; a smile, a heaven). The first two lines are perfectly parallel (blue). The third starts the same way and then breaks (red): there is no price large enough for a kiss, and the poem says so by abandoning its own pattern.</p>
      <p>Questions on a poem like this:</p>
      <ul>
        <li>${es('¿Qué recurso usa el poeta en los dos primeros versos?')} Parallelism (${es('paralelismo')}).</li>
        <li>${es('¿Qué efecto tiene la ruptura del tercer verso?')} It shows a feeling too big for the pattern.</li>
        <li>Vocabulary of literature: ${es('el verso')} (line), ${es('la estrofa')} (stanza), ${es('el tono')}, ${es('la metáfora')}, ${es('la exclamación')}.</li>
      </ul>`,
    cam: { target: [ST.poem + 1, 2.3, 0], az: -6, el: 8, dist: 30 }, lit: 'climb', look: {}, scene: 'poem',
    fig: 'Each gift larger than the last',
  },
  {
    kicker: '3.6 · promotional material', title: 'A poster', sub: 'headline, details, and the call to act',
    body: `
      <p class="lede">Promotional material is built to make you do something. Its structure is nearly always the same: a headline that catches, details that inform, a call to act.</p>
      <p>A poster written for Atlas (the festival is hypothetical):</p>
      ${passage(M.POSTER.lines)}
      <p>The headline (blue) names the event; lines 3 to 5 are the facts a reader needs (when, where, how much, what for children); line ${M.POSTER.call + 1} (red) is the call to act: ${es(M.POSTER.lines[M.POSTER.call])} Notice the informal ${es('tú')} (${es('¿Tocas…? ¡Inscríbete!')}): the poster speaks to its neighbors as friends.</p>
      <p>Questions about posters go after audience (${es('¿A quién se dirige?')}: musicians and families of the neighborhood), purpose, details, and inference: ${es('hasta completar el aforo')} (until it is full) suggests that arriving early is wise.</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: 'What the poster asks you to do',
  },
  {
    kicker: '3.7 · relative pronouns', title: 'Joining ideas with que', sub: 'relative pronouns as cohesion',
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${es(M.REL.a)} ${es(M.REL.b)} In the figure the repeated ${es('Frida Kahlo')} (red) gives way to ${es('que')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${es(M.REL.joined.join(' '))}</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="es">${r}</td><td>${e}</td><td lang="es">${x}</td></tr>`).join('')}</table>
      <ul>
        <li>${es('Que')} covers most cases, people and things alike. After a preposition, people take ${es('quien')}: ${es('la artista de quien te hablé')}.</li>
        <li>${es('Lo que')} refers to an idea, not a noun: ${es('Lo que me sorprendió fue el color.')}</li>
        <li>${es('Cuyo')} agrees with what is owned, not with the owner: ${es('un pintor cuyas obras')}.</li>
      </ul>
      <p>The rubric’s organization row names relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 50 }, lit: 'joined', look: {}, scene: 'rel',
    fig: 'Two sentences become one',
  },
  {
    kicker: '3.8 · transitions', title: 'Transitions', sub: 'words that tell the listener where you are going',
    body: `
      <p class="lede">Transitions are signposts: each tells the listener how the next idea relates to the last. The board groups them by job, a row at a time.</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="es">${t.es.join(', ')}</td></tr>`).join('')}</table>
      <p>Two cautions:</p>
      <ul>
        <li>${es('Aunque')} joins clauses inside a sentence (${es('Aunque es caro, vale la pena.')}); ${es('sin embargo')} starts a new one after a period or semicolon.</li>
        <li>${es('Ya que')} gives a reason before or after; ${es('por eso')} gives a result after.</li>
      </ul>
      <p>For a presentation, add the transitions that structure a talk: ${es('En primer lugar…')}, ${es('Otro factor importante es…')}, ${es('Por último…')}, ${es('Para concluir…')}. Spoken, they do what paragraphs do on paper.</p>
      ${one('En primer lugar, la música refleja la historia de la comunidad. Además, une a varias generaciones. Sin embargo, hoy compite con otros géneros.', 'Listen: transitions in a talk')}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: 'Transitions, a job at a time',
  },
  {
    kicker: '3.9 · comparisons', title: 'Comparing', sub: 'más, menos and tan … como',
    body: `
      <p class="lede">Comparison is the grammar of describing art: this building, that style, then and now.</p>
      <p>In the figure the cathedral (blue) changes height beside the museum, and the red line marks the museum’s height:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="es">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Inequality: ${es('más / menos + adjective + que')}. Equality: ${es('tan + adjective + como')}; with nouns, ${es('tanto, tanta, tantos, tantas + noun + como')} (${es('tantos cuadros como')}).</li>
        <li>The superlative: ${es('el / la / los / las + más + adjective + de')}: ${es('la obra más famosa del museo')}.</li>
        <li>Four irregular forms: ${M.IRREG.map(([a, b, c]) => `${es(a)} → ${es(b)}, ${es(c)}`).join('; ')}. (${es('Mayor')} and ${es('menor')} are for age; for size, ${es('más grande')}.)</li>
        <li>With numbers, ${es('más de')}: ${es('más de cien cuadros')}.</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: 'Taller, as tall, less tall',
  },
  {
    kicker: '3.10 · register', title: 'Register', sub: 'a friend, or a panel of judges',
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="es">${r.es}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.es, `Listen: to ${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the vocabulary all move together. To a group in Latin America, ${es('ustedes')} serves for friends and strangers alike; in Spain, friends are ${es('vosotros')} (${es('¿Venís a mi presentación?')}).</p>
      <p>Your Project Presentation is a formal talk to an audience: open with ${es('Buenos días')} or ${es('Hoy les voy a presentar…')}, not ${es('¡Hola, chicos!')}. Avoid slang and fillers (${es('o sea, tipo, ¿sabes?')}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: 'The gap is the register',
  },
  {
    kicker: '3.11 · research strategies', title: 'Researching the project', sub: 'from sources to factors',
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project gives you a packet of 6–8 sources in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${es(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="es">${s}</td><td lang="es">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Latin America’, but the Afro-Peruvian coast, or Andalusian flamenco.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in Spanish and note them</b> (${es('Según un artículo de…')}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not from general knowledge.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit by April 30, is the only thing you may look at while you present.</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 22, dist: 42 }, lit: 'sources', look: {}, scene: 'research',
    fig: 'Each source tied to a factor',
  },
  {
    kicker: '3.12 · the Project Presentation', title: 'The Project Presentation', sub: `${M.PRES.prep} minutes to prepare, ${M.PRES.talk} to speak`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="es">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${es('el patrimonio')}, ${es('la tradición oral')}, ${es('se me pone la piel de gallina')}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one('Buenos días. Hoy les voy a presentar cómo la música afroperuana expresa la identidad de una comunidad de la costa del Perú. Voy a hablar de tres factores: los instrumentos, las letras y las fiestas.', 'Listen: an opening')}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: 'Five parts, in the order spoken',
  },
  {
    kicker: '3.13 · rate and intonation', title: 'Pace and intonation', sub: 'how a statement becomes a question',
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>In Spanish a yes/no question can have exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${es(M.TONE.forms[0])} falls at the end; ${es(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? 'Listen: the question' : 'Listen: the statement')).join(' ')}
      <ul>
        <li>Questions with a question word (${es('¿Dónde…? ¿Por qué…?')}) usually fall, like statements.</li>
        <li>In a list, the voice rises on each item and falls on the last: ${es('los instrumentos, las letras y las fiestas')}.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Linking</b>: Spanish runs words together (${es('vienes‿al‿concierto')}). Practice your opening and transitions aloud until they flow.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: 'The pitch, syllable by syllable',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: 'The Spanish-speaking world on both sides of the Atlantic.', facts: () => [['sites pinned', `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `The ${p.name.toLowerCase()} (${p.es}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one genre could be chosen, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: 'Flamenco: the lowest bar but one, which the report explains by family memory.', facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: 'The audio source: a reporter and a young listener, written for Atlas.', facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: 'The year the trend breaks: the low point, after which every year rises.', facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ['back above ' + T.years[0], String(T.years[up])]] },
  article: { text: 'An article written for Atlas, sentence by sentence: what each one does.', facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: 'Bécquer, Rima XXIII: four lines, a gradation and a break.', facts: () => [['lines', `${M.POEM.lines.length}`], ['device', 'paralelismo, gradación']] },
  climb: { text: 'The gradation: each line offers more. The third and fourth (red) break the pattern: no price is enough.', facts: s => [['lines shown', `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.lines.length}`]] },
  poster: { text: 'A poster written for Atlas: headline, details, call to act.', facts: () => [['call to act', M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: 'One sentence with a relative clause: que replaces the repeated subject.', facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: 'The second sentence. Its subject repeats the first sentence’s, so it can become a relative clause.', facts: () => [['', M.REL.b]] },
  transitions: { text: 'Transitions grouped by job.', facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.es.join(', ')]]; } },
  towers: { text: 'A hypothetical museum (left) and cathedral (right).', facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: 'The museum’s height, carried across: above it, más alto; level, tan alto como; below, menos alto.', facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: 'Register as distance: tú for a friend, ustedes (or usted) for a panel.', facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.es]]; } },
  sources: { text: `Research for a practice topic: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `The presentation in five parts: ${M.PRES.talk} minutes, at least ${M.PRES.factors} factors.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: 'The same words as a statement and a question: only the pitch of the last syllable differs.', facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
