// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = 'Listen') => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Families and communities', sub: 'the Spanish-speaking world, and how the course works',
    body: `
      <p class="lede">AP Spanish is a course in communicating: understanding Spanish you read and hear, and making yourself understood, about real lives in real places.</p>
      <p>Spanish is an official language in ${M.COUNTRIES} countries and in Puerto Rico. The figure lights them a region at a time: ${M.REGIONS.map(r => es(r.es)).join(', ')}. The course asks you to know these places as communities, not as a list: what people make, what they do, and why.</p>
      <p>The College Board builds the course on three <b>modes of communication</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>The six units are themes, not grammar chapters: ${M.UNITS.join(', ')}. Grammar is taught where it serves a task, and the CED says outright that the course ‘strives to not overemphasize grammatical accuracy at the expense of communication.’ Each chapter here takes one theme, its learning objectives, the readings and audio of its task types, and the grammar those tasks need.</p>
      <p>Unit 1 asks: ${es('¿Qué constituye una familia en las sociedades hispanohablantes?')} (What makes a family in Spanish-speaking societies?) and how families and communities experience today’s world.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'r0', look: {}, scene: 'map',
    fig: 'Where Spanish is spoken',
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: 'Products, practices, perspectives', sub: 'what people make, what they do, and why',
    body: `
      <p class="lede">Every cultural question on the exam comes down to three words the CED defines exactly.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}s</b> (${es(p.es + 's')}): ${p.def}.</li>`).join('')}</ul>
      <p>The figure builds one example. The <b>product</b> is the long Sunday meal and its dishes (blue). The <b>practice</b> is ${es('la sobremesa')}: the family stays at the table to talk long after the plates are empty. Underneath both is the <b>perspective</b> (red): ${M.PPP[2].eg}.</p>
      <p>The perspective is drawn as the ground the other two stand on, because that is how the scoring guidelines use it. On the Project Presentation, a top score in cultural understanding needs examples that ‘explain how specific cultural products or practices’ relate to perspectives. Describing the paella earns little; explaining that the meal lasts four hours because time together is valued earns the point.</p>
      <p>Test yourself on any example: name the thing (product), the habit (practice), and the belief that explains them (perspective). If you can only name the first two, you have described, not explained.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: 'A practice standing on a perspective',
  },
  {
    kicker: '1.2 · the main idea', title: 'Reading for the main idea', sub: 'an article: what is it about, and why was it written?',
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${es(M.ARTICLE.lines[M.ARTICLE.main])} (For them, living together is not a sacrifice but a way of looking after one another.) Everything after it shows that care in action.</p>
      <p>Three habits for main-idea questions (${es('¿Cuál es la idea principal del artículo?')}, ${es('¿Cuál es el propósito del artículo?')}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end (${es('«Aquí nadie está solo»')}) restates the main idea in a speaker’s words.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${es('informar')} (inform), ${es('persuadir')}, ${es('criticar')}, ${es('promover')} (promote), ${es('comparar')}, ${es('describir')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: 'The sentence the article is about',
  },
  {
    kicker: '1.3 · supporting details', title: 'Supporting details', sub: 'finding the fact the question asks for',
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${es('Según el artículo, …')} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${es('¿Quién ayuda a los niños con la tarea?')} The article says ${es('los deberes')}; the question says ${es('la tarea')}. Both mean homework (the first is usual in Spain, the second across Latin America). The answer is the grandmother.</li>
        <li>${es('¿Cómo pagan los gastos de la casa?')} ${es('Se dividen entre las dos parejas')}: the two couples share them.</li>
        <li>${es('¿Cuánto dura a veces la comida del domingo?')} It starts at two and the ${es('sobremesa')} can run until six: up to four hours.</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${es('el piso')} (apartment, Spain), ${es('el barrio')} (neighborhood), ${es('encargarse de')} (to be in charge of), ${es('la compra')} (the grocery shopping), ${es('los gastos')} (expenses).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: 'The details that show it',
  },
  {
    kicker: '1.4 · promotional material', title: 'Promotional material', sub: 'a flyer: who it is for, and what it wants',
    body: `
      <p class="lede">Promotional Material is one of the four reading task types: an ad, a flyer, a brochure, a web page that sells or invites.</p>
      <p>This flyer was written for Atlas (the community center is hypothetical):</p>
      ${passage(M.FLYER.lines)}
      <p>Its purpose (lit red) is in line ${M.FLYER.purpose + 1}: ${es(M.FLYER.lines[M.FLYER.purpose])} It invites grandparents and grandchildren to cook family recipes together. The command ${es('¡Que te enseñe la receta!')} (Have her teach you the recipe!) speaks straight to the grandchild.</p>
      <p>Promotional texts pack details into short lines, and the questions go after them: when (${es('los sábados de 10:00 a 12:00')}), how much (${es('gratis')}), how to sign up (${es('en la recepción o por teléfono')}), and how many places (${M.FLYER.pairs} pairs). Read the small print: ${es('plazas limitadas')} (limited places) is the kind of line a question asks you to infer from (sign up early).</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: 'What the flyer wants',
  },
  {
    kicker: '1.5 · audio and chart', title: 'Audio and chart', sub: 'a radio report with a survey beside it',
    body: `
      <p class="lede">Audio and Chart is a listening task type: you read a chart, then hear an audio source on the same topic, and the questions ask about each and about both together.</p>
      <p>The chart (a hypothetical survey of ${M.SURVEY.n} families in Puebla, Mexico):</p>
      <table class="data"><tr><th lang="es">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>Now the report, with a reporter and a resident (written for Atlas; Mexican voices):</p>
      ${say(M.REPORT, 'Listen to the report', 'report', M.REPORT_LANG)}
      <p>Notice what the audio does with the chart. It turns ${M.SURVEY.rows[0][1]}% into words (${es('casi dos de cada tres')}, almost two in three) and singles out the low bar (red in the figure): ${es('menos de una familia de cada cuatro')} take part in neighborhood activities (${M.SURVEY.rows[M.CHART_KEY][1]}%). Then the resident gives the reason the chart cannot: ${es('entre semana trabajamos mucho')}.</p>
      <p>Questions that combine sources (${es('Según la tabla y el audio, …')}) reward exactly this: the number from the chart, the explanation from the voice.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: 'The bar the report talks about',
  },
  {
    kicker: '1.6 · agreement', title: 'Agreement', sub: 'gender and number, from the noun outward',
    body: `
      <p class="lede">In Spanish the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="es">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Articles</b>: ${es('el, la, los, las')}; ${es('un, una, unos, unas')}.</li>
        <li><b>Adjectives</b> in ${es('-o')} have four forms; adjectives in ${es('-e')} or a consonant have two (${es('el tío amable, la tía amable; los tíos amables')}).</li>
        <li><b>Verbs</b> agree in number (and person) with the subject, not in gender: ${es('cocina')}, ${es('cocinan')}.</li>
        <li>A mixed group takes the masculine plural: ${es('los abuelos')} can mean grandfather and grandmother.</li>
      </ul>
      <p>Agreement errors rarely stop a reader understanding you, but the rubric’s language-control row reads them as a sign of control or its absence. Check every noun phrase once before you finish writing.</p>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: 'The noun changes; its words follow',
  },
  {
    kicker: '1.7 · ser and estar', title: 'Ser and estar', sub: 'two verbs for to be',
    body: `
      <p class="lede">Spanish splits English <i>to be</i> in two. ${es('Ser')} says what something is; ${es('estar')} says where it is or how it is right now.</p>
      <p>The board conjugates both in the present, a person at a time:</p>
      <table class="data"><tr><th></th><th lang="es">ser</th><th lang="es">estar</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="es">${p}</td><td lang="es">${M.SER[i]}</td><td lang="es">${M.ESTAR[i]}</td></tr>`).join('')}</table>
      <p>The pairs below differ by one verb, and the meaning changes with it:</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="es">${u.es}</td><td>${u.en}</td></tr>`).join('')}</table>
      <p>The trap is the event. Location takes ${es('estar')} (${es('Mi abuela está en Oaxaca')}), but the place an event happens takes ${es('ser')}: ${es('La fiesta es en casa de mis tíos')}. And some adjectives change meaning: ${es('es aburrido')} (he is boring), ${es('está aburrido')} (he is bored); ${es('es listo')} (clever), ${es('está listo')} (ready).</p>
      <p>${es('Vosotros')} (${es('sois, estáis')}) is the informal plural used in Spain; Latin America uses ${es('ustedes')} for any group. You will hear both on the exam.</p>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: 'Ser and estar, person by person',
  },
  {
    kicker: '1.8 · family vocabulary', title: 'Naming a family', sub: 'relatives, and the ties beyond blood',
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${es('yo')} (blue) to each relative in turn: ${M.WALK.map(k => es(M.TREE.find(t => t.key === k).es)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'yo').map(t => `<tr><td lang="es">${t.es}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>Two notes for using them:</p>
      <ul>
        <li>The masculine plural names the mixed group: ${es('mis padres')} (my parents), ${es('mis tíos')} (my aunts and uncles), ${es('mis hermanos')} (my brothers and sisters).</li>
        <li>${es('El padrino')} and ${es('la madrina')} are chosen at a baptism or another milestone, and in many communities the bond is lifelong: the parents and godparents call each other ${es('compadres')}. It is a practice that shows a perspective: family is made by commitment as well as by birth.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: 'From “yo” to each relative',
  },
  {
    kicker: '1.9 · opinions and preferences', title: 'Saying what you like and think', sub: 'gustar, and the verbs like it',
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first verb for it works backward from English.</p>
      <p>${es('Me gusta la fiesta')} means <i>I like the party</i>, but word for word it says <i>the party pleases me</i>. The party is the subject, so the verb agrees with it, not with you. In the figure the thing liked (blue) becomes plural, and the verb (red) follows: ${M.GUSTAR.map(g => `${es(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>Who likes it goes in the pronoun: ${es('me, te, le, nos, os, les')}. ${es('A mis abuelos les encanta bailar')}: my grandparents love to dance.</li>
        <li>An infinitive counts as singular: ${es('Nos gusta cocinar y comer juntos')}.</li>
        <li>${es('Encantar')} (to love a thing), ${es('interesar')}, ${es('importar')}, ${es('molestar')} (to bother) and ${es('preocupar')} work the same way.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(es).join(', ')}. On the speaking tasks, an opinion with a reason (${es('porque…')}) and an example is worth far more than the opinion alone.</p>
      ${one('A mis abuelos les encanta bailar, pero a mí me gustan más las fiestas tranquilas.', 'Listen: an opinion with a contrast')}`,
    cam: { target: [ST.gustar, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'gsentence', look: {}, scene: 'gustar',
    fig: 'The verb follows the thing liked',
  },
  {
    kicker: '1.10 · circumlocution', title: 'When you don’t have the word', sub: 'circumlocution and paraphrase',
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the Spanish for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${es(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. The presentation’s language-control row describes the strongest responses as ones that improve comprehensibility when they hit a gap, and the weakest as ones that rely on English. A Spanish description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${es('O sea, …')}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: 'A description where the word was',
  },
  {
    kicker: '1.11 · pronunciation', title: 'Pronunciation and stress', sub: 'five vowels and the rules for accents',
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. Two habits do most of the work: pure vowels and the right stressed syllable.</p>
      <p>Spanish has five vowel sounds, ${M.VOWELS.map(es).join(', ')}, each short and steady, never gliding as English vowels do. And it writes its stress rules into its spelling:</p>
      <ul>
        <li>A word ending in a vowel, <i>n</i> or <i>s</i> is stressed on the next-to-last syllable.</li>
        <li>A word ending in any other consonant is stressed on the last syllable.</li>
        <li>Any word that breaks these rules carries a written accent on the stressed vowel.</li>
      </ul>
      <p>The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="es">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, 'Listen')}</td></tr>`).join('')}</table>
      <p>Accents also tell words apart: ${es('papa')} (potato) and ${es('papá')} (dad), ${es('el')} (the) and ${es('él')} (he), ${es('si')} (if) and ${es('sí')} (yes). On the essay, missing accents are spelling errors; in speech, the wrong stress can make a word hard to recognize.</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 34 }, lit: 'w2', look: {}, scene: 'stress',
    fig: 'The stressed syllable, word by word',
  },
  {
    kicker: '1.12 · the Project Q&A', title: 'The Project Q&A', sub: 'four questions, each heard twice, 40 seconds each',
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, 'Listen: the introduction', 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Question ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${es('En mi comunidad, en cambio, …')} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${es('… perdón, quise decir …')}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: 'Questions crossing the gap',
  },
  {
    kicker: 'Exam · multiple choice', title: 'How the multiple choice works', sub: 'eleven sets of five',
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in Spanish.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${es('¿Qué pregunta sería apropiada para…?')} (what would be a good question to ask the author) or which book or title would suit a report on the same topic.</p>
      <p>Habits that pay:</p>
      <ul>
        <li>Read the introduction line of each source: it names the topic, the kind of source and where it is from.</li>
        <li>Preview the questions before the audio plays, so you listen for something.</li>
        <li>Answers follow the order of the source; the last question is usually about the whole.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: 'One source, five questions',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: 'The Atlantic world: Europe, Africa and the Americas. Spanish came to the Americas with Spain from 1492 and is now spoken from the Río Grande to Tierra del Fuego.', facts: () => [['official in', `${M.COUNTRIES} countries and Puerto Rico`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.es}).`, facts: () => [['places', r.has.join(', ').replace('Dominican Rep.', 'Dominican Republic').replace('Eq. Guinea', 'Equatorial Guinea')]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `The ${p.name.toLowerCase()} (${p.es}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: 'An article written for Atlas. The main idea is sentence 2, not sentence 1; the rest are details that show it.', facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? 'the main idea and its details' : p.main > 0.5 && p.back < 0.5 ? 'the main idea' : 'nothing yet']]; } },
  flyer: { text: 'A flyer written for Atlas: promotional material. Its purpose line invites; the small lines carry the details a question asks for.', facts: () => [['places', `${M.FLYER.pairs} pairs`], ['cost', 'gratis (free)']] },
  chart: { text: `A survey of ${M.SURVEY.n} families (hypothetical): what they do on Sundays. More than one answer was allowed, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: 'The row the report singles out: neighborhood activities, which fewer than one family in four takes part in.', facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: 'The audio source: a reporter and a resident, written for Atlas, voiced in Mexican Spanish.', facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: 'A sentence as tiles. The noun (blue) sets gender and number; the article and adjective agree in both, the verb in number. Studs: gender, then number; red is feminine or plural.', facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: 'Ser and estar in the present tense. Ser: identity, origin, traits, time, where an event happens. Estar: location, conditions, results.', facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.SER[k]} · ${M.ESTAR[k]}`]]; } },
  family: { text: 'A family in three generations: grandparents at the back, then their children, then grandchildren.', facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: 'The relation from “yo” to one relative, named as the speaker would.', facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.es, t.en]]; } },
  gsentence: { text: 'An opinion with gustar. What is liked is the subject: the verb agrees with it (gusta, gustan), not with the person who likes it.', facts: s => { const p = M.gustarU(M.U(s, 'gustar')); return [['now', M.GUSTAR[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: 'Circumlocution: the sentence goes on, with a description where the word would be.', facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `The word the speaker doesn’t have (“${M.GAP.missing}”). Switching to English loses the point; describing it keeps it.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: 'The interlocutor (recorded) and you. Each question is heard twice; you answer in 40 seconds.', facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: 'The four questions, never seen in advance. At least one invites a cultural comparison.', facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: 'One set’s source: on the reading part a text (an article, a chart, a literary text, an ad), on the listening part a recording.', facts: () => [['sets on the exam', `${M.EXAM.sets}`]] },
  five: { text: 'Five questions per set, all in Spanish, in the order of the source.', facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
