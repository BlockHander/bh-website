// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the interview, the instructions, the
// essay) is written for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="es"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]), [`<span lang="es">${M.SURVEY.title}</span>`, '%']);
// the essay's audio source (Fuente 1), in Spain's Spanish: written for Atlas, the teacher hypothetical
const FUENTE1 = [
  ['A', 'En muchas escuelas se debate si los teléfonos móviles deben quedarse fuera del aula.'],
  ['B', 'Desde que guardamos los móviles al empezar la clase, los alumnos se concentran más. Pero cuando necesitamos buscar algo, los sacamos con permiso.'],
  ['A', 'Algunos padres, sin embargo, quieren que sus hijos puedan llamarlos en caso de emergencia.'],
];

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Science and technology', sub: 'words in context, connected sources, and the essay',
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in Spanish-speaking communities, and it asks more of your Spanish: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>Its essential questions: ${es('¿Qué factores impulsan la innovación y los descubrimientos?')} (What drives innovation and discovery?), ${es('¿Cómo mejora la tecnología las comunicaciones globales?')}, and ${es('¿Qué impacto social tienen los avances científicos y tecnológicos?')}</p>
      <p>The unit’s reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills all build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position on a question, using all three.</p>
      <p>The figure is that task in miniature. Three sources (blue) stand on the left: ${M.SOURCES.map(s => `${s.name}, ${es(s.es)}`).join('; ')}. Each is tied in turn to a claim on the right, and the claims hold up one position (red): ${es(M.POSITION)}</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: 'Three sources under one position',
  },
  {
    kicker: '4.1 · words in context', title: 'Words from context', sub: 'reading an unknown word from its neighbors',
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence has one word you may not know (red): ${es(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => es(M.CONTEXT.words[k])).join(', ')}. Farmers, moisture, soil: whatever farmers do less of because a sensor measures the soil’s moisture, it must be ${M.CONTEXT.gloss}. ${es('Regar')} is to water or irrigate.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A farm, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${es('riegan')} sits after a plural subject and ends in <i>-an</i>, so it is a verb in the present: something farmers do.</li>
        <li><b>Contrast and cause words</b>: ${es('porque')}, ${es('pero')}, ${es('en cambio')}, ${es('es decir')} (that is) often explain the word for you.</li>
        <li><b>The rest of the passage</b>: the word may come back in a form you know (${es('el riego')}, irrigation).</li>
      </ul>
      <p>Word-in-context questions look like ${es('¿Qué significa la palabra «riegan» en el contexto del artículo?')} or ${es('¿Qué quiere decir la expresión «…»?')} The right choice fits <i>this</i> sentence; a choice that is a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 56 }, lit: 'unknown', look: {}, scene: 'context',
    fig: 'The neighbors tell you the word',
  },
  {
    kicker: '4.2 · word formation', title: 'Taking words apart', sub: 'prefixes, roots and endings',
    body: `
      <p class="lede">Technical Spanish is built from parts you can learn once and read everywhere.</p>
      <p>The figure splits three words, their prefixes in red and roots in blue:</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>The parts that do the most work in this unit’s readings:</p>
      ${table(M.AFFIX, ['part', 'means', 'for example'])}
      <p>A word you have never seen, such as ${es('reutilizable')}, comes apart as ${es('re-')} (again) + ${es('utiliz-')} (use) + ${es('-able')}: reusable. Combine this with the context cues of the last page and most new words give themselves up.</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: 'Prefix, root, ending',
  },
  {
    kicker: '4.3 · cognates', title: 'Cognates and false friends', sub: 'when the English look-alike helps, and when it lies',
    body: `
      <p class="lede">Science and technology are full of cognates, Spanish words that look like English ones because both come from Latin or Greek. Most help; a few mislead.</p>
      <p>In the figure each Spanish word is tied to its English look-alike. The true cognates turn blue; the false ones turn red, with what they really mean:</p>
      ${table(M.COGNATES.map(c => [c.es, c.looks, c.means]), ['Spanish', 'looks like', 'means'])}
      <p>False cognates that come up again and again:</p>
      ${table(M.FALSE)}
      <p>On the exam, a distractor is often the false friend: a choice that reads ${es('actual')} as “actual” when the text means “current”. When a cognate makes a sentence strange, test the other meaning.</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: 'True and false look-alikes',
  },
  {
    kicker: '4.4 · article and chart', title: 'Connecting an article and a chart', sub: 'the same fact in words and in numbers',
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the school is hypothetical):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${es('casi ocho de cada diez alumnos')} is the chart’s ${M.SURVEY.rows[M.CHART_KEY][1]}%. Questions on the pair work the same way:</p>
      <ul>
        <li>${es('Según el gráfico, …')} reads one number; ${es('Según el artículo y el gráfico, …')} needs both.</li>
        <li>The article rounds and paraphrases (${es('casi ocho de cada diez')}); the chart is exact. Match the claim to the bar.</li>
        <li>The chart can complicate the article. Sentence 4’s students who use the phone to look things up are the chart’s ${M.SURVEY.rows[2][1]}% (${es(M.SURVEY.rows[2][0])}), not a handful.</li>
      </ul>`,
    cam: { target: [ST.chart + 0.4, 2.2, 0], az: -8, el: 16, dist: 46 }, lit: 'link', look: {}, scene: 'chart',
    fig: 'A sentence tied to its bar',
  },
  {
    kicker: '4.5 · the interview', title: 'Listening to an interview', sub: 'questions and answers, connected',
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Argentine voices (the engineer and her app are hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: 'Listen to the interview', kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (her grandfather ${es('regaba a ojo')}, watered by eye, and lost water in dry years) explains the invention.</li>
        <li>The invention (${es('unos sensores miden la humedad del suelo')}) answers the problem.</li>
        <li>The cost question leads to the solution for small growers: ${es('las cooperativas')} share the sensors.</li>
      </ul>
      <p>Argentine Spanish you will hear: ${es('vos')} for <i>tú</i>, and <i>ll</i> and <i>y</i> pronounced “sh” (${es('lluvia')}, ${es('ya')}). The exam draws its audio from across the Spanish-speaking world.</p>
      <p>Questions to expect: ${es('¿Por qué decidió la ingeniera crear la aplicación?')} (cause), ${es('¿Cómo resuelve el problema del costo?')} (connection), and one that goes beyond: ${es('¿Qué pregunta sería apropiada para continuar la entrevista?')}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: 'Question, answer, question, answer',
  },
  {
    kicker: '4.6 · instructional guidance', title: 'Instructions and advice', sub: 'listening to steps, giving them',
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in a Mexican voice:</p>
      ${listen(M.STEPS.map(s => ['A', s.es]), { lang: M.STEPS_LANG, label: 'Listen to the instructions', kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.es))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${es('¿Qué se debe hacer primero?')} or ${es('¿Qué recomienda la grabación que NO hagas?')} Listen for sequence words: ${es('primero')}, ${es('después')}, ${es('luego')}, ${es('por último')}, ${es('antes de')}, ${es('en cuanto')} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${es('Te recomiendo que…')}, ${es('Es mejor que…')}, ${es('Deberías…')} (you should), ${es('Si yo fuera tú, …')}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: 'Five steps, in order',
  },
  {
    kicker: '4.7 · commands', title: 'Commands', sub: 'tú and usted, affirmative and negative',
    body: `
      <p class="lede">Four command forms cover almost every instruction you will read or give. The board lights them a row at a time.</p>
      ${table(M.CMD_VERBS.map((v, c) => [v, ...M.CMDS.map(r => r[c])]), ['', ...M.CMD_ROWS])}
      <ul>
        <li><b>Tú, affirmative</b>: the él/ella form of the present: ${es('apaga')}, ${es('guarda')}. Eight short irregulars: ${M.IRREG.map(([a, b]) => `${es(a)} → ${es(b)}`).join(', ')}.</li>
        <li><b>Tú, negative</b>, and <b>both usted forms</b>: the present subjunctive (two pages on): ${es('no apagues')}, ${es('apague')}, ${es('no apague')}. Spelling keeps the sound: ${es('apagar')} → ${es('apague')}, ${es('buscar')} → ${es('busque')}.</li>
        <li><b>Pronouns</b> attach to the end of an affirmative command and go before a negative one: ${es('Apágalo')}, ${es('No lo apagues')}. The attached form needs a written accent to keep its stress.</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${es('tú')}; a teacher, an official or the reader of a formal text gets ${es('usted')}. Printed instructions often use ${es('usted')} or the infinitive (${es('No fumar')}).</p>`,
    cam: { target: [ST.commands, 0, 0.4], az: 0, el: 56, dist: 34 }, lit: 'cmd', look: {}, scene: 'commands',
    fig: 'Four rows of commands',
  },
  {
    kicker: '4.8 · the subjunctive', title: 'The subjunctive after recommendations', sub: 'a trigger flips the clause',
    body: `
      <p class="lede">Some verbs and expressions throw a switch: the verb in the clause after them goes into the subjunctive.</p>
      <p>The figure has four levers. Three are thrown, and the clause’s verb changes from ${es(M.CLAUSE.ind)} to ${es(M.CLAUSE.subj)} (red); the fourth stays off, and the verb stays indicative (blue):</p>
      ${table(M.TRIG.map(t => [`${t.es} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li><b>The triggers</b> in this unit: recommendations and requests (${es('recomendar, aconsejar, pedir, sugerir que')}), wishes (${es('querer, esperar, preferir que')}), and impersonal judgments (${es('es importante, es necesario, es mejor, es posible que')}).</li>
        <li><b>Two subjects.</b> The switch works only when the clause has a new subject: ${es('Quiero que apagues el celular')} but ${es('Quiero apagar el celular')}.</li>
        <li><b>Facts stay indicative</b>: ${es('es verdad que')}, ${es('es cierto que')}, ${es('sé que')}.</li>
      </ul>
      <p>Forming it: take the yo form of the present, drop the <i>-o</i>, and switch the vowel (-ar verbs take <i>e</i>, -er and -ir verbs take <i>a</i>):</p>
      ${table(M.SUBJ_FORMS.map(([a, b, c]) => [a, b, c]), ['infinitive', 'yo, present', 'subjunctive'])}
      <p>Six irregulars: ${M.SUBJ_IRREG.map(([a, b]) => `${es(a)} → ${es(b)}`).join(', ')}.</p>`,
    cam: { target: [ST.subj, 0.8, -0.4], az: 0, el: 34, dist: 36 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: 'Throw the switch, change the mood',
  },
  {
    kicker: '4.9 · se', title: 'Se: no one in particular', sub: 'the impersonal and passive se',
    body: `
      <p class="lede">Scientific and technical Spanish often leaves out who does the action. ${es('Se')} is how.</p>
      <p>With a noun, the verb agrees with the noun, as gustar does. In the figure the noun (blue) becomes plural and the verb (red) follows: ${M.SE.map(g => `${es(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>Passive se</b>: ${es('se + verb + noun')}, the verb singular or plural to match: ${es('se necesitan voluntarios')}.</li>
        <li><b>Impersonal se</b>: no noun, the verb always singular: ${es('se trabaja mucho')}, ${es('se dice que…')} (people say that…).</li>
      </ul>
      <p>Reading tip: in an article, ${es('se descubrió')}, ${es('se desarrolló')}, ${es('se espera')} report what was discovered, developed or expected without naming who. A question asking who did it may have no answer in the text, and the right choice says so.</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: 'The verb follows the noun',
  },
  {
    kicker: '4.10 · integrating sources', title: 'Using all three sources', sub: 'evidence, cited, for your position',
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B, and it is all or nothing past two: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, with the stable wording of the exam: ${es(`Vas a escribir un ensayo argumentativo para un curso universitario sobre el siguiente tema: ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources are this chapter’s: Fuente 1, an audio report (Spain’s Spanish; written for Atlas):</p>
      ${listen(FUENTE1, { lang: M.LANG, label: 'Listen to Fuente 1', kind: 'report', plays: M.ESSAY.plays })}
      <p>Fuente 2, the article on the Valparaíso school, and Fuente 3, the survey chart (four pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${es('La directora afirma: «No queremos castigar la tecnología, sino aprender a usarla» (Fuente 2).')}</li>
        <li><b>Paraphrase</b>: ${es('Un profesor explica que los alumnos se concentran más cuando guardan el móvil (Fuente 1).')}</li>
        <li><b>Cite a number</b>: ${es(`Según la encuesta, el ${M.SURVEY.rows[2][1]} % usa el celular para buscar información (Fuente 3).`)}</li>
      </ul>
      <p>The CED allows citing by title, author or source number. Verbs that introduce a source: ${es('según, afirma, explica, señala, sostiene, muestra')}.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: 'Every source tied to a claim',
  },
  {
    kicker: '4.11 · organization', title: 'Organizing the essay', sub: 'five paragraphs, one position',
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name}: ${p.es}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="es">Hoy casi todos los estudiantes llevan un celular en el bolsillo. Aunque el teléfono puede distraer, creo que las escuelas deben limitar su uso, no prohibirlo, porque también sirve para aprender.</blockquote>
      <blockquote lang="es">Es cierto que el celular distrae: según la encuesta de Valparaíso (Fuente 3), el ${M.SURVEY.rows[0][1]} % de los estudiantes lo usa para enviar mensajes durante las clases. Sin embargo, el mismo gráfico muestra que el ${M.SURVEY.rows[2][1]} % lo usa para buscar información, y en el artículo (Fuente 2) algunos alumnos explican que lo necesitan para buscar palabras. Por lo tanto, una regla clara, como guardar el móvil y sacarlo con permiso (Fuente 1), es mejor que una prohibición total.</blockquote>
      <p>Notice the position in the introduction’s last sentence (Row A), all three sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${es('por lo tanto')} draws the conclusion from the evidence).</p>
      <p>Build the paragraphs around your claims, not around the sources. The CED’s scoring notes put an essay organized as ‘source-by-source summaries rather than claims’ at 1 point in Row D, not 2.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and deciding which side each supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: 'The essay, paragraph by paragraph',
  },
  {
    kicker: '4.12 · cohesive devices', title: 'Connecting ideas', sub: 'transitions that tell the reader what comes next',
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${es(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Two notes. ${es('Aunque')} takes the indicative for a fact and the subjunctive for a concession you don’t vouch for: ${es('aunque el celular distrae')} (it does), ${es('aunque el celular distraiga')} (even if it does). And variety counts: the rubric’s top organization score names a ‘variety of cohesive devices’, so an essay that says ${es('también')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 44 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: 'One connector, four directions',
  },
  {
    kicker: 'Exam · the Argumentative Essay', title: 'How the essay is scored', sub: 'five rows, ten points',
    body: `
      <p class="lede">Question 3 of Section I: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, scored on five rows for ${M.ESSAY.points} points.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', 'what the top score needs'])}
      <p>The figure fills the board for one sample essay: ${M.SCORED.reduce((a, b) => a + b, 0)} of ${M.ESSAY.points}. It took a clear position, used all three sources and explained its claims, but its organization and language control left points behind.</p>
      <p>How the task runs on exam day:</p>
      <ul>
        <li>You read the prompt and the two printed sources during a ${M.ESSAY.countdown}-minute countdown before the audio plays.</li>
        <li>The audio source plays ${M.ESSAY.plays} times. Take notes the first time on the main point, the second on the details and numbers.</li>
        <li>The CED’s notes for Row A: a qualified position (‘it depends …’) still earns the point if it answers the prompt; an essay in English earns nothing.</li>
        <li>Row B counts sources used to support the position, so a source you only summarize helps less than one you argue with.</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: 'The rubric, filled row by row',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: 'The three sources of an Argumentative Essay: an audio report heard twice, an article and a chart. Row B: two sources earn 1 point, all three earn 2.', facts: s => [['tied to a claim', `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} of 3`]] },
  position: { text: 'The position: one clear answer to the prompt, held up by claims (Row A, 1 point).', facts: () => [['here', M.POSITION]] },
  csentence: { text: 'A sentence with one unknown word. Its neighbors are the cues: the topic, the grammar, the cause word.', facts: () => [['in English', M.CONTEXT.en]] },
  unknown: { text: `The unknown word: riegan, from regar, to water or irrigate.`, facts: () => [['read from', M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: 'Spanish words tied to their English look-alikes. True cognates (blue) mean the same; false cognates (red) do not.', facts: () => M.COGNATES.map(c => [c.es, c.means]) },
  article: { text: 'An article written for Atlas; the school is hypothetical. Sentence 2 is the one the chart measures.', facts: () => [['linked sentence', `${M.ARTICLE.link + 1}`]] },
  chart: { text: `A survey (hypothetical): ${M.SURVEY.place}. More than one answer was allowed.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: 'The connection: the article’s “casi ocho de cada diez” is the chart’s first bar.', facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  speakers: { text: 'A radio host and an engineer, written for Atlas, in Argentine voices.', facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: 'The interview’s turns, in order: questions blue, answers paper.', facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: 'Instructions as commands, in order. The negative command (red) uses the subjunctive.', facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: 'Commands: tú affirmative is the present’s él form; tú negative and both usted forms are the present subjunctive.', facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: 'Triggers: recommendations, wishes and judgments put the next clause in the subjunctive; statements of fact do not.', facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.es, t.subj ? 'subjunctive' : 'indicative']]; } },
  clause: { text: 'The clause after the trigger. Its verb changes mood; the rest stays the same.', facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  sesentence: { text: 'The passive se: the verb agrees with the noun that follows.', facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: 'An essay as five paragraphs: introduction with the position, three body paragraphs with sources, conclusion.', facts: () => M.PARAS.map(p => [p.name, p.es]) },
  connector: { text: 'A connector tells the reader what the next sentence will do: add, contrast, conclude, illustrate.', facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `The Argumentative Essay’s rubric: rows A to E, ${M.ESSAY.points} points.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
