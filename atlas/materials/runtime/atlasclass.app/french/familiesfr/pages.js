// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = 'Listen') => say([['A', M.nb(t)]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Families and communities', sub: 'the French-speaking world, and how the course works',
    body: `
      <p class="lede">AP French is a course in communicating: understanding French you read and hear, and making yourself understood, about real lives in real places.</p>
      <p>French is an official language in ${M.COUNTRIES} countries, on five continents. The figure lights them a region at a time: ${M.REGIONS.map(r => fr(r.fr)).join(', ')}; ${M.OFF_MAP.join(', ')} are too small to draw. Then, in blue, places where French is part of daily life without being official: the Maghreb (Morocco, Algeria, Tunisia), Mali, Burkina Faso and Niger (which made their national languages official between 2023 and 2025 and kept French as a working language), and Louisiana. The Organisation internationale de la Francophonie counted ${M.SPEAKERS} million French speakers in 2022.</p>
      <p>The College Board builds the course on three <b>modes of communication</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>The six units are themes, not grammar chapters: ${M.UNITS.join(', ')}. Grammar is taught where it serves a task. Each chapter here takes one theme, its learning objectives, the readings and audio of its task types, and the grammar those tasks need.</p>
      <p>Unit 1 asks: ${fr('Quels sont quelques aspects importants des valeurs familiales et de la vie de famille dans les sociétés francophones ?')} (What are some important aspects of family values and family life in French-speaking societies?) and ${fr('Comment les familles et les communautés vivent-elles le monde d’aujourd’hui ?')}</p>`,
    cam: { target: [ST.map + 2.8, 0, -1], az: 0, el: 64, dist: 90 }, lit: 'r0', look: {}, scene: 'map',
    fig: 'Where French is spoken',
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: 'Products, practices, perspectives', sub: 'what people make, what they do, and why',
    body: `
      <p class="lede">Every cultural question on the exam comes down to three words the CED defines exactly.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}s</b> (${fr(p.fr + 's')}): ${p.def}.</li>`).join('')}</ul>
      <p>The figure builds one example from Senegal: the naming ceremony for a newborn, ${fr('le baptême')}, called the ${fr('ngénte')} in Wolof. The <b>product</b> (blue) is ${M.PPP[0].eg}. The <b>practice</b>: ${M.PPP[1].eg}; the child who shares a name is that person’s ${fr('homonyme')}. Underneath both is the <b>perspective</b> (red): ${M.PPP[2].eg}.</p>
      <p>The perspective is drawn as the ground the other two stand on, because that is how the scoring guidelines use it. On the Project Presentation, a top score in cultural understanding needs examples that show the relationship between cultural perspectives and products or practices. Describing the porridge earns little; explaining that the baby is named in front of the neighbors because a child belongs to the community earns the point.</p>
      <p>Test yourself on any example: name the thing (product), the habit (practice), and the belief that explains them (perspective). If you can only name the first two, you have described, not explained.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: 'A practice standing on a perspective',
  },
  {
    kicker: '1.2 · the main idea', title: 'Reading for the main idea', sub: 'an article: what is it about, and why was it written?',
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${fr(M.ARTICLE.lines[M.ARTICLE.main])} (For them, living together is not a burden but a way of looking after one another.) Everything after it shows that care in action.</p>
      <p>Three habits for main-idea questions (${fr('Quelle est l’idée principale de l’article ?')}, ${fr('Quel est le but de l’article ?')}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end (${fr('« Ici, personne n’est seul »')}) restates the main idea in a speaker’s words.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${fr('informer')}, ${fr('persuader')}, ${fr('critiquer')}, ${fr('promouvoir')} (promote), ${fr('comparer')}, ${fr('décrire')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: 'The sentence the article is about',
  },
  {
    kicker: '1.3 · supporting details', title: 'Supporting details', sub: 'finding the fact the question asks for',
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${fr('Selon l’article, …')} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${fr('Qui aide les enfants à faire leurs devoirs ?')} The article says ${fr('va chercher les enfants à l’école et les aide')}; a choice might say ${fr('s’occupe des enfants après l’école')}. Both point to the grandmother.</li>
        <li>${fr('Comment paient-ils les dépenses de la maison ?')} ${fr('Elles sont partagées entre les deux couples')}: the two couples split them.</li>
        <li>${fr('Quand commence le déjeuner du dimanche ?')} ${fr('À quatorze heures')}: at 2 p.m. French schedules use the 24-hour clock, so ${fr('dix-neuf heures')} is 7 p.m.</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${fr('le quartier')} (neighborhood), ${fr('prendre soin de')} (to take care of), ${fr('faire les courses')} (to do the grocery shopping), ${fr('les commerçants')} (shopkeepers), ${fr('les dépenses')} (expenses).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: 'The details that show it',
  },
  {
    kicker: '1.4 · promotional material', title: 'Promotional material', sub: 'a flyer: who it is for, and what it wants',
    body: `
      <p class="lede">Promotional Material is one of the four reading task types: an ad, a flyer, a brochure, a web page that sells or invites.</p>
      <p>This flyer from Brussels was written for Atlas (the community house is hypothetical):</p>
      ${passage(M.FLYER.lines)}
      <p>Its purpose (lit red) is in line ${M.FLYER.purpose + 1}: it invites grandparents and grandchildren to cook family recipes together. It speaks straight to the grandchild with ${fr('tu')} (${fr('Ta grand-mère')}, ${fr('Viens')}), and its example is Belgian: ${fr('la carbonnade')}, beef slow-cooked in beer.</p>
      <p>Promotional texts pack details into short lines, and the questions go after them: when (${fr('le samedi de 10 h à 12 h')}; French writes hours as ${fr('10 h')}), how much (${fr('gratuit')}), how to sign up (${fr('à l’accueil ou par téléphone')}), and how many places (${M.FLYER.pairs} pairs). Read the small print: ${fr('places limitées')} (limited places) is the kind of line a question asks you to infer from (sign up early).</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: 'What the flyer wants',
  },
  {
    kicker: '1.5 · audio and chart', title: 'Audio and chart', sub: 'a radio report with a survey beside it',
    body: `
      <p class="lede">Audio and Chart is a listening task type: you read a chart, then hear an audio source on the same topic, and the questions ask about each and about both together.</p>
      <p>The chart (a hypothetical survey of ${M.SURVEY.n} families in Québec City):</p>
      <table class="data"><tr><th lang="fr">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>Now the report, with a reporter and a resident (written for Atlas; Québec voices):</p>
      ${say(M.REPORT, 'Listen to the report', 'report', M.REPORT_LANG)}
      <p>Notice what the audio does with the chart. It turns ${M.SURVEY.rows[0][1]}% into words (${fr('près de deux familles sur trois')}, almost two in three) and singles out the low bar (red in the figure): ${fr('moins d’une famille sur quatre')} takes part in neighborhood activities (${M.SURVEY.rows[M.CHART_KEY][1]}%). Then the resident gives the reason the chart cannot: ${fr('la semaine, on travaille fort')}.</p>
      <p>Québec French shows in the words: ${fr('le souper')} is the evening meal (in Québec, as in Belgium and Switzerland, ${fr('déjeuner, dîner, souper')} are breakfast, lunch, dinner), ${fr('travailler fort')} is to work hard, and ${fr('pis')} is the spoken form of ${fr('puis')} (then). Questions that combine sources (${fr('Selon le tableau et l’audio, …')}) reward exactly this: the number from the chart, the explanation from the voice.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: 'The bar the report talks about',
  },
  {
    kicker: '1.6 · agreement', title: 'Agreement', sub: 'gender and number, from the noun outward',
    body: `
      <p class="lede">In French the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="fr">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Articles</b>: ${fr('le, la, l’, les')}; ${fr('un, une, des')}. ${fr('Le')} and ${fr('la')} become ${fr('l’')} before a vowel: ${fr('l’oncle, l’amie')}.</li>
        <li><b>Adjectives</b> add ${fr('-e')} for the feminine and ${fr('-s')} for the plural, with patterns: ${fr('-eux → -euse')} (${fr('généreux, généreuse')}), ${fr('-if → -ive')} (${fr('sportif, sportive')}). An adjective already in ${fr('-x')} or ${fr('-s')} keeps its form in the masculine plural.</li>
        <li>A few adjectives have a third form before a vowel sound: ${M.BEAU.map(([a, b]) => `${fr(a)} (${b})`).join(', ')}. ${fr('Nouveau')} (${fr('nouvel')}) and ${fr('vieux')} (${fr('vieil')}) work the same way.</li>
        <li><b>Verbs</b> agree in number and person with the subject: ${fr('cuisine')}, ${fr('cuisinent')}. Listen to them, though: the two sound the same. Much French agreement is written, not heard, so check it on the essay even when your ear does not catch it.</li>
        <li>A mixed group takes the masculine plural: ${fr('les grands-parents')}, ${fr('mes cousins')} for cousins of both sexes.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: 'The noun changes; its words follow',
  },
  {
    kicker: '1.7 · être and avoir', title: 'Être and avoir', sub: 'to be and to have, and where French uses the other one',
    body: `
      <p class="lede">The two most used verbs in French, both irregular, and both used where English would not expect them.</p>
      <p>The board conjugates both in the present, a person at a time:</p>
      <table class="data"><tr><th></th><th lang="fr">être</th><th lang="fr">avoir</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="fr">${p}</td><td lang="fr">${M.ETRE[i]}</td><td lang="fr">${M.AVOIR[i]}</td></tr>`).join('')}</table>
      <p>Where English says <i>to be</i>, French often says <i>to have</i>:</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="fr">${u.fr}</td><td>${u.en}</td></tr>`).join('')}</table>
      <p>The classic slip is age: ${fr('J’ai seize ans')}, never ${fr('je suis seize')}. Others to learn as one piece: ${fr('avoir chaud, avoir soif, avoir peur, avoir raison, avoir tort, avoir envie de')}. With a job or a nationality after ${fr('être')}, French drops the article (${fr('Elle est avocate')}), but after ${fr('c’est')} it keeps it (${fr('C’est une avocate')}).</p>
      <p>${fr('On')} (people in general, or, in conversation, we) takes the third-person singular: ${fr('on est')}, ${fr('on a')}. You will hear ${fr('on')} far more often than ${fr('nous')} in speech.</p>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: 'Être and avoir, person by person',
  },
  {
    kicker: '1.8 · family vocabulary', title: 'Naming a family', sub: 'relatives, and the ties beyond blood',
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${fr('moi')} (blue) to each relative in turn: ${M.WALK.map(k => fr(M.TREE.find(t => t.key === k).fr)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'moi').map(t => `<tr><td lang="fr">${t.fr}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>Three notes for using them:</p>
      <ul>
        <li>${fr('Beau-')} and ${fr('belle-')} name both the in-law and the step-relative: ${fr('mon beau-père')} is my husband’s or wife’s father, or my mother’s husband. Context decides; ${fr('la famille recomposée')} is a blended family.</li>
        <li>Possessives agree with the thing owned, not the owner: ${fr('sa mère')} is his mother or her mother. Before a vowel ${fr('ma')} becomes ${fr('mon')}: ${fr('mon amie, mon arrière-grand-mère')}.</li>
        <li>${fr('Le parrain')} and ${fr('la marraine')} are chosen at a baptism or another milestone, and in many families the bond lasts a lifetime. It is a practice that shows a perspective: family is made by commitment as well as by birth.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: 'From “moi” to each relative',
  },
  {
    kicker: '1.9 · opinions and preferences', title: 'Saying what you like and think', sub: 'aimer, adorer, détester, and the article they take',
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first rule is about the article.</p>
      <p>To say what you eat, French uses the partitive (${fr('des, du, de la')}); to say what you like, it uses the definite article (${fr('le, la, les')}), because a taste is about the thing in general. In the figure the verb (blue) becomes one of liking, and the article (red) follows it: ${M.LIKE.map(g => `${fr(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>${fr('Aimer, adorer, détester, préférer')} all take ${fr('le, la, les')}: ${fr('Ma sœur déteste le poisson')}.</li>
        <li>In the negative, the definite article stays (${fr('Je n’aime pas le café')}) but ${fr('des, du, de la')} become ${fr('de')} (${fr('Je ne bois pas de café')}).</li>
        <li>An infinitive follows directly: ${fr('Mes grands-parents adorent danser')}.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(fr).join(', ')}. ${fr('Je pense que')} and ${fr('je trouve que')} take the indicative; on the speaking tasks, an opinion with a reason (${fr('parce que…')}) and an example is worth far more than the opinion alone.</p>
      ${one('Mes grands-parents adorent danser, mais moi, je préfère les fêtes tranquilles.', 'Listen: an opinion with a contrast')}`,
    cam: { target: [ST.opinion, 0.6, 0.4], az: 0, el: 42, dist: 28 }, lit: 'osentence', look: {}, scene: 'opinion',
    fig: 'The article follows the verb of liking',
  },
  {
    kicker: '1.10 · circumlocution', title: 'When you don’t have the word', sub: 'circumlocution and paraphrase',
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the French for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${fr(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>(There are names for it, and they differ by place: ${fr('une auberge espagnole')} in France, ${fr('un repas-partage')} in Québec. The description works everywhere.)</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. A French description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${fr('Enfin, je veux dire…')}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: 'A description where the word was',
  },
  {
    kicker: '1.11 · pronunciation', title: 'Pronunciation', sub: 'silent letters, liaison, nasal vowels',
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In French the hard part is what you leave out.</p>
      <p>The figure raises, a word at a time, the piece each rule is about:</p>
      <table class="data">${M.SOUNDS.map(w => `<tr><td lang="fr">${w.parts.join('·')}</td><td>${w.rule}: ${w.why.replace(/^[^:]+: /, '')}</td><td>${one(w.word, 'Listen')}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Silent finals.</b> Most final consonants are not said (${fr('petit, grand, les')}), but c, r, f, l usually are (${fr('avec, bonjour, neuf, avril')}). A final ${fr('-e')} without an accent is silent too, and it is what makes the consonant before it heard: ${fr('petit')} (pe-ti) but ${fr('petite')} (pe-tit).</li>
        <li><b>Liaison</b> links a silent final consonant to a following vowel inside a group: ${fr('les enfants')} (lé-zan-fan), ${fr('nous avons')}, ${fr('un ami')}. Never across ${fr('et')}: ${fr('mon frère et / elle')}.</li>
        <li><b>Nasal vowels</b>: ${M.NASALS.map(([a, b]) => `${fr(a)} as in ${fr(b)}`).join('; ')}. The n or m only marks the vowel; say it and you sound English.</li>
        <li><b>Stress</b> falls on the last syllable of each group of words, not on each word: ${fr('ma famille | habite à Dakar')}.</li>
      </ul>`,
    cam: { target: [ST.sound - 0.6, 0.5, 0.4], az: 0, el: 52, dist: 38 }, lit: 'w1', look: {}, scene: 'sound',
    fig: 'The piece each rule is about',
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
        <li>Plan for the comparison. Question 3 asks for one outright: ${fr('Dans ma communauté, par contre, …')} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Answer in the register you are asked in: the interlocutor says ${fr('vous')}, so keep your answer polite too.</li>
        <li>Correct yourself out loud when you hear a slip (${fr('… pardon, je voulais dire …')}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: 'Questions crossing the gap',
  },
  {
    kicker: 'Exam · multiple choice', title: 'How the multiple choice works', sub: 'eleven sets of five',
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in French.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${fr('Quelle question serait appropriée pour…?')} (what would be a good question to ask the author) or which title would suit a report on the same topic.</p>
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
  land: { text: 'The Atlantic world: Europe, Africa and the Americas. French spread from France and Belgium through colonial empires in North America, the Caribbean, Africa and the Indian Ocean.', facts: () => [['official in', `${M.COUNTRIES} countries`], ['speakers (OIF, 2022)', `${M.SPEAKERS} million`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.fr}).`, facts: () => [['countries', r.has.join(', ').replace('Central African Rep.', 'Central African Republic').replace('Dem. Rep. Congo', 'Democratic Republic of the Congo').replace('Eq. Guinea', 'Equatorial Guinea').replace('Congo,', 'Republic of the Congo,')]] }])),
  wide: { text: 'French in daily life without official status: in the Maghreb it is a language of school, business and media; Mali, Burkina Faso and Niger keep it as a working language; in Louisiana it is a heritage language, taught in French immersion schools.', facts: () => [['places', 'Morocco, Algeria, Tunisia, Mali, Burkina Faso, Niger, Louisiana']] },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `The ${p.name.toLowerCase()} (${p.fr}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: 'An article written for Atlas. The main idea is sentence 2, not sentence 1; the rest are details that show it.', facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? 'the main idea and its details' : p.main > 0.5 && p.back < 0.5 ? 'the main idea' : 'nothing yet']]; } },
  flyer: { text: 'A flyer written for Atlas: promotional material. Its purpose line invites; the small lines carry the details a question asks for.', facts: () => [['places', `${M.FLYER.pairs} pairs`], ['cost', 'gratuit (free)']] },
  chart: { text: `A survey of ${M.SURVEY.n} families (hypothetical): what they do on Sundays. More than one answer was allowed, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: 'The row the report singles out: neighborhood activities, which fewer than one family in four takes part in.', facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: 'The audio source: a reporter and a resident, written for Atlas, voiced in Québec French.', facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: 'A sentence as tiles. The noun (blue) sets gender and number; the article and adjective agree in both, the verb in number. Studs: gender, then number; red is feminine or plural.', facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: 'Être and avoir in the present tense. Avoir also gives age, hunger, thirst, cold, need and fear: j’ai seize ans, j’ai faim.', facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.ETRE[k]} · ${M.AVOIR[k]}`]]; } },
  family: { text: 'A family in three generations: grandparents at the back, then their children, then grandchildren.', facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: 'The relation from “moi” to one relative, named as the speaker would.', facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.fr, t.en]]; } },
  osentence: { text: 'An opinion with adorer. A verb of liking talks about a thing in general, so the article is le, la or les, not des.', facts: s => { const p = M.likeU(M.U(s, 'opinion')); return [['now', M.LIKE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: 'Circumlocution: the sentence goes on, with a description where the word would be.', facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `The word the speaker doesn’t have (“${M.GAP.missing}”). Switching to English loses the point; describing it keeps it.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.SOUNDS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.rule}.`, facts: () => [['the piece', w.parts[w.at]], ['rule', w.why]] }])),
  people: { text: 'The interlocutor (recorded) and you. Each question is heard twice; you answer in 40 seconds.', facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: 'The four questions, never seen in advance. At least one invites a cultural comparison.', facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: 'One set’s source: on the reading part a text (an article, a chart, a literary text, an ad), on the listening part a recording.', facts: () => [['sets on the exam', `${M.EXAM.sets}`]] },
  five: { text: 'Five questions per set, all in French, in the order of the source.', facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
