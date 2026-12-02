// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French is set inside lang="fr" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Verlaine's (public domain; source in model.js); every other French
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const one = (t, label = 'Listen', lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="fr">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.book} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Language and culture', sub: 'how a language carries the people who speak it',
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${fr(M.nb('Comment la langue et la culture s’influencent-elles mutuellement ?'))}</p>
      <p>Start with a number: seventy. In France it is ${fr('soixante-dix')}, sixty-ten, and ninety is ${fr('quatre-vingt-dix')}, four-twenties-ten. In Belgium and French-speaking Switzerland (red in the figure) it is ${fr('septante')} and ${fr('nonante')}. France (blue) keeps the old counting in twenties, and Québec and most of francophone Africa count as France does.</p>
      <p>A number is a small thing, but it is the kind of difference the course is about. French is spoken on five continents, and the exam’s sources come from all of them: a radio report from Montréal, an article from Dakar, a poem from Paris. Which word a speaker uses, and which <i>you</i>, tells you where they are from and how they see the person they are talking to.</p>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write French’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map - 8.4, 0, 3.1], az: 0, el: 64, dist: 46 }, lit: 'septante', look: {}, scene: 'map',
    fig: 'Where seventy is septante',
  },
  {
    kicker: '2.1 · tu and vous', title: 'Register as distance', sub: 'the same question to three listeners',
    body: `
      <p class="lede">Register is how formal you are with someone, and in French it is built into the pronoun and the verb. The figure draws it as distance.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="fr">${x.form}</td><td lang="fr">${x.fr}</td></tr>`).join('')}</table>
      <p>Same question, three distances. To a friend the gap is small: ${fr('tu')}, ${fr('tu viens')}. To an older neighbor it widens: ${fr('vous')}, ${fr('vous venez')}. For the principal it widens again, with a title (${fr('Madame')}) on top of ${fr('vous')}. Switching from ${fr('vous')} to ${fr('tu')} is a step in a relationship, and French has verbs for it: ${fr('tutoyer')} and ${fr('vouvoyer')}. ${fr(M.nb('On se tutoie ?'))} asks permission to take it.</p>
      <p>Register is also evidence when you read. A text that calls its reader ${fr('tu')} (${fr(M.nb('Tu arrives à Montréal… ?'))}) is aimed at young people or peers; one that uses ${fr('vous')} (${fr(M.nb('Madame, Monsieur, nous vous informons que…'))}) is formal, often a business or an institution. Questions on the intended audience (${fr(M.nb('À qui ce texte s’adresse-t-il ?'))}) are often answered by the form of <i>you</i>.</p>
      <p>And it varies by place. In Québec ${fr('tu')} comes much sooner than in France, even with a waiter or a teacher. In many West African families children say ${fr('vous')} to older relatives as a mark of respect. The rule is not “vous is cold”; it is “listen first, then match.”</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: 'The gap is the register',
  },
  {
    kicker: '2.2 · regional variety', title: 'Counting past sixty', sub: 'France, Belgium and Switzerland',
    body: `
      <p class="lede">You will hear French from many countries on the exam. Numbers are where the differences are easiest to see, and a listening question can turn on one.</p>
      <table class="data"><tr><th></th>${M.PLACES_N.map(p => `<th>${p}</th>`).join('')}</tr>${M.NUMS.map(n => `<tr><td>${n.v}</td>${n.w.map(w => `<td lang="fr">${w}</td>`).join('')}</tr>`).join('')}</table>
      <ul>
        <li>France builds 70 to 99 on twenties: ${fr('soixante-dix')} is 60 + 10, ${fr('quatre-vingts')} is 4 × 20, ${fr('quatre-vingt-dix-neuf')} is 4 × 20 + 10 + 9.</li>
        <li>Belgium and Switzerland say ${fr('septante')} and ${fr('nonante')}. ${fr('Huitante')} for 80 is Swiss, and only in the cantons of Vaud, Valais and Fribourg; Geneva says ${fr('quatre-vingts')} (red on the board marks a word that differs from France’s).</li>
        <li>${fr('Quatre-vingts')} takes an <i>s</i> only when nothing follows it: ${fr('quatre-vingts ans')}, but ${fr('quatre-vingt-deux ans')}.</li>
      </ul>
      <p>Any system is correct in your own French; just recognize them all. A Belgian price of ${fr('nonante euros')} is the same 90 euros as a Parisian ${fr('quatre-vingt-dix euros')}.</p>
      ${one('Ça fait nonante-cinq euros, s’il vous plaît.', 'Listen: a price in Brussels', 'fr-BE')}`,
    cam: { target: [ST.nums, 0, 0.4], az: 0, el: 56, dist: 44 }, lit: 'numboard', look: {}, scene: 'nums',
    fig: 'Seventy to ninety-nine, three ways',
  },
  {
    kicker: '2.3 · the intended audience', title: 'Who is it for?', sub: 'an article and a chart',
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="fr">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${fr(M.ARTICLE.lines[0].split(' Attends')[0])} It speaks to a student arriving from elsewhere, as ${fr('tu')}, and gives advice (${fr('Notre conseil…')}). Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Most young people still say ${fr('vous')} to an older stranger (${M.CHART.rows[0][1]}%) or an employer (${M.CHART.rows[1][1]}%), fewer than half to a teacher (${M.CHART.rows[2][1]}%), and almost none to their parents (${M.CHART.rows[4][1]}%): the article’s quick ${fr('tu')}, measured.</p>`,
    cam: { target: [ST.article + 3.6, 2.2, 0], az: -6, el: 12, dist: 74 }, lit: 'article', look: {}, scene: 'article',
    fig: 'The line that names its reader',
  },
  {
    kicker: '2.4 · point of view and attitude', title: 'Two points of view', sub: 'an audio report',
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.REPORT_LANG, label: 'Listen to the report', kind: 'report' })}
      <p>A radio report written for Atlas, voiced from Québec: should French say ${fr('courriel')} or ${fr('e-mail')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${fr(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${fr('Ça ne m’inquiète pas du tout')} and ${fr('jamais été aussi vivant')}; the writer says ${fr('Moi, ça m’inquiète')} and ${fr('C’est de la paresse')}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${fr('l’important, c’est que tout le monde se comprenne')}).</p>
      <p>The debate is real. ${fr('Courriel')} was coined in Québec, where the Office québécois de la langue française recommends French words for new things, and France’s official terminology commission adopted it in 2003; in everyday speech in France ${fr('mail')} is still common.</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${fr('optimiste, inquiet, critique, enthousiaste, indifférent, nostalgique, ironique, objectif')}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 60 }, lit: 'views', look: {}, scene: 'report',
    fig: 'Two views, one tie',
  },
  {
    kicker: '2.5 · tone in a literary text', title: 'Tone in a poem', sub: 'Verlaine, Il pleure dans mon cœur',
    body: `
      <p class="lede">Literary Text is a reading task type: a poem, a story, a scene. Tone questions ask what the voice feels, and the evidence is in the sound and the form as much as the words.</p>
      <p>The poem’s epigraph: ${fr(M.nb(M.POEM.epigraph))}</p>
      ${verse(M.POEM.lines)}
      <p>Paul Verlaine (1844–1896) published it in ${fr(M.POEM.book)} in ${M.POEM.year}. The first line is built on an echo: ${fr('il pleure')} (it weeps) sounds almost like ${fr('il pleut')} (it rains). The figure lights the two sides of that echo: the rain outside (blue) and the heart inside (red).</p>
      <p>The tone is melancholy, a weariness without a cause. The speaker searches for one and finds none: ${fr(M.nb('Quoi ! nulle trahison ?'))} (What! no betrayal?), ${fr('Ce deuil est sans raison')}. The last stanza names the worst of it: ${fr('la pire peine / De ne savoir pourquoi')}, the worst pain is not knowing why. The short lines and the repeated ${fr('cœur')} and ${fr('pluie')} make the poem sound like the steady rain it describes.</p>
      <p>Tone words for the exam: ${fr('mélancolique, nostalgique, résigné, angoissé, serein, joyeux, ironique')}.</p>`,
    cam: { target: [ST.poem, 5.4, 0], az: -6, el: 8, dist: 36 }, lit: 'poem', look: {}, scene: 'poem',
    fig: 'The rain outside, the heart inside',
  },
  {
    kicker: '2.6 · passé composé and imparfait', title: 'Telling a story', sub: 'the scene in the imparfait, the events in the passé composé',
    body: `
      <p class="lede">Every story in French uses two past tenses at once. The imparfait paints the scene; the passé composé moves the plot.</p>
      ${passage(M.STORY.map(x => x.fr))}
      ${one(M.STORY.map(x => x.fr).join(' '), 'Listen to the story', 'fr-CA')}
      <p>A Christmas Eve in Québec City, written for Atlas (the ${fr('tourtière')} is the meat pie of a Québec ${fr('réveillon')}). On the figure’s time line, the imparfaits are spans (blue): ${M.STORY.filter(x => x.span).map(x => fr(x.verb)).join(', ')} were going on, with no start or end in view. The passés composés are posts (red): ${M.STORY.filter(x => x.at !== undefined).map(x => fr(x.verb)).join(', ')} happened, one after another, inside the scene.</p>
      <ul>
        <li><b>Imparfait</b>: background, description, time and weather (${fr('c’était, il faisait froid')}), what was in progress (${fr('préparait')}), what used to happen.</li>
        <li><b>Passé composé</b>: completed events in sequence, especially after ${fr('tout à coup')}.</li>
      </ul>
      <p>The last line has both: ${fr(M.nb('ma cousine est entrée : elle arrivait de Paris'))}. She came in (an event); she was on her way from Paris (the background to it). Reading, the switch tells you when the action starts; writing, getting it right shows the variety of structures the language-control row rewards.</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: 'Spans and posts',
  },
  {
    kicker: '2.7 · the passé composé', title: 'Forming the passé composé', sub: 'avoir or être, and the participle',
    body: `
      <p class="lede">The passé composé is two words: a helper verb in the present, then the past participle. Most verbs take ${fr('avoir')}; a short list takes ${fr('être')}. The board conjugates one of each, a person at a time.</p>
      <table class="data"><tr><th></th><th lang="fr">fêter (avoir)</th><th lang="fr">arriver (être)</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="fr">${p}</td><td lang="fr">${M.PC_AVOIR[i]}</td><td lang="fr">${M.PC_ETRE[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>With ${fr('être')}, the participle agrees with the subject like an adjective: ${fr('elle est arrivée')}, ${fr('ils sont arrivés')}, ${fr('elles sont arrivées')}.</li>
        <li>The ${fr('être')} verbs are verbs of coming and going and of change of state: ${M.WITH_ETRE.map(fr).join(', ')}; and every reflexive verb (${fr('je me suis levée')}).</li>
        <li>With ${fr('avoir')}, the participle does not agree with the subject (${fr('elles ont fêté')}); it agrees only with a direct object placed before it (${fr('la fête qu’elles ont organisée')}).</li>
      </ul>
      <p>The imparfait is one step: take the ${fr('nous')} form of the present, drop ${fr('-ons')}, add ${fr('-ais, -ais, -ait, -ions, -iez, -aient')}: ${M.IMPF.map(fr).join(', ')}. Only ${fr('être')} is irregular (${fr('j’étais')}).</p>
      <table class="data"><tr><td>passé composé</td><td lang="fr">${M.CUES.pc.join(', ')}</td></tr><tr><td>imparfait</td><td lang="fr">${M.CUES.impf.join(', ')}</td></tr></table>
      <p>Signals help, but meaning decides: ${fr('Chaque année, nous fêtions Noël chez mes grands-parents, mais cette année-là, nous l’avons fêté à Paris.')}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'pcboard', look: {}, scene: 'past',
    fig: 'J’ai fêté, je suis arrivé',
  },
  {
    kicker: '2.8 · idiomatic expressions', title: 'Idioms', sub: 'expressions that mean more than their words',
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="fr">${d.fr.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${fr('Il m’a posé un lapin')}: he put down a rabbit for me?), look for the figurative one.</p>
      <p>Some expressions belong to a place. One exclamation, <i>how great!</i>, four ways:</p>
      <table class="data">${M.COOL.map(([e, w]) => `<tr><td lang="fr">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${fr(M.COOL[1][0])} is fine in a conversation and out of place in an argumentative essay, where ${fr('il faut souligner que')} or ${fr('sans aucun doute')} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: 'Five idioms, one at a time',
  },
  {
    kicker: '2.9 · regional vocabulary', title: 'One thing, three words', sub: 'French in the world',
    body: `
      <p class="lede">French is one language with regional vocabularies. Exam sources come from many places, so the same thing may have different names in two sources of one set.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="fr">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>The meals are the trap. In Québec, Belgium and Switzerland, ${fr('le déjeuner')} is breakfast and ${fr('le dîner')} is lunch; in France they are lunch and dinner. An invitation ${fr('à dîner')} means noon in Brussels and the evening in Paris.</p>
      <p>More words from around the French-speaking world:</p>
      <table class="data">${M.MORE.map(([a, b, c]) => `<tr><td lang="fr">${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>Regional words are not mistakes: the CED asks you to understand ‘a variety of speakers of the target language’, not one standard. For your own writing, choose one variety and stay in it, and when you don’t know a word, describe it (circumlocution, Chapter 1).</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: 'A row at a time',
  },
  {
    kicker: '2.10 · written conventions', title: 'Writing it right', sub: 'accents, small letters, spaces',
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${fr(M.MARKS.wrong.join(' '))} → ${fr(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${fr(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Accents that tell words apart</b>: ${fr('où/ou')} (where, or), ${fr('à/a')} (to, has), ${fr('là/la')} (there, the), ${fr('dû/du')}.</li>
        <li><b>Small letters</b> for days, months and languages: ${fr('le lundi, en mai, le français')}. A nationality is capitalized as a noun and not as an adjective: ${fr('les Français')}, but ${fr('la cuisine française')}.</li>
        <li><b>Spaces before</b> ${fr('? ! : ;')} and inside ${fr('« guillemets »')}, the French quotation marks: ${fr(M.nb('Il a dit : « Tu viens ? »'))}</li>
        <li><b>Accents on capitals</b> are standard in careful writing: ${fr('À bientôt, État')}.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for accents takes a minute. The College Board also accepts the 1990 spelling reform (${fr('la nouvelle orthographe')}): ${fr('paraitre')} without its circumflex is not penalized.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: 'One mark at a time',
  },
  {
    kicker: '2.11 · organization', title: 'An essay, organized', sub: 'paragraphs and the words that join them',
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="fr">${e.fr}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="fr">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${fr('de plus')} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: 'Five paragraphs, dealt out',
  },
  {
    kicker: '2.12 · integrating sources', title: 'Weaving in sources', sub: 'each source tied to a claim',
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td>${x.name} (${x.kind})</td><td lang="fr">${x.claim}</td><td lang="fr">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or author, as the prompt allows.</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${fr('Cela montre que…')}, ${fr('Par conséquent,…')}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${fr('Bien que la source 2 affirme que…, …')}; ${fr('bien que')} takes the subjunctive).</li>
      </ul>
      <p>The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 2, 1.6, 0], az: -4, el: 14, dist: 50 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: 'Sources tied to claims',
  },
  {
    kicker: '2.13 · comparing celebrations', title: 'A cultural comparison', sub: 'customs and celebrations',
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&amp;A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row: the Tabaski, as Senegal and much of West Africa call Eid al-Adha, and Thanksgiving.</p>
      <table class="data"><tr><th></th><th lang="fr">${M.COMPARE.left}</th><th lang="fr">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="fr">${r.l}</td><td lang="fr">${r.r}</td></tr>`).join('')}</table>
      <p>A comparison earns credit when it goes past the list to a perspective. Both are family feasts built around one dish. At the Tabaski the sheep is sacrificed in memory of Abraham, and part of the meat is given to neighbors and to those who have less: the feast is a duty of sharing. Thanksgiving centers on gratitude within the family. The Tabaski follows the Islamic lunar calendar, so it comes about eleven days earlier each year; Thanksgiving is fixed to a weekday.</p>
      <p>A comparison sentence: ${fr('Au Sénégal, les familles partagent la viande du mouton avec leurs voisins, alors qu’aux États-Unis, le repas de Thanksgiving reste surtout familial ; dans les deux cas, cependant, la fête réunit toute la famille autour d’un plat.')}</p>
      <p>Useful structures: ${fr('alors que, tandis que, en revanche, comme, à la différence de, aussi … que, plus … que')}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 62 }, lit: 'compare', look: {}, scene: 'compare',
    fig: 'Two celebrations, tied row by row',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: 'Western Europe and the Maghreb. French counts seventy and ninety two ways here.', facts: () => [['numbers compared', `${M.NUMS.length}`]] },
  septante: { text: 'Septante (70) and nonante (90): Belgium and French-speaking Switzerland. Huitante (80) is said in Vaud, Valais and Fribourg.', facts: () => [['70', 'septante'], ['90', 'nonante']] },
  soixante: { text: 'Soixante-dix and quatre-vingt-dix: France, counting in twenties. Québec and most of francophone Africa count the same way.', facts: () => [['70', 'soixante-dix'], ['90', 'quatre-vingt-dix']] },
  pair: { text: 'A speaker and a listener: the distance between them is the register, set by who the listener is.', facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  numboard: { text: 'Seventy to ninety-nine in France, Belgium and French-speaking Switzerland. Red: a word that differs from France’s.', facts: s => { const n = M.NUMS[M.turn(s, 'nums', M.NUMS.length).k]; return [[`${n.v}`, n.w.join(' · ')]]; } },
  article: { text: 'An article written for Atlas, for students arriving in Montréal: its first line names its reader.', facts: () => [['audience', 'students coming to study, addressed as tu']] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: 'Two points of view from an audio report written for Atlas, and the one point they share (the red tie).', facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ['they agree', M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}: the whole poem. Blue: the rain; red: the heart.`, facts: () => [['tone', 'melancholy'], ['published', `${M.POEM.year}`]] },
  timeline: { text: 'One evening on a time line, from Christmas Eve’s first moment to its last.', facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: 'The scene, in the imparfait: what was going on, with no start or end in view.', facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.fr]) },
  events: { text: 'The events, in the passé composé: completed, in order.', facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.fr]) },
  pcboard: { text: 'The passé composé: fêter with avoir, arriver with être (its participle agrees with the subject).', facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PC_AVOIR[k]} · ${M.PC_ETRE[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.fr.join(' ')}: word for word, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  wordboard: { text: 'One thing, three places’ words: France, Québec and Belgium.', facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: 'A question as typed in a hurry, fixed one convention at a time.', facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: 'An essay’s paragraphs, each opened by a connector.', facts: () => M.ESSAY.map(e => [e.part, e.fr]) },
  srcs: { text: 'Three sources, each tied to the claim it supports, and cited.', facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `A cultural comparison: ${M.COMPARE.left} and ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
