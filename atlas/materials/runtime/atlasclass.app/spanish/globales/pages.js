// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="es">barrio</th><th lang="es">antes (min)</th><th lang="es">después (min)</th><th lang="es">estación</th></tr>${M.COMMUTE.map(r => `<tr><td lang="es">${r.barrio}</td><td>${r.before}</td><td>${r.after}</td><td lang="es">${r.cable ? 'sí' : 'no'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="es">Almedina</th><th lang="es">antes del cierre</th><th lang="es">dos años después</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="es">${k}</td><td>${a.toLocaleString('es-ES')}</td><td>${b.toLocaleString('es-ES')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Global contexts', sub: 'the natural world, change, and the argumentative essay',
    body: `
      <p class="lede">The last unit asks how the world’s large questions (climate, transport, history, policy) reach Spanish-speaking communities, and what people do about them.</p>
      <p>Its essential questions: ${es('¿Cómo afectan los fenómenos globales a las comunidades hispanohablantes?')} and ${es('¿Qué papel desempeñan los individuos en la comprensión y respuesta a los fenómenos globales?')} (How do global phenomena affect Spanish-speaking communities, and what role do individuals play in understanding and responding to them?)</p>
      <p>The figure pins six places of the natural world, each lit with the country that holds it:</p>
      <ul>${M.PLACES.map(p => `<li>${es(p.es)}: ${p.what}.</li>`).join('')}</ul>
      <p>The unit’s recommended contexts are Global Communication, the Natural World, History, Policy and Planning, and Transportation. It is also the course’s capstone: it practises every interpretive learning objective, and every skill the <b>Argumentative Essay</b> scores. The second half of this chapter builds one essay from its sources to its final draft.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'p0', look: {}, scene: 'map',
    fig: 'Six places, six countries',
  },
  {
    kicker: '6.1 · audio report', title: 'An audio report, heard twice', sub: 'gist first, then details and attitude',
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Bolivian voices (the village is hypothetical):</p>
      ${say(M.REPORT, 'Listen to the report', 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>The ${p.name}</b> (${p.name === 'first play' ? 'blue' : 'red'} in the figure): ${p.listen}. Notes like ${p.notes.map(es).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${es('No podemos devolver el hielo a la montaña. Pero sí podemos decidir cómo vivir sin él.')} The tone is not despair but resolve: loss accepted, action chosen.</p>
      <p>Note-taking that works in Spanish: abbreviate (${es('q')} for ${es('que')}, ${es('x')} for ${es('por')}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: 'Two hearings, two kinds of notes',
  },
  {
    kicker: '6.2 · article and chart', title: 'Article and chart', sub: 'a cable car, in words and in numbers',
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Cable cars as mass transit are real in Spanish-speaking cities: Medellín’s Metrocable has carried commuters since 2004 and La Paz’s Mi Teleférico since 2014. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four barrios to the center:</p>
      ${commute}
      <p>The figure draws each barrio’s time before (paper) and after (blue), and the cabin climbing behind. One bar barely moves: La Quebrada (red), the barrio without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.cable, 2.8, -1], az: -10, el: 18, dist: 56 }, lit: 'left', look: {}, scene: 'cable',
    fig: 'The barrio the cable car missed',
  },
  {
    kicker: '6.3 · drawing conclusions', title: 'Connecting two sources', sub: 'a claim in the article, a number in the chart',
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${es('Según el artículo y el gráfico, …')}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="es">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${es('Los barrios con estación tardan aproximadamente la mitad, pero La Quebrada casi no mejoró: por eso sus vecinos se quejan.')} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${es('el teleférico redujo la contaminación')}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: 'Each claim tied to its number',
  },
  {
    kicker: '6.4 · words in context', title: 'A word you don’t know', sub: 'letting the sentence define it',
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${es(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${es('meses de')} says it lasts a long time, and ${es('racionar el agua')} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${es('por eso, por lo tanto, así que')} link the word to what it does.</li>
        <li><b>Contrast</b>: ${es('pero, sino, en cambio')} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${es('des-')} (undo: ${es('deshacer')}), ${es('-ero/-era')} (a person or container: ${es('panadero')}), ${es('-dad')} (an abstract noun: ${es('ciudad, libertad')}), ${es('em-/en-')} + adjective (to become: ${es('empeorar')}, to get worse).</li>
        <li><b>Cognates, with care</b>: ${es('contaminación')} is pollution, but ${es('éxito')} is success, ${es('embarazada')} is pregnant, and ${es('actual')} means current.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: 'The clues around the word',
  },
  {
    kicker: '6.5 · real conditions', title: 'If it happens: si + present', sub: 'conditions that may come true',
    body: `
      <p class="lede">Arguments run on conditions: if this is done, that will follow. Spanish marks how likely the condition is by the tense after ${es('si')}.</p>
      <p>A <b>real</b> condition, one that may happen, takes the present after ${es('si')}, and the future (or a command, or the present) in the result: ${es(M.REAL.words.join(' '))} (${M.REAL.en}) In the figure the condition (blue) rises, and the result (red) follows it.</p>
      <ul>
        <li>${es('Si el gobierno invierte en trenes, bajarán las emisiones.')} (future)</li>
        <li>${es('Si ves basura en la playa, recógela.')} (command)</li>
        <li>${es('Si llueve, el río crece.')} (present: what always happens)</li>
      </ul>
      <p>Never the future or the present subjunctive straight after ${es('si')}: ${es('si lloverá')} and ${es('si llueva')} are both wrong. In an essay, real conditions make predictions you can defend: ${es('Si las ciudades cierran el centro, el aire mejorará.')}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'realsi', look: {}, scene: 'real',
    fig: 'The condition, then its result',
  },
  {
    kicker: '6.6 · hypothetical conditions', title: 'If it were so: si + imperfect subjunctive', sub: 'imagining, proposing, regretting',
    body: `
      <p class="lede">A <b>hypothetical</b> condition, one that is not true now or is unlikely, takes the imperfect subjunctive after ${es('si')} and the conditional in the result.</p>
      <p>The lever in the figure flips one sentence from real to hypothetical; the condition changes first, then the result:</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="es">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>The facts did not change; the speaker’s view of them did. The first sentence treats more buses as a real possibility, the second as something the city does not have.</p>
      <p>A condition about the past that did not happen takes the pluperfect subjunctive and, usually, the conditional perfect: ${es(M.PAST.es)} (${M.PAST.en})</p>
      <p>On the essay, the hypothetical is the natural way to propose: ${es('Si las ciudades ampliaran el transporte público, nadie necesitaría el coche.')} It is also a structure the language-control row notices.</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: 'One lever: real or hypothetical',
  },
  {
    kicker: '6.7 · the imperfect subjunctive', title: 'The imperfect subjunctive', sub: 'one rule for every verb',
    body: `
      <p class="lede">The imperfect subjunctive has no irregular verbs of its own: it borrows the preterite’s irregularities.</p>
      <p>Take the ${es('ellos')} form of the preterite, drop ${es('-ron')}, and add ${es('-ra, -ras, -ra, -ramos, -rais, -ran')}. The ${es('nosotros')} form takes a written accent. The board lights one person at a time:</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="es">${v.inf} (${v.pret})</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="es">${p}</td>${M.VERBS.map(v => `<td lang="es">${M.imperf(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>A second set of endings (${es('-se, -ses, -se, -semos, -seis, -sen')}: ${es('hablase, tuviese')}) means the same and is common in Spain and in writing.</p>
      <p>Where it appears besides ${es('si')}:</p>
      <ul>${M.TRIGGERS.map(([w, e]) => `<li>${w}: ${es(e)}</li>`).join('')}</ul>`,
    cam: { target: [ST.imperf, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'conj', look: {}, scene: 'imperf',
    fig: 'Three verbs, a person at a time',
  },
  {
    kicker: '6.8 · cohesive devices', title: 'Connectors', sub: 'the word between two ideas',
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="es">${c.a} <b>${c.c}</b> ${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${es('Sin embargo')} and ${es('no obstante')} turn against what came before; ${es('en cambio')} sets two things side by side.</li>
        <li>${es('Aunque')} takes the indicative for a fact (${es('aunque cuesta más')}: it does cost more) and the subjunctive for a possibility or a point conceded without accepting it (${es('aunque cueste más')}: even if it costs more).</li>
        <li>For sequence: ${es('en primer lugar, en segundo lugar, por último')}; to conclude: ${es('en conclusión, en resumen')}; to give an example: ${es('por ejemplo, es decir')}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${es('además')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: 'Same clauses, different relation',
  },
  {
    kicker: '6.9 · the essay and its sources', title: 'The prompt and three sources', sub: 'an audio, an article, a chart',
    body: `
      <p class="lede">The Argumentative Essay (15% of the exam, 10 points, 55 minutes) gives a question and three sources that take different views, one of them audio heard twice. You take a position and defend it with all three.</p>
      <p>A full practice prompt, written for Atlas (the city and its numbers are hypothetical):</p>
      <p lang="es"><b>${M.PROMPT}</b></p>
      <p><b>Fuente 1</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, 'Listen to Fuente 1', 'report', M.LANG, 2)}
      <p><b>Fuente 2</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="es">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Fuente 3</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>Read all three before choosing a side, and note what each is for: the audio gives voices (a shopkeeper, doctors, older residents), the article an objection, the chart the numbers that test both.</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: 'Three sources, dealt out',
  },
  {
    kicker: '6.10 · claims and evidence', title: 'Tying claims to sources', sub: 'every source used, every claim supported',
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="es">${c.es}</td><td>${c.srcs.map(x => `Fuente ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in Spanish: ${es('según la Fuente 3, …')}; ${es('como afirma el autor del artículo, …')}; ${es('el reportaje (Fuente 1) muestra que…')}; a short quotation in ${es('« »')} or a paraphrase. The CED allows citing by number, title or author.</p>
      <p>Then turn the claims into a position: ${es(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: 'Each claim tied to its evidence',
  },
  {
    kicker: '6.11 · organizing the essay', title: 'The essay, paragraph by paragraph', sub: 'a worked final draft',
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="es">${p.es}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${es('siempre que…')}), which the scoring notes allow; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${es('es cierto… no obstante…')}); the conclusion ends on a hypothetical (${es('Si las ciudades ampliaran…, nadie tendría…')}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: 'Five paragraphs, laid out',
  },
  {
    kicker: '6.12 · the scoring guidelines', title: 'How the essay is scored', sub: `${M.TOTAL} points in five rows`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Two scoring notes from the CED change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it responds directly to the prompt.</li>
        <li>Responses mostly in English earn no points in language control, and a response in English earns no position point.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written Spanish, counts: accents (${es('está, más, también')}), opening marks (${es('¿…? ¡…!')}), lower case for days, months, languages and nationalities (${es('el lunes, en mayo, el español, los mexicanos')}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: 'Five rows, ten points',
  },
  {
    kicker: 'Exam · the Argumentative Essay', title: 'The 55 minutes', sub: 'countdown, two hearings, plan, write, revise',
    body: `
      <p class="lede">On the exam the essay has ${M.MINUTES} minutes. Before the audio plays, a ${M.COUNTDOWN}-minute countdown appears: read the prompt and the two written sources while you wait.</p>
      <p>The figure walks a clock along a suggested plan (Atlas’s split; only the countdown is the College Board’s):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} min</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>During the countdown, underline in each written source one fact you could use and one you would have to answer.</li>
        <li>Use the two hearings as the report page did: gist first, then the details and the speakers’ attitudes.</li>
        <li>Plan on paper before writing: the position in one sentence, three claims, a source for each, one concession.</li>
        <li>Write in Spanish from the start; translating from English costs time and shows in the language-control row.</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: 'The clock along the plan',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: 'The Atlantic world: Europe, Africa and the Americas, in paper relief.', facts: () => [['places pinned', `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.es} (${p.en}): ${p.what}.`, facts: () => [['country', p.has.join(' and ')]] }])),
  plays: { text: 'The recording along a time strip, played twice: the first play (blue) for the gist, the second (red) for details and attitude.', facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? 'second play' : 'first play']]; } },
  radio: { text: 'The audio report: a village whose water came from a glacier (written for Atlas, Bolivian voices).', facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: 'Minutes from each barrio to the center, before (paper) and after (blue) the cable car (hypothetical).', facts: () => M.COMMUTE.map(r => [r.barrio, `${r.before} → ${r.after}`]) },
  left: { text: 'La Quebrada: no station, so almost no change. The article’s complaint, in a number.', facts: () => { const r = M.COMMUTE.find(x => !x.cable); return [[r.barrio, `${r.before} → ${r.after} min`]]; } },
  cable: { text: 'The cable car: four stations linking the hillside barrios to the metro.', facts: () => [['stations', '4']] },
  ties: { text: 'Each claim in the article tied to the chart row that bears it out.', facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: 'An unknown word (red) and its clues (blue): how long it lasts, and what it causes.', facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: 'A real condition: si + present, then the future. It may happen.', facts: () => [['', M.REAL.en]] },
  hyposi: { text: 'The same sentence, real or hypothetical: si + imperfect subjunctive, then the conditional.', facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: 'The speaker’s choice: treat the condition as possible, or as not so.', facts: () => [['real', 'si + present'], ['hypothetical', 'si + imperfect subjunctive']] },
  conj: { text: 'The imperfect subjunctive: the preterite’s ellos form, minus -ron, plus -ra.', facts: s => { const k = M.turn(s, 'imperf', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.imperf(v, k)).join(' · ')]]; } },
  connector: { text: 'A connector between two clauses: change it and the relation changes.', facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: 'The essay question: take a position on it.', facts: () => [['prompt', M.PROMPT]] },
  three: { text: 'The three sources: an audio report (heard twice), an opinion article, a chart.', facts: () => M.SOURCES.map(s => [s.es, s.name]) },
  claimties: { text: 'Three claims, each tied to the sources that support it. Every source used at least once.', facts: () => M.CLAIMS.map(c => [c.es, c.srcs.join(' + ')]) },
  paras: { text: 'The essay’s five paragraphs, in order.', facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `The scoring guidelines’ five rows, ${M.TOTAL} points in all.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `The ${M.MINUTES} minutes: the ${M.COUNTDOWN}-minute countdown, then a suggested plan.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: 'Where the clock is.', facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
