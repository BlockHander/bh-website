// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Hugo's poem, quoted verbatim (source in model.js), all set inside lang="fr" so translation leaves it
// alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = 'Listen') => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (stanzas, who) => `<blockquote lang="fr">${stanzas.map(s => s.join('<br>')).join('<br><br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed(), R = M.SURVEY.rows;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Art and creativity', sub: 'what a community makes, and what it says',
    body: `
      <p class="lede">Unit 3 asks how art shapes daily life, how it reflects and challenges a culture’s perspectives, how communities value it, and how it records history.</p>
      <p>The figure pins five places of art and festivals across the French-speaking world:</p>
      <ul>${M.SITES.map(s => `<li>${fr(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>The unit’s contexts are architecture, artistic heritage, beauty and aesthetics, fashion and design, literature, and the visual and performing arts. Two of its essential questions, in the CED’s French: ${fr('Comment l’art et la créativité peuvent-ils influencer la vie quotidienne ?')} and ${fr('Comment l’art peut-il à la fois défier et refléter les perspectives culturelles ?')}</p>
      <p>This unit matters twice. Its reading skills (data, trends, how a text is built) run through the whole multiple-choice section. And it is where the course project is built: research, an outline, and the Project Presentation you give on exam day.</p>`,
    cam: { target: [ST.map + 1.4, 0, -3.4], az: 0, el: 64, dist: 72 }, lit: 'louvre', look: {}, scene: 'map',
    fig: 'Five places of art and festivals',
  },
  {
    kicker: '3.1 · art as a cultural product', title: 'An instrument as a product', sub: 'the kora, the griot, and why they matter',
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has.</p>
      <p>The figure builds one example from West Africa, where French is an official or working language in Mali, Senegal and Guinea:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${fr(p.fr)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The kora is the ${M.KORA.strings}-string harp-lute of the Mande peoples. It is played by the ${fr('griots')} (in Mande, <i>jeli</i>), families of musicians and storytellers who have kept histories, such as the epic of Sundiata, and each family’s lineage in song and speech for centuries.</p>
      <p>This is the move the presentation rubric rewards. ‘The kora is made from a calabash’ describes a product. ‘A griot sings a family’s lineage at a baptism or a wedding’ adds a practice. ‘The griot is called on because, in this culture, memory is kept in the spoken word, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one('Au Mali et au Sénégal, le griot chante l’histoire des familles en jouant de la kora.', 'Listen: one sentence about the kora')}`,
    cam: { target: [ST.ppp, 1.4, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: 'An instrument standing on a perspective',
  },
  {
    kicker: '3.2 · data points', title: 'Reading the data', sub: 'a chart and the report that talks about it',
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="fr">${M.SURVEY.title}</th><th>%</th></tr>${R.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; voices from Montréal, in Québec French):</p>
      ${say(M.REPORT, 'Listen to the report', 'report', M.REPORT_LANG)}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${fr('Quel pourcentage de jeunes va au théâtre ?')} (${R[4][1]}%).</li>
        <li><b>A value in words</b>: the report turns ${R[0][1]}% into ${fr('plus de sept jeunes sur dix')}. Expect the exam to paraphrase numbers this way: ${fr('la moitié')} (half), ${fr('un quart')}, ${fr('deux sur trois')}.</li>
        <li><b>What the numbers don’t say</b>: the chart puts museums (red) at ${R[M.CHART_KEY][1]}%; only the voice adds that many young people discovered them with school.</li>
      </ul>
      <p>Listen for the regional voice: the young Montrealer says ${fr('pis')}, everyday Québec speech for ${fr('puis')} (and, then). Respondents could choose more than one outing, so the bars add to more than 100%.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: 'The bar the report talks about',
  },
  {
    kicker: '3.3 · patterns and trends', title: 'Patterns and trends', sub: 'what changes, and when it turns',
    body: `
      <p class="lede">A trend is the direction of many data points together. Trend questions ask which way, when it turned, and by how much.</p>
      <p>The figure shows six years of a city art museum’s visitors, in thousands (hypothetical):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>Read it as a story with a turn. Visitors fell from ${T.v[0]} thousand to ${T.v[lo]} thousand in ${T.years[lo]} (red), then rose every year after, passing the ${T.years[0]} level in ${T.years[up]}.</p>
      <p>The French of trends is worth learning as a set:</p>
      <ul>
        <li>${fr('augmenter, croître, progresser')} (to rise); ${fr('diminuer, baisser, chuter')} (to fall); ${fr('rester stable')} (to hold steady).</li>
        <li>${fr('atteindre un sommet / son niveau le plus bas')} (to peak / bottom out); ${fr('dépasser')} (to surpass); ${fr('se redresser, reprendre')} (to recover).</li>
        <li>${fr('le double, la moitié, un tiers')}; ${fr('une hausse de 20 %')}, ${fr('une baisse de 20 %')}; ${fr('sept sur dix')}.</li>
      </ul>
      <p>A typical choice: ${fr('La fréquentation a repris et a dépassé son niveau d’avant.')} True here. Its traps: ${fr('a diminué de façon constante')} (it fell only once) and ${fr('est restée stable')} (it never did). In French numbers, the decimal mark is a comma and thousands take a space: ${fr('1 000')}, ${fr('2,5 %')}.</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: 'A fall, then a recovery',
  },
  {
    kicker: '3.4 · how an article is organized', title: 'How an article is built', sub: 'hook, background, development, voice, conclusion',
    body: `
      <p class="lede">Identify organizing and rhetorical structures and strategies. Questions ask ${fr('Comment l’article est-il organisé ?')} or ${fr('Quel est le rôle de la troisième phrase ?')}</p>
      <p>An article written for Atlas (the street and Nadia are hypothetical; Brussels’ comic-strip murals are real):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="fr">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back to Brussels, whose walls have carried murals of Belgian comic strips since the early 1990s. Its function is not to teach you about comics; it gives this mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${fr('d’abord… ensuite… enfin')}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: 'Each sentence and its job',
  },
  {
    kicker: '3.5 · literary text', title: 'A literary text', sub: 'Hugo, and the shape of a poem',
    body: `
      <p class="lede">Literary Text is a reading task type: a poem, a story, a scene. The questions ask what it means and how it is built.</p>
      ${verse(M.POEM.stanzas, M.POEM.who)}
      ${say(M.POEM.stanzas.flat().map(l => ['A', l]), 'Listen to the poem', 'lecture')}
      <p>(“Tomorrow, at dawn, at the hour when the countryside whitens, I will set out. You see, I know that you are waiting for me…”)</p>
      <p>The structure is a <b>journey told in the future tense</b>, drawn in the figure as three steps, one per stanza: the setting out (${fr('je partirai, j’irai')}), the walk itself (${fr('je marcherai')}), the arrival. For eleven lines the reader can believe this is a lover going to meet someone. Line 11 turns it (red): ${fr('je mettrai sur ta tombe')}. The ‘you’ who is waiting is dead. Hugo dated the poem 3 September 1847, the eve of the fourth anniversary of his daughter Léopoldine’s death.</p>
      <p>Questions on a poem like this:</p>
      <ul>
        <li>${fr('Quel temps verbal domine le poème ?')} The simple future (${fr('le futur simple')}).</li>
        <li>${fr('Qu’apprend-on dans le dernier vers de la troisième strophe ?')} That the person is dead: the poem’s turn.</li>
        <li>Vocabulary of literature: ${fr('le vers')} (line), ${fr('la strophe')} (stanza), ${fr('le ton')}, ${fr('la répétition')}, ${fr('l’anaphore')} (${fr('j’irai… j’irai')}).</li>
      </ul>`,
    cam: { target: [ST.poem + 0.6, 3.4, 0], az: -6, el: 8, dist: 30 }, lit: 'walk', look: {}, scene: 'poem',
    fig: 'Three stanzas, one walk',
  },
  {
    kicker: '3.6 · promotional material', title: 'A poster', sub: 'headline, details, and the call to act',
    body: `
      <p class="lede">Promotional material is built to make you do something. Its structure is nearly always the same: a headline that catches, details that inform, a call to act.</p>
      <p>A poster written for Atlas (the festival is hypothetical):</p>
      ${passage(M.POSTER.lines)}
      <p>The headline (blue) names the event; lines 3 to 5 are the facts a reader needs (when, where, how much, what for children); line ${M.POSTER.call + 1} (red) is the call to act: ${fr(M.POSTER.lines[M.POSTER.call])} Notice ${fr('vous')}: French advertising usually addresses the public as ${fr('vous')}, polite and plural at once, where a Spanish poster would often say ${fr('tú')}.</p>
      <p>Read times and dates the French way: ${fr('14 h')} is 2 p.m., and the day comes before the month (${fr('le 1er juin')}, with ${fr('1er')} for the first). Questions about posters go after audience (${fr('À qui s’adresse l’affiche ?')}), purpose, details, and inference: ${fr('dans la limite des places disponibles')} (while places last) suggests that arriving early is wise.</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: 'What the poster asks you to do',
  },
  {
    kicker: '3.7 · relative pronouns', title: 'Joining ideas with qui and que', sub: 'relative pronouns as cohesion',
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${fr(M.REL.a)} ${fr(M.REL.b)} In the figure the repeated ${fr('le griot')} (red) gives way to ${fr('qui')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${fr(M.REL.joined.join(' '))}</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="fr">${r}</td><td>${e}</td><td lang="fr">${x}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Qui or que?</b> Not person versus thing, as in English: ${fr('qui')} is the subject of the verb that follows (${fr('l’artiste qui expose')}), ${fr('que')} its object (${fr('le tableau que nous avons vu')}). ${fr('Que')} becomes ${fr('qu’')} before a vowel; ${fr('qui')} never does.</li>
        <li>${fr('Dont')} replaces ${fr('de')} + a noun: ${fr('parler de ce peintre')} → ${fr('le peintre dont je t’ai parlé')}.</li>
        <li>With ${fr('que')} and a compound past, the past participle agrees with the noun before it: ${fr('les fresques que j’ai vues')}.</li>
      </ul>
      <p>The rubric’s organization row counts cohesive devices like these; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 50 }, lit: 'joined', look: {}, scene: 'rel',
    fig: 'Two sentences become one',
  },
  {
    kicker: '3.8 · transitions', title: 'Transitions', sub: 'words that tell the listener where you are going',
    body: `
      <p class="lede">Transitions are signposts: each tells the listener how the next idea relates to the last. The board groups them by job, a row at a time.</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="fr">${t.fr.join(', ')}</td></tr>`).join('')}</table>
      <p>Two cautions:</p>
      <ul>
        <li>${fr('Bien que')} (although) takes the subjunctive: ${fr('Bien que ce soit cher, ça vaut la peine.')} ${fr('Même si')} (even if) takes the indicative: ${fr('Même si c’est cher…')}</li>
        <li>${fr('Puisque')} gives a reason the listener already accepts; ${fr('parce que')} gives new information; ${fr('c’est pourquoi')} and ${fr('donc')} give a result.</li>
      </ul>
      <p>For a presentation, add the transitions that structure a talk: ${fr('Tout d’abord…')}, ${fr('Un autre facteur important est…')}, ${fr('Enfin…')}, ${fr('Pour conclure…')}. Spoken, they do what paragraphs do on paper.</p>
      ${one('Tout d’abord, l’art raconte l’histoire de la communauté. De plus, il réunit plusieurs générations. Cependant, il doit aujourd’hui trouver de nouveaux publics.', 'Listen: transitions in a talk')}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: 'Transitions, a job at a time',
  },
  {
    kicker: '3.9 · comparisons', title: 'Comparing', sub: 'plus, moins and aussi … que',
    body: `
      <p class="lede">Comparison is the grammar of describing art: this building, that style, then and now.</p>
      <p>In the figure the cathedral (blue) changes height beside the museum, and the red line marks the museum’s height:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="fr">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>With adjectives: ${fr('plus / moins / aussi + adjective + que')}. The adjective still agrees: ${fr('La tour est plus haute que le musée.')}</li>
        <li>With nouns: ${fr('plus de / moins de / autant de + noun + que')} (${fr('autant de tableaux que')}); with verbs, ${fr('plus que, moins que, autant que')} (${fr('Elle peint plus que moi.')}).</li>
        <li>The superlative repeats the article when the adjective follows the noun: ${fr('l’œuvre la plus célèbre du musée')}. Note ${fr('de')} (of / in) after it, not ${fr('dans')}.</li>
        <li>Irregular forms: ${M.IRREG.map(([a, b, c]) => `${fr(a)} → ${fr(b)}, ${fr(c)}`).join('; ')}. ${fr('Meilleur')} is the adjective (a better film), ${fr('mieux')} the adverb (she sings better).</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: 'Taller, as tall, less tall',
  },
  {
    kicker: '3.10 · register', title: 'Tu or vous', sub: 'a friend, or a jury',
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a jury.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="fr">${r.fr}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.fr, `Listen: to ${r.who}`)).join(' ')}
      <p>The pronouns, the verbs and the vocabulary move together: ${fr('ça')} becomes ${fr('cela')}, a question by intonation (${fr('Tu viens ?')}) becomes one by inversion (${fr('Viendrez-vous ?')}).</p>
      <ul>
        <li>${fr('Vous')} is both the polite singular and every plural: a group of friends is ${fr('vous')} too.</li>
        <li>Where the line falls varies across the francophone world: in Québec ${fr('tu')} reaches further (colleagues, often strangers of your age); in France, ${fr('vous')} stays longer with adults you don’t know.</li>
      </ul>
      <p>Your Project Presentation is a formal talk: open with ${fr('Bonjour à tous')} or ${fr('Aujourd’hui, je vais vous présenter…')}, not ${fr('Salut, les amis !')} Avoid fillers (${fr('genre, euh, tu vois')}); the delivery row lists them among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: 'The gap is the register',
  },
  {
    kicker: '3.11 · research strategies', title: 'Researching the project', sub: 'from sources to factors',
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project prompt and a packet of 6–8 sources arrive in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic built on the unit’s essential question: ${fr(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="fr">${s}</td><td lang="fr">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Africa’ or ‘the French-speaking world’, but Dakar, or Montréal’s Haitian community.</li>
        <li><b>Pick three factors</b> that answer the prompt, and look for one specific example of each.</li>
        <li><b>Use credible sources, and note them</b> (${fr('D’après un article de…')}): the CED warns against personal anecdotes and stereotypes in place of researched examples, and asks for cultural institutions, reputable news and authentic media from the community.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit in AP Digital Portfolio by April 30, is what you may look at while you present.</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 22, dist: 42 }, lit: 'sources', look: {}, scene: 'research',
    fig: 'Each source tied to a factor',
  },
  {
    kicker: '3.12 · the Project Presentation', title: 'The Project Presentation', sub: `${M.PRES.prep} minutes to prepare, ${M.PRES.talk} to speak`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="fr">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${fr('le patrimoine')}, ${fr('la tradition orale')}, ${fr('ça me donne la chair de poule')}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one('Bonjour à tous. Aujourd’hui, je vais vous présenter comment l’art raconte l’histoire d’une communauté de Dakar. Je vais parler de trois facteurs : la parole des griots, les fresques et les festivals.', 'Listen: an opening')}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: 'Five parts, in the order spoken',
  },
  {
    kicker: '3.13 · rate and intonation', title: 'Pace and intonation', sub: 'how a statement becomes a question',
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points.</p>
      <p>In everyday French a yes/no question often has exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${fr(M.TONE.forms[0])} falls at the end; ${fr(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? 'Listen: the question' : 'Listen: the statement')).join(' ')}
      <ul>
        <li><b>Stress</b> falls on the last syllable of each group of words, not of each word: ${fr('un festival / de musique / en plein air')}. Words inside the group run level.</li>
        <li><b>Linking</b>: French joins words. ${fr('Enchaînement')} carries a pronounced final consonant onto the next vowel (${fr('une‿œuvre')}); ${fr('liaison')} sounds a normally silent one (${fr('les‿artistes')}, ${fr('vous‿allez')}). Never link over ${fr('et')}: ${fr('Paris et | Dakar')}.</li>
        <li>Questions with a question word (${fr('Où… ? Pourquoi… ?')}) usually fall, like statements.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: 'The pitch, syllable by syllable',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: 'The French-speaking world on both sides of the Atlantic: France, West Africa, Haiti and Québec.', facts: () => [['places pinned', `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `The ${p.name.toLowerCase()} (${p.fr}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one outing could be chosen, so the bars add to more than 100%.`, facts: () => R.map(([k, v]) => [k, `${v}%`]) },
  key: { text: 'Museums: the bar the report singles out, and explains with school visits.', facts: () => [[R[M.CHART_KEY][0], `${R[M.CHART_KEY][1]}%`]] },
  radio: { text: 'The audio source: a reporter and a young Montrealer, written for Atlas, in Québec French.', facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: 'The year the trend breaks: the low point, after which every year rises.', facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ['back above ' + T.years[0], String(T.years[up])]] },
  article: { text: 'An article written for Atlas, sentence by sentence: what each one does.', facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: 'Victor Hugo, « Demain, dès l’aube… »: three stanzas, twelve lines, one walk told in the future tense.', facts: () => [['stanzas', `${M.POEM.stanzas.length}`], ['tense', 'le futur simple']] },
  walk: { text: 'The walk, a stanza at a time. The third (red) turns the poem: the one waiting is in a grave.', facts: s => [['stanzas shown', `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.stanzas.length}`]] },
  poster: { text: 'A poster written for Atlas: headline, details, call to act.', facts: () => [['call to act', M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: 'One sentence with a relative clause: qui replaces the repeated subject.', facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: 'The second sentence. Its subject repeats the first sentence’s, so it can become a relative clause.', facts: () => [['', M.REL.b]] },
  transitions: { text: 'Transitions grouped by job.', facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.fr.join(', ')]]; } },
  towers: { text: 'A hypothetical museum (left) and cathedral (right).', facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: 'The museum’s height, carried across: above it, plus haut; level, aussi haut que; below, moins haut.', facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: 'Register as distance: tu for a friend, vous for a jury.', facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.fr]]; } },
  sources: { text: `Research for a practice topic: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `The presentation in five parts: ${M.PRES.talk} minutes, at least ${M.PRES.factors} factors.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: 'The same words as a statement and a question: only the pitch of the last syllable differs.', facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
