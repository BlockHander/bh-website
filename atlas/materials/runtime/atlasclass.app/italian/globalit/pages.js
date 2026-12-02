// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (the report, the article, the essay and its sources) is written for
// Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js). Every
// number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted. The figures for Italian
// emigration (about 14 million departures between 1876 and 1915, the peak years of the great emigration) are ISTAT's
// historical series as the Fondazione Migrantes summarises them.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="it">quartiere</th><th lang="it">prima (min)</th><th lang="it">dopo (min)</th><th lang="it">stazione</th></tr>${M.COMMUTE.map(r => `<tr><td lang="it">${r.quarter}</td><td>${r.before}</td><td>${r.after}</td><td lang="it">${r.cable ? 'sì' : 'no'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="it">Valdora</th><th lang="it">prima della chiusura</th><th lang="it">due anni dopo</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="it">${k}</td><td>${a.toLocaleString('it-IT')}</td><td>${b.toLocaleString('it-IT')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Global contexts', sub: 'the natural world, change, and the argumentative essay',
    body: `
      <p class="lede">The last unit asks how the world’s large questions (climate, transport, history, policy) reach Italian-speaking communities, and what people do about them.</p>
      <p>Its essential questions: ${it('In che modo i fenomeni globali incidono sulle comunità italofone?')} and ${it('Qual è il ruolo degli individui nella comprensione e nella risposta ai fenomeni globali?')} (How do global phenomena affect Italian-speaking communities, and what role do individuals play in understanding and responding to them?)</p>
      <p>The figure pins six places, each lit with the country that holds it. Three are Italy’s natural world, one is shared with Switzerland, and two are across the ocean, because Italian history is also a history of leaving: in the great emigration, from the 1870s to the First World War, about fourteen million Italians departed, many for Argentina, Brazil and the United States.</p>
      <ul>${M.PLACES.map(p => `<li>${it(p.it)}: ${p.what}.</li>`).join('')}</ul>
      <p>The unit’s recommended contexts are Global Communication, the Natural World, History, Policy and Planning, and Transportation. It is also the course’s capstone: it practises every interpretive learning objective, and every skill the <b>Argumentative Essay</b> scores. The second half of this chapter builds one essay from its sources to its final draft.</p>`,
    cam: { target: [ST.map + 2.2, 0, 0.6], az: 0, el: 64, dist: 104 }, lit: 'p0', look: {}, scene: 'map',
    fig: 'Six places, at home and abroad',
  },
  {
    kicker: '6.1 · audio report', title: 'An audio report, heard twice', sub: 'gist first, then details and attitude',
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas on Venice and the ${it('acqua alta')}, the high tides that flood the city (the speaker is hypothetical; the MOSE flood barriers are real and were first raised in 2020):</p>
      ${say(M.REPORT, 'Listen to the report', 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>The ${p.name}</b> (${p.name === 'first play' ? 'blue' : 'red'} in the figure): ${p.listen}. Notes like ${p.notes.map(it).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${it('Non possiamo fermare il mare. Possiamo però imparare a convivere con lui.')} The tone is neither alarm nor denial but calm realism.</p>
      <p>Note-taking that works in Italian: abbreviate (${it('cmq')} for ${it('comunque')}, ${it('x')} for ${it('per')}, ${it('xché')} for ${it('perché')}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: 'Two hearings, two kinds of notes',
  },
  {
    kicker: '6.2 · article and chart', title: 'Article and chart', sub: 'a cable car, in words and in numbers',
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Hillside cities climb by cable: Genoa’s funiculars and lifts are part of its public transport. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four quarters to the centre:</p>
      ${commute}
      <p>The figure draws each quarter’s time before (paper) and after (blue), and the cabin climbing behind. One bar barely moves: ${M.COMMUTE.find(r => !r.cable).quarter} (red), the quarter without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.cable, 2.8, -1], az: -10, el: 18, dist: 56 }, lit: 'left', look: {}, scene: 'cable',
    fig: 'The quarter the cable car missed',
  },
  {
    kicker: '6.3 · drawing conclusions', title: 'Connecting two sources', sub: 'a claim in the article, a number in the chart',
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${it('Secondo l’articolo e il grafico, …')}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="it">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${it('I quartieri con la stazione ci mettono circa la metà del tempo, ma La Valletta è quasi rimasta com’era: per questo i suoi abitanti si lamentano.')} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${it('la funivia ha ridotto l’inquinamento')}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: 'Each claim tied to its number',
  },
  {
    kicker: '6.4 · words in context', title: 'A word you don’t know', sub: 'letting the sentence define it',
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${it(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${it('mesi di')} says it lasts a long time, and ${it('razionare l’acqua')} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${it('perciò, quindi, così')} link the word to what it does.</li>
        <li><b>Contrast</b>: ${it('ma, bensì, invece')} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${it('s-')} or ${it('dis-')} (undo: ${it('scaricare, disfare')}), ${it('-aio')} (a trade: ${it('il fornaio')}), ${it('-tà')} (an abstract noun: ${it('città, libertà')}), ${it('a-, in-')} + adjective + ${it('-ire')} (to become: ${it('peggiorare, invecchiare')}).</li>
        <li><b>Cognates, with care</b>: ${it('l’inquinamento')} is pollution, but ${it('attuale')} means current and ${it('la fabbrica')} is a factory.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: 'The clues around the word',
  },
  {
    kicker: '6.5 · real conditions', title: 'If it happens: se + present', sub: 'conditions that may come true',
    body: `
      <p class="lede">Arguments run on conditions: if this is done, that will follow. Italian marks how likely the condition is by the tense after ${it('se')} (${it('il periodo ipotetico')}).</p>
      <p>A <b>real</b> condition, one that may happen, takes the present (or the future) after ${it('se')}, and the future, a command, or the present in the result: ${it(M.REAL.words.join(' '))} (${M.REAL.en}) In the figure the condition (blue) rises, and the result (red) follows it.</p>
      <ul>
        <li>${it('Se il governo investe nei treni, le emissioni diminuiranno.')} (future)</li>
        <li>${it('Se vedi della plastica sulla spiaggia, raccoglila.')} (command)</li>
        <li>${it('Se piove, il fiume cresce.')} (present: what always happens)</li>
      </ul>
      <p>Italian may also put the future on both sides: ${it('Se pioverà, annulleremo la gita.')} What it never does is put the conditional after ${it('se')}: ${it('se pioverebbe')} is a classic error. In an essay, real conditions make predictions you can defend: ${it('Se le città chiudono il centro, l’aria migliorerà.')}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'realsi', look: {}, scene: 'real',
    fig: 'The condition, then its result',
  },
  {
    kicker: '6.6 · hypothetical conditions', title: 'If it were so: se + imperfect subjunctive', sub: 'imagining, proposing, regretting',
    body: `
      <p class="lede">A <b>hypothetical</b> condition, one that is not true now or is unlikely, takes the imperfect subjunctive (${it('congiuntivo imperfetto')}) after ${it('se')} and the conditional in the result.</p>
      <p>The lever in the figure flips one sentence from real to hypothetical; the condition changes first, then the result:</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="it">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>The facts did not change; the speaker’s view of them did. The first sentence treats more buses as a real possibility, the second as something the city does not have.</p>
      <p>A condition about the past that did not happen takes the pluperfect subjunctive, and a conditional (present or past) in the result: ${it(M.PAST.it)} (${M.PAST.en})</p>
      <p>On the essay, the hypothetical is the natural way to propose: ${it('Se le città potenziassero i mezzi pubblici, nessuno avrebbe bisogno dell’auto.')} It is also a structure the language-control row notices.</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: 'One lever: real or hypothetical',
  },
  {
    kicker: '6.7 · the imperfect subjunctive', title: 'The imperfect subjunctive', sub: 'one rule for almost every verb',
    body: `
      <p class="lede">The imperfect subjunctive is built on the imperfetto, so it has very few irregular verbs of its own.</p>
      <p>Take the ${it('imperfetto')}’s stem (${it('parla-vo, ave-vo, dormi-vo')}) and add ${it('-ssi, -ssi, -sse, -ssimo, -ste, -ssero')}. The board lights one person at a time:</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="it">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="it">${p}</td>${M.VERBS.map(v => `<td lang="it">${M.imperf(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>Verbs with a long imperfetto stem keep it: ${it('fare → facevo → facessi')}, ${it('dire → dicevo → dicessi')}, ${it('bere → bevevo → bevessi')}. The real irregulars are few: ${it('essere → fossi')}, ${it('dare → dessi')}, ${it('stare → stessi')}.</p>
      <p>Where it appears besides ${it('se')}:</p>
      <ul>${M.TRIGGERS.map(([w, e]) => `<li>${w}: ${it(e)}</li>`).join('')}</ul>`,
    cam: { target: [ST.imperf, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'conj', look: {}, scene: 'imperf',
    fig: 'Three verbs, a person at a time',
  },
  {
    kicker: '6.8 · cohesive devices', title: 'Connectors', sub: 'the word between two ideas',
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="it">${c.a} <b>${c.c}</b> ${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${it('Tuttavia')} and ${it('però')} turn against what came before; ${it('invece')} sets two things side by side.</li>
        <li>${it('Sebbene')}, ${it('benché')} and ${it('nonostante')} take the subjunctive (${it('sebbene costi di più')}); ${it('anche se')} takes the indicative (${it('anche se costa di più')}).</li>
        <li>For sequence: ${it('in primo luogo, in secondo luogo, infine')}; to conclude: ${it('in conclusione, insomma')}; to give an example: ${it('per esempio, cioè')}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${it('inoltre')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: 'Same clauses, different relation',
  },
  {
    kicker: '6.9 · the essay and its sources', title: 'The prompt and three sources', sub: 'an audio, an article, a chart',
    body: `
      <p class="lede">The Argumentative Essay (15% of the exam, 10 points, 55 minutes) gives a question and three sources that take different views, one of them audio heard twice. You take a position and defend it with all three.</p>
      <p>A full practice prompt, in the exam’s stable wording (CED p. 100), written for Atlas (the city and its numbers are hypothetical). Closing a historic centre is an Italian question: most Italian cities keep a ${it('ZTL')}, a ${it('zona a traffico limitato')}, where private cars need a permit.</p>
      <p lang="it">${M.STABLE} <b>${M.PROMPT}</b></p>
      <p><b>Fonte 1</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, 'Listen to Fonte 1', 'report', M.LANG, 2)}
      <p><b>Fonte 2</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="it">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Fonte 3</b>, ${M.SOURCES[2].name}:</p>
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
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="it">${c.it}</td><td lang="it">${c.srcs.map(x => `Fonte ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in Italian: ${it('secondo la Fonte 3, …')}; ${it('come afferma l’autore dell’articolo, …')}; ${it('il servizio (Fonte 1) mostra che…')}; a short quotation in ${it('« »')} or a paraphrase. The prompt allows citing by number, title or author.</p>
      <p>Then turn the claims into a position: ${it(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: 'Each claim tied to its evidence',
  },
  {
    kicker: '6.11 · organizing the essay', title: 'The essay, paragraph by paragraph', sub: 'a worked final draft',
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="it">${p.it}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${it('a patto che…')}, followed by the subjunctive), which the scoring allows; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${it('è vero… tuttavia…')}); the conclusion ends on a hypothetical (${it('Se le città potenziassero…, nessuno dovrebbe…')}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: 'Five paragraphs, laid out',
  },
  {
    kicker: '6.12 · the scoring guidelines', title: 'How the essay is scored', sub: `${M.TOTAL} points in five rows`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Two scoring notes change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it responds directly to the prompt.</li>
        <li>A response in English earns no position point and nothing for language.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written Italian, counts: final accents (${it('città, perché, più')}), ${it('è')} against ${it('e')}, apostrophes (${it('un’amica, po’, qual è')}), small letters for days, months, languages and nationalities (${it('il lunedì, a maggio, l’italiano, gli argentini')}). Keep the last six minutes to check them.</p>`,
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
        <li>Write in Italian from the start; translating from English costs time and shows in the language-control row.</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: 'The clock along the plan',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: 'Europe and the Americas in paper relief: Italy, and the countries where Italian emigrants settled.', facts: () => [['places pinned', `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.it} (${p.en}): ${p.what}.`, facts: () => [['country', p.has.join(' and ')]] }])),
  plays: { text: 'The recording along a time strip, played twice: the first play (blue) for the gist, the second (red) for details and attitude.', facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? 'second play' : 'first play']]; } },
  radio: { text: 'The audio report: Venice, the high tides and the MOSE barriers (written for Atlas).', facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: 'Minutes from each quarter to the centre, before (paper) and after (blue) the cable car (hypothetical).', facts: () => M.COMMUTE.map(r => [r.quarter, `${r.before} → ${r.after}`]) },
  left: { text: 'The quarter with no station: almost no change. The article’s complaint, in a number.', facts: () => { const r = M.COMMUTE.find(x => !x.cable); return [[r.quarter, `${r.before} → ${r.after} min`]]; } },
  cable: { text: 'The cable car: four stations linking the hillside quarters to the metro.', facts: () => [['stations', '4']] },
  ties: { text: 'Each claim in the article tied to the chart row that bears it out.', facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: 'An unknown word (red) and its clues (blue): how long it lasts, and what it causes.', facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: 'A real condition: se + present, then the future. It may happen.', facts: () => [['', M.REAL.en]] },
  hyposi: { text: 'The same sentence, real or hypothetical: se + imperfect subjunctive, then the conditional.', facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: 'The speaker’s choice: treat the condition as possible, or as not so.', facts: () => [['real', 'se + present'], ['hypothetical', 'se + congiuntivo imperfetto']] },
  conj: { text: 'The imperfect subjunctive: the imperfetto’s stem plus -ssi, -ssi, -sse, -ssimo, -ste, -ssero.', facts: s => { const k = M.turn(s, 'imperf', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.imperf(v, k)).join(' · ')]]; } },
  connector: { text: 'A connector between two clauses: change it and the relation changes.', facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: 'The essay question: take a position on it.', facts: () => [['prompt', M.PROMPT]] },
  three: { text: 'The three sources: an audio report (heard twice), an opinion article, a chart.', facts: () => M.SOURCES.map(s => [s.it, s.name]) },
  claimties: { text: 'Three claims, each tied to the sources that support it. Every source used at least once.', facts: () => M.CLAIMS.map(c => [c.it, c.srcs.join(' + ')]) },
  paras: { text: 'The essay’s five paragraphs, in order.', facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `The scoring guidelines’ five rows, ${M.TOTAL} points in all.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `The ${M.MINUTES} minutes: the ${M.COUNTDOWN}-minute countdown, then a suggested plan.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: 'Where the clock is.', facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
