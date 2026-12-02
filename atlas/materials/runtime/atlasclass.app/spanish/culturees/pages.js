// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish is set inside lang="es" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Bécquer's (public domain; source in model.js); every other Spanish
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const one = (t, label = 'Listen', lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="es">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Language and culture', sub: 'how a language carries the people who speak it',
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${es('¿Cómo se influyen la lengua y la cultura entre sí?')}</p>
      <p>Start with one word: <i>you</i>. Spanish has several, and which one a speaker uses says where they are from and how close they feel to you. The figure maps two of them:</p>
      <ul>
        <li><b>${es('Vos')}</b> (red) is the everyday informal <i>you</i> in Argentina, Uruguay, Paraguay and most of Central America, and is heard beside ${es('tú')} in parts of Colombia, Chile, Bolivia, Ecuador and Venezuela (the small red tiles: by region or by register, not everywhere), and in pockets elsewhere, such as Chiapas in Mexico.</li>
        <li><b>${es('Vosotros')}</b> (blue) is the informal plural <i>you</i> of Spain. In the Americas, ${es('ustedes')} serves for every group, friends or strangers.</li>
      </ul>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write Spanish’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'general', look: {}, scene: 'map',
    fig: 'Where vos and vosotros are said',
  },
  {
    kicker: '2.1 · tú and usted', title: 'Register as distance', sub: 'the same question to three listeners',
    body: `
      <p class="lede">Register is how formal you are with someone, and in Spanish it is built into the verb. The figure draws it as distance.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="es">${x.form}</td><td lang="es">${x.es}</td></tr>`).join('')}</table>
      <p>Same question, three distances. To a friend the gap is small: ${es('tú')}, ${es('vienes')}. To an older neighbor it widens: ${es('usted')}, which takes the third-person verb (${es('viene')}). For the principal it widens again, with a title (${es('señora directora')}) on top of ${es('usted')}.</p>
      <p>Register is also evidence when you read. A text that addresses its reader as ${es('tú')} (${es('¿Vienes a estudiar…?')}) is aimed at young people or peers; one that uses ${es('usted')} (${es('Estimado cliente, le informamos…')}) is formal, often a business or an institution. Questions on the intended audience (${es('¿A quién va dirigido el texto?')}) are often answered by the form of <i>you</i>.</p>
      <p>And it varies by place. In parts of Colombia and Costa Rica many families use ${es('usted')} with one another, as a sign of affection rather than distance. The rule is not “usted is cold”; it is “listen first, then match.”</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: 'The gap is the register',
  },
  {
    kicker: '2.2 · vos and vosotros', title: 'Five ways to say you', sub: 'tú, vos, usted, vosotros, ustedes',
    body: `
      <p class="lede">You will hear all five on the exam, whose sources come from across the Spanish-speaking world. You need to recognize them all, and to use one system consistently yourself.</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="es">${v}</th>`).join('')}<th>used</th></tr>${M.YOU.map((y, r) => `<tr><td lang="es">${y}</td>${M.FORMS[r].map(f => `<td lang="es">${f}</td>`).join('')}<td>${M.WHERE[r]}</td></tr>`).join('')}</table>
      <ul>
        <li>The ${es('vos')} forms of the present are stressed on the ending: ${es('hablás')}, ${es('comés')}, ${es('vivís')}; and ${es('vos sos')} for <i>you are</i>.</li>
        <li>${es('Usted')} and ${es('ustedes')} take the third-person forms, because historically they were titles: ${es('vuestra merced')}, <i>your grace</i>.</li>
        <li>The ${es('vosotros')} row (blue in the figure) is Spain only: ${es('¿Vosotros sois de Madrid?')}</li>
      </ul>
      <p>For your own speaking and writing, any variety is correct; mixing them in one sentence is not. Pick ${es('tú')} (or ${es('vos')}) for friends and ${es('usted')} for the formal, and keep the verbs and pronouns that go with your choice (${es('te')} with ${es('tú')}, ${es('le/lo/la')} with ${es('usted')}).</p>
      ${one('¿Vos sos de Buenos Aires? ¡Qué bueno! ¿Y qué querés hacer este fin de semana?', 'Listen: vos, from Argentina', 'es-AR')}`,
    cam: { target: [ST.vos, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'you', look: {}, scene: 'vos',
    fig: 'Five forms, a row at a time',
  },
  {
    kicker: '2.3 · the intended audience', title: 'Who is it for?', sub: 'an article and a chart',
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="es">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${es('¿Vienes a estudiar a Medellín?')} It speaks to a student arriving from elsewhere, as ${es('tú')}, and gives advice (${es('Nuestro consejo…')}). Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Almost everyone (${M.CHART.rows[0][1]}%) uses ${es('usted')} with strangers, but ${M.CHART.rows[3][1]}% also use it with their parents: the article’s ${es('usted')} of affection, measured.</p>`,
    cam: { target: [ST.article + 3.5, 2.2, 0], az: -6, el: 12, dist: 60 }, lit: 'article', look: {}, scene: 'article',
    fig: 'The line that names its reader',
  },
  {
    kicker: '2.4 · point of view and attitude', title: 'Two points of view', sub: 'an audio report',
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: 'Listen to the report', kind: 'report' })}
      <p>A radio report written for Atlas, voiced from Spain: should Spanish say ${es('correo electrónico')} or ${es('email')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${es(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${es('No me preocupa nada')} and ${es('más vivo que nunca')}; the writer says ${es('A mí sí me preocupa')} and ${es('Es pura pereza')}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${es('lo importante es que todos nos entiendan')}).</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${es('optimista, preocupado, crítico, entusiasta, indiferente, nostálgico, irónico, objetivo')}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: 'Two views, one tie',
  },
  {
    kicker: '2.5 · tone in a literary text', title: 'Tone in a poem', sub: 'Bécquer, Rima LIII',
    body: `
      <p class="lede">Literary Text is a reading task type: a poem, a story, a scene. Tone questions ask what the voice feels, and the evidence is in the form as much as the words.</p>
      ${verse(M.POEM.lines)}
      <p>Gustavo Adolfo Bécquer (1836–1870) wrote the most quoted love poems in Spanish; the Rimas came out the year after his death. Line by line: the dark swallows will come back to hang their nests on your balcony (blue in the figure), but the ones that stopped to watch your beauty and my happiness, the ones that learned our names, ${es('ésas… ¡no volverán!')} (red).</p>
      <p>The tone is nostalgic and resigned, and the structure makes it. Each stanza promises a return (${es('volverán')}) and the next takes it away (${es('no volverán')}). The ellipses (${es('Ésas…')}) are a pause before the blow. Note the old spelling: Bécquer’s editions wrote the preposition ${es('a')} with an accent, ${es('á')}; today it has none.</p>`,
    cam: { target: [ST.poem, 3.2, 0], az: -6, el: 8, dist: 32 }, lit: 'poem', look: {}, scene: 'poem',
    fig: 'What returns, and what will not',
  },
  {
    kicker: '2.6 · preterite and imperfect', title: 'Telling a story', sub: 'the scene in the imperfect, the events in the preterite',
    body: `
      <p class="lede">Every story in Spanish uses two past tenses at once. The imperfect paints the scene; the preterite moves the plot.</p>
      ${passage(M.STORY.map(x => x.es))}
      ${one(M.STORY.map(x => x.es).join(' '), 'Listen to the story')}
      <p>On the figure’s time line, the imperfects are spans (blue): ${M.STORY.filter(x => x.span).map(x => es(x.verb)).join(', ')} were going on, with no start or end in view. The preterites are posts (red): ${M.STORY.filter(x => x.at !== undefined).map(x => es(x.verb)).join(', ')} happened, one after another, inside the scene.</p>
      <ul>
        <li><b>Imperfect</b>: background, description, time and weather (${es('era, hacía frío')}), what was in progress (${es('preparaba')}), what used to happen.</li>
        <li><b>Preterite</b>: completed events in sequence, especially after ${es('de repente')}.</li>
      </ul>
      <p>The last line has both: ${es('entró mi prima, que llegaba de Madrid')}. She came in (an event); she was on her way from Madrid (the background to it). Reading, the switch tells you when the action starts; writing, getting it right shows the variety of structures the language-control row rewards.</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: 'Spans and posts',
  },
  {
    kicker: '2.7 · the two past tenses', title: 'Forming the past', sub: 'celebrar, in the preterite and the imperfect',
    body: `
      <p class="lede">The board conjugates one regular verb in both past tenses, a person at a time.</p>
      <table class="data"><tr><th></th><th lang="es">pretérito</th><th lang="es">imperfecto</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="es">${p}</td><td lang="es">${M.PRET[i]}</td><td lang="es">${M.IMPF[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>The preterite carries written accents in ${es('yo')} and ${es('él')}: ${es('celebré, celebró')}. Without them, ${es('celebro')} is the present.</li>
        <li>The ${es('nosotros')} preterite is the same as the present (${es('celebramos')}); context decides.</li>
        <li>For ${es('-er')} and ${es('-ir')} verbs the imperfect ends in ${es('-ía')}: ${es('comía, vivíamos')}. Only three verbs are irregular in the imperfect: ${es('ser (era), ir (iba), ver (veía)')}.</li>
      </ul>
      <p>Words that signal each tense:</p>
      <table class="data"><tr><td>preterite</td><td lang="es">${M.CUES.preterite.join(', ')}</td></tr><tr><td>imperfect</td><td lang="es">${M.CUES.imperfect.join(', ')}</td></tr></table>
      <p>Signals help, but meaning decides: ${es('Cada año celebrábamos la Nochebuena en casa de los abuelos, pero ese año la celebramos en Madrid.')}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'pastboard', look: {}, scene: 'past',
    fig: 'Celebré, celebraba',
  },
  {
    kicker: '2.8 · idiomatic expressions', title: 'Idioms', sub: 'expressions that mean more than their words',
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="es">${d.es.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${es('Me tomó el pelo')}: he took my hair?), look for the figurative one.</p>
      <p>Some expressions change with the country. One exclamation, <i>how cool!</i>, five ways:</p>
      <table class="data">${M.COOL.map(([e, w]) => `<tr><td lang="es">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${es('¡Qué guay!')} is fine in a conversation and out of place in an argumentative essay, where ${es('sin lugar a dudas')} or ${es('cabe destacar que')} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: 'Five idioms, one at a time',
  },
  {
    kicker: '2.9 · regional vocabulary', title: 'One thing, three words', sub: 'Spanish in the world',
    body: `
      <p class="lede">Spanish is one language with regional vocabularies. Exam sources come from many countries, so the same thing may have different names in two sources of one set.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="es">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>Two cautions. A word can mean different things in different places: ${es('camión')} is a truck everywhere, and in Mexico also a city bus. And regional words are not mistakes: the CED asks you to understand ‘a variety of speakers of the target language’, not one standard.</p>
      <p>For your own writing, choose one variety and stay in it, and when you don’t know a regional word, describe it (circumlocution, Chapter 1).</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: 'A row at a time',
  },
  {
    kicker: '2.10 · written conventions', title: 'Writing it right', sub: 'question marks, accents, small letters',
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${es(M.MARKS.wrong.join(' '))} → ${es(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${es(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>¿ and ¡</b> open every question and exclamation, where it begins, even mid-sentence: ${es('Si llueve, ¿vamos al cine?')}</li>
        <li><b>Question words take an accent</b> when they ask, directly or indirectly: ${es('¿Qué?')}, ${es('No sé dónde está')}; not when they don’t: ${es('El libro que leí')}.</li>
        <li><b>Small letters</b> for days, months, languages and nationalities: ${es('el lunes, en mayo, el español, los mexicanos')}. Countries and cities stay capitalized: ${es('México')}.</li>
        <li><b>Accents that tell words apart</b>: ${es('tú/tu, él/el, sí/si, más/mas')}.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for ¿, ¡ and accents takes a minute.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: 'One mark at a time',
  },
  {
    kicker: '2.11 · organization', title: 'An essay, organized', sub: 'paragraphs and the words that join them',
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="es">${e.es}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="es">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${es('además')} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: 'Five paragraphs, dealt out',
  },
  {
    kicker: '2.12 · integrating sources', title: 'Weaving in sources', sub: 'each source tied to a claim',
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td>${x.name} (${x.kind})</td><td lang="es">${x.claim}</td><td lang="es">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or author, as the prompt allows.</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${es('Esto demuestra que…')}, ${es('Por lo tanto,…')}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${es('Aunque la Fuente 2 afirma que…, …')}).</li>
      </ul>
      <p>The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 2, 1.6, 0], az: -4, el: 14, dist: 50 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: 'Sources tied to claims',
  },
  {
    kicker: '2.13 · comparing celebrations', title: 'A cultural comparison', sub: 'customs and celebrations',
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row:</p>
      <table class="data"><tr><th></th><th lang="es">${M.COMPARE.left}</th><th lang="es">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="es">${r.l}</td><td lang="es">${r.r}</td></tr>`).join('')}</table>
      <p>A comparison earns credit when it goes past the list to a perspective. Both traditions give children gifts from visitors who come in the night; in Spain the gifts arrive on Epiphany, so the season of celebration runs on to January 6. A comparison sentence: ${es('En España, los niños reciben los regalos el 6 de enero, mientras que en Estados Unidos los abren el 25 de diciembre; en los dos países, sin embargo, la noche anterior es la más esperada.')}</p>
      <p>Useful structures: ${es('mientras que, en cambio, al igual que, a diferencia de, tanto … como, más … que')}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 54 }, lit: 'compare', look: {}, scene: 'compare',
    fig: 'Two celebrations, tied row by row',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: 'The Atlantic world. Spanish says “you” differently on each side of it, and within each country.', facts: () => [['forms of “you”', `${M.YOU.length}`]] },
  general: { text: 'Voseo is general: vos is the everyday informal “you”, in speech and often in writing.', facts: () => [['countries', M.VOSEO.general.join(', ')]] },
  partial: { text: 'Voseo in some regions or registers only, beside tú (drawn as smaller tiles: not the whole country).', facts: () => [['countries', M.VOSEO.partial.join(', ')]] },
  spain: { text: 'Vosotros: the informal plural “you” of Spain. Latin America uses ustedes for every group.', facts: () => [['example', '¿Vosotros sois de Madrid?']] },
  pair: { text: 'A speaker and a listener: the distance between them is the register, set by who the listener is.', facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  you: { text: 'The five forms of “you” in the present tense of hablar, comer and ser.', facts: s => { const k = M.turn(s, 'vos', M.YOU.length).k; return [[M.YOU[k], M.FORMS[k].join(', ')], ['used', M.WHERE[k]]]; } },
  article: { text: 'An article written for Atlas, for students arriving in Medellín: its first line names its reader.', facts: () => [['audience', 'students coming to study, addressed as tú']] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: 'Two points of view from an audio report written for Atlas, and the one point they share (the red tie).', facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ['they agree', M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}: the first two stanzas. Blue: what will return; red: what will not.`, facts: () => [['tone', 'nostalgic, resigned'], ['published', `${M.POEM.year}`]] },
  timeline: { text: 'One evening on a time line, from Nochebuena’s first moment to its last.', facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: 'The scene, in the imperfect: what was going on, with no start or end in view.', facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.es]) },
  events: { text: 'The events, in the preterite: completed, in order.', facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.es]) },
  pastboard: { text: 'Celebrar in the preterite and the imperfect.', facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PRET[k]} · ${M.IMPF[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.es.join(' ')}: word for word, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  wordboard: { text: 'One thing, three countries’ words: Spain, Mexico and Argentina.', facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: 'A question as typed in a hurry, fixed one convention at a time.', facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: 'An essay’s paragraphs, each opened by a connector.', facts: () => M.ESSAY.map(e => [e.part, e.es]) },
  srcs: { text: 'Three sources, each tied to the claim it supports, and cited.', facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `A cultural comparison: ${M.COMPARE.left} and ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
