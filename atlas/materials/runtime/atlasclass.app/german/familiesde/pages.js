// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = 'Listen') => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('');
const V2 = o => o.map(i => M.V2.words[i]).join(' ');

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Families and communities', sub: 'the German-speaking world, and how the course works',
    body: `
      <p class="lede">AP German is a course in communicating: understanding German you read and hear, and making yourself understood, about real lives in real places.</p>
      <p>German is an official language in ${M.COUNTRIES} countries: ${M.REGIONS.map(r => de(r.de)).join(', ')}, and ${M.PINS.slice(0, 3).map(p => de(p.de)).join(', ')} (the German-speaking east of Belgium), and in ${de('Südtirol')}, a province of Italy. The figure lights them one at a time; the smallest are pins. The course asks you to know these places as communities, not as a list: what people make, what they do, and why.</p>
      <p>The College Board builds the course on three <b>modes of communication</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>The six units are themes, not grammar chapters: ${M.UNITS.join(', ')}. Grammar is taught where it serves a task. Each chapter here takes one theme, its learning objectives, the readings and audio of its task types, and the grammar those tasks need.</p>
      <p>Unit 1 asks: ${de('Wie erleben Familien und Gemeinschaften die heutige Welt?')} (How do families and communities experience today’s world?)</p>`,
    cam: { target: [ST.map - 7, 0, -2.4], az: 0, el: 62, dist: 54 }, lit: 'r0', look: {}, scene: 'map',
    fig: 'Where German is spoken',
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: 'Products, practices, perspectives', sub: 'what people make, what they do, and why',
    body: `
      <p class="lede">Every cultural question on the exam comes down to three words the CED defines exactly.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}s</b> (${de(p.de)}): ${p.def}.</li>`).join('')}</ul>
      <p>The figure builds one example. The <b>product</b> is the Sunday cake (blue), very often baked at home. The <b>practice</b> is ${de('Kaffee und Kuchen')}: around three on a Sunday afternoon the family, and often the grandparents, meet at the table for coffee and cake. Underneath both is the <b>perspective</b> (red): ${M.PPP[2].eg}.</p>
      <p>That perspective is written into law. In Germany, Article 140 of the Basic Law keeps the Weimar Constitution’s rule that Sundays are protected as days of rest, and most shops are shut; Austria closes its shops on Sundays too. The word for it is ${de('die Sonntagsruhe')}, Sunday quiet.</p>
      <p>The perspective is drawn as the ground the other two stand on, because that is how the scoring guidelines use it: a top score in cultural understanding needs examples that explain how products or practices relate to perspectives. Describing the cake earns little; explaining that the afternoon is long because Sunday belongs to the family earns the point.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: 'A practice standing on a perspective',
  },
  {
    kicker: '1.2 · the main idea', title: 'Reading for the main idea', sub: 'an article: what is it about, and why was it written?',
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas. Multigenerational houses (${de('Mehrgenerationenhäuser')}) are real, backed by a federal program since 2006; this one and its people are hypothetical.</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene; sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${de(M.ARTICLE.lines[M.ARTICLE.main])} (The house is neither a care home nor a nursery school but a meeting place where young and old help each other.) Everything after it shows that help in action.</p>
      <p>Three habits for main-idea questions (${de('Was ist die Hauptidee des Artikels?')}, ${de('Was ist der Zweck des Artikels?')}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end restates the idea in a speaker’s words.</li>
        <li>Watch for ${de('nicht … sondern')} (not … but): German often puts its point after ${de('sondern')}.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${de('informieren')}, ${de('überzeugen')} (persuade), ${de('kritisieren')}, ${de('werben für')} (promote), ${de('vergleichen')}, ${de('beschreiben')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: 'The sentence the article is about',
  },
  {
    kicker: '1.3 · supporting details', title: 'Supporting details', sub: 'finding the fact the question asks for',
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${de('Laut dem Artikel …')} or ${de('Dem Artikel nach …')} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${de('Wer hilft den älteren Menschen mit dem Handy?')} The article says ${de('Smartphone')} and ${de('Senioren')}; the question says ${de('Handy')} and ${de('älteren Menschen')}. The answer is the teenagers (${de('Jugendliche')}).</li>
        <li>${de('Wie viel kostet das Mittagessen?')} ${de('Vier Euro')}, and volunteers cook it.</li>
        <li>${de('Woher kommt das Geld für das Haus?')} From the city and from donations (${de('Spenden')}).</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${de('der Stadtteil')} (district), ${de('die Kita')} (daycare, short for ${de('Kindertagesstätte')}), ${de('der Rentner, die Rentnerin')} (retiree), ${de('ehrenamtlich')} or ${de('freiwillig')} (volunteer), ${de('die Spende')} (donation).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: 'The details that show it',
  },
  {
    kicker: '1.4 · promotional material', title: 'Promotional material', sub: 'a flyer: who it is for, and what it wants',
    body: `
      <p class="lede">Promotional Material is one of the four reading task types: an ad, a flyer, a brochure, a web page that sells or invites.</p>
      <p>This flyer was written for Atlas; the repair café, in the Lend district of Graz, Austria, is hypothetical (repair cafés themselves are common across the German-speaking countries):</p>
      ${passage(M.FLYER.lines)}
      <p>Its purpose (lit red) is in line ${M.FLYER.purpose + 1}: ${de(M.FLYER.lines[M.FLYER.purpose])} It invites people to bring broken things and fix them together. The command form ${de('Bring … mit')} speaks to the reader as ${de('du')}, as most ads aimed at a general public now do.</p>
      <p>Promotional texts pack details into short lines, and the questions go after them: when (${de('jeden ersten Samstag im Monat')}), how much (${de('Eintritt frei')}), who helps (${de('ehrenamtliche')} electricians, tailors and carpenters), and the limit (${M.FLYER.items} items per person). The headline ${de('Wegwerfen? Nicht mit uns!')} (Throw it away? Not with us!) names the perspective behind the practice: things are worth keeping.</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: 'What the flyer wants',
  },
  {
    kicker: '1.5 · audio and chart', title: 'Audio and chart', sub: 'a radio report with a survey beside it',
    body: `
      <p class="lede">Audio and Chart is a listening task type: you read a chart, then hear an audio source on the same topic, and the questions ask about each and about both together.</p>
      <p>The chart (a hypothetical survey of ${M.SURVEY.n} families in Vienna):</p>
      <table class="data"><tr><th lang="de">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>Now the report, with a reporter and a resident (written for Atlas; Austrian voices):</p>
      ${say(M.REPORT, 'Listen to the report', 'report', M.REPORT_LANG)}
      <p>Notice what the audio does with the chart. It turns ${M.SURVEY.rows[0][1]}% into words (${de('fast zwei von drei')}, almost two in three) and singles out the low bar (red): ${de('weniger als jede fünfte')} family is active in a club (${M.SURVEY.rows[M.CHART_KEY][1]}%). Then the resident gives the reason the chart cannot: ${de('Unter der Woche sind wir alle so eingespannt')} (during the week we are all so busy).</p>
      <p>Listen for Austria in the voices: the greeting ${de('Grüß Gott')}, and ${de('fix')} in the Austrian sense of “settled, certain”. Questions that combine sources (${de('Laut der Tabelle und dem Bericht …')}) reward exactly this: the number from the chart, the explanation from the voice.</p>`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -10, el: 18, dist: 42 }, lit: 'key', look: {}, scene: 'chart',
    fig: 'The bar the report talks about',
  },
  {
    kicker: '1.6 · gender', title: 'Der, die, das', sub: 'three genders, one plural, and the words that follow the noun',
    body: `
      <p class="lede">Every German noun has a gender: masculine (${de('der')}), feminine (${de('die')}) or neuter (${de('das')}). The noun decides, and the article, the adjective and the verb follow it.</p>
      <p>Use a variety of grammatical structures. In the figure the noun (blue) changes first, then the words around it, their endings in red. The first stud on each tile shows gender (red feminine, blue neuter), the second number (red plural):</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="de">${f.words.join(' ')}</td><td>${M.GENDER[f.g]}</td><td>${f.en}</td></tr>`).join('')}</table>
      <ul>
        <li>Learn every noun with its article: ${de('der Tisch, die Lampe, das Fenster')}. The gender is grammatical, not natural: ${de('das Mädchen')} (the girl) is neuter, because every noun in ${de('-chen')} is.</li>
        <li>Some endings help: ${de('-ung, -heit, -keit, -schaft')} are feminine (${de('die Gemeinschaft')}); ${de('-chen, -lein')} neuter.</li>
        <li>The plural article is ${de('die')} for all three genders; the plural ending varies (${de('Nachbarn, Kinder, Feste')}).</li>
        <li>Many nouns for people add ${de('-in')} for a woman: ${de('der Nachbar, die Nachbarin')}.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: 'The noun changes; its words follow',
  },
  {
    kicker: '1.7 · the four cases', title: 'The four cases', sub: 'the article tells you who does what to whom',
    body: `
      <p class="lede">German marks each noun phrase’s job in the sentence on its article. There are four of these cases.</p>
      <p>The figure’s sentence holds all four: ${de(M.SENTENCE.words.join(' ') + '.')} (${M.SENTENCE.en}) Each noun is masculine, yet its article changes with its role, and the board behind lights the form it takes:</p>
      <table class="data"><tr><th>case</th><th>question</th><th>here</th><th>job</th></tr>${M.ROLES.map(r => `<tr><td>${M.CASE_EN[r.c]}</td><td lang="de">${r.q}</td><td lang="de">${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}</td><td>${r.role}</td></tr>`).join('')}</table>
      <table class="data"><tr><th></th>${M.GENDERS.map(g => `<th lang="de">${g}</th>`).join('')}</tr>${M.ART.map((row, r) => `<tr><td lang="de">${M.CASES[r]}</td>${row.map(a => `<td lang="de">${a}</td>`).join('')}</tr>`).join('')}</table>
      <ul>
        <li>Only the masculine changes in the accusative: ${de('der → den')}. ${de('Die')} and ${de('das')} stay the same.</li>
        <li>Prepositions take a fixed case: ${de('mit, bei, nach, von, zu, aus, seit')} take the dative (${de('mit dem Opa')}); ${de('für, ohne, gegen, durch, um')} the accusative (${de('für den Opa')}).</li>
        <li>The genitive is mostly written; in speech ${de('von')} + dative often replaces it (${de('der Ball von dem Nachbarn')}, ${de('vom Nachbarn')}).</li>
      </ul>`,
    cam: { target: [ST.cases, 0.4, 0.8], az: 0, el: 50, dist: 44 }, lit: 'artboard', look: {}, scene: 'cases',
    fig: 'Each article lights its case',
  },
  {
    kicker: '1.8 · word order', title: 'The verb comes second', sub: 'anything can go first; the verb never moves',
    body: `
      <p class="lede">In a German statement the conjugated verb is the second element. What comes first is your choice; the verb stays put, and the subject moves behind it if something else takes the front.</p>
      <p>The figure slides the phrases of one sentence round the verb (red) in slot 2:</p>
      <table class="data">${M.V2.orders.map((o, i) => `<tr><td lang="de">${V2(o)}.</td><td>first: ${M.V2.first[i]}</td></tr>`).join('')}</table>
      <p>All three mean ${M.V2.en} The third is possible only because the cases mark the roles: ${de('den Enkel')} is accusative, so it is the one being visited wherever it stands. Putting it first gives it weight (it is the grandson, not someone else, that he visits).</p>
      <ul>
        <li>An element in first place can be long: ${de('Jeden Sonntag nach dem Mittagessen besucht …')}; it still counts as one.</li>
        <li>${de('Und, aber, oder, denn, sondern')} stand outside the count: ${de('…, aber am Sonntag besucht der Opa …')}.</li>
        <li>Yes/no questions put the verb first: ${de('Besucht der Opa den Enkel?')} Question words take slot 1: ${de('Wann besucht der Opa den Enkel?')}</li>
      </ul>
      <p>Starting with a time phrase and inverting is a quick way to show variety of structures on the speaking tasks.</p>
      ${one('Am Sonntag besucht der Opa den Enkel.', 'Listen: a time phrase first')}`,
    cam: { target: [ST.v2, 0.6, 0.6], az: 0, el: 40, dist: 38 }, lit: 'v2', look: {}, scene: 'v2',
    fig: 'The verb holds second place',
  },
  {
    kicker: '1.9 · family vocabulary', title: 'Naming a family', sub: 'relatives, and the families people make',
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${de('ich')} (blue) to each relative in turn: ${M.WALK.map(k => de(M.TREE.find(t => t.key === k).de)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'ich').map(t => `<tr><td lang="de">${t.de}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <ul>
        <li>${de('Die Eltern')} (parents) and ${de('die Geschwister')} (siblings) are plural-only words for the group; ${de('die Großeltern')} the grandparents.</li>
        <li>Possessives take the noun’s gender and case: ${de('mein Vater, meine Mutter, mein Kind')}; ${de('Ich besuche meinen Vater')} (accusative).</li>
        <li>${de('Die Patchworkfamilie')}, a family with children from earlier relationships, is everyday German, and a good example of a perspective: family is the people who live it, not only the people born into it.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: 'From “ich” to each relative',
  },
  {
    kicker: '1.10 · opinions and preferences', title: 'Saying what you like and think', sub: 'gefallen, mögen, and opinions with a reason',
    body: `
      <p class="lede">Express ideas, preferences, and opinions. One of the commonest verbs for it works backward from English.</p>
      <p>${de('Mir gefällt das Fest')} means <i>I like the festival</i>, but word for word it says <i>the festival pleases me</i>. The festival is the subject, so the verb agrees with it; the person who likes it is in the dative (${de('mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen')}). In the figure the thing liked (blue) becomes plural and the verb (red) follows: ${M.GEFALLEN.map(g => `${de(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>${de('Mögen')} works like English: ${de('Ich mag Feste')}. ${de('Gern')} with a verb says you like doing it: ${de('Ich tanze gern')}; ${de('am liebsten')} is best of all.</li>
        <li>${de('Ich finde, dass …')} and ${de('Ich glaube, dass …')} send the verb to the end: ${de('Ich finde, dass Familienfeste wichtig sind.')}</li>
        <li>${de('Meiner Meinung nach')} fills the first slot, so the verb comes next: ${de('Meiner Meinung nach sind Familienfeste wichtig.')}</li>
      </ul>
      <p>Openers, from tastes to positions: ${M.OPINION.map(de).join(', ')}. On the speaking tasks, an opinion with a reason (${de('weil …')}) and an example is worth far more than the opinion alone.</p>
      ${one('Meinen Großeltern gefallen die alten Dorffeste, aber mir gefallen die Stadtfeste besser.', 'Listen: an opinion with a contrast')}`,
    cam: { target: [ST.gefallen, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'gsentence', look: {}, scene: 'gefallen',
    fig: 'The verb follows the thing liked',
  },
  {
    kicker: '1.11 · circumlocution', title: 'When you don’t have the word', sub: 'circumlocution and paraphrase',
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure a speaker doesn’t know a German word for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${de(`${M.GAP.before} ${M.GAP.fill.join(' ')}`)} (On Saturday we are having a party where everyone brings something.)</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>German gives you a second tool: build the word. Compounds are made of parts you know, so ${de('das Familienfest')} (family party) or ${de('das Nachbarschaftsfest')} (neighborhood party) is often understood even if no dictionary lists it.</p>
      <p>The rubric rewards this. Its language-control rows credit responses that keep communication going when they hit a gap; switching to an English word drops you out of the language.</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 60 }, lit: 'circ', look: {}, scene: 'gap',
    fig: 'A description where the word was',
  },
  {
    kicker: '1.12 · pronunciation', title: 'Pronunciation and stress', sub: 'umlauts, ch, and the stressed syllable',
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. A few sounds and one stress rule do most of the work.</p>
      <ul>
        <li><b>Umlauts</b> change meaning, often singular to plural: ${M.UMLAUT.map(([a, b]) => `${de(a)} / ${de(b)}`).join(', ')}. For ${de('ü')}, say “ee” with rounded lips; for ${de('ö')}, “eh” with rounded lips.</li>
        <li><b>ch</b> is soft after ${de('e, i, ä, ö, ü')} and consonants (${de('ich, Milch')}) and throaty after ${de('a, o, u')} (${de('ach, Buch')}).</li>
        <li><b>ei</b> sounds like English “eye” and <b>ie</b> like “ee”: ${de('Wein')}, ${de('Wien')}. <b>w</b> is English v; <b>v</b> is usually f (${de('der Vater')}); <b>z</b> is ts.</li>
      </ul>
      <p>Stress: native German words stress their first syllable, unless it is an unstressed prefix (${de('be-, ge-, er-, ver-, zer-, ent-, emp-')}). Words from Latin and French often stress late. The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="de">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, 'Listen')}</td></tr>`).join('')}</table>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w3', look: {}, scene: 'stress',
    fig: 'The stressed syllable, word by word',
  },
  {
    kicker: '1.13 · the Project Q&A', title: 'The Project Q&A', sub: 'four questions, each heard twice, 40 seconds each',
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, 'Listen: the introduction', 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Question ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason (${de('weil …')}) and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${de('In meiner Gemeinde dagegen …')} (In my community, on the other hand).</li>
        <li>The interlocutor says ${de('du')}; answer in kind. Fill the 40 seconds: a strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${de('… Entschuldigung, ich meine …')}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: 'Questions crossing the gap',
  },
  {
    kicker: 'Exam · multiple choice', title: 'How the multiple choice works', sub: 'eleven sets of five',
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in German.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that goes beyond the source: ${de('Welche Frage wäre passend für …?')} (which question would suit the author) or which title would suit a report on the same topic.</p>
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
  land: { text: 'Central Europe as paper relief. German is spoken across the middle of the continent, from the North Sea and the Baltic to the Alps.', facts: () => [['official in', `${M.COUNTRIES} countries, and South Tyrol (Italy)`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.de}).`, facts: () => [['German', r.note]] }])),
  ...Object.fromEntries(M.PINS.map((p, i) => [`p${i}`, { text: `${p.name} (${p.de}).`, facts: () => [['German', p.note]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `The ${p.name.toLowerCase()} (${p.de}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: 'An article written for Atlas. The main idea is sentence 2, not sentence 1; the rest are details that show it.', facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? 'the main idea and its details' : p.main > 0.5 && p.back < 0.5 ? 'the main idea' : 'nothing yet']]; } },
  flyer: { text: 'A flyer written for Atlas: promotional material. Its purpose line invites; the small lines carry the details a question asks for.', facts: () => [['limit', `${M.FLYER.items} items per person`], ['entry', 'Eintritt frei (free)']] },
  chart: { text: `A survey of ${M.SURVEY.n} families (hypothetical): what they do at the weekend. More than one answer was allowed, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: 'The row the report singles out: clubs, which fewer than one family in five is active in.', facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: 'The audio source: a reporter and a resident, written for Atlas, voiced in Austrian German.', facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: 'A sentence as tiles. The noun (blue) sets gender and number; the article and adjective follow it, the verb follows its number. Studs: gender (red feminine, blue neuter), then number (red plural).', facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')], ['gender', M.GENDER[M.FORMS[t.k].g]]]; } },
  casesent: { text: 'One sentence with all four cases. Every noun here is masculine, so only the article shows which job each one does.', facts: s => { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return [[M.CASE_EN[r.c], `${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}`], ['job', r.role]]; } },
  artboard: { text: 'The definite article in every case and gender. Learn it as a grid: the masculine column changes most.', facts: s => { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return [['lit', `${M.CASES[r.c]}, ${M.GENDERS[r.g]}: ${M.ART[r.c][r.g]}`]]; } },
  v2: { text: 'Verb second: one element in front, then the conjugated verb, then the rest. The subject goes behind the verb when something else comes first.', facts: s => { const k = M.turn(s, 'v2', M.V2.orders.length).k; return [['now', V2(M.V2.orders[k])], ['first', M.V2.first[k]]]; } },
  family: { text: 'A family in three generations: grandparents at the back, then their children, then grandchildren.', facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: 'The relation from “ich” to one relative, named as the speaker would.', facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.de, t.en]]; } },
  gsentence: { text: 'An opinion with gefallen. What is liked is the subject: the verb agrees with it (gefällt, gefallen), and the person who likes it is in the dative (mir).', facts: s => { const p = M.gefallenU(M.U(s, 'gefallen')); return [['now', M.GEFALLEN[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: 'Circumlocution: the sentence goes on, with a description where the word would be.', facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `The word the speaker doesn’t have (“${M.GAP.missing}”). Switching to English loses the point; describing it keeps it.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: 'The interlocutor (recorded) and you. Each question is heard twice; you answer in 40 seconds.', facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: 'The four questions, never seen in advance. At least one invites a cultural comparison.', facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: 'One set’s source: on the reading part a text (an article, a chart, a literary text, an ad), on the listening part a recording.', facts: () => [['sets on the exam', `${M.EXAM.sets}`]] },
  five: { text: 'Five questions per set, all in German, in the order of the source.', facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
