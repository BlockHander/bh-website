// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian is set inside lang="it" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Leopardi's (public domain; source in model.js); every other Italian
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const one = (t, label = 'Listen', lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="it">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Language and culture', sub: 'how a language carries the people who speak it',
    body: `
      <p class="lede">Unit 2 is about how language and culture shape each other. Italian is a good place to see it: a national language that is younger, as an everyday spoken language, than the country’s regional languages.</p>
      <p>The figure maps where Italian lives and what lives beside it:</p>
      <ul>
        <li><b>Italy</b> (red): Italian is the national language. Most Italians also know a regional language or dialect (${it('dialetto')}): Neapolitan, Sicilian, Venetian, Lombard and many more, which grew from Latin alongside Tuscan, the dialect that became standard Italian.</li>
        <li><b>Italian beyond Italy</b> (small red tiles): it is one of Switzerland’s national languages, the language of the canton of Ticino and of valleys of Graubünden, and it is co-official in the coastal towns of Slovene Istria and in Croatia’s Istria County. It is also an official language of San Marino and of Vatican City.</li>
        <li><b>Beside Italian</b> (blue): in South Tyrol (${it('Alto Adige')}) German is co-official, and in the Aosta Valley French. Italian law (Law 482 of 1999) protects twelve historical minority languages, from ${it('sarda')} and ${it('friulana')} to ${it('albanese')} and ${it('greca')}.</li>
      </ul>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write Italian’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 120 }, lit: 'general', look: {}, scene: 'map',
    fig: 'Where Italian is spoken',
  },
  {
    kicker: '2.1 · tu and Lei', title: 'Register as distance', sub: 'the same question to three listeners',
    body: `
      <p class="lede">Register is how formal you are with someone, and in Italian it is built into the verb. The figure draws it as distance.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="it">${x.form}</td><td lang="it">${x.it}</td></tr>`).join('')}</table>
      <p>Same question, three distances. To a friend the gap is small: ${it('tu')}, ${it('vieni')}. To an older neighbor it widens: ${it('Lei')}, which takes the third-person verb (${it('viene')}), the same form as for <i>she</i>. For the principal it widens again, with a title (${it('professoressa')}) on top of ${it('Lei')}.</p>
      <p>Writing to someone formally, capitalize ${it('Lei')} and its pronouns (${it('La ringrazio')}, ${it('Le scrivo')}): it marks respect on the page.</p>
      <p>Register is also evidence when you read. A text that speaks to its reader as ${it('tu')} (${it('Sei appena arrivato…?')}) is aimed at young people or peers; one that uses ${it('Lei')} (${it('Gentile cliente, La informiamo che…')}) is formal, often a business or an institution. Questions on the intended audience (${it('A chi si rivolge il testo?')}) are often answered by the form of <i>you</i>.</p>
      <p>Moving from ${it('Lei')} to ${it('tu')} is a small event of its own: ${it('Diamoci del tu!')} (let’s use tu), usually offered by the older or more senior person.</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: 'The gap is the register',
  },
  {
    kicker: '2.2 · tu Lei voi and Loro', title: 'Four ways to say you', sub: 'one person or many, close or formal',
    body: `
      <p class="lede">Italian has four forms of <i>you</i>, and you need to recognize all of them; two do almost all the work.</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="it">${v}</th>`).join('')}<th>used</th></tr>${M.YOU.map((y, r) => `<tr><td lang="it">${y}</td>${M.FORMS[r].map(f => `<td lang="it">${f}</td>`).join('')}<td>${M.WHERE[r]}</td></tr>`).join('')}</table>
      <ul>
        <li>${it('Lei')} and ${it('Loro')} take the third-person forms, because they began as courtesy titles (<i>your lordship</i>), which are grammatically feminine.</li>
        <li>For a group, ${it('voi')} is the usual form today even in a shop or an office: ${it('Signori, cosa prendete?')} ${it('Loro')} survives in very formal service: ${it('I signori desiderano?')}</li>
        <li>In parts of the South, older speakers still use ${it('voi')} to address one person respectfully, a form standard Italian replaced with ${it('Lei')}. You may hear it in films set in Naples.</li>
      </ul>
      <p>For your own speaking and writing, choose ${it('tu')} or ${it('Lei')} for the situation and keep the verbs and pronouns that go with it (${it('ti')} with ${it('tu')}, ${it('La, Le')} with ${it('Lei')}). Switching in the middle of an answer is the error the rubric notices.</p>
      ${one('Scusi, signora, Lei sa dov’è la fermata dell’autobus? Grazie mille, è molto gentile.', 'Listen: Lei, to a stranger')}`,
    cam: { target: [ST.vos, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'you', look: {}, scene: 'vos',
    fig: 'Four forms, a row at a time',
  },
  {
    kicker: '2.3 · the intended audience', title: 'Who is it for?', sub: 'an article and a chart',
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="it">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${it('Sei appena arrivato a Napoli con l’Erasmus?')} It speaks to an exchange student, as ${it('tu')}, and gives practical advice. Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Almost every student (${M.CHART.rows[0][1]}%) uses ${it('Lei')} with professors, and almost none (${M.CHART.rows[4][1]}%) with classmates, which is the article’s rule, measured. The middle rows are where the choice is a judgment.</p>`,
    cam: { target: [ST.article + 3.5, 2.2, 0], az: -6, el: 12, dist: 60 }, lit: 'article', look: {}, scene: 'article',
    fig: 'The line that names its reader',
  },
  {
    kicker: '2.4 · point of view and attitude', title: 'Two points of view', sub: 'an audio report',
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: 'Listen to the report', kind: 'report' })}
      <p>A radio report written for Atlas: should Italian say ${it('riunione')} or ${it('meeting')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${it(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${it('Non sono affatto preoccupata')} and ${it('più vivo che mai')}; the writer says ${it('Io invece sono preoccupato')} and ${it('È solo pigrizia')}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${it('l’importante è farsi capire da tutti')}).</p>
      <p>The debate is real in Italy: English words fill offices and advertising, and the Accademia della Crusca, the Florentine academy founded in the sixteenth century to watch over the language, regularly proposes Italian alternatives.</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${it('ottimista, preoccupato, critico, entusiasta, indifferente, nostalgico, ironico, obiettivo')}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: 'Two views, one tie',
  },
  {
    kicker: '2.5 · tone in a literary text', title: 'Tone in a poem', sub: 'Leopardi, L’infinito',
    body: `
      <p class="lede">Literary Text is a reading task type: a poem, a story, a scene. Tone questions ask what the voice feels, and the evidence is in the form as much as the words.</p>
      ${verse(M.POEM.lines)}
      <p>Giacomo Leopardi (1798–1837) wrote these fifteen lines in 1819 in Recanati, his home town in the Marche; they are among the most studied lines in Italian schools. The poet sits on a lonely hill (${it('ermo colle')}) behind a hedge that hides the horizon (blue in the figure). Because he cannot see, he imagines: endless spaces, superhuman silences, eternity. The thought drowns in that immensity, and ${it('il naufragar m’è dolce in questo mare')}: shipwreck is sweet to him in this sea (red).</p>
      <p>The tone moves from calm affection (${it('Sempre caro mi fu')}) through a moment of fear (${it('il cor non si spaura')}: the heart is almost frightened) to a sweet surrender. The form helps: sentences run over the line ends (${it('interminati / Spazi')}), so the reader too keeps going past every limit.</p>
      <p>Old forms you will meet in poetry: ${it('cor')} for ${it('cuore')}, ${it('pensier')} for ${it('pensiero')}, ${it('vo')} for ${it('vado')}. Recognize them; don’t write them.</p>`,
    cam: { target: [ST.poem, 3.8, 0], az: -6, el: 8, dist: 36 }, lit: 'poem', look: {}, scene: 'poem',
    fig: 'The hedge, and the sea beyond it',
  },
  {
    kicker: '2.6 · passato prossimo and imperfetto', title: 'Telling a story', sub: 'the scene in the imperfetto, the events in the passato prossimo',
    body: `
      <p class="lede">A story in Italian uses two past tenses at once. The ${it('imperfetto')} paints the scene; the ${it('passato prossimo')} moves the plot.</p>
      ${passage(M.STORY.map(x => x.it))}
      ${one(M.STORY.map(x => x.it).join(' '), 'Listen to the story')}
      <p>On the figure’s time line, the imperfetti are spans (blue): ${M.STORY.filter(x => x.span).map(x => it(x.verb)).join(', ')} were going on, with no start or end in view. The passati prossimi are posts (red): ${M.STORY.filter(x => x.at !== undefined).map(x => it(x.verb)).join(', ')} happened, one after another, inside the scene.</p>
      <ul>
        <li><b>Imperfetto</b>: background, description, time and weather (${it('era, faceva freddo')}), what was in progress (${it('riempiva')}), what used to happen.</li>
        <li><b>Passato prossimo</b>: completed events in sequence, especially after ${it('all’improvviso')}.</li>
      </ul>
      <p>A regional note: in written narrative, and in everyday speech in much of the South (Sicily, Calabria), the same events are told in the ${it('passato remoto')}: ${it('suonò il campanello, mio zio aprì la porta')}. You will read it in literary texts; in your own speaking and writing, the passato prossimo is always right for recent events.</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: 'Spans and posts',
  },
  {
    kicker: '2.7 · forming the past', title: 'Forming the past', sub: 'festeggiare, and the choice of avere or essere',
    body: `
      <p class="lede">The board conjugates one regular verb in both past tenses, a person at a time.</p>
      <table class="data"><tr><th></th><th lang="it">passato prossimo</th><th lang="it">imperfetto</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="it">${p}</td><td lang="it">${M.PERF[i]}</td><td lang="it">${M.IMPF[i]}</td></tr>`).join('')}</table>
      <p>The passato prossimo is two words: a present-tense helper and a past participle (${it('-are → -ato, -ere → -uto, -ire → -ito')}). The helper is the hard part:</p>
      <ul>
        <li>Most verbs take ${it('avere')}: ${it('ho festeggiato, abbiamo mangiato')}.</li>
        <li>Verbs of motion or change of state, and reflexive verbs, take ${it('essere')}, and then the participle agrees with the subject like an adjective: ${M.ESSERE.slice(0, 3).map(it).join('; ')}… ${it('Mia cugina è arrivata; i nonni sono partiti.')}</li>
        <li>Common irregular participles: ${it('fatto, detto, preso, aperto, scritto, visto, venuto, stato')}.</li>
      </ul>
      <p>Words that signal each tense:</p>
      <table class="data"><tr><td>passato prossimo</td><td lang="it">${M.CUES.perfect.join(', ')}</td></tr><tr><td>imperfetto</td><td lang="it">${M.CUES.imperfect.join(', ')}</td></tr></table>
      <p>Signals help, but meaning decides: ${it('Ogni anno festeggiavamo la Befana dai nonni, ma quell’anno l’abbiamo festeggiata a Milano.')}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'pastboard', look: {}, scene: 'past',
    fig: 'Ho festeggiato, festeggiavo',
  },
  {
    kicker: '2.8 · idiomatic expressions', title: 'Idioms', sub: 'expressions that mean more than their words',
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="it">${d.it.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>${it('In bocca al lupo')} comes with its own answer: you don’t say ${it('grazie')}, you say ${it('Crepi!')} (may the wolf die). Knowing the reply is the culturally relevant part.</p>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${it('Sono al verde')}: I am at the green?), look for the figurative one.</p>
      <p>Everyday words change with the region’s own language. One word, <i>boy</i>:</p>
      <table class="data">${M.BOY.map(([e, w]) => `<tr><td lang="it">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${it('Sono al verde')} is fine with friends and out of place in an argumentative essay, where ${it('senza dubbio')} or ${it('vale la pena sottolineare che')} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 44 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: 'Five idioms, one at a time',
  },
  {
    kicker: '2.9 · regional vocabulary', title: 'One thing, three words', sub: 'Italian across Italy and Switzerland',
    body: `
      <p class="lede">Italian is one language with regional vocabularies. Exam sources come from across the Italian-speaking world, so the same thing may have different names in two sources of one set.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="it">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>The lines are not sharp (Rome says ${it('cocomero')} and Milan ${it('anguria')}, and both are understood everywhere), but a speaker’s word often tells you where they grew up.</p>
      <p>Swiss Italian, in Ticino, has its own everyday words, often shaped by German and French:</p>
      <table class="data"><tr><th>Ticino</th><th>Italy</th><th></th></tr>${M.SWISS.map(([a, b, c]) => `<tr><td lang="it">${a}</td><td lang="it">${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>Regional words are not mistakes: the CED asks you to understand ‘a variety of speakers of the target language’. For your own writing, use the standard word, and when you don’t know a word at all, describe it (circumlocution, Chapter 1).</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: 'A row at a time',
  },
  {
    kicker: '2.10 · written conventions', title: 'Writing it right', sub: 'accents, apostrophes, small letters',
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${it(M.MARKS.wrong.join(' '))} → ${it(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${it(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Accents fall on the last syllable only</b>, and mostly grave: ${it('città, però, più, virtù')}. A few words ending in ${it('-ché')} take the acute: ${it('perché, poiché, benché')}; so do ${it('né')} and ${it('sé')}.</li>
        <li><b>Accents that tell words apart</b>: ${it('è/e')} (is/and), ${it('là/la')}, ${it('lì/li')}, ${it('sì/si')}, ${it('dà/da')}.</li>
        <li><b>Apostrophes</b>: ${it('un’amica')} but ${it('un amico')}; ${it('po’')} (a little) takes an apostrophe, not an accent; and ${it('qual è')} never has one.</li>
        <li><b>Small letters</b> for days, months, languages and nationalities: ${it('il lunedì, a giugno, l’italiano, gli svizzeri')}. Countries and cities stay capitalized.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for accents and apostrophes takes a minute.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 38 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: 'One mark at a time',
  },
  {
    kicker: '2.11 · organization', title: 'An essay, organized', sub: 'paragraphs and the words that join them',
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="it">${e.it}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="it">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${it('inoltre')} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: 'Five paragraphs, dealt out',
  },
  {
    kicker: '2.12 · integrating sources', title: 'Weaving in sources', sub: 'each source tied to a claim',
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay asks you to use all three of its sources (${it('Fonte 1, 2, 3')}).</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td lang="it">${x.name} (${x.kind})</td><td lang="it">${x.claim}</td><td lang="it">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: the prompt itself says sources may be cited by title, author or number (${it('ad es. Fonte 1')}).</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${it('Questo dimostra che…')}, ${it('Quindi…')}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${it('Anche se la Fonte 2 afferma che…, …')}).</li>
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
      <table class="data"><tr><th></th><th lang="it">${M.COMPARE.left}</th><th lang="it">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="it">${r.l}</td><td lang="it">${r.r}</td></tr>`).join('')}</table>
      <p>The Befana comes on the night before Epiphany, January 6: an old woman on a broomstick who fills the stockings of good children with sweets and leaves the naughty ones a lump of coal, today usually made of sugar. A proverb says the day closes the holidays: ${it('L’Epifania tutte le feste porta via')}.</p>
      <p>A comparison earns credit when it goes past the list to a perspective. Both traditions bring children gifts from a visitor who comes in the night; in Italy the season of celebration runs on to January 6. A comparison sentence: ${it('In Italia i bambini aspettano la Befana il 6 gennaio, mentre negli Stati Uniti aprono i regali il 25 dicembre; in tutti e due i paesi, però, la notte prima è la più attesa.')}</p>
      <p>Useful structures: ${it('mentre, invece, come, a differenza di, sia … sia, più … di')}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 54 }, lit: 'compare', look: {}, scene: 'compare',
    fig: 'Two celebrations, tied row by row',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: 'Italy and its neighbours in paper relief. Italian is spoken across Italy and beyond its borders; other languages stand beside it.', facts: () => [['protected minority languages in Italy', `${M.MINORITIES.length}`]] },
  general: { text: 'Italy: Italian is the national language, beside many regional languages and dialects.', facts: () => [['minority languages (Law 482/1999)', M.MINORITIES.join(', ')]] },
  partial: { text: 'Italian beyond Italy: a national language of Switzerland (Ticino and valleys of Graubünden), co-official in Istria (Slovenia and Croatia).', facts: () => [['places', `${M.AREAS.ticino.name}; ${M.AREAS.istria.name}`]] },
  other: { text: 'Two regions of Italy with a second official language: German in South Tyrol, French in the Aosta Valley.', facts: () => [[M.AREAS.bolzano.it, M.AREAS.bolzano.other], [M.AREAS.aosta.it, M.AREAS.aosta.other]] },
  pair: { text: 'A speaker and a listener: the distance between them is the register, set by who the listener is.', facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  you: { text: 'The forms of “you” in the present tense of parlare, prendere and essere.', facts: s => { const k = M.turn(s, 'vos', M.YOU.length).k; return [[M.YOU[k], M.FORMS[k].join(', ')], ['used', M.WHERE[k]]]; } },
  article: { text: 'An article written for Atlas, for exchange students arriving in Naples: its first line names its reader.', facts: () => [['audience', 'Erasmus students, addressed as tu']] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: 'Two points of view from an audio report written for Atlas, and the one point they share (the red tie).', facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ['they agree', M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}. Blue: the hill and the hedge that hide the horizon; red: the thought drowning in the infinite.`, facts: () => [['tone', 'calm, then awed, then sweetly surrendered'], ['written', `${M.POEM.year}`]] },
  timeline: { text: 'One evening on a time line, the eve of the Befana.', facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: 'The scene, in the imperfetto: what was going on, with no start or end in view.', facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.it]) },
  events: { text: 'The events, in the passato prossimo: completed, in order.', facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.it]) },
  pastboard: { text: 'Festeggiare in the passato prossimo and the imperfetto.', facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PERF[k]} · ${M.IMPF[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.it.join(' ')}: word for word, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  wordboard: { text: 'One thing, three words: the North, the Centre and the South of Italy.', facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: 'A question as typed in a hurry, fixed one convention at a time.', facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: 'An essay’s paragraphs, each opened by a connector.', facts: () => M.ESSAY.map(e => [e.part, e.it]) },
  srcs: { text: 'Three sources, each tied to the claim it supports, and cited.', facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `A cultural comparison: ${M.COMPARE.left} and ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
