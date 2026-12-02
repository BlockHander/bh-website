// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Rilke's poem, quoted verbatim (source in model.js), all set inside lang="de" so translation leaves it
// alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = 'Listen') => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (stanzas, who) => `<blockquote lang="de">${stanzas.map(s => s.join('<br>')).join('<br><br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed(), S = M.SURVEY.rows;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Art and creativity', sub: 'what a community makes, and what it says',
    body: `
      <p class="lede">Unit 3 asks how art shapes daily life, how it reflects and challenges a culture’s perspectives, and how it records history.</p>
      <p>The figure lights Germany, Austria and Switzerland and pins five places of art across them:</p>
      <ul>${M.SITES.map(s => `<li>${de(s.name)} (${de(s.where)}): ${s.what}.</li>`).join('')}</ul>
      <p>Over the door of the Vienna Secession stands its motto: ${de(M.MOTTO)} (To each age its art. To art its freedom.) It is a perspective in eight words: art should belong to its own time, and nobody should tell it what to be.</p>
      <p>The unit’s contexts are architecture, artistic heritage, beauty and aesthetics, fashion and design, literature, and the visual and performing arts. One of its essential questions, in the CED’s German: ${de('Welchen Einfluss haben Kunst und Kreativität auf das tägliche Leben?')}</p>
      <p>This unit matters twice. Its reading skills (data, trends, how a text is built) run through the whole multiple-choice section, and the course project draws on it: the Project Presentation you give on exam day is built in this chapter.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 66 }, lit: 'bauhaus', look: {}, scene: 'map',
    fig: 'Five places of art',
  },
  {
    kicker: '3.1 · art as a cultural product', title: 'A chair as a product', sub: 'the Bauhaus, its workshops, and why they matter',
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Design is art you can sit on, and the Bauhaus is its most famous German school.</p>
      <p>The figure builds one example:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${de(p.de)}): ${p.eg}.</li>`).join('')}</ul>
      <p>Walter Gropius founded the Bauhaus in Weimar in ${M.BAUHAUS.founded}; it moved to Dessau in ${M.BAUHAUS.dessau} and was closed in Berlin in ${M.BAUHAUS.closed}, under pressure from the Nazis. In ${M.BAUHAUS.unesco} its buildings in Weimar and Dessau became UNESCO World Heritage. Its students learned in workshops, at first each led by an artist (${de('der Formmeister')}) and a craftsman (${de('der Werkmeister')}).</p>
      <p>This is the move the presentation rubric rewards. ‘The chair is made of steel tubes’ describes a product. ‘Students made it in a workshop, taught by an artist and a craftsman together’ adds a practice. ‘Because the Bauhaus believed art and industry belong together, it designed things a factory could make for everyone’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one('Am Bauhaus lernten Künstler und Handwerker zusammen, und ihre Möbel sollten für alle bezahlbar sein.', 'Listen: one sentence about the Bauhaus')}`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: 'A chair standing on a perspective',
  },
  {
    kicker: '3.2 · data points', title: 'Reading the data', sub: 'a chart and the report that talks about it',
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${de(M.SURVEY.place)}:</p>
      <table class="data"><tr><th lang="de">${M.SURVEY.title}</th><th>%</th></tr>${S.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; Austrian voices from Vienna):</p>
      ${say(M.REPORT, 'Listen to the report', 'report', M.REPORT_LANG)}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${de('Wie viel Prozent der Jugendlichen waren im Theater?')} (${S[3][1]}%).</li>
        <li><b>A number in words</b>: the report says ${de('fast vier von fünf')} (almost four in five) for the cinema’s ${S[0][1]}%, and ${de('mehr als jeder dritte')} (more than one in three) for the museum’s ${S[2][1]}%. Expect the audio to round and the choices to paraphrase.</li>
        <li><b>What the numbers don’t say</b>: the chart puts the opera (red) at ${S[M.CHART_KEY][1]}%, and the reporter adds ${de('ausgerechnet in Wien')} (of all places, in Vienna). Only the voice tells you why one listener went: with her grandmother, on a cheap standing ticket (${de('der Stehplatz')}).</li>
      </ul>
      <p>Respondents could name more than one activity, so the bars add to more than 100%: read each as a share of everyone asked. Austrian German is worth hearing early: ${de('Jänner')} for January, ${de('heuer')} for this year, ${de('Servus')} for hello and goodbye.</p>`,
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
      <p>The German of trends is worth learning as a set:</p>
      <ul>
        <li>${de('steigen, zunehmen, wachsen')} (to rise); ${de('sinken, abnehmen, zurückgehen')} (to fall); ${de('gleich bleiben')} (to hold steady).</li>
        <li>${de('den Höchststand / Tiefststand erreichen')} (to peak / bottom out); ${de('übertreffen')} (to surpass); ${de('sich erholen')} (to recover).</li>
        <li>${de('doppelt so viele, die Hälfte, ein Drittel')}; ${de('um 20 Prozent')} (by 20 percent); ${de('sieben von zehn')}.</li>
        <li>German writes decimals with a comma and thousands with a point: ${de('1.200 Jugendliche')}, ${de('41,5 Prozent')}.</li>
      </ul>
      <p>A typical choice: ${de('Die Besucherzahlen haben sich erholt und das frühere Niveau übertroffen.')} True here. Its traps: ${de('sind ständig gesunken')} (they fell only once) and ${de('sind gleich geblieben')} (they never did).</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 40 }, lit: 'low', look: {}, scene: 'trend',
    fig: 'A fall, then a recovery',
  },
  {
    kicker: '3.4 · how an article is organized', title: 'How an article is built', sub: 'hook, background, development, voice, conclusion',
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${de('Wie ist der Artikel aufgebaut?')} or ${de('Welche Funktion hat der dritte Satz?')}</p>
      <p>An article written for Atlas (the street and the baker are hypothetical; the East Side Gallery is real):</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="de">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back to 1990, when artists from all over the world painted a stretch of the Berlin Wall, now the East Side Gallery. Its function is not to teach you about Berlin; it gives the new mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${de('zuerst … dann … schließlich')}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: 'Each sentence and its job',
  },
  {
    kicker: '3.5 · literary text', title: 'A literary text', sub: 'Rilke, and the shape of a poem',
    body: `
      <p class="lede">Literary Text is a reading task type: a poem, a story, a scene. The questions ask what it means and how it is built.</p>
      <p>Rainer Maria Rilke, born in Prague in 1875, wrote this in Paris around 1902, after watching a panther in the zoo of the Jardin des Plantes:</p>
      ${verse(M.POEM.stanzas, M.POEM.who)}
      ${say(M.POEM.stanzas.flat().map(l => ['A', l]), 'Listen to the poem', 'lecture')}
      <p>The structure moves inward, a stanza at a time (red in the figure):</p>
      <table class="data">${M.POEM.roles.map(([d, e], i) => `<tr><td>${i + 1}</td><td lang="de">${d}</td><td>${e}</td></tr>`).join('')}</table>
      <p>The first stanza turns the cage inside out: the bars seem to pass him, not he them, until there are ${de('tausend Stäbe')} and behind them ${de('keine Welt')}. The second makes his walk a dance around a ${de('Mitte')} where a great will stands numbed. The third lets one image in, and it dies in his heart. Its last line is a foot shorter than the others: the poem stops short, as the image does.</p>
      <p>Questions on a poem like this:</p>
      <ul>
        <li>${de('Welches Stilmittel wird in Vers 3 und 4 verwendet?')} Repetition (${de('die Wiederholung')}: ${de('tausend Stäbe … tausend Stäben')}).</li>
        <li>${de('Was zeigt der Vergleich „wie ein Tanz von Kraft“?')} Strength with nowhere to go.</li>
        <li>Vocabulary of literature: ${de('der Vers')} (line), ${de('die Strophe')} (stanza), ${de('der Reim')}, ${de('die Stimmung')} (mood), ${de('der Vergleich')} (simile).</li>
        <li>Old spellings are normal in older texts: ${de('daß')} is today’s ${de('dass')}.</li>
      </ul>`,
    cam: { target: [ST.poem - 1, 2.6, 0], az: -10, el: 16, dist: 42 }, lit: 'panther', look: {}, scene: 'poem',
    fig: 'Bars, a circle, an image',
  },
  {
    kicker: '3.6 · promotional material', title: 'A poster', sub: 'headline, details, and the call to act',
    body: `
      <p class="lede">Promotional material is built to make you do something. Its structure is nearly always the same: a headline that catches, details that inform, a call to act.</p>
      <p>A poster written for Atlas (the market is hypothetical):</p>
      ${passage(M.POSTER.lines)}
      <p>The headline (blue) names the event; lines 2 to 5 are the facts a reader needs (what, when, how much, what for children); line ${M.POSTER.call + 1} (red) is the call to act: ${de(M.POSTER.lines[M.POSTER.call])} Notice the formal ${de('Sie')}: a German poster addressing adults it doesn’t know usually keeps that distance, even when it is friendly.</p>
      <p>Questions about posters go after audience (${de('An wen richtet sich das Plakat?')}: craftspeople of the region and families), purpose, details, and inference: ${de('Anmeldung nötig')} (registration needed) suggests the children’s workshop has limited places. Two abbreviations to know: ${de('e. V.')} (${de('eingetragener Verein')}, a registered association) and ${de('Uhr')} with the 24-hour clock.</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: 'What the poster asks you to do',
  },
  {
    kicker: '3.7 · relative clauses', title: 'Joining ideas with der, die, das', sub: 'relative pronouns, and the verb at the end',
    body: `
      <p class="lede">Use a variety of cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${de(M.REL.a)} ${de(M.REL.b)} In the figure the repeated ${de('der Maler')} gives way to the relative pronoun ${de('der')} (red), and the verb ${de('hat')} (red) slides to the end of its clause:</p>
      <p>${de(M.REL.joined)} (The painting is Albrecht Dürer’s self-portrait of 1500, now in the Alte Pinakothek in Munich.)</p>
      <p>Two rules make German relative clauses:</p>
      <ul>
        <li><b>The verb goes to the end.</b> A relative clause is a subordinate clause, so its conjugated verb stands last, after any participle or infinitive: ${de('…, der das Bild gemalt hat')}. A comma always opens it, and closes it if the sentence goes on.</li>
        <li><b>Gender and number from the noun; case from the clause.</b> The pronoun agrees with the noun it refers to (${de('der Maler')}: masculine singular) but takes the case of its job inside its own clause.</li>
      </ul>
      <table class="data"><tr><th></th><th>masc.</th><th>fem.</th><th>neut.</th><th>plural</th></tr>${M.RELATIVES.map(r => `<tr>${r.map((c, i) => i ? `<td lang="de">${c}</td>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</table>
      <table class="data">${M.REL_EG.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric’s organization row counts relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.6], az: 0, el: 46, dist: 48 }, lit: 'joined', look: {}, scene: 'rel',
    fig: 'The verb slides to the end',
  },
  {
    kicker: '3.8 · comparisons', title: 'Comparing', sub: 'höher als, so hoch wie, am höchsten',
    body: `
      <p class="lede">Comparison is the grammar of describing art: this building, that style, then and now.</p>
      <p>In the figure the cathedral (blue) changes height beside the museum, and the red line marks the museum’s height:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="de">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>The comparative adds ${de('-er')} and takes ${de('als')}: ${de('schöner als')}, ${de('moderner als')}. Many short adjectives add an umlaut too: ${de('alt, älter')}; ${de('groß, größer')}.</li>
        <li>Equality: ${de('so … wie')}; ${de('nicht so … wie')} is the polite way to say less.</li>
        <li>The superlative: ${de('am … -sten')} after a verb (${de('Dieses Bild gefällt mir am besten')}), or ${de('der, die, das … -ste')} before a noun (${de('das höchste Gebäude')}).</li>
        <li>Irregular forms: ${M.IRREG.map(([a, b, c]) => `${de(a)} → ${de(b)}, ${de(c)}`).join('; ')}.</li>
      </ul>
      <p>A real one to remember: ${de('Das Ulmer Münster ist höher als der Kölner Dom.')} Ulm’s tower is ${M.TOWERS.ulm} m, the tallest church tower in the world from 1890 until Barcelona’s Sagrada Família passed it in 2025; Cologne’s spires are ${M.TOWERS.koeln} m.</p>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: 'Lower, as tall, taller',
  },
  {
    kicker: '3.9 · register', title: 'Register', sub: 'a friend, or a panel of judges',
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${de(r.form)})</td><td lang="de">${r.de}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.de, `Listen: to ${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the possessives all move together: ${de('du kommst, dir, dein')} against ${de('Sie kommen, Ihnen, Ihr')}. Formal ${de('Sie')} and its forms are always capitalized, which is how you tell it from ${de('sie')} (she, they) in writing. To a group of friends, it is ${de('ihr')}: ${de('Kommt ihr zu meiner Präsentation?')}</p>
      <p>Your Project Presentation is a formal talk: open with ${de('Guten Tag')} or ${de('Heute möchte ich Ihnen … vorstellen')}, not ${de('Hallo Leute!')}. Avoid fillers (${de('ähm, halt, sozusagen')}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: 'The gap is the register',
  },
  {
    kicker: '3.10 · research strategies', title: 'Researching the project', sub: 'from sources to factors',
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project topic is published in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${de(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="de">${s}</td><td lang="de">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘the German-speaking world’, but brass bands in an Upper Austrian village, or Carnival (${de('die Fasnacht')}) in Basel.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in German and note them</b> (${de('Laut einem Artikel aus …')}, ${de('In einem Interview erklärt …')}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not general knowledge.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit through the AP Digital Portfolio by April 30, is the only thing you may look at while you present.</p>`,
    cam: { target: [ST.research + 1, 1.6, 0], az: 0, el: 22, dist: 54 }, lit: 'sources', look: {}, scene: 'research',
    fig: 'Each source tied to a factor',
  },
  {
    kicker: '3.11 · the Project Presentation', title: 'The Project Presentation', sub: `${M.PRES.prep} minutes to prepare, ${M.PRES.talk} to speak`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="de">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions (${de('Erstens … Außerdem … Zum Schluss …')}); <b>language control</b>, varied structures (relative clauses, comparisons, the verb in the right place) and culturally relevant expressions (${de('das Kulturerbe')}, ${de('die Tradition pflegen')}, ${de('Gänsehaut bekommen')}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one('Guten Tag. Heute möchte ich Ihnen vorstellen, wie die Volksmusik die Identität einer Gemeinschaft in den Schweizer Alpen ausdrückt. Ich spreche über drei Faktoren: die Instrumente, die Lieder und die Feste.', 'Listen: an opening')}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: 'Five parts, in the order spoken',
  },
  {
    kicker: '3.12 · rate and intonation', title: 'Pace and intonation', sub: 'how a statement becomes a question',
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>A German yes/no question usually puts the verb first (${de('Kommst du zum Konzert?')}) and rises at the end. In speech the same rise can turn a statement into a question with no change of word order. In the figure the syllables rise and fall with the voice: ${de(M.TONE.forms[0])} falls at the end; ${de(M.TONE.forms[1])} rises on the last syllable (red), checking or surprised.</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? 'Listen: the question' : 'Listen: the statement')).join(' ')}
      <ul>
        <li>Questions with a question word (${de('Wo …? Warum …?')}) usually fall, like statements.</li>
        <li>In a list, the voice rises on each item and falls on the last: ${de('die Instrumente, die Lieder und die Feste')}.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Long words</b>: German compounds (${de('Kunsthandwerkermarkt')}) are said as one word with one main stress, on the first part. Practice your opening and transitions aloud until they flow.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 34 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: 'The pitch, syllable by syllable',
  },
  {
    kicker: '3.13 · word stress', title: 'Word stress', sub: 'the stem, the loanword, the prefix',
    body: `
      <p class="lede">Clear pronunciation (the delivery row) depends on putting the stress where a German ear expects it. German writes no accent marks, so the rules have to be learned.</p>
      <p>The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="de">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, 'Listen')}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Native words</b> stress the stem, usually the first syllable: ${de('Bilder, malen, Maler, Farbe')}.</li>
        <li><b>Unstressed prefixes</b> never take the stress: ${de('be-, ge-, er-, ver-, zer-, ent-, emp-')}: ${de('beschreiben, gemalt, verstehen')}.</li>
        <li><b>Separable prefixes</b> always do: ${de('ausstellen, anfangen, vorstellen')}. So ${de('die Ausstellung')} (exhibition) is stressed on ${de('Aus-')}.</li>
        <li><b>Loanwords</b> often keep their stress late: ${de('Museum, Theater, Konzert, Musik, Skulptur')}; and endings like ${de('-ei, -ie, -tion, -ur')} are stressed: ${de('Malerei, Galerie, Tradition, Kultur')}.</li>
      </ul>
      <p>Two sounds that change meaning: the umlauts (${de('schon')} already, ${de('schön')} beautiful) and the length of a vowel (${de('Stadt')} city, short; ${de('Staat')} state, long).</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w1', look: {}, scene: 'stress',
    fig: 'The stressed syllable, word by word',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: 'Central Europe as paper relief. Liechtenstein and Luxembourg, where German is also official, are too small for this map’s tiles.', facts: () => [['places pinned', `${M.SITES.length}`]] },
  dach: { text: 'Germany, Austria and Switzerland: German is an official language in all three (in Switzerland beside French, Italian and Romansh).', facts: () => [['countries', 'Deutschland, Österreich, die Schweiz']] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `The ${p.name.toLowerCase()} (${p.de}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one activity could be named, so the bars add to more than 100%.`, facts: () => S.map(([k, v]) => [k, `${v}%`]) },
  key: { text: 'The opera: the lowest bar, which the report finds striking in Vienna of all cities.', facts: () => [[S[M.CHART_KEY][0], `${S[M.CHART_KEY][1]}%`]] },
  radio: { text: 'The audio source: a reporter and a young listener, written for Atlas, voiced in Austrian German.', facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: 'The year the trend breaks: the low point, after which every year rises.', facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ['back above ' + T.years[0], String(T.years[up])]] },
  article: { text: 'An article written for Atlas, sentence by sentence: what each one does.', facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: 'Rilke, Der Panther: three stanzas of four lines, rhymed abab, moving from the gaze to the walk to the heart.', facts: s => { const k = M.turn(s, 'poem', 3).k; return [[`stanza ${k + 1}`, M.POEM.roles[k][0]]]; } },
  cage: { text: 'The bars, which seem to pass him: “als ob es tausend Stäbe gäbe”.', facts: () => [['poem', 'Neue Gedichte, 1907']] },
  panther: { text: 'The panther circling a centre where a great will stands numbed; now and then an image comes in, and dies in his heart.', facts: s => [['now', M.POEM.roles[M.turn(s, 'poem', 3).k][1]]] },
  poster: { text: 'A poster written for Atlas: headline, details, call to act.', facts: () => [['call to act', M.POSTER.lines[M.POSTER.call]]] },
  first: { text: 'The first sentence: it names the painter, the noun the relative pronoun will refer back to.', facts: () => [['', M.REL.a]] },
  joined: { text: 'One sentence with a relative clause: der refers back to der Maler, and the conjugated verb goes to the end.', facts: s => [['now', M.relU(M.U(s, 'rel')).go > 0.5 ? M.REL.joined : M.REL.b]] },
  towers: { text: 'A hypothetical museum (left) and cathedral (right).', facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: 'The museum’s height, carried across: below the cathedral’s top, niedriger als; level, so hoch wie; above, höher als.', facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: 'Register as distance: du for a friend, Sie for a panel.', facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.de]]; } },
  sources: { text: `Research for a practice topic: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `The presentation in five parts: ${M.PRES.talk} minutes, at least ${M.PRES.factors} factors.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: 'The same words as a statement and a question: only the pitch of the last syllable differs.', facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
};
