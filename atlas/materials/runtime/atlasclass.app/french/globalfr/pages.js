// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="fr">quartier</th><th lang="fr">avant (min)</th><th lang="fr">après (min)</th><th lang="fr">station</th></tr>${M.COMMUTE.map(r => `<tr><td lang="fr">${r.q}</td><td>${r.before}</td><td>${r.after}</td><td lang="fr">${r.tram ? 'oui' : 'non'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="fr">Valmont</th><th lang="fr">avant la fermeture</th><th lang="fr">deux ans après</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="fr">${k}</td><td>${a.toLocaleString('fr-FR')}</td><td>${b.toLocaleString('fr-FR')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Global contexts', sub: 'the natural world, change, and the argumentative essay',
    body: `
      <p class="lede">The last unit asks how the world’s large questions (climate, energy, transport, disasters, policy) reach French-speaking communities, and what people do about them.</p>
      <p>Its essential questions: ${fr('Comment les phénomènes mondiaux influencent-ils les communautés francophones ?')} and ${fr('Quel rôle les individus jouent-ils dans la compréhension et la réponse aux phénomènes mondiaux ?')} (How do global phenomena affect French-speaking communities, and what role do individuals play in understanding and responding to them?)</p>
      <p>The figure pins six places, each lit with the land around it:</p>
      <ul>${M.PLACES.map(p => `<li>${fr(p.fr)} (${p.where}): ${p.what}.</li>`).join('')}</ul>
      <p>The unit’s recommended contexts are Global Communication, the Natural World, History, Policy and Planning, and Transportation. It is also the course’s capstone: it practises every interpretive learning objective, and every skill the <b>Argumentative Essay</b> scores. The second half of this chapter builds one essay from its sources to its final draft.</p>`,
    cam: { target: [ST.map + 3, 0, 0], az: 0, el: 64, dist: 80 }, lit: 'p0', look: {}, scene: 'map',
    fig: 'Six places, one world',
  },
  {
    kicker: '6.1 · audio report', title: 'An audio report, heard twice', sub: 'gist first, then details and attitude',
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Senegalese voices (the village is hypothetical; the Great Green Wall is real):</p>
      ${say(M.REPORT, 'Listen to the report', 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map((p, i) => `<li><b>The ${p.name}</b> (${i ? 'red' : 'blue'} in the figure): ${p.listen}. Notes like ${p.notes.map(fr).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${fr(M.REPORT.at(-1)[1])} The tone is not despair but resolve: the drought accepted, staying and planting chosen.</p>
      <p>Note-taking that works in French: abbreviate as French students do (${fr('bcp')} for ${fr('beaucoup')}, ${fr('pcq')} for ${fr('parce que')}, ${fr('qqch')} for ${fr('quelque chose')}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: 'Two hearings, two kinds of notes',
  },
  {
    kicker: '6.2 · article and chart', title: 'Article and chart', sub: 'a tram line, in words and in numbers',
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Trams came back to French-speaking cities as mass transit: Nantes reopened a line in 1985, and Casablanca’s tram opened in 2012. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four quartiers to the center:</p>
      ${commute}
      <p>The figure draws each quartier’s time before (paper) and after (blue), and the tram running its line behind. One bar barely moves: ${fr(M.COMMUTE.find(r => !r.tram).q)} (red), the quartier without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.tram, 1.6, -3], az: -10, el: 38, dist: 54 }, lit: 'left', look: {}, scene: 'tram',
    fig: 'The quartier the tram missed',
  },
  {
    kicker: '6.3 · drawing conclusions', title: 'Connecting two sources', sub: 'a claim in the article, a number in the chart',
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${fr('D’après l’article et le tableau, …')}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="fr">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${fr('Les quartiers desservis mettent environ deux fois moins de temps, mais les Hauts-de-Brune n’ont presque rien gagné : c’est pourquoi leurs habitants se plaignent.')} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${fr('le tramway a réduit la pollution')}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 44 }, lit: 'ties', look: {}, scene: 'link',
    fig: 'Each claim tied to its number',
  },
  {
    kicker: '6.4 · words in context', title: 'A word you don’t know', sub: 'letting the sentence define it',
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${fr(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${fr('des mois de')} says it lasts a long time, and ${fr('rationner l’eau')} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${fr('donc, c’est pourquoi, par conséquent')} link the word to what it does.</li>
        <li><b>Contrast</b>: ${fr('mais, pourtant, en revanche')} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${fr('dé-')} (undo: ${fr('défaire')}), ${fr('re-/ré-')} (again: ${fr('reboiser')}, to replant a forest), ${fr('-eur/-euse')} (a person: ${fr('vendeur')}), ${fr('-té')} (an abstract noun: ${fr('pauvreté')}), ${fr('-ment')} on an adjective (an adverb: ${fr('rapidement')}), ${fr('en-/em-')} + adjective or noun (to make or become: ${fr('enrichir')}, ${fr('embellir')}).</li>
        <li><b>Cognates, with care</b>: ${fr('la pollution')} is pollution, but ${fr('actuellement')} means currently, ${fr('éventuellement')} possibly, ${fr('une librairie')} a bookshop, and ${fr('sensible')} sensitive.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: 'The clues around the word',
  },
  {
    kicker: '6.5 · real conditions', title: 'If it happens: si + présent', sub: 'conditions that may come true',
    body: `
      <p class="lede">Arguments run on conditions: if this is done, that will follow. French marks how likely the condition is by the tense after ${fr('si')}.</p>
      <p>A <b>real</b> condition, one that may happen, takes the present after ${fr('si')}, and the future (or a command, or the present) in the result: ${fr(M.REAL.words.join(' '))} (${M.REAL.en}) In the figure the condition (blue) rises, and the result (red) follows it.</p>
      <ul>
        <li>${fr('Si le gouvernement investit dans les trains, les émissions baisseront.')} (futur)</li>
        <li>${fr(M.SI[0].fr)} (impératif)</li>
        <li>${fr('Si on chauffe la glace, elle fond.')} (présent: what always happens)</li>
      </ul>
      <p>The rule English speakers break most: <b>never the future or the conditional straight after ${fr('si')}</b>. ${fr('Si il pleuvra')} and ${fr('si il pleuvrait')} are both wrong (and ${fr('si il')} elides to ${fr('s’il')}; ${fr('si elle')} does not). French has no subjunctive after ${fr('si')} either, unlike Spanish. In an essay, real conditions make predictions you can defend: ${fr('Si les villes ferment le centre, l’air s’améliorera.')}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'realsi', look: {}, scene: 'real',
    fig: 'The condition, then its result',
  },
  {
    kicker: '6.6 · hypothetical conditions', title: 'If it were so: si + imparfait', sub: 'imagining and proposing',
    body: `
      <p class="lede">A <b>hypothetical</b> condition, one that is not true now or is unlikely, takes the <b>imparfait</b> after ${fr('si')} and the <b>conditionnel présent</b> in the result. Never the conditional after ${fr('si')} itself.</p>
      <p>The lever in the figure flips one sentence from real to hypothetical; the condition changes first, then the result:</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="fr">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>The facts did not change; the speaker’s view of them did. The first sentence treats more buses as a real possibility, the second as something the city does not have.</p>
      <ul>
        <li>The <b>imparfait</b>: the ${fr('nous')} form of the present minus ${fr('-ons')}, plus ${fr('-ais, -ais, -ait, -ions, -iez, -aient')} (${fr('nous avons → j’avais')}; ${fr('nous finissons → je finissais')}). Only ${fr('être')} is irregular: ${fr('j’étais')}.</li>
        <li>The <b>conditionnel</b>: the future stem plus the same endings (${fr('laisser → je laisserais')}; ${fr('avoir → j’aurais')}, ${fr('être → je serais')}, ${fr('faire → je ferais')}, ${fr('pouvoir → je pourrais')}).</li>
      </ul>
      <p>On the essay, the hypothetical is the natural way to propose: ${fr('Si les villes développaient les transports en commun, personne n’aurait besoin de sa voiture.')} It is also a structure the language-control row notices.</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: 'One lever: real or hypothetical',
  },
  {
    kicker: '6.7 · unreal past conditions', title: 'If it had been so: si + plus-que-parfait', sub: 'the conditionnel passé, for regret and for hindsight',
    body: `
      <p class="lede">A condition about the past that did not happen takes the <b>plus-que-parfait</b> after ${fr('si')} and the <b>conditionnel passé</b> in the result: ${fr(M.PAST.fr)} (${M.PAST.en})</p>
      <p>The three patterns side by side:</p>
      <table class="data"><tr><th>condition</th><th>after si</th><th>in the result</th><th></th></tr>${M.SI.map(r => `<tr><td>${r.kind}</td><td lang="fr">${r.si}</td><td lang="fr">${r.res}</td><td lang="fr">${r.fr}</td></tr>`).join('')}</table>
      <p>The conditionnel passé is ${fr('avoir')} or ${fr('être')} in the conditional, then the past participle. Verbs that take ${fr('être')} in the passé composé take it here too, and their participle agrees with the subject. The board lights one person at a time:</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="fr">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="fr">${p}</td>${M.VERBS.map(v => `<td lang="fr">${M.condPast(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>The plus-que-parfait is built the same way with the imparfait of the auxiliary: ${fr('si nous avions su')}, ${fr('si elle était partie')}. The mix is allowed when a past cause has a present result: ${fr('Si on avait planté ces arbres il y a vingt ans, il ferait moins chaud aujourd’hui.')}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'past',
    fig: 'Two verbs, a person at a time',
  },
  {
    kicker: '6.8 · cohesive devices', title: 'Connectors', sub: 'the word between two ideas',
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="fr">${c.a} <b>${c.c}</b>${c.c.endsWith('’') ? '' : ' '}${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${fr('Cependant')}, ${fr('pourtant')} and ${fr('toutefois')} turn against what came before; ${fr('en revanche')} (in speech also ${fr('par contre')}) sets two things side by side.</li>
        <li>${fr('Bien que')} and ${fr('quoique')} always take the subjunctive, fact or not: ${fr('bien qu’il soit plus cher')} (although it is more expensive). ${fr('Même si')} takes the indicative: ${fr('même s’il est plus cher')}.</li>
        <li>For consequence: ${fr('donc')} inside the sentence, ${fr('par conséquent')} or ${fr('c’est pourquoi')} to open one. For sequence: ${fr('d’abord, ensuite, enfin')}; to conclude: ${fr('en conclusion, en somme')}; to give an example: ${fr('par exemple, autrement dit')}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${fr('de plus')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: 'Same clauses, different relation',
  },
  {
    kicker: '6.9 · the essay and its sources', title: 'The prompt and three sources', sub: 'an audio, an article, a chart',
    body: `
      <p class="lede">The Argumentative Essay (15% of the exam, 10 points, 55 minutes) gives a question and three sources that take different views, one of them audio heard twice. You take a position and defend it with all three.</p>
      <p>The instructions open the same way every year: ${fr(M.INSTR)} A full practice prompt, written for Atlas (the city and its numbers are hypothetical):</p>
      <p lang="fr"><b>${M.PROMPT}</b></p>
      <p><b>Source 1</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, 'Listen to Source 1', 'report', M.LANG, 2)}
      <p><b>Source 2</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="fr">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Source 3</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>Read all three before choosing a side, and note what each is for: the audio gives voices (a baker, doctors, older residents), the article an objection, the chart the numbers that test both.</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: 'Three sources, dealt out',
  },
  {
    kicker: '6.10 · claims and evidence', title: 'Tying claims to sources', sub: 'every source used, every claim supported',
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="fr">${c.fr}</td><td>${c.srcs.map(x => `Source ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in French: ${fr('selon la Source 3, …')}; ${fr('comme l’affirme l’auteur de l’article, …')}; ${fr('le reportage (Source 1) montre que…')}; a short quotation in ${fr('« … »')} or a paraphrase. The CED allows citing by title, author or source number.</p>
      <p>Then turn the claims into a position: ${fr(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: 'Each claim tied to its evidence',
  },
  {
    kicker: '6.11 · organizing the essay', title: 'The essay, paragraph by paragraph', sub: 'a worked final draft',
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="fr">${p.fr}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${fr('à condition de…')}), which the scoring notes allow; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${fr('certes… cependant…')}); the conclusion ends on a hypothetical (${fr('Si les villes développaient…, personne ne devrait…')}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: 'Five paragraphs, laid out',
  },
  {
    kicker: '6.12 · the scoring guidelines', title: 'How the essay is scored', sub: `${M.TOTAL} points in five rows`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Scoring notes from the CED that change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it directly responds to the prompt.</li>
        <li>A response in English earns no position point, and one mostly in English earns no language-control points.</li>
        <li>Language copied straight from the sources, without paraphrase or summary, earns no language-control points: quote briefly, then say it in your own words.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written French, counts: accents (${fr('à, où, déjà, très, forêt')}), the space before ${fr(': ; ? !')} and inside ${fr('« »')}, and lower case for days, months, languages and adjectives of nationality (${fr('le lundi, en mai, le français, une ville française')}), but a capital for the people (${fr('les Français, les Québécois')}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: 'Five rows, ten points',
  },
  {
    kicker: 'Exam · the Argumentative Essay', title: 'The 55 minutes', sub: 'countdown, two hearings, plan, write, revise',
    body: `
      <p class="lede">On the exam the essay has ${M.MINUTES} minutes. Before the audio plays, a ${M.COUNTDOWN}-minute countdown appears: read the prompt and the two written sources while you wait (${fr('Lisez les instructions, le sujet de l’essai et les sources écrites en attendant le début de l’audio.')}).</p>
      <p>The figure walks a clock along a suggested plan (Atlas’s split; only the countdown is the College Board’s):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} min</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>During the countdown, underline in each written source one fact you could use and one you would have to answer.</li>
        <li>Use the two hearings as the report page did: gist first, then the details and the speakers’ attitudes.</li>
        <li>Plan on paper before writing: the position in one sentence, three claims, a source for each, one concession.</li>
        <li>Write in French from the start; translating from English costs time and shows in the language-control row.</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: 'The clock along the plan',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: 'The Atlantic world: Europe, Africa and the Americas, in paper relief.', facts: () => [['places pinned', `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.fr} (${p.en}): ${p.what}.`, facts: () => [['where', p.where]] }])),
  plays: { text: 'The recording along a time strip, played twice: the first play (blue) for the gist, the second (red) for details and attitude.', facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? 'second play' : 'first play']]; } },
  radio: { text: 'The audio report: a Sahel village and its garden (written for Atlas, Senegalese voices).', facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: 'Minutes from each quartier to the center, before (paper) and after (blue) the tram (hypothetical).', facts: () => M.COMMUTE.map(r => [r.q, `${r.before} → ${r.after}`]) },
  left: { text: 'Les Hauts-de-Brune: no station, so almost no change. The article’s complaint, in a number.', facts: () => { const r = M.COMMUTE.find(x => !x.tram); return [[r.q, `${r.before} → ${r.after} min`]]; } },
  tram: { text: 'The tram line, linking the northern quartiers to the railway station.', facts: () => [['stations', `${M.STATIONS}`]] },
  ties: { text: 'Each claim in the article tied to the chart row that bears it out.', facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: 'An unknown word (red) and its clues (blue): how long it lasts, and what it causes.', facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: 'A real condition: si + présent, then the futur. It may happen.', facts: () => [['', M.REAL.en]] },
  hyposi: { text: 'The same sentence, real or hypothetical: si + imparfait, then the conditionnel.', facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: 'The speaker’s choice: treat the condition as possible, or as not so.', facts: () => [['real', 'si + présent'], ['hypothetical', 'si + imparfait']] },
  conj: { text: 'The conditionnel passé: avoir or être in the conditional, then the past participle (with être, it agrees).', facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.condPast(v, k)).join(' · ')]]; } },
  connector: { text: 'A connector between two clauses: change it and the relation changes.', facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: 'The essay question: take a position on it.', facts: () => [['prompt', M.PROMPT]] },
  three: { text: 'The three sources: an audio report (heard twice), an opinion article, a chart.', facts: () => M.SOURCES.map(s => [s.fr, s.name]) },
  claimties: { text: 'Three claims, each tied to the sources that support it. Every source used at least once.', facts: () => M.CLAIMS.map(c => [c.fr, c.srcs.join(' + ')]) },
  paras: { text: 'The essay’s five paragraphs, in order.', facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `The scoring guidelines’ five rows, ${M.TOTAL} points in all.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `The ${M.MINUTES} minutes: the ${M.COUNTDOWN}-minute countdown, then a suggested plan.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: 'Where the clock is.', facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
