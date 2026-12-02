// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German is set inside lang="de" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Goethe's (public domain; source in model.js); every other German
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const one = (t, label = 'Listen', lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="de">${lines.join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (written ${M.POEM.written})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Language and culture', sub: 'how a language carries the people who speak it',
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${de('Wie beeinflussen sich Sprache und Kultur gegenseitig?')}</p>
      <p>Start with one word: <i>hello</i>. German says it differently in each region, and the greeting tells you where you are. The figure lights them in turn:</p>
      <ul>${[...M.REGIONS, ...M.PINS].map(r => `<li><b>${r.name}</b> (${de(r.de)}): ${de(r.hi)}</li>`).join('')}</ul>
      <p>German is an official language in Germany, Austria, Switzerland (one of its four national languages, with French, Italian and Romansh), Liechtenstein (its only one) and Luxembourg (beside French and Luxembourgish). It is also one of Belgium’s three official languages, spoken in the east around Eupen, and is co-official in South Tyrol, in Italy. ${de('Moien')} is Luxembourgish, the everyday language there; German is a language of school, the press and the law.</p>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic expressions, write German’s conventions correctly, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map, 0, 2], az: 0, el: 64, dist: 92 }, lit: 'r3', look: {}, scene: 'map',
    fig: 'How German says hello',
  },
  {
    kicker: '2.1 · du ihr and Sie', title: 'Register as distance', sub: 'the same question to four listeners',
    body: `
      <p class="lede">Register is how formal you are with someone, and German builds it into the pronoun and the verb. The figure draws it as distance.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="de">${x.form}</td><td lang="de">${x.de}</td></tr>`).join('')}</table>
      <table class="data"><tr><th></th><th>used for</th><th lang="de">sein</th><th lang="de">haben</th><th lang="de">kommen</th></tr>${M.YOU.map(y => `<tr><td lang="de">${y.form}</td><td>${y.use}</td><td lang="de">${y.sein}</td><td lang="de">${y.haben}</td><td lang="de">${y.kommen}</td></tr>`).join('')}</table>
      <ul>
        <li>${de('Sie')} takes the same verb as ${de('sie')} (they) and is always written with a capital: ${de('Kommen Sie?')} It serves for one person or many.</li>
        <li>To use ${de('du')} is ${de('duzen')}; to use ${de('Sie')} is ${de('siezen')}. The switch is offered, not taken: the older or more senior person says ${de('Wollen wir uns duzen?')}</li>
        <li>Students say ${de('Sie')} to their teachers, with ${de('Herr')} or ${de('Frau')} and the surname: ${de('Frau Becker, haben Sie kurz Zeit?')}</li>
      </ul>
      <p>Register is also evidence when you read. A text that says ${de('du')} to its reader is aimed at young people or peers; one that says ${de('Sie')} (${de('Sehr geehrte Kundin, sehr geehrter Kunde, wir informieren Sie…')}) is formal, often a business or an institution. Questions on the intended audience (${de('An wen richtet sich der Text?')}) are often answered by the form of <i>you</i>.</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: 'The gap is the register',
  },
  {
    kicker: '2.2 · regional vocabulary', title: 'One thing, three words', sub: 'German in Germany, Austria and Switzerland',
    body: `
      <p class="lede">German has more than one standard. Austrian German and Swiss Standard German are correct written German, with their own words, and exam sources come from all three countries.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th lang="de">${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="de">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>In the figure a word lights red where it differs from Germany’s (blue). In Vienna a tomato is often ${de('der Paradeiser')}; in Switzerland a soft white roll is ${de('das Weggli')}. In German-speaking Switzerland people speak Swiss German dialects (${de('Schweizerdeutsch')}) in daily life and write Standard German, which is also what you will hear on Swiss news.</p>
      <p>The same order, in Vienna and in Zurich (written for Atlas):</p>
      ${M.VOICES.map(v => one(v.de, `Listen: ${v.where}`, v.lang)).join(' ')}
      <p>Regional words are not mistakes: the CED asks you to understand ‘a variety of speakers of the target language’. In your own writing, choose one variety and stay in it.</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: 'A row at a time',
  },
  {
    kicker: '2.3 · the intended audience', title: 'Who is it for?', sub: 'an article and a chart',
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="de">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): someone starting an apprenticeship (${de('die Lehre')}; an apprentice is ${de('ein Azubi')}, short for ${de('Auszubildende')}), addressed as ${de('du')}, and given advice (${de('Unser Tipp…')}). Clues to an audience: the form of address, what the text assumes you know, and what it asks you to do.</p>
      <p>The chart puts numbers on the article’s rule. Almost all (${M.CHART.rows[0][1]}%) say ${de('du')} to colleagues their own age, but only ${M.CHART.rows[2][1]}% to the boss: the ${de('Du')} has to be offered.</p>`,
    cam: { target: [ST.article + 4.9, 2.2, 0], az: -6, el: 12, dist: 84 }, lit: 'article', look: {}, scene: 'article',
    fig: 'The line that names its reader',
  },
  {
    kicker: '2.4 · point of view and attitude', title: 'Two points of view', sub: 'an audio report',
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: 'Listen to the report', kind: 'report' })}
      <p>A radio report written for Atlas: English words in German, ${de('Meeting')} or ${de('Besprechung')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${de(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${de('Ich sehe das ganz gelassen')} and ${de('Das Deutsche lebt')}; the journalist says ${de('Ich sehe das kritischer')} and ${de('Oft ist das einfach Bequemlichkeit')}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${de('Hauptsache, alle verstehen einander')}).</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${de('optimistisch, besorgt, kritisch, begeistert, gleichgültig, nostalgisch, ironisch, sachlich, gelassen')}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: 'Two views, one tie',
  },
  {
    kicker: '2.5 · tone in a literary text', title: 'Tone in a poem', sub: 'Goethe, Ein gleiches',
    body: `
      <p class="lede">Literary Text is a reading task type: a poem, a story, a scene. Tone questions ask what the voice feels, and the evidence is in the form as much as the words.</p>
      ${verse(M.POEM.lines)}
      ${one(M.POEM.lines.join(' '), 'Listen to the poem')}
      <p>Goethe (1749–1832) wrote these eight lines in ${M.POEM.written}, on the wall of a wooden hut on the Kickelhahn, a hill near Ilmenau in Thuringia; they appeared in his collected works under the title ${de('Ein gleiches')} (<i>another of the same</i>), after his first ${de('Wandrers Nachtlied')}, and are known by that name too. Over all the summits is rest; in the treetops you feel hardly a breath; the little birds are silent in the wood (blue in the figure). Then the poem turns to the reader: ${de('Warte nur, balde / Ruhest du auch')}, just wait, soon you too will rest (red).</p>
      <p>The tone is calm and quiet, with something more under it: the rest that is coming may be sleep, or death. The lines shrink as the world goes still, and the last word, ${de('auch')}, folds the reader into that stillness. The old spellings are the poem’s own: ${de('Ueber')} for ${de('Über')}, ${de('spürest')} and ${de('ruhest')} for ${de('spürst')} and ${de('ruhst')}, ${de('balde')} for ${de('bald')}.</p>`,
    cam: { target: [ST.poem, 3, 0], az: -6, el: 8, dist: 28 }, lit: 'poem', look: {}, scene: 'poem',
    fig: 'The world goes still, then the turn',
  },
  {
    kicker: '2.6 · the Perfekt', title: 'Talking about the past', sub: 'the sentence bracket',
    body: `
      <p class="lede">The everyday past tense of spoken German is the ${de('Perfekt')}: a helping verb, ${de('haben')} or ${de('sein')}, and a past participle. Where they go is the point.</p>
      <table class="data">${M.KLAMMER.map(k => `<tr><td lang="de">${k.now.map(i => k.words[i]).join(' ')}.</td><td lang="de">${k.perf.map(i => k.words[i]).join(' ')}.</td><td>${k.en}</td></tr>`).join('')}</table>
      <p>In the figure the present verb folds away; the helping verb takes its place, second in the sentence, and the participle goes to the very end (both red). Together they close round everything else like a bracket: German grammars call it the ${de('Satzklammer')}, the sentence bracket. Anything you add (when, where, with whom) goes inside it: ${de('Wir sind am Sonntag mit den Großeltern nach Wien gefahren.')}</p>
      <ul>
        <li>Regular verbs: ${de('ge-')} + stem + ${de('-t')}: ${de('kaufen → gekauft, machen → gemacht')}.</li>
        <li>Irregular verbs end in ${de('-en')}, often with a vowel change: ${de('fahren → gefahren, gehen → gegangen, trinken → getrunken')}.</li>
        <li>No ${de('ge-')} for verbs in ${de('-ieren')} or with an unstressed prefix: ${de('telefoniert, besucht, verstanden')}. A separable prefix goes in front of it: ${de('aufmachen → aufgemacht')}.</li>
      </ul>
      <p>English puts the whole verb together (<i>we have bought</i>); German holds the sentence open until the last word. Listening, wait for the participle: it tells you what happened.</p>`,
    cam: { target: [ST.klammer, 0.6, 0.4], az: 0, el: 46, dist: 44 }, lit: 'k0', look: {}, scene: 'klammer',
    fig: 'The bracket closes',
  },
  {
    kicker: '2.7 · haben or sein', title: 'Haben or sein', sub: 'which helping verb',
    body: `
      <p class="lede">Most verbs make the ${de('Perfekt')} with ${de('haben')}. A smaller group, verbs of moving from place to place and of changing state, take ${de('sein')}.</p>
      <table class="data"><tr><th></th><th lang="de">haben</th><th lang="de">sein</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="de">${p}</td><td lang="de">${M.HABEN[i]}</td><td lang="de">${M.SEIN[i]}</td></tr>`).join('')}</table>
      <table class="data"><tr><td lang="de">haben</td><td lang="de">${M.PARTS.haben.join(', ')}</td></tr><tr><td lang="de">sein</td><td lang="de">${M.PARTS.sein.join(', ')}</td></tr></table>
      <ul>
        <li><b>${de('sein')}</b>: a change of place (${de('Ich bin nach Graz gefahren')}) or of state (${de('Er ist eingeschlafen')}, ${de('Das Kind ist gewachsen')}), and ${de('sein')} and ${de('bleiben')} themselves: ${de('Wir sind zu Hause geblieben')}.</li>
        <li><b>${de('haben')}</b>: everything else, including any verb with a direct object: ${de('Ich habe das Auto gefahren')} (I drove the car) takes ${de('haben')}, because the car is the object.</li>
      </ul>
      <p>In southern Germany, Austria and Switzerland a few verbs of position take ${de('sein')}: ${de('Ich bin gesessen')}, where the north says ${de('Ich habe gesessen')}. Both are standard in their region.</p>`,
    cam: { target: [ST.aux, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'auxboard', look: {}, scene: 'aux',
    fig: 'Haben and sein, person by person',
  },
  {
    kicker: '2.8 · narrating the past', title: 'Written and spoken past', sub: 'Präteritum on the page, Perfekt in speech',
    body: `
      <p class="lede">German has a second past tense, the ${de('Präteritum')} (${de('kaufte, fuhr, kam')}). The two do not differ in meaning, as Spanish’s two pasts do; they differ in register.</p>
      <p>The figure tells one evening twice (written for Atlas). First as a written story, in the ${de('Präteritum')} (blue):</p>
      ${passage(M.STORY.map(x => x.prat))}
      <p>Then as you would tell it to a friend, in the ${de('Perfekt')} (red):</p>
      ${passage(M.STORY.map(x => x.perf))}
      ${one(M.STORY.map(x => x.perf).join(' '), 'Listen: the spoken version', 'de-AT')}
      <ul>
        <li><b>Written narration</b> (novels, news reports, the literary texts on the exam): mostly ${de('Präteritum')}.</li>
        <li><b>Speech</b>: mostly ${de('Perfekt')}, above all in the south, Austria and Switzerland; the spoken version above is voiced from Austria.</li>
        <li>A few verbs stay in the ${de('Präteritum')} even in speech: ${de('war, hatte')} and the modal verbs (${de('konnte, musste, wollte')}). That is why the spoken story still says ${de('stand')}.</li>
      </ul>
      <p>For the exam: recognize the ${de('Präteritum')} when you read, and use the ${de('Perfekt')} when you speak. In the essay either is correct; keep to one.</p>`,
    cam: { target: [ST.line, 1.2, 0.4], az: -6, el: 14, dist: 30 }, lit: 'events', look: {}, scene: 'line',
    fig: 'One evening, told twice',
  },
  {
    kicker: '2.9 · idiomatic expressions', title: 'Idioms', sub: 'expressions that mean more than their words',
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="de">${d.de.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${de('Ich verstehe nur Bahnhof')}: I understand only train station?), look for the figurative one.</p>
      <p>Use idioms you are sure of, in the register they belong to. ${de('Schwein haben')} is fine in a conversation and out of place in an argumentative essay, where ${de('ohne Zweifel')} or ${de('es ist hervorzuheben, dass')} fit better.</p>
      ${one('Morgen habe ich meine Prüfung. Drück mir die Daumen!', 'Listen: an idiom in use')}`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: 'Five idioms, one at a time',
  },
  {
    kicker: '2.10 · written conventions', title: 'Writing it right', sub: 'capital nouns, ß, and the comma before dass',
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${de(M.MARKS.wrong.join(' '))} → ${de(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${de(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Every noun takes a capital</b>, and so does anything used as a noun: ${de('das Lesen, etwas Neues')}. Adjectives of nationality don’t: ${de('die deutsche Sprache')}.</li>
        <li><b>ß or ss</b>: since the 1996 reform, ß after a long vowel or a diphthong (${de('die Straße, groß, weiß')}), ss after a short vowel (${de('dass, der Fluss, ich muss')}). Switzerland and Liechtenstein write ss everywhere: ${de('die Strasse')}.</li>
        <li><b>A comma before every subordinate clause</b>: ${de('Ich glaube, dass…; Ich bleibe zu Hause, weil…')}.</li>
        <li><b>Quotation marks</b> open low and close high: ${de('„Hallo“')}. Swiss texts use ${de('«Hallo»')}.</li>
        <li><b>Umlauts</b> change the word: ${de('schon')} (already) and ${de('schön')} (beautiful), ${de('zahlen')} (to pay) and ${de('zählen')} (to count).</li>
      </ul>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 52 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: 'One mark at a time',
  },
  {
    kicker: '2.11 · integrating sources', title: 'Weaving in sources', sub: 'each source tied to a claim',
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td lang="de">${x.name} (${x.kind})</td><td lang="de">${x.claim}</td><td lang="de">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or speaker (${de('laut Quelle 1, wie die Grafik zeigt')}).</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${de('Das zeigt, dass…')}, ${de('Deshalb…')}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${de('Zwar behauptet Quelle 2, dass…, aber…')}).</li>
      </ul>
      <p>Mind the word order after ${de('dass')}: the verb goes last (${de('Aus der Grafik geht hervor, dass junge Leute mehr Anglizismen benutzen')}). The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 3.6, 1.6, 0], az: -4, el: 14, dist: 84 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: 'Sources tied to claims',
  },
  {
    kicker: '2.12 · comparing celebrations', title: 'A cultural comparison', sub: 'customs and celebrations',
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&amp;A asks for a comparison in at least one answer.</p>
      <p>The figure ties two Christmases together row by row:</p>
      <table class="data"><tr><th></th><th lang="de">${M.COMPARE.left}</th><th lang="de">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="de">${r.l}</td><td lang="de">${r.r}</td></tr>`).join('')}</table>
      <p>Who brings the presents depends on the region: ${de('das Christkind')} in the south and west of Germany, in Austria and in much of Switzerland, ${de('der Weihnachtsmann')} in the north and east. On the evening of 5 December children put a boot outside the door, and by morning ${de('der Nikolaus')} has filled it.</p>
      <p>A comparison earns credit when it goes past the list to a perspective. A comparison sentence: ${de('In Deutschland packt man die Geschenke schon am Heiligabend aus, während Kinder in den USA bis zum Morgen des 25. Dezember warten; in beiden Ländern ist der Abend davor aber der spannendste.')}</p>
      <p>Useful structures: ${de('während, im Gegensatz zu, genauso wie, anders als, sowohl … als auch, mehr … als')}.</p>`,
    cam: { target: [ST.compare - 1, 2, 0], az: -4, el: 14, dist: 96 }, lit: 'compare', look: {}, scene: 'compare',
    fig: 'Two Christmases, tied row by row',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: 'Central Europe. German is an official language in Germany, Austria, Switzerland, Liechtenstein and Luxembourg, and in Belgium and South Tyrol.', facts: () => [['regions lit', `${M.REGIONS.length}, and ${M.PINS.length} pins`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.de}).`, facts: () => [['hello', r.hi]] }])),
  ...Object.fromEntries(M.PINS.map((r, i) => [`p${i}`, { text: `${r.name} (${r.de}): too small for the map’s tiles, so pinned at its capital.`, facts: () => [['hello', r.hi]] }])),
  pair: { text: 'A speaker and a listener: the distance between them is the register, set by who the listener is.', facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  wordboard: { text: 'One thing, three countries’ words: Germany, Austria and Switzerland. Red: a word that differs from Germany’s.', facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  article: { text: 'An article written for Atlas, for young people starting an apprenticeship: its first line names its reader.', facts: () => [['audience', 'new apprentices, addressed as du']] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: 'Two points of view from an audio report written for Atlas, and the one point they share (the red tie).', facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ['they agree', M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}. Blue: the world gone still; red: the turn to the reader.`, facts: () => [['tone', 'calm, quiet, with a hint of death'], ['written', `${M.POEM.written}`]] },
  ...Object.fromEntries(M.KLAMMER.map((k, i) => [`k${i}`, { text: `The Perfekt with ${k.words[k.aux] === 'haben' ? 'haben' : 'sein'}: the helping verb second, the participle last, the rest inside the bracket.`, facts: () => [['present', `${k.now.map(j => k.words[j]).join(' ')}.`], ['Perfekt', `${k.perf.map(j => k.words[j]).join(' ')}.`]] }])),
  auxboard: { text: 'Haben and sein in the present: the Perfekt’s two helping verbs.', facts: s => { const k = M.turn(s, 'aux', 6).k; return [[M.PERSONS[k], `${M.HABEN[k]} · ${M.SEIN[k]}`]]; } },
  timeline: { text: 'One evening on a time line, from arrival to the knock at the door.', facts: () => [['events', `${M.STORY.length}`]] },
  events: { text: 'The events, named in the written Präteritum (blue), then in the spoken Perfekt (red).', facts: () => M.STORY.map(x => [x.v[0], x.v[1]]) },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.de.join(' ')}: word for word, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  sentence: { text: 'A sentence as typed in a hurry, fixed one convention at a time.', facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  srcs: { text: 'Three sources, each tied to the claim it supports, and cited.', facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `A cultural comparison: ${M.COMPARE.left} and ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
