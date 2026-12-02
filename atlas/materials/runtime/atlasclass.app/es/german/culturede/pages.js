// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German is set inside lang="de" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Goethe's (public domain; source in model.js); every other German
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const one = (t, label = "Escuchar", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="de">${lines.join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (escrito en ${M.POEM.written})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Lengua y cultura", sub: "cómo una lengua lleva a las personas que la hablan",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${de("Wie beeinflussen sich Sprache und Kultur gegenseitig?")}</p>
      <p>Start with one word: <i>hello</i>. German says it differently in each region, and the greeting tells you where you are. The figure lights them in turn:</p>
      <ul>${[...M.REGIONS, ...M.PINS].map(r => `<li><b>${r.name}</b> (${de(r.de)}): ${de(r.hi)}</li>`).join('')}</ul>
      <p>German is an official language in Germany, Austria, Switzerland (one of its four national languages, with French, Italian and Romansh), Liechtenstein (its only one) and Luxembourg (beside French and Luxembourgish). It is also one of Belgium’s three official languages, spoken in the east around Eupen, and is co-official in South Tyrol, in Italy. ${de("Moien")} is Luxembourgish, the everyday language there; German is a language of school, the press and the law.</p>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic expressions, write German’s conventions correctly, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map, 0, 2], az: 0, el: 64, dist: 92 }, lit: 'r3', look: {}, scene: 'map',
    fig: "Cómo saluda el alemán",
  },
  {
    kicker: '2.1 · du ihr and Sie', title: "El registro como distancia", sub: "la misma pregunta a cuatro oyentes",
    body: `
      <p class="lede">El registro es qué tan formal eres con alguien, y el alemán lo incorpora al pronombre y al verbo. La figura lo dibuja como distancia.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="de">${x.form}</td><td lang="de">${x.de}</td></tr>`).join('')}</table>
      <table class="data"><tr><th></th><th>se usa para</th><th lang="de">sein</th><th lang="de">haben</th><th lang="de">kommen</th></tr>${M.YOU.map(y => `<tr><td lang="de">${y.form}</td><td>${y.use}</td><td lang="de">${y.sein}</td><td lang="de">${y.haben}</td><td lang="de">${y.kommen}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Sie")} lleva el mismo verbo que ${de('sie')} (ellos) y siempre se escribe con mayúscula: ${de("Kommen Sie?")} Sirve para una persona o para muchas.</li>
        <li>Usar ${de('du')} es ${de('duzen')}; usar ${de("Sie")} es ${de('siezen')}. El cambio se ofrece, no se toma: lo dice la persona mayor o de más rango ${de("Wollen wir uns duzen?")}</li>
        <li>Los estudiantes dicen ${de("Sie")} a sus profesores, con ${de("Herr")} o ${de("Frau")} y el apellido: ${de("Frau Becker, haben Sie kurz Zeit?")}</li>
      </ul>
      <p>El registro también es evidencia cuando lees. Un texto que dice ${de('du')} a su lector está dirigido a jóvenes o a pares; uno que dice ${de("Sie")} (${de("Sehr geehrte Kundin, sehr geehrter Kunde, wir informieren Sie…")}) es formal, a menudo de una empresa o una institución. Las preguntas sobre el público al que va dirigido (${de("An wen richtet sich der Text?")}) suelen responderse por la forma de <i>tú</i>.</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "La distancia es el registro",
  },
  {
    kicker: '2.2 · regional vocabulary', title: "Una cosa, tres palabras", sub: "El alemán en Alemania, Austria y Suiza",
    body: `
      <p class="lede">El alemán tiene más de una norma. El alemán austríaco y el alemán estándar suizo son alemán escrito correcto, con sus propias palabras, y las fuentes del examen vienen de los tres países.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th lang="de">${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="de">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>En la figura una palabra se ilumina en rojo donde difiere de la de Alemania (azul). En Viena un tomate suele ser ${de("der Paradeiser")}; en Suiza un panecillo blanco y suave es ${de("das Weggli")}. En la Suiza de habla alemana la gente habla dialectos del alemán suizo (${de("Schweizerdeutsch")}) en la vida diaria y escribe alemán estándar, que es también lo que oirás en las noticias suizas.</p>
      <p>El mismo pedido, en Viena y en Zúrich (escrito para Atlas):</p>
      ${M.VOICES.map(v => one(v.de, `Listen: ${v.where}`, v.lang)).join(' ')}
      <p>Las palabras regionales no son errores: el CED te pide entender ‘a variety of speakers of the target language’. En tu propia escritura, elige una variedad y quédate en ella.</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "Una fila a la vez",
  },
  {
    kicker: '2.3 · the intended audience', title: "¿Para quién es?", sub: "un artículo y una gráfica",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="de">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): someone starting an apprenticeship (${de("die Lehre")}; an apprentice is ${de("ein Azubi")}, short for ${de("Auszubildende")}), addressed as ${de('du')}, and given advice (${de("Unser Tipp…")}). Clues to an audience: the form of address, what the text assumes you know, and what it asks you to do.</p>
      <p>The chart puts numbers on the article’s rule. Almost all (${M.CHART.rows[0][1]}%) say ${de('du')} to colleagues their own age, but only ${M.CHART.rows[2][1]}% to the boss: the ${de("Du")} has to be offered.</p>`,
    cam: { target: [ST.article + 4.9, 2.2, 0], az: -6, el: 12, dist: 84 }, lit: 'article', look: {}, scene: 'article',
    fig: "La línea que nombra a su lector",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "Dos puntos de vista", sub: "un informe de audio",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "Escucha el informe", kind: 'report' })}
      <p>A radio report written for Atlas: English words in German, ${de("Meeting")} or ${de("Besprechung")}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${de(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${de("Ich sehe das ganz gelassen")} and ${de("Das Deutsche lebt")}; the journalist says ${de("Ich sehe das kritischer")} and ${de("Oft ist das einfach Bequemlichkeit")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${de("Hauptsache, alle verstehen einander")}).</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${de("optimistisch, besorgt, kritisch, begeistert, gleichgültig, nostalgisch, ironisch, sachlich, gelassen")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "Dos opiniones, un lazo",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "El tono en un poema", sub: "Goethe, Ein gleiches",
    body: `
      <p class="lede">Literary Text es un tipo de tarea de lectura: un poema, un cuento, una escena. Las preguntas de tono piden qué siente la voz, y la evidencia está tanto en la forma como en las palabras.</p>
      ${verse(M.POEM.lines)}
      ${one(M.POEM.lines.join(' '), "Escucha el poema")}
      <p>Goethe (1749–1832) escribió estos ocho versos en ${M.POEM.written}, en la pared de una cabaña de madera en el Kickelhahn, una colina cerca de Ilmenau, en Turingia; aparecieron en sus obras completas con el título ${de("Ein gleiches")} (<i>otro igual</i>), después de su primer ${de("Wandrers Nachtlied")}, y también se los conoce por ese nombre. Sobre todas las cumbres hay calma; en las copas de los árboles apenas se siente un soplo; los pajarillos callan en el bosque (azul en la figura). Luego el poema se dirige al lector: ${de("Warte nur, balde / Ruhest du auch")}, espera un poco, pronto tú también descansarás (rojo).</p>
      <p>El tono es sereno y callado, con algo más debajo: el descanso que viene puede ser el sueño o la muerte. Los versos se acortan a medida que el mundo se aquieta, y la última palabra, ${de('auch')}, envuelve al lector en esa quietud. Las ortografías antiguas son del propio poema: ${de("Ueber")} por ${de("Über")}, ${de('spürest')} y ${de('ruhest')} por ${de('spürst')} y ${de('ruhst')}, ${de('balde')} por ${de('bald')}.</p>`,
    cam: { target: [ST.poem, 3, 0], az: -6, el: 8, dist: 28 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "El mundo se aquieta, luego el giro",
  },
  {
    kicker: '2.6 · the Perfekt', title: "Hablar del pasado", sub: "el paréntesis de la oración",
    body: `
      <p class="lede">El pasado cotidiano del alemán hablado es el ${de("Perfekt")}: un verbo auxiliar, ${de('haben')} o ${de('sein')}, y un participio pasado. Lo importante es dónde van.</p>
      <table class="data">${M.KLAMMER.map(k => `<tr><td lang="de">${k.now.map(i => k.words[i]).join(' ')}.</td><td lang="de">${k.perf.map(i => k.words[i]).join(' ')}.</td><td>${k.en}</td></tr>`).join('')}</table>
      <p>En la figura el verbo en presente se pliega; el verbo auxiliar ocupa su lugar, segundo en la oración, y el participio va hasta el final (ambos en rojo). Juntos cierran todo lo demás como un paréntesis: las gramáticas alemanas lo llaman ${de("Satzklammer")}, el paréntesis de la oración. Todo lo que añadas (cuándo, dónde, con quién) va dentro: ${de("Wir sind am Sonntag mit den Großeltern nach Wien gefahren.")}</p>
      <ul>
        <li>Verbos regulares: ${de('ge-')} + raíz + ${de('-t')}: ${de("kaufen → gekauft, machen → gemacht")}.</li>
        <li>Los verbos irregulares terminan en ${de('-en')}, a menudo con cambio de vocal: ${de("fahren → gefahren, gehen → gegangen, trinken → getrunken")}.</li>
        <li>Sin ${de('ge-')} para los verbos en ${de('-ieren')} o con un prefijo inacentuado: ${de("telefoniert, besucht, verstanden")}. Un prefijo separable va delante de él: ${de("aufmachen → aufgemacht")}.</li>
      </ul>
      <p>El inglés junta todo el verbo (<i>we have bought</i>); el alemán mantiene la oración abierta hasta la última palabra. Al escuchar, espera el participio: te dice lo que pasó.</p>`,
    cam: { target: [ST.klammer, 0.6, 0.4], az: 0, el: 46, dist: 44 }, lit: 'k0', look: {}, scene: 'klammer',
    fig: "El paréntesis se cierra",
  },
  {
    kicker: '2.7 · haben or sein', title: "Haben o sein", sub: "qué verbo auxiliar",
    body: `
      <p class="lede">La mayoría de los verbos forman el ${de("Perfekt")} con ${de('haben')}. Un grupo menor, los verbos de moverse de un lugar a otro y de cambiar de estado, toman ${de('sein')}.</p>
      <table class="data"><tr><th></th><th lang="de">haben</th><th lang="de">sein</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="de">${p}</td><td lang="de">${M.HABEN[i]}</td><td lang="de">${M.SEIN[i]}</td></tr>`).join('')}</table>
      <table class="data"><tr><td lang="de">haben</td><td lang="de">${M.PARTS.haben.join(', ')}</td></tr><tr><td lang="de">sein</td><td lang="de">${M.PARTS.sein.join(', ')}</td></tr></table>
      <ul>
        <li><b>${de('sein')}</b>: un cambio de lugar (${de("Ich bin nach Graz gefahren")}) o de estado (${de("Er ist eingeschlafen")}, ${de("Das Kind ist gewachsen")}), y ${de('sein')} y ${de('bleiben')} mismos: ${de("Wir sind zu Hause geblieben")}.</li>
        <li><b>${de('haben')}</b>: todo lo demás, incluido cualquier verbo con complemento directo: ${de("Ich habe das Auto gefahren")} (conduje el coche) toma ${de('haben')}, porque el coche es el complemento.</li>
      </ul>
      <p>En el sur de Alemania, Austria y Suiza algunos verbos de posición toman ${de('sein')}: ${de("Ich bin gesessen")}, donde el norte dice ${de("Ich habe gesessen")}. Ambos son estándar en su región.</p>`,
    cam: { target: [ST.aux, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'auxboard', look: {}, scene: 'aux',
    fig: "Haben y sein, persona por persona",
  },
  {
    kicker: '2.8 · narrating the past', title: "Pasado escrito y hablado", sub: "Präteritum en la página, Perfekt en el habla",
    body: `
      <p class="lede">El alemán tiene un segundo tiempo pasado, el ${de("Präteritum")} (${de("kaufte, fuhr, kam")}). Los dos no difieren en significado, como los dos pasados del español; difieren en registro.</p>
      <p>La figura cuenta una noche dos veces (escrita para Atlas). Primero como relato escrito, en ${de("Präteritum")} (azul):</p>
      ${passage(M.STORY.map(x => x.prat))}
      <p>Luego como se lo contarías a un amigo, en ${de("Perfekt")} (rojo):</p>
      ${passage(M.STORY.map(x => x.perf))}
      ${one(M.STORY.map(x => x.perf).join(' '), "Escucha: la versión hablada", 'de-AT')}
      <ul>
        <li><b>Narración escrita</b> (novelas, noticias, los textos literarios del examen): sobre todo ${de("Präteritum")}.</li>
        <li><b>Habla</b>: sobre todo ${de("Perfekt")}, en especial en el sur, Austria y Suiza; la versión hablada de arriba está locutada desde Austria.</li>
        <li>Algunos verbos se quedan en ${de("Präteritum")} incluso al hablar: ${de("war, hatte")} y los verbos modales (${de("konnte, musste, wollte")}). Por eso el relato hablado aún dice ${de('stand')}.</li>
      </ul>
      <p>Para el examen: reconoce el ${de("Präteritum")} al leer y usa el ${de("Perfekt")} al hablar. En el ensayo cualquiera es correcto; quédate con uno.</p>`,
    cam: { target: [ST.line, 1.2, 0.4], az: -6, el: 14, dist: 30 }, lit: 'events', look: {}, scene: 'line',
    fig: "Una noche, contada dos veces",
  },
  {
    kicker: '2.9 · idiomatic expressions', title: "Modismos", sub: "expresiones que significan más que sus palabras",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="de">${d.de.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${de("Ich verstehe nur Bahnhof")}: I understand only train station?), look for the figurative one.</p>
      <p>Use idioms you are sure of, in the register they belong to. ${de("Schwein haben")} is fine in a conversation and out of place in an argumentative essay, where ${de("ohne Zweifel")} or ${de("es ist hervorzuheben, dass")} fit better.</p>
      ${one("Morgen habe ich meine Prüfung. Drück mir die Daumen!", "Escucha: un modismo en uso")}`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "Cinco modismos, uno por uno",
  },
  {
    kicker: '2.10 · written conventions', title: "Escribirlo bien", sub: "sustantivos con mayúscula, ß y la coma antes de dass",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${de(M.MARKS.wrong.join(' '))} → ${de(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${de(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Every noun takes a capital</b>, and so does anything used as a noun: ${de("das Lesen, etwas Neues")}. Adjectives of nationality don’t: ${de("die deutsche Sprache")}.</li>
        <li><b>ß or ss</b>: since the 1996 reform, ß after a long vowel or a diphthong (${de("die Straße, groß, weiß")}), ss after a short vowel (${de("dass, der Fluss, ich muss")}). Switzerland and Liechtenstein write ss everywhere: ${de("die Strasse")}.</li>
        <li><b>A comma before every subordinate clause</b>: ${de("Ich glaube, dass…; Ich bleibe zu Hause, weil…")}.</li>
        <li><b>Quotation marks</b> open low and close high: ${de('„Hallo“')}. Swiss texts use ${de('«Hallo»')}.</li>
        <li><b>Umlauts</b> change the word: ${de('schon')} (already) and ${de('schön')} (beautiful), ${de('zahlen')} (to pay) and ${de('zählen')} (to count).</li>
      </ul>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 52 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "Una marca a la vez",
  },
  {
    kicker: '2.11 · integrating sources', title: "Tejer las fuentes", sub: "cada fuente unida a una afirmación",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td lang="de">${x.name} (${x.kind})</td><td lang="de">${x.claim}</td><td lang="de">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or speaker (${de("laut Quelle 1, wie die Grafik zeigt")}).</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${de("Das zeigt, dass…")}, ${de('Deshalb…')}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${de("Zwar behauptet Quelle 2, dass…, aber…")}).</li>
      </ul>
      <p>Mind the word order after ${de('dass')}: the verb goes last (${de("Aus der Grafik geht hervor, dass junge Leute mehr Anglizismen benutzen")}). The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 3.6, 1.6, 0], az: -4, el: 14, dist: 84 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Fuentes unidas a afirmaciones",
  },
  {
    kicker: '2.12 · comparing celebrations', title: "Una comparación cultural", sub: "costumbres y celebraciones",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&amp;A asks for a comparison in at least one answer.</p>
      <p>The figure ties two Christmases together row by row:</p>
      <table class="data"><tr><th></th><th lang="de">${M.COMPARE.left}</th><th lang="de">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="de">${r.l}</td><td lang="de">${r.r}</td></tr>`).join('')}</table>
      <p>Who brings the presents depends on the region: ${de("das Christkind")} in the south and west of Germany, in Austria and in much of Switzerland, ${de("der Weihnachtsmann")} in the north and east. On the evening of 5 December children put a boot outside the door, and by morning ${de("der Nikolaus")} has filled it.</p>
      <p>A comparison earns credit when it goes past the list to a perspective. A comparison sentence: ${de("In Deutschland packt man die Geschenke schon am Heiligabend aus, während Kinder in den USA bis zum Morgen des 25. Dezember warten; in beiden Ländern ist der Abend davor aber der spannendste.")}</p>
      <p>Useful structures: ${de("während, im Gegensatz zu, genauso wie, anders als, sowohl … als auch, mehr … als")}.</p>`,
    cam: { target: [ST.compare - 1, 2, 0], az: -4, el: 14, dist: 96 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Dos Navidades, unidas fila por fila",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Europa Central. El alemán es lengua oficial en Alemania, Austria, Suiza, Liechtenstein y Luxemburgo, y en Bélgica y el Tirol del Sur.", facts: () => [["regiones iluminadas", `${M.REGIONS.length}, y ${M.PINS.length} marcadores`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.de}).`, facts: () => [['hello', r.hi]] }])),
  ...Object.fromEntries(M.PINS.map((r, i) => [`p${i}`, { text: `${r.name} (${r.de}): demasiado pequeño para las fichas del mapa, así que se marca en su capital.`, facts: () => [['hello', r.hi]] }])),
  pair: { text: "Un hablante y un oyente: la distancia entre ellos es el registro, que depende de quién es el oyente.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  wordboard: { text: "Una cosa, las palabras de tres países: Alemania, Austria y Suiza. Rojo: una palabra que difiere de la de Alemania.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  article: { text: "Un artículo escrito para Atlas, para jóvenes que empiezan una formación profesional: su primera línea nombra a su lector.", facts: () => [['audience', "nuevos aprendices, tratados de du"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Dos puntos de vista de un reportaje de audio escrito para Atlas, y el punto que comparten (el lazo rojo).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["coinciden", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}. Azul: el mundo ya quieto; rojo: el giro hacia el lector.`, facts: () => [['tone', "sereno, callado, con un atisbo de muerte"], ['written', `${M.POEM.written}`]] },
  ...Object.fromEntries(M.KLAMMER.map((k, i) => [`k${i}`, { text: `El Perfekt con ${k.words[k.aux] === 'haben' ? 'haben' : 'sein'}: el verbo auxiliar en segundo lugar, el participio al final, el resto dentro del paréntesis.`, facts: () => [['present', `${k.now.map(j => k.words[j]).join(' ')}.`], ["Perfekt", `${k.perf.map(j => k.words[j]).join(' ')}.`]] }])),
  auxboard: { text: "Haben y sein en presente: los dos verbos auxiliares del Perfekt.", facts: s => { const k = M.turn(s, 'aux', 6).k; return [[M.PERSONS[k], `${M.HABEN[k]} · ${M.SEIN[k]}`]]; } },
  timeline: { text: "Una noche en una línea de tiempo, desde la llegada hasta el golpe en la puerta.", facts: () => [['events', `${M.STORY.length}`]] },
  events: { text: "Los hechos, nombrados en Präteritum escrito (azul), luego en Perfekt hablado (rojo).", facts: () => M.STORY.map(x => [x.v[0], x.v[1]]) },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.de.join(' ')}: palabra por palabra, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  sentence: { text: "Una oración tal como se escribió de prisa, corregida una convención a la vez.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  srcs: { text: "Tres fuentes, cada una unida a la afirmación que respalda, y citada.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `Una comparación cultural: ${M.COMPARE.left} y ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
