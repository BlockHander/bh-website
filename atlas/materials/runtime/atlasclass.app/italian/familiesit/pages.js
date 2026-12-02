// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = 'Listen') => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Families and communities', sub: 'the Italian-speaking world, and how the course works',
    body: `
      <p class="lede">AP Italian is a course in communicating: understanding Italian you read and hear, and making yourself understood, about real lives in real places.</p>
      <p>Italian is an official language of ${M.OFFICIAL.length} states: ${M.OFFICIAL.join(', ')}. In Switzerland it is one of four national languages, spoken in Ticino and in the Italian valleys of Graubünden. It is also co-official in Istria, in Slovenia and Croatia, where a historic Italian community lives. And it travelled: the families who left Italy between the 1870s and the 1970s carried it to Argentina, Brazil, the United States, Canada and Australia.</p>
      <p>The figure lights the Italian-speaking world an area at a time: ${M.AREAS.map(a => it(a.it)).join(', ')}, with ${M.MICRO.map(p => it(p.it)).join(' and ')} pinned in blue. Italy itself has ${M.REGIONS_IT} regions, and the difference between ${it('il Nord')} and ${it('il Sud')} (food, accent, work, even the rhythm of the day) is a theme the readings come back to.</p>
      <p>The College Board builds the course on three <b>modes of communication</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>The six units are themes, not grammar chapters: ${M.UNITS.join(', ')}. Grammar is taught where it serves a task. Each chapter here takes one theme, its learning objectives, the readings and audio of its task types, and the grammar those tasks need.</p>
      <p>Unit 1 asks: ${it('Che cosa costituisce una famiglia nelle società di lingua italiana?')} (What makes a family in Italian-speaking societies?) and ${it('Come vivono il mondo di oggi le famiglie e le comunità?')} (How do families and communities experience today’s world?)</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 50 }, lit: 'r0', look: {}, scene: 'map',
    fig: 'Where Italian is spoken',
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: 'Products, practices, perspectives', sub: 'what people make, what they do, and why',
    body: `
      <p class="lede">Every cultural question on the exam comes down to three words the CED defines exactly.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}s</b> (${it(p.it)}): ${p.def}.</li>`).join('')}</ul>
      <p>The figure builds one example, ${it('il pranzo della domenica')}. The <b>product</b> is the meal and its courses (blue), in the order an Italian meal keeps:</p>
      <table class="data">${M.COURSES.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The <b>practice</b> is the gathering: children, grandchildren and often aunts and cousins at the grandparents’ table, staying long after the coffee. Underneath both is the <b>perspective</b> (red): ${M.PPP[2].eg}.</p>
      <p>The perspective is drawn as the ground the other two stand on, because that is how the scoring guidelines use it. On the Project Presentation, a top score in cultural understanding needs examples that explain how products or practices relate to perspectives. Naming the lasagne earns little; explaining that lunch lasts all afternoon because Sunday belongs to the family earns the point.</p>
      <p>Test yourself on any example: name the thing (product), the habit (practice), and the belief that explains them (perspective).</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: 'A practice standing on a perspective',
  },
  {
    kicker: '1.2 · the main idea', title: 'Reading for the main idea', sub: 'an article: what is it about, and why was it written?',
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${it(M.ARTICLE.lines[M.ARTICLE.main])} (Her parents stayed in Naples, but distance has not changed their bond: the family has simply found new ways to be together.) The sentences after it show those ways.</p>
      <p>Three habits for main-idea questions (${it('Qual è l’idea principale dell’articolo?')}, ${it('Qual è lo scopo dell’articolo?')}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the title (${it('Lontani ma vicini')}, far yet close) and Giulia’s last words restate the main idea.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${it('informare')} (inform), ${it('convincere')} (persuade), ${it('criticare')}, ${it('promuovere')} (promote), ${it('confrontare')} (compare), ${it('descrivere')}.</li>
      </ul>
      <p>A regional note: ${it('tornare giù')} (to go back down) is how Italians who moved north speak of going home to the South, and ${it('salire')} (to go up) of the trip north.</p>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: 'The sentence the article is about',
  },
  {
    kicker: '1.3 · supporting details', title: 'Supporting details', sub: 'finding the fact the question asks for',
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${it('Secondo l’articolo, …')} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${it('Come resta in contatto Giulia con sua madre?')} The article says ${it('in videochiamata')}, every evening after dinner.</li>
        <li>${it('Che cosa riceve Giulia ogni mese?')} A parcel (${it('un pacco')}) from her father with pasta from Gragnano, coffee and, in December, homemade ${it('struffoli')}, the honeyed Neapolitan Christmas sweets.</li>
        <li>${it('Dove passa l’estate la famiglia?')} Three weeks at the aunt’s seaside house in Sorrento.</li>
      </ul>
      <p>Expect the paraphrase. A choice that repeats the article’s exact words is often a trap aimed at a different detail: ${it('tre settimane')} appears in the article, but about the summer, not about how often Giulia calls.</p>
      <p>Words worth knowing from this article: ${it('il legame')} (bond), ${it('trasferirsi')} (to move, to relocate), ${it('spedire')} (to send by post), ${it('fatto in casa')} (homemade), ${it('il napoletano')} (Neapolitan, the language of Naples and Campania, which the grandchildren pick up from their grandparents).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: 'The details that show it',
  },
  {
    kicker: '1.4 · promotional material', title: 'Promotional material', sub: 'a flyer: who it is for, and what it wants',
    body: `
      <p class="lede">Promotional Material is one of the four reading task types: an ad, a flyer, a brochure, a web page that sells or invites.</p>
      <p>This flyer was written for Atlas (the event is hypothetical; San Salvario is a real neighbourhood of Turin):</p>
      ${passage(M.FLYER.lines)}
      <p>Its purpose (lit red) is in line ${M.FLYER.purpose + 1}: ${it(M.FLYER.lines[M.FLYER.purpose])} It invites neighbours to bring a family dish and eat together at one long table in the street. The commands ${it('porta')} and ${it('siediti')} speak to the reader as ${it('tu')}, as Italian ads usually do.</p>
      <p>Promotional texts pack details into short lines, and the questions go after them: when (${it('domenica, dalle 12:30 alle 17:00')}), how much (${it('gratuita')}, free), how to join (${it('prenotazione obbligatoria')}, booking required, by 10 September), how many places (${M.FLYER.seats}), and what if it rains (${it('in caso di pioggia')}: the school gym). A question may ask you to infer: a booking deadline and a fixed number of seats both say “book early”.</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: 'What the flyer wants',
  },
  {
    kicker: '1.5 · audio and chart', title: 'Audio and chart', sub: 'a radio report with a survey beside it',
    body: `
      <p class="lede">Audio and Chart is a listening task type: you read a chart, then hear an audio source on the same topic, and the questions ask about each and about both together.</p>
      <p>The chart (a hypothetical survey of ${M.SURVEY.n} families in Bari with children under three; more than one answer allowed):</p>
      <table class="data"><tr><th lang="it">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>Now the report, with a reporter and a mother (written for Atlas):</p>
      ${say(M.REPORT, 'Listen to the report', 'report')}
      <p>Notice what the audio does with the chart. It turns ${M.SURVEY.rows[0][1]}% into words (${it('sei famiglie su dieci')}, six families in ten) and singles out the low bar (red in the figure): ${it('meno di una famiglia su tre')} uses a nursery (${M.SURVEY.rows[M.CHART_KEY][1]}%). Then the mother gives the reasons the chart cannot: ${it('pochi posti e costa troppo')}, and trust in ${it('la nonna')}.</p>
      <p>Chart vocabulary to know cold: ${it('la percentuale')}, ${it('la maggioranza')}, ${it('la metà')} (half), ${it('un terzo')}, ${it('aumentare')} and ${it('diminuire')} (to rise, to fall). Questions that combine sources (${it('Secondo il grafico e l’audio, …')}) want the number from the chart and the explanation from the voice.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: 'The bar the report talks about',
  },
  {
    kicker: '1.6 · agreement and articles', title: 'Agreement', sub: 'gender and number, from the noun outward',
    body: `
      <p class="lede">In Italian the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="it">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <p>The definite article also depends on the sound that follows it:</p>
      <table class="data"><tr><th>singular</th><th>plural</th><th>before</th><th>example</th></tr>${M.ARTICLES.map(a => `<tr><td lang="it">${a.s}</td><td lang="it">${a.p}</td><td>${a.before} (${a.g === 'f' ? 'feminine' : 'masculine'})</td><td lang="it">${a.eg.join(' → ')}</td></tr>`).join('')}</table>
      <ul>
        <li>Most nouns and adjectives end in ${it('-o / -i')} (masculine) or ${it('-a / -e')} (feminine); those in ${it('-e')} have one plural, ${it('-i')}, for both: ${it('il padre, i padri; la madre, le madri')}.</li>
        <li>A <i>c</i> or <i>g</i> keeps its hard sound before ${it('-he')} in the feminine plural: ${it('simpatiche, amiche')}; the masculine often softens: ${it('simpatici, amici')}.</li>
        <li>A mixed group takes the masculine plural: ${it('i nonni')} can mean grandfather and grandmother.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: 'The noun changes; its words follow',
  },
  {
    kicker: '1.7 · essere and avere', title: 'Essere and avere', sub: 'to be and to have, and where they trade places',
    body: `
      <p class="lede">${it('Essere')} (to be) and ${it('avere')} (to have) are the two most used verbs in Italian, and both build the past tense. The board conjugates them in the present, a person at a time:</p>
      <table class="data"><tr><th></th><th lang="it">essere</th><th lang="it">avere</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="it">${p}</td><td lang="it">${M.ESSERE[i]}</td><td lang="it">${M.AVERE[i]}</td></tr>`).join('')}</table>
      <p>Where English says “to be”, Italian often says “to have”:</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="it">${u.it}</td><td>${u.en}</td></tr>`).join('')}</table>
      <ul>
        <li>Age, hunger, thirst, cold, heat, fear, being right: ${it('avere … anni, fame, sete, freddo, caldo, paura, ragione')}.</li>
        <li>${it('È')} (is) carries an accent; ${it('e')} (and) does not. ${it('Ho, hai, ha, hanno')} keep a silent <i>h</i> so they are not confused with ${it('o')} (or), ${it('ai')} (to the), ${it('a')} (to) and ${it('anno')} (year).</li>
        <li>${it('Lei')} with a capital L is the formal “you”, and takes the same verb as ${it('lui')} and ${it('lei')}: ${it('Lei è di Roma?')} (Are you from Rome?, said to an adult you don’t know).</li>
      </ul>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: 'Essere and avere, person by person',
  },
  {
    kicker: '1.8 · family vocabulary', title: 'Naming a family', sub: 'relatives, and when the possessive drops its article',
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs, and Italian attaches a rule to them.</p>
      <p>The figure walks a red line from ${it('io')} (blue) to each relative in turn, naming each as the speaker would: ${M.WALK.map(k => it(M.TREE.find(t => t.key === k).mine)).join(', ')}.</p>
      <p>Italian possessives normally take the article (${it('la mia casa')}, my house), but with a <b>singular, unmodified</b> family noun the article drops: ${it('mia madre, mio padre, mia sorella')}. It comes back in these cases:</p>
      <table class="data">${M.ARTICLE_BACK.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>More family words, with two traps:</p>
      <table class="data">${M.MORE.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>${it('I parenti')} are all your relatives, a classic false friend. And ${it('il nipote')} covers both grandson and nephew: context tells which.</p>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 32 }, lit: 'walk', look: {}, scene: 'tree',
    fig: 'From “io” to each relative',
  },
  {
    kicker: '1.9 · opinions and preferences', title: 'Saying what you like and think', sub: 'piacere, and the verbs like it',
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first verb for it works backward from English.</p>
      <p>${it('Mi piace la festa')} means <i>I like the party</i>, but word for word it says <i>the party is pleasing to me</i>. The party is the subject, so the verb agrees with it, not with you. In the figure the thing liked (blue) becomes plural, and the verb (red) follows: ${M.PIACERE.map(g => `${it(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>Who likes it goes in the pronoun: ${M.PRONOUNS.map(([a, b]) => `${it(a)} (${b})`).join(', ')}. With a name, use ${it('a')}: ${it('A mia nonna piace ballare')}.</li>
        <li>An infinitive counts as singular: ${it('Ci piace cucinare insieme')}.</li>
        <li>In the past ${it('piacere')} takes ${it('essere')} and agrees: ${it('Mi è piaciuta la festa; mi sono piaciuti i dolci')}.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(it).join(', ')}. On the speaking tasks, an opinion with a reason (${it('perché…')}) and an example is worth far more than the opinion alone.</p>
      ${one('Ai miei nonni piacciono le feste grandi, ma a me piacciono di più le cene tranquille.', 'Listen: an opinion with a contrast')}`,
    cam: { target: [ST.piacere, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'psentence', look: {}, scene: 'piacere',
    fig: 'The verb follows the thing liked',
  },
  {
    kicker: '1.10 · circumlocution', title: 'When you don’t have the word', sub: 'circumlocution and paraphrase',
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the Italian for <i>${M.GAP.missing}</i> (${it('il passeggino')}); a gap opens (red), and a description fills it (blue): ${it(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. The presentation’s language-control row describes the strongest responses as ones that keep the meaning clear when they hit a gap, and the weakest as ones that fall back on English. An Italian description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${it('Cioè, …')} or ${it('Volevo dire …')}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: 'A description where the word was',
  },
  {
    kicker: '1.11 · pronunciation', title: 'Stress and double consonants', sub: 'where the voice falls, and how long it holds',
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. Two habits do most of the work in Italian: the right stressed syllable and the double consonants.</p>
      <p>Italian has five written vowels, ${M.VOWELS.map(it).join(', ')}, each clear and steady, never gliding as English vowels do. Most words are stressed on the next-to-last syllable, and the spelling only marks stress when it falls on the <b>final</b> vowel (${it('città, perché, papà, caffè')}). The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="it">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, 'Listen')}</td></tr>`).join('')}</table>
      <p>A double consonant is held longer, and it changes the word:</p>
      <table class="data">${M.DOUBLES.map(([a, b, x, y]) => `<tr><td lang="it">${a}</td><td>${x}</td><td lang="it">${b}</td><td>${y}</td><td>${one(`${a}, ${b}`, 'Listen')}</td></tr>`).join('')}</table>
      <p>A regional note: accents vary across Italy and Ticino (a northern <i>s</i> between vowels is voiced, a Tuscan <i>c</i> between vowels may soften to an <i>h</i>), and the exam’s voices come from many places. Comprehensible, not “perfect”, is the standard. On the essay, a missing accent on ${it('è')} or ${it('perché')} is a spelling error.</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w3', look: {}, scene: 'stress',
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
        <li>Plan for the comparison. Question 3 asks for one outright: ${it('Nella mia comunità, invece, …')} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${it('… scusa, volevo dire …')}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: 'Questions crossing the gap',
  },
  {
    kicker: 'Exam · multiple choice', title: 'How the multiple choice works', sub: 'eleven sets of five',
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in Italian.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${it('Quale domanda sarebbe appropriato fare a…?')} (what would be a good question to ask the speaker) or which title would suit a report on the same topic.</p>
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
  land: { text: 'Italy and its neighbours as paper relief. Italian is official in Italy, San Marino, Vatican City and Switzerland, and co-official in Istria.', facts: () => [['official in', M.OFFICIAL.join(', ')], ['regions of Italy', `${M.REGIONS_IT} (${M.SPECIAL} with a special statute)`]] },
  ...Object.fromEntries(M.AREAS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.it}): ${r.note}.`, facts: () => [['lit', r.it]] }])),
  micro: { text: 'San Marino and Vatican City: two Italian-speaking states, each entirely surrounded by Italy and too small to show as tiles.', facts: () => M.MICRO.map(p => [p.name, p.note]) },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `The ${p.name.toLowerCase()} (${p.it}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: 'An article written for Atlas. The main idea is sentence 2, not sentence 1; the sentences after it are details that show it.', facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? 'the main idea and its details' : p.main > 0.5 && p.back < 0.5 ? 'the main idea' : 'nothing yet']]; } },
  flyer: { text: 'A flyer written for Atlas: promotional material. Its purpose line invites; the small lines carry the details a question asks for.', facts: () => [['places', `${M.FLYER.seats}`], ['cost', 'gratuita (free)']] },
  chart: { text: `A survey of ${M.SURVEY.n} families (hypothetical): who looks after small children while the parents work. More than one answer was allowed, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: 'The row the report singles out: the nursery (asilo nido), which fewer than one family in three uses.', facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: 'The audio source: a reporter and a mother, written for Atlas.', facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: 'A sentence as tiles. The noun (blue) sets gender and number; the article and adjective agree in both, the verb in number. Studs: gender, then number; red is feminine or plural.', facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: 'Essere and avere in the present tense. Avere also says age, hunger, thirst, cold, heat and being right, where English says “to be”.', facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.ESSERE[k]} · ${M.AVERE[k]}`]]; } },
  family: { text: 'A family in three generations: grandparents at the back, then their children, then grandchildren.', facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: 'The relation from “io” to one relative, with the possessive and no article: a singular family noun.', facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.mine, t.en]]; } },
  psentence: { text: 'An opinion with piacere. What is liked is the subject: the verb agrees with it (piace, piacciono), not with the person who likes it.', facts: s => { const p = M.piacereU(M.U(s, 'piacere')); return [['now', M.PIACERE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: 'Circumlocution: the sentence goes on, with a description where the word would be.', facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `The word the speaker doesn’t have (“${M.GAP.missing}”). Switching to English loses the point; describing it keeps it.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: 'The interlocutor (recorded) and you. Each question is heard twice; you answer in 40 seconds.', facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: 'The four questions, never seen in advance. At least one invites a cultural comparison.', facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: 'One set’s source: on the reading part a text (an article, a chart, a literary text, an ad), on the listening part a recording.', facts: () => [['sets on the exam', `${M.EXAM.sets}`]] },
  five: { text: 'Five questions per set, all in Italian, in the order of the source.', facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
