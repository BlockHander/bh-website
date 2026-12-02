// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Collodi's opening of Pinocchio, quoted verbatim (source in model.js), all set inside lang="it" so
// translation leaves it alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = 'Listen') => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (lines, who) => `<blockquote lang="it">${lines.join('<br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed();

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Art and creativity', sub: 'what a community makes, and what it says',
    body: `
      <p class="lede">Unit 3 asks how art shapes daily life, how it reflects and challenges a culture’s perspectives, how communities value it, and how it records history.</p>
      <p>The figure pins six places of artistic heritage in Italy and Italian Switzerland:</p>
      <ul>${M.SITES.map(s => `<li>${it(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>The unit’s contexts are architecture, artistic heritage, beauty and aesthetics, fashion and design, literature, and the visual and performing arts. Its essential questions, in the CED’s Italian: ${it('In che modo l’arte e la creatività influiscono sulla vita quotidiana?')} and ${it('In che modo l’arte sfida e rispecchia le prospettive di una cultura?')}</p>
      <p>This unit matters twice. Its reading skills (data, trends, how a text is built) run through the whole multiple-choice section. And its speaking skills (register, research, pace) are the ones the Project Presentation is scored on: the chapter ends by building one.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 64, dist: 62 }, lit: 'colosseo', look: {}, scene: 'map',
    fig: 'Six places of artistic heritage',
  },
  {
    kicker: '3.1 · art as a cultural product', title: 'An instrument as a product', sub: 'the violin, the workshop, and why they matter',
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has; a musical instrument is art you can hold.</p>
      <p>The figure builds one example from Cremona, in Lombardy:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${it(p.it)}): ${p.eg}.</li>`).join('')}</ul>
      <p>Cremona’s workshops gave the world the violins of the Amati family and of Antonio Stradivari, and the city still has dozens of makers (${it('liutai')}) working by hand. In ${M.VIOLIN.year} UNESCO added ${it('il saper fare liutario di Cremona')}, the traditional violin craftsmanship of Cremona, to its list of the intangible cultural heritage of humanity. That listing is evidence of a perspective: the knowledge in the makers’ hands is treated as something to protect, not only the instruments they make.</p>
      <p>This is the move the presentation rubric rewards. ‘The violin is made of wood’ describes a product. ‘Makers train apprentices in the workshop for years’ adds a practice. ‘The craft was listed as heritage, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one('A Cremona i liutai costruiscono ancora i violini a mano, come nelle botteghe di Stradivari.', 'Listen: one sentence about Cremona')}`,
    cam: { target: [ST.ppp, 1.4, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: 'An instrument standing on a perspective',
  },
  {
    kicker: '3.2 · data points', title: 'Reading the data', sub: 'a chart and the report that talks about it',
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="it">${M.SURVEY.title}</th><th>%</th></tr>${M.SURVEY.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas):</p>
      ${say(M.REPORT, 'Listen to the report', 'report')}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${it('Quale percentuale di giovani ascolta il rock?')} (${M.SURVEY.rows[2][1]}%).</li>
        <li><b>A comparison</b>: the report says pop and rap are ${it('quasi alla pari')}, and the chart shows why: ${M.SURVEY.rows[0][1]}% against ${M.SURVEY.rows[1][1]}%, a gap of ${M.SURVEY.rows[0][1] - M.SURVEY.rows[1][1]} points.</li>
        <li><b>What the numbers don’t say</b>: the chart puts opera (red) at ${M.SURVEY.rows[M.CHART_KEY][1]}%; only the voice tells you young people know it through their families. A question that asks about both sources wants both halves.</li>
      </ul>
      <p>Respondents could choose more than one genre, so the bars add to more than 100%: read each as a share of all those asked. (Opera is no small thing in Italy: in 2023 UNESCO listed the practice of opera singing in Italy as intangible heritage.)</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: 'The bar the report talks about',
  },
  {
    kicker: '3.3 · patterns and trends', title: 'Patterns and trends', sub: 'what changes, and when it turns',
    body: `
      <p class="lede">A trend is the direction of many data points together. Trend questions ask which way, when it turned, and by how much.</p>
      <p>The figure shows six years of a city museum’s visitors, in thousands (hypothetical):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>Read it as a story with a turn. Visitors fell from ${T.v[0]} thousand to ${T.v[lo]} thousand in ${T.years[lo]} (red), then rose every year after, passing the ${T.years[0]} level in ${T.years[up]}.</p>
      <p>The Italian of trends is worth learning as a set:</p>
      <ul>
        <li>${it('aumentare, salire, crescere')} (to rise); ${it('diminuire, scendere, calare')} (to fall); ${it('rimanere stabile')} (to hold steady).</li>
        <li>${it('raggiungere il punto più alto / più basso')} (to peak / bottom out); ${it('superare')} (to surpass); ${it('riprendersi')} (to recover).</li>
        <li>${it('il doppio, la metà, un terzo')}; ${it('del 20%')} (by 20%); ${it('sette su dieci')} (seven in ten).</li>
      </ul>
      <p>A typical choice: ${it('Il numero dei visitatori si è ripreso e ha superato il livello precedente.')} True here. Its traps: ${it('è diminuito costantemente')} (it fell only once) and ${it('è rimasto stabile')} (it never did).</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: 'A fall, then a recovery',
  },
  {
    kicker: '3.4 · how an article is organized', title: 'How an article is built', sub: 'hook, background, development, voice, conclusion',
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${it('Come è organizzato l’articolo?')} or ${it('Qual è la funzione della terza frase?')}</p>
      <p>An article written for Atlas (the mural and Marta are hypothetical; Orgosolo is real):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="it">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps sideways to Orgosolo, a town in the mountains of Sardinia whose house walls have carried murals since the late 1960s, telling the town’s history and its struggles. Its function is not to teach you about Sardinia; it gives the new mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${it('prima… poi… infine')}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 32 }, lit: 'article', look: {}, scene: 'article',
    fig: 'Each sentence and its job',
  },
  {
    kicker: '3.5 · literary text', title: 'A literary text', sub: 'Collodi, and the shape of an opening',
    body: `
      <p class="lede">Literary Text is a reading task type: a poem, a story, a scene. The questions ask what it means and how it is built.</p>
      ${verse(M.POEM.lines, M.POEM.who)}
      <p>(“Once upon a time there was… ‘A king!’ my little readers will say at once. No, children, you are wrong. Once upon a time there was a piece of wood. It was not fine wood, just an ordinary log from the woodpile, the kind put in stoves and fireplaces in winter to light the fire and warm the rooms.”)</p>
      ${say(M.POEM.lines.slice(0, 3).map(l => ['A', l.replace(/^— /, '')]), 'Listen to the opening', 'lecture')}
      <p>Carlo Collodi (the pen name of Carlo Lorenzini, from Florence) published <i>Pinocchio</i> as a book in 1883. Its first lines are built as a <b>reversal</b>, drawn in the figure as steps: the fairy-tale formula ${it('C’era una volta')} sets up an expectation (blue), the imagined readers complete it with a king, and the narrator overturns it (red): not a king, a piece of wood, and a plain one at that.</p>
      <p>Questions on a passage like this:</p>
      <ul>
        <li>${it('Che cosa si aspettano i lettori all’inizio?')} The opening of a fairy tale, with a king.</li>
        <li>${it('Qual è l’effetto della frase «No, ragazzi, avete sbagliato»?')} It surprises the reader and makes the narrator a playful voice talking straight to children.</li>
        <li>Vocabulary of literature: ${it('il narratore')}, ${it('il racconto')}, ${it('il tono')}, ${it('la metafora')}, ${it('il verso')} (a line of verse), ${it('la strofa')} (stanza).</li>
      </ul>`,
    cam: { target: [ST.poem + 1, 2.3, 0], az: -6, el: 8, dist: 30 }, lit: 'climb', look: {}, scene: 'poem',
    fig: 'An expectation, then a reversal',
  },
  {
    kicker: '3.6 · promotional material', title: 'A poster', sub: 'headline, details, and the call to act',
    body: `
      <p class="lede">Promotional material is built to make you do something. Its structure is nearly always the same: a headline that catches, details that inform, a call to act.</p>
      <p>A poster written for Atlas (the festival is hypothetical):</p>
      ${passage(M.POSTER.lines)}
      <p>The headline (blue) names the event; lines 3 to 5 are the facts a reader needs (when, where, how much, what for children); line ${M.POSTER.call + 1} (red) is the call to act: ${it(M.POSTER.lines[M.POSTER.call])} Notice the informal ${it('tu')} (${it('Suoni…? Iscriviti!')}): the poster speaks to its neighbors as friends.</p>
      <p>Questions about posters go after audience (${it('A chi si rivolge?')}: musicians and families of the neighborhood), purpose, details, and inference: ${it('fino a esaurimento posti')} (until all places are taken) suggests that arriving early is wise.</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: 'What the poster asks you to do',
  },
  {
    kicker: '3.7 · relative pronouns', title: 'Joining ideas with che', sub: 'relative pronouns as cohesion',
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${it(M.REL.a)} ${it(M.REL.b)} In the figure the repeated ${it('Artemisia Gentileschi')} (red) gives way to ${it('che')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${it(M.REL.joined.join(' '))}</p>
      <p>(The verbs are in the ${it('passato remoto')}, the tense of history and biography: ${it('nacque')}, was born; ${it('dipinse')}, painted.)</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="it">${r}</td><td>${e}</td><td lang="it">${x}</td></tr>`).join('')}</table>
      <ul>
        <li>${it('Che')} covers most cases, people and things alike, but never after a preposition: there Italian uses ${it('cui')} (${it('la città in cui vivo')}, ${it('l’amico a cui scrivo')}).</li>
        <li>${it('Quello che')} or ${it('ciò che')} refers to an idea, not a noun: ${it('Quello che mi ha sorpreso è il colore.')}</li>
        <li>In ${it('il cui')} the article agrees with what is owned, not with the owner: ${it('un artista le cui opere')}.</li>
      </ul>
      <p>The rubric’s organization row names relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 66 }, lit: 'joined', look: {}, scene: 'rel',
    fig: 'Two sentences become one',
  },
  {
    kicker: '3.8 · transitions', title: 'Transitions', sub: 'words that tell the listener where you are going',
    body: `
      <p class="lede">Transitions are signposts: each tells the listener how the next idea relates to the last. The board groups them by job, a row at a time.</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="it">${t.it.join(', ')}</td></tr>`).join('')}</table>
      <p>Two cautions:</p>
      <ul>
        <li>${it('Anche se')} joins clauses inside a sentence (${it('Anche se è caro, ne vale la pena.')}); ${it('tuttavia')} usually starts a new one after a full stop or semicolon.</li>
        <li>${it('Poiché')} gives a reason; ${it('perciò')} and ${it('quindi')} give a result after it.</li>
      </ul>
      <p>For a presentation, add the transitions that structure a talk: ${it('Prima di tutto…')}, ${it('Un altro fattore importante è…')}, ${it('Infine…')}, ${it('Per concludere…')}. Spoken, they do what paragraphs do on paper.</p>
      ${one('Prima di tutto, la musica riflette la storia della comunità. Inoltre, unisce diverse generazioni. Tuttavia, oggi deve competere con altri generi.', 'Listen: transitions in a talk')}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: 'Transitions, a job at a time',
  },
  {
    kicker: '3.9 · comparisons', title: 'Comparing', sub: 'più, meno and come',
    body: `
      <p class="lede">Comparison is the grammar of describing art: this building, that style, then and now.</p>
      <p>In the figure the cathedral (blue) changes height beside the museum, and the red line marks the museum’s height:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="it">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Inequality: ${it('più / meno + adjective + di')} before a noun or pronoun, which joins its article (${it('del duomo, della chiesa')}); ${it('che')} when you compare two adjectives, verbs or phrases (${it('più bello che utile')}, ${it('più a Roma che a Milano')}).</li>
        <li>Equality: ${it('come')} or ${it('tanto … quanto')}: ${it('alto come il duomo')}, ${it('tanto alto quanto il duomo')}.</li>
        <li>The superlative: ${it('il / la / i / le + più + adjective + di')}: ${it('l’opera più famosa del museo')}.</li>
        <li>Four irregular forms beside the regular ones: ${M.IRREG.map(([a, b, c]) => `${it(a)} → ${it(b)}, ${it(c)}`).join('; ')}. For adverbs, ${it('bene → meglio')}, ${it('male → peggio')}.</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: 'Taller, as tall, less tall',
  },
  {
    kicker: '3.10 · register', title: 'Register', sub: 'a friend, or a panel of judges',
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="it">${r.it}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.it, `Listen: to ${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the vocabulary all move together. To one listener you would choose between ${it('tu')} and ${it('Lei')}; to a group, ${it('voi')} serves friends and a formal audience alike, and the formality is carried by the greeting and the words around it.</p>
      <p>Your Project Presentation is a formal talk to an audience: open with ${it('Buongiorno')} or ${it('Oggi vi presento…')}, not ${it('Ciao ragazzi!')} Avoid slang and fillers (${it('tipo, cioè, boh')}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: 'The gap is the register',
  },
  {
    kicker: '3.11 · research strategies', title: 'Researching the project', sub: 'from sources to factors',
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project gives you a packet of 6–8 source materials in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${it(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="it">${s}</td><td lang="it">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Italy’, but Naples and its song, Sardinia and its choirs, or Ticino, or Italian Americans in one city.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in Italian and note them</b> (${it('Secondo un articolo di…')}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not from general knowledge.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit by April 30, is the only thing you may look at while you present.</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 22, dist: 42 }, lit: 'sources', look: {}, scene: 'research',
    fig: 'Each source tied to a factor',
  },
  {
    kicker: '3.12 · the Project Presentation', title: 'The Project Presentation', sub: `${M.PRES.prep} minutes to prepare, ${M.PRES.talk} to speak`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="it">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${it('il patrimonio')}, ${it('la tradizione orale')}, ${it('mi viene la pelle d’oca')}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one('Buongiorno. Oggi vi presento come la canzone napoletana esprime l’identità di una comunità. Parlerò di tre fattori: gli strumenti, i testi delle canzoni e le feste.', 'Listen: an opening')}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: 'Five parts, in the order spoken',
  },
  {
    kicker: '3.13 · rate and intonation', title: 'Pace and intonation', sub: 'how a statement becomes a question',
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>In Italian a yes/no question has exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${it(M.TONE.forms[0])} falls at the end; ${it(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? 'Listen: the question' : 'Listen: the statement')).join(' ')}
      <ul>
        <li>Questions with a question word (${it('Dove…? Perché…?')}) usually fall, like statements.</li>
        <li>The tune is regional. In much of the South, in Naples or Bari, a yes/no question often climbs to a peak and then falls at the end: listen to the whole contour, not only the last syllable.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Double consonants</b> are held a little longer (${it('anno')}, not ${it('ano')}); in a calm pace you have time to say them.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: 'The pitch, syllable by syllable',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: 'Italy and Italian Switzerland in paper relief.', facts: () => [['sites pinned', `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `The ${p.name.toLowerCase()} (${p.it}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one genre could be chosen, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: 'Opera: the lowest bar but one, which the report explains by family memory.', facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: 'The audio source: a reporter and a young listener, written for Atlas.', facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: 'The year the trend breaks: the low point, after which every year rises.', facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ['back above ' + T.years[0], String(T.years[up])]] },
  article: { text: 'An article written for Atlas, sentence by sentence: what each one does.', facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: 'Collodi, the opening of Pinocchio: a fairy-tale formula, a guess, and a reversal.', facts: () => [['lines', `${M.POEM.lines.length}`], ['device', 'expectation and reversal']] },
  climb: { text: 'The reversal: two lines build the expectation of a king (blue); the next two deliver a piece of wood (red).', facts: s => [['lines shown', `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.lines.length}`]] },
  poster: { text: 'A poster written for Atlas: headline, details, call to act.', facts: () => [['call to act', M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: 'One sentence with a relative clause: che replaces the repeated subject.', facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: 'The second sentence. Its subject repeats the first sentence’s, so it can become a relative clause.', facts: () => [['', M.REL.b]] },
  transitions: { text: 'Transitions grouped by job.', facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.it.join(', ')]]; } },
  towers: { text: 'A hypothetical museum (left) and cathedral (right).', facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: 'The museum’s height, carried across: above it, più alto; level, alto come; below, meno alto.', facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: 'Register as distance: tu for a friend, a formal voi for a panel.', facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.it]]; } },
  sources: { text: `Research for a practice topic: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `The presentation in five parts: ${M.PRES.talk} minutes, at least ${M.PRES.factors} factors.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: 'The same words as a statement and a question: only the pitch of the last syllable differs.', facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
