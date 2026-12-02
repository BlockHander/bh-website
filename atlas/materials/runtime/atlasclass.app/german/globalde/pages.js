// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST, mapX, mapZ } from './world.js';
import { listen } from '/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const shares = `<table class="data"><tr><th lang="de">Stadtteil</th><th lang="de">vorher</th><th lang="de">nachher</th><th lang="de">Radschnellweg</th></tr>${M.SHARE.map(r => `<tr><td lang="de">${r.area}</td><td>${r.before}%</td><td>${r.after}%</td><td lang="de">${r.route ? 'ja' : 'nein'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="de">Testabschnitt Wendburg</th><th lang="de">vor dem Tempolimit</th><th lang="de">zwei Jahre danach</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="de">${k}</td><td>${a}</td><td>${b}</td></tr>`).join('')}</table>`;
const R = M.REAL, H = M.HYPO;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Global contexts', sub: 'one river, six countries, and the argumentative essay',
    body: `
      <p class="lede">The last unit asks how the world’s large questions (climate, transport, history, policy) reach German-speaking communities, and what people do about them.</p>
      <p>Its essential questions, as the CED gives them: ${de('Wie wirken sich globale Phänomene auf deutschsprachige Regionen aus?')} and ${de('Welche Rolle können individuelle Personen beim Verstehen von und im Umgang mit globalen Phänomenen spielen?')} (How do global phenomena affect German-speaking regions, and what role can individuals play in understanding and responding to them?)</p>
      <p>The figure follows one thing that crosses borders: ${de('der Rhein')}, the Rhine, past ${M.COUNTRIES} countries.</p>
      <ul>${M.STOPS.map(s => `<li>${de(s.de)}: ${s.what}.</li>`).join('')}</ul>
      <p>The river is a global context in itself: water from Alpine glaciers, ships carrying goods between Switzerland and the sea, borders that are drawn along it. The unit’s recommended contexts are Global Communication, the Natural World, History, Policy and Planning, and Transportation.</p>
      <p>It is also the course’s capstone: it practises every interpretive learning objective, and every skill the <b>Argumentative Essay</b> scores. The second half of this chapter builds one essay from its sources to its final draft.</p>`,
    cam: { target: [mapX(7), 0, mapZ(49.4)], az: 0, el: 62, dist: 100 }, lit: 'rhine', look: {}, scene: 'map',
    fig: 'The Rhine, from the Alps to the sea',
  },
  {
    kicker: '6.1 · audio report', title: 'An audio report, heard twice', sub: 'gist first, then details and attitude',
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Swiss voices (the village is hypothetical; the shrinking of Swiss glaciers is real and measured every year):</p>
      ${say(M.REPORT, 'Listen to the report', 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>The ${p.name}</b> (${p.name === 'first play' ? 'blue' : 'red'} in the figure): ${p.listen}. Notes like ${p.notes.map(de).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${de('Das Eis können wir nicht auf den Berg zurückbringen. Aber wir können entscheiden, wie wir ohne es leben.')} The tone is not despair but resolve: the loss accepted, the response chosen.</p>
      <p>Two things to expect from Swiss speakers: the written standard has no ${de('ß')} (${de('Grossvater')}, not ${de('Großvater')}), and Swiss Standard German has its own words (${de('das Velo')} for the bicycle). The grandfather’s words come as reported speech, ${de('der Gletscher sei unser Wasserspeicher')}: the Konjunktiv I (${de('sei')}) marks what someone else said.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: 'Two hearings, two kinds of notes',
  },
  {
    kicker: '6.2 · article and chart', title: 'Article and chart', sub: 'a cycle highway, in words and in numbers',
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Cycle highways (${de('Radschnellwege')}) are a real policy in German cities: wide, nearly signal-free routes for commuters. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives the share of trips made by bike in four districts:</p>
      ${shares}
      <p>The figure draws each district’s share before (paper) and after (blue), and a commuter on the route behind. One bar barely moves: the Südstadt (red), the district the route does not reach. The chart shows a gap the article only reports as a complaint in its last line.</p>
      <p>Read the numbers in German: ${de('Prozent')}, ${de('der Anteil')} (the share), ${de('stieg von 9 auf 21 Prozent')} (rose from 9 to 21 percent), ${de('hat sich mehr als verdoppelt')} (more than doubled).</p>`,
    cam: { target: [ST.bike, 2.2, -1], az: -10, el: 22, dist: 50 }, lit: 'left', look: {}, scene: 'bike',
    fig: 'The district the route missed',
  },
  {
    kicker: '6.3 · drawing conclusions', title: 'Connecting two sources', sub: 'a claim in the article, a number in the chart',
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${de('Laut dem Artikel und der Grafik …')}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="de">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone: ${de('In den Stadtteilen mit Radschnellweg fahren mehr als doppelt so viele Menschen Rad, aber in der Südstadt hat sich fast nichts verändert: Deshalb sind die Leute dort unzufrieden.')} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${de('Der Radschnellweg hat die Luft verbessert')}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: 'Each claim tied to its number',
  },
  {
    kicker: '6.4 · words in context', title: 'A word you don’t know', sub: 'letting the sentence, and the word’s parts, define it',
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${de(M.CONTEXT.words.join(' '))} The figure lights the clues (blue) around the unknown word (red): ${de('nach Wochen der')} says it lasts a long time, and ${de('das Wasser rationieren')} says what it causes. A long spell that forces water rationing: a <b>${M.CONTEXT.en}</b>.</p>
      <p>German gives you a second clue inside the word: ${de('trocken')} (dry) + ${de('-heit')} (a noun ending) is dryness. Long words are often compounds of short ones you know; read them from the end, because the last part names the thing (${de('die Wasserknappheit')}: water + scarcity, a scarcity of water).</p>
      <ul>
        <li><b>Noun endings</b>: ${de('-heit, -keit, -ung, -schaft')} make nouns (${de('die Sicherheit')}, safety; ${de('die Erwärmung')}, warming).</li>
        <li><b>Prefixes</b>: ${de('un-')} (not: ${de('unsicher')}), ${de('ver-')} often a change or a loss (${de('verschwinden')}, to disappear), ${de('-los')} without (${de('arbeitslos')}).</li>
        <li><b>Cause and contrast</b>: ${de('deshalb, darum')} link the word to its effect; ${de('aber, sondern, dagegen')} tell you it means the opposite of something you know.</li>
        <li><b>Cognates, with care</b>: ${de('das Klima')} is the climate, but ${de('das Gift')} is poison, ${de('aktuell')} means current, and ${de('eventuell')} means possibly.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 70 }, lit: 'ctx', look: {}, scene: 'context',
    fig: 'The clues around the word',
  },
  {
    kicker: '6.5 · real conditions', title: 'If it happens: wenn + present', sub: 'and where the verbs go',
    body: `
      <p class="lede">Arguments run on conditions: if this is done, that will follow. In German a condition also moves the verbs, and the figure shows both moves.</p>
      <p>Start from two plain sentences: ${de(R.plainDe)} Joined with ${de('wenn')}:</p>
      <p>${de(R.de)} (${R.en})</p>
      <ul>
        <li><b>In the wenn-clause the verb goes to the end</b> (blue): ${de('wenn es morgen regnet')}. ${de('Wenn')} is a subordinating conjunction, like ${de('weil, dass, obwohl')}.</li>
        <li><b>The whole wenn-clause then counts as the first element</b> of the sentence, so the main clause opens with its verb (red), the verb in second place: ${de('…, sagen wir den Ausflug ab')}, never ${de('…, wir sagen den Ausflug ab')}.</li>
        <li>The separable prefix stays at the end: ${de('absagen')} → ${de('sagen … ab')}.</li>
      </ul>
      <p>A real condition, one that may happen, takes the present on both sides (or the future with ${de('werden')}, or a command): ${de('Wenn die Stadt mehr Radwege baut, fahren mehr Menschen Rad.')} ${de('Wenn du Müll im Wald siehst, nimm ihn mit.')} In an essay, real conditions make predictions you can defend.</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 50 }, lit: 'wenn', look: {}, scene: 'real',
    fig: 'Two clauses become one',
  },
  {
    kicker: '6.6 · hypothetical conditions', title: 'If it were so: the Konjunktiv II', sub: 'hätte, wäre, würde',
    body: `
      <p class="lede">A <b>hypothetical</b> condition, one that is not true now or is unlikely, takes the Konjunktiv II: ${de('hätte')}, ${de('wäre')}, or ${de('würde')} + infinitive.</p>
      <p>The lever flips one sentence from real to hypothetical; the condition’s verb changes, and in the result ${de('würden')} takes the second place while the infinitive (red) goes to the very end:</p>
      <table class="data"><tr><td lang="de">${H.realDe}</td><td>${H.realEn}</td></tr><tr><td lang="de">${H.hypoDe}</td><td>${H.hypoEn}</td></tr></table>
      <p>The facts did not change; the speaker’s view of them did. The forms to know:</p>
      <table class="data"><tr><th></th>${M.KII.map(v => `<th lang="de">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="de">${p}</td>${M.KII.map(v => `<td lang="de">${v.forms[r]}</td>`).join('')}</tr>`).join('')}</table>
      <p>Use ${de('wäre')} and ${de('hätte')} rather than ${de('würde sein')} or ${de('würde haben')}; for most other verbs, ${de('würde')} + infinitive. The modal verbs have their own forms: ${M.MODALS.map(([a, b]) => `${de(a)} → ${de(b)}`).join(', ')}.</p>
      <p>A condition about the past that did not happen: ${de('hätte')} or ${de('wäre')} + past participle: ${de(M.PAST.de)} (${M.PAST.en})</p>
      <p>On the essay, the Konjunktiv II is the natural way to propose and to be polite about it: ${de('Es wäre sinnvoll, …')}, ${de('Die Regierung sollte …')}, ${de('Man könnte …')}.</p>`,
    cam: { target: [ST.hypo - 0.5, 0.6, 0.4], az: 0, el: 40, dist: 82 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: 'One lever: real or hypothetical',
  },
  {
    kicker: '6.7 · the genitive in formal writing', title: 'The genitive', sub: 'wegen des Regens, trotz der Kosten',
    body: `
      <p class="lede">German has four cases, and the genitive is the one you will read far more than you hear. Formal writing, and the essay, expects it after a handful of prepositions.</p>
      <p>In everyday speech many Germans say ${de('wegen dem Regen')} (dative). In writing it is ${de('wegen des Regens')}: genitive. The figure flips each phrase from spoken to written, the article tile (red) carrying the case:</p>
      <table class="data">${M.GEN.map(g => `<tr><td lang="de">${g.prep} ${g.dat.join(' ')}</td><td lang="de">${g.prep} ${g.gen.join(' ')}</td><td>${g.en}</td></tr>`).join('')}</table>
      <p>The genitive articles:</p>
      <table class="data">${M.ARTICLES.map(([g, e, r]) => `<tr><td>${g}</td><td lang="de">${e}</td><td>${r}</td></tr>`).join('')}</table>
      <ul>
        <li>Prepositions with the genitive: ${de('wegen')} (because of), ${de('trotz')} (despite), ${de('während')} (during), ${de('statt')} (instead of), ${de('innerhalb, außerhalb')} (inside, outside of), ${de('aufgrund')} (on the basis of).</li>
        <li>The genitive also shows possession: ${de('die Ufer des Rheins')} (the banks of the Rhine), ${de('die Zukunft der Städte')}.</li>
        <li>Masculine and neuter nouns add ${de('-s')} (or ${de('-es')} after s, ß, z: ${de('des Flusses')}).</li>
      </ul>
      <p>On the essay, one or two correct genitives (${de('trotz der hohen Kosten')}) show the varied structures the language-control row looks for.</p>`,
    cam: { target: [ST.gen, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'genitive', look: {}, scene: 'gen',
    fig: 'Spoken dative, written genitive',
  },
  {
    kicker: '6.8 · cohesive devices', title: 'Connectors and the verb', sub: 'three kinds, three word orders',
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. In German, choosing a connector also chooses where the verb goes.</p>
      <p>The figure changes one connector in each sentence, and the verb (red) moves:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="de">${c.aDe}</td><td lang="de">${c.bDe}</td><td>${c.rule}</td></tr>`).join('')}</table>
      <p>Every connector belongs to one of three kinds:</p>
      <table class="data">${M.KINDS.map(k => `<tr><td>${k.kind}</td><td lang="de">${k.words.join(', ')}</td><td lang="de">${k.eg}</td></tr>`).join('')}</table>
      <ul>
        <li>${de('Deshalb')} and ${de('trotzdem')} are adverbs: they take the first place themselves, so the verb follows at once.</li>
        <li>${de('Weil')} and ${de('obwohl')} open a subordinate clause: a comma before, the conjugated verb last.</li>
        <li>${de('Denn')} and ${de('weil')} both mean because, but only ${de('weil')} moves the verb.</li>
        <li>For sequence: ${de('erstens, zweitens, schließlich')}; to conclude: ${de('zusammenfassend, insgesamt')}; to give an example: ${de('zum Beispiel, das heißt')}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${de('außerdem')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.6], az: 0, el: 46, dist: 40 }, lit: 'connector', look: {}, scene: 'conn',
    fig: 'The connector moves the verb',
  },
  {
    kicker: '6.9 · the essay and its sources', title: 'The prompt and three sources', sub: 'a Hörtext, an Artikel, an Infografik',
    body: `
      <p class="lede">The Argumentative Essay (15% of the exam, 10 points, 55 minutes) gives a question and three sources that take different views, one of them audio heard twice. You take a position and defend it with all three.</p>
      <p>A full practice prompt, written for Atlas in the CED’s form (the test stretch and its numbers are hypothetical; that much of the Autobahn has no general speed limit, only a recommended 130 km/h, is real):</p>
      <p lang="de">${M.INSTR} <b>${M.PROMPT}</b></p>
      <p><b lang="de">${M.SOURCES[0].de}</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, 'Listen to Quellenmaterial 1', 'report', M.LANG, 2)}
      <p><b lang="de">${M.SOURCES[1].de}</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="de">${M.ESSAY_ARTICLE}</blockquote>
      <p><b lang="de">${M.SOURCES[2].de}</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>Read all three before choosing a side, and note what each is for: the audio gives voices (a commuter, the police, a car club), the article an objection, the chart the numbers that test both.</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: 'Three sources, dealt out',
  },
  {
    kicker: '6.10 · claims and evidence', title: 'Tying claims to sources', sub: 'every source used, every claim supported',
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="de">${c.de}</td><td>${c.srcs.map(x => `Quelle ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in German: ${de('laut Quelle 3 …')} or ${de('laut der Infografik …')}; ${de('wie der Artikel (Quelle 2) betont, …')}; ${de('im Hörtext berichtet die Polizei, dass …')}; a short quotation in ${de('„…“')}, or a paraphrase. The CED allows citing by title, author or source number.</p>
      <p>Then turn the claims into a position: ${de(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: 'Each claim tied to its evidence',
  },
  {
    kicker: '6.11 · organizing the essay', title: 'The essay, paragraph by paragraph', sub: 'a worked final draft',
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="de">${p.de}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${de('wenn der Staat gleichzeitig …')}), which the scoring notes allow; every body paragraph opens with its claim (${de('Erstens, Zweitens')}) and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${de('Es stimmt zwar, dass … Trotzdem …')}); the conclusion ends on a Konjunktiv II (${de('Wenn der Staat … investieren würde, müsste niemand …')}). It also reports speech in the Konjunktiv I (${de('er komme kaum später an')}), as German newspapers do.</p>`,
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
        <li>A qualified or conditional position (‘It depends…’) can still earn the position point, as long as it directly responds to the prompt.</li>
        <li>A response in English, or in any language other than German, earns no position point.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written German, counts:</p>
      <ul>
        <li>Every noun takes a capital: ${de('die Stadt, das Tempolimit, die Sicherheit')}; so does the formal ${de('Sie')}.</li>
        <li>Umlauts and ${de('ß')} (${de('größer, außerdem, Straße')}); if a keyboard lacks them, ${de('ae, oe, ue, ss')} are the accepted spellings.</li>
        <li>A comma before every subordinate clause: ${de('…, dass …')}, ${de('…, weil …')}, ${de('…, wenn …')}.</li>
        <li>Quotation marks ${de('„so“')}, and verbs in their places: second in a main clause, last in a subordinate one.</li>
      </ul>
      <p>Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: 'Five rows, ten points',
  },
  {
    kicker: 'Exam · the Argumentative Essay', title: 'The 55 minutes', sub: 'countdown, two hearings, plan, write, revise',
    body: `
      <p class="lede">On the exam the essay has ${M.MINUTES} minutes. Before the audio plays, a ${M.COUNTDOWN}-minute countdown appears; the instructions say, in German, to read the instructions, the prompt and the written sources while you wait (${de('Lesen Sie die Anweisungen, das Aufsatzthema und die schriftlichen Quellenmaterialien, während Sie auf den Beginn des Hörtextes warten.')}).</p>
      <p>The figure walks a clock along a suggested plan (Atlas’s split; only the countdown is the College Board’s):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} min</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>During the countdown, mark in each written source one fact you could use and one you would have to answer.</li>
        <li>Use the two hearings as the report page did: gist first, then the details and the speakers’ attitudes.</li>
        <li>Plan on paper before writing: the position in one sentence, three claims, a source for each, one concession.</li>
        <li>Write in German from the start; translating from English costs time and leaves English word order behind, with the verbs in the wrong places.</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: 'The clock along the plan',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const NAME = { Switzerland: 'Switzerland (die Schweiz)', Austria: 'Austria (Österreich)', Germany: 'Germany (Deutschland)', France: 'France (Frankreich)', Netherlands: 'the Netherlands (die Niederlande)' };
export const PLATES = {
  land: { text: 'Central and western Europe in paper relief.', facts: () => [['countries on the Rhine', `${M.COUNTRIES}`]] },
  rhine: { text: 'The Rhine, from its source in the Swiss Alps through Lake Constance and along the French–German border, across Germany and the Netherlands to the North Sea.', facts: s => [['now at', M.STOPS[M.stopNow(M.U(s, 'map'))].de]] },
  ...Object.fromEntries(['Switzerland', 'Austria', 'Germany', 'France', 'Netherlands'].map(c => [`c${c}`, { text: `${NAME[c]}: a country on the Rhine.`, facts: () => [['stops', M.STOPS.filter(s => s.has.includes(c)).map(s => s.de).join(', ')]] }])),
  ...Object.fromEntries(M.STOPS.map((s, i) => [`s${i}`, { text: `${s.de} (${s.en}): ${s.what}.`, facts: () => [['countries lit', s.has.length ? s.has.join(', ') : 'Liechtenstein, too small for the map’s tiles']] }])),
  plays: { text: 'The recording along a time strip, played twice: the first play (blue) for the gist, the second (red) for details and attitude.', facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? 'second play' : 'first play']]; } },
  radio: { text: 'The audio report: a mountain village whose summer water came from a glacier (written for Atlas, Swiss voices).', facts: () => [['lines', `${M.REPORT.length}`]] },
  shares: { text: 'The share of trips made by bike in each district, before (paper) and after (blue) the cycle highway (hypothetical).', facts: () => M.SHARE.map(r => [r.area, `${r.before}% → ${r.after}%`]) },
  left: { text: 'The Südstadt: the route does not reach it, so almost no change. The article’s complaint, in a number.', facts: () => { const r = M.SHARE.find(x => !x.route); return [[r.area, `${r.before}% → ${r.after}%`]]; } },
  route: { text: 'The cycle highway: wide, nearly free of traffic lights, from the northern districts to the main station.', facts: () => [['length', '12 km']] },
  ties: { text: 'Each claim in the article tied to the chart row that bears it out.', facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: 'An unknown word (red) and its clues (blue): how long it lasts, and what it causes.', facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? `${M.CONTEXT.parts.join(' + ')}: ${M.CONTEXT.en}` : '…']]; } },
  wenn: { text: 'A real condition. In the wenn-clause the verb goes to the end; the clause fills the first place, so the main clause starts with its verb.', facts: () => [['', M.REAL.de], ['', M.REAL.en]] },
  hyposi: { text: 'The same sentence, real or hypothetical: hätten in the condition, würden in second place in the result, the infinitive last.', facts: s => { const h = M.hypoU(M.U(s, 'hypo')).go > 0.5; return [['now', h ? M.HYPO.hypoDe : M.HYPO.realDe]]; } },
  lever: { text: 'The speaker’s choice: treat the condition as possible, or as not so.', facts: () => [['real', 'wenn + present'], ['hypothetical', 'wenn + Konjunktiv II']] },
  genitive: { text: 'A preposition that takes the genitive in writing; the article carries the case.', facts: s => { const g = M.GEN[M.turn(s, 'gen', M.GEN.length).k]; return [['spoken', `${g.prep} ${g.dat.join(' ')}`], ['written', `${g.prep} ${g.gen.join(' ')}`]]; } },
  connector: { text: 'Two sentences, one connector changed in each. Deshalb takes the first place, so the verb follows it; weil starts a subordinate clause, so the verb goes last.', facts: () => M.CONN.map(c => [`${c.from} → ${c.to}`, c.rule]) },
  prompt: { text: 'The essay question: take a position on it.', facts: () => [['prompt', M.PROMPT]] },
  three: { text: 'The three sources: an audio report (heard twice), an opinion article, a chart.', facts: () => M.SOURCES.map(s => [s.de, s.name]) },
  claimties: { text: 'Three claims, each tied to the sources that support it. Every source used at least once.', facts: () => M.CLAIMS.map(c => [c.de, c.srcs.join(' + ')]) },
  paras: { text: 'The essay’s five paragraphs, in order.', facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `The scoring guidelines’ five rows, ${M.TOTAL} points in all.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `The ${M.MINUTES} minutes: the ${M.COUNTDOWN}-minute countdown, then a suggested plan.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: 'Where the clock is.', facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
