// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Rilke's poem, quoted verbatim (source in model.js), all set inside lang="de" so translation leaves it
// alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Escuchar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (stanzas, who) => `<blockquote lang="de">${stanzas.map(s => s.join('<br>')).join('<br><br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed(), S = M.SURVEY.rows;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Arte y creatividad", sub: "lo que hace una comunidad y lo que dice",
    body: `
      <p class="lede">La Unidad 3 pregunta cómo el arte da forma a la vida diaria, cómo refleja y cuestiona las perspectivas de una cultura y cómo registra la historia.</p>
      <p>La figura ilumina Alemania, Austria y Suiza y marca en ellas cinco lugares del arte:</p>
      <ul>${M.SITES.map(s => `<li>${de(s.name)} (${de(s.where)}): ${s.what}.</li>`).join('')}</ul>
      <p>Sobre la puerta de la Secesión de Viena está su lema: ${de(M.MOTTO)} (A cada época su arte. Al arte su libertad.) Es una perspectiva en ocho palabras: el arte debe pertenecer a su propio tiempo y nadie debe decirle lo que ser.</p>
      <p>Los contextos de la unidad son la arquitectura, el patrimonio artístico, la belleza y la estética, la moda y el diseño, la literatura y las artes visuales y escénicas. Una de sus preguntas esenciales, en el alemán del CED: ${de("Welchen Einfluss haben Kunst und Kreativität auf das tägliche Leben?")}</p>
      <p>Esta unidad importa dos veces. Sus destrezas de lectura (datos, tendencias, cómo se construye un texto) recorren toda la sección de opción múltiple, y el proyecto del curso se apoya en ella: la Project Presentation que das el día del examen se construye en este capítulo.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 66 }, lit: 'bauhaus', look: {}, scene: 'map',
    fig: "Cinco lugares del arte",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "Una silla como producto", sub: "la Bauhaus, sus talleres y por qué importan",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Design is art you can sit on, and the Bauhaus is its most famous German school.</p>
      <p>The figure builds one example:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${de(p.de)}): ${p.eg}.</li>`).join('')}</ul>
      <p>Walter Gropius founded the Bauhaus in Weimar in ${M.BAUHAUS.founded}; it moved to Dessau in ${M.BAUHAUS.dessau} and was closed in Berlin in ${M.BAUHAUS.closed}, under pressure from the Nazis. In ${M.BAUHAUS.unesco} its buildings in Weimar and Dessau became UNESCO World Heritage. Its students learned in workshops, at first each led by an artist (${de("der Formmeister")}) and a craftsman (${de("der Werkmeister")}).</p>
      <p>This is the move the presentation rubric rewards. ‘The chair is made of steel tubes’ describes a product. ‘Students made it in a workshop, taught by an artist and a craftsman together’ adds a practice. ‘Because the Bauhaus believed art and industry belong together, it designed things a factory could make for everyone’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("Am Bauhaus lernten Künstler und Handwerker zusammen, und ihre Möbel sollten für alle bezahlbar sein.", "Escucha: una oración sobre la Bauhaus")}`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Una silla sobre una perspectiva",
  },
  {
    kicker: '3.2 · data points', title: "Leer los datos", sub: "una gráfica y el informe que habla de ella",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${de(M.SURVEY.place)}:</p>
      <table class="data"><tr><th lang="de">${M.SURVEY.title}</th><th>%</th></tr>${S.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; Austrian voices from Vienna):</p>
      ${say(M.REPORT, "Escucha el informe", 'report', M.REPORT_LANG)}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${de("Wie viel Prozent der Jugendlichen waren im Theater?")} (${S[3][1]}%).</li>
        <li><b>A number in words</b>: the report says ${de("fast vier von fünf")} (almost four in five) for the cinema’s ${S[0][1]}%, and ${de("mehr als jeder dritte")} (more than one in three) for the museum’s ${S[2][1]}%. Expect the audio to round and the choices to paraphrase.</li>
        <li><b>What the numbers don’t say</b>: the chart puts the opera (red) at ${S[M.CHART_KEY][1]}%, and the reporter adds ${de("ausgerechnet in Wien")} (of all places, in Vienna). Only the voice tells you why one listener went: with her grandmother, on a cheap standing ticket (${de("der Stehplatz")}).</li>
      </ul>
      <p>Respondents could name more than one activity, so the bars add to more than 100%: read each as a share of everyone asked. Austrian German is worth hearing early: ${de("Jänner")} for January, ${de('heuer')} for this year, ${de("Servus")} for hello and goodbye.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "La barra de la que habla el reportaje",
  },
  {
    kicker: '3.3 · patterns and trends', title: "Patrones y tendencias", sub: "qué cambia y cuándo da un giro",
    body: `
      <p class="lede">Una tendencia es la dirección que siguen muchos datos juntos. Las preguntas de tendencias piden saber hacia dónde, cuándo giró y cuánto.</p>
      <p>La figura muestra seis años de visitantes de un museo municipal, en miles (hipotético):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>Léelo como una historia con un giro. Los visitantes bajaron de ${T.v[0]} mil a ${T.v[lo]} mil en ${T.years[lo]} (rojo), luego subieron cada año y superaron el nivel de ${T.years[0]} en ${T.years[up]}.</p>
      <p>El alemán de las tendencias conviene aprenderlo como un conjunto:</p>
      <ul>
        <li>${de("steigen, zunehmen, wachsen")} (subir); ${de("sinken, abnehmen, zurückgehen")} (bajar); ${de("gleich bleiben")} (mantenerse estable).</li>
        <li>${de("den Höchststand / Tiefststand erreichen")} (llegar a un máximo / a un mínimo); ${de('übertreffen')} (superar); ${de("sich erholen")} (recuperarse).</li>
        <li>${de("doppelt so viele, die Hälfte, ein Drittel")}; ${de("um 20 Prozent")} (en un 20 por ciento); ${de("sieben von zehn")}.</li>
        <li>El alemán escribe los decimales con coma y los miles con punto: ${de("1.200 Jugendliche")}, ${de("41,5 Prozent")}.</li>
      </ul>
      <p>Una opción típica: ${de("Die Besucherzahlen haben sich erholt und das frühere Niveau übertroffen.")} Verdadera aquí. Sus trampas: ${de("sind ständig gesunken")} (bajaron solo una vez) y ${de("sind gleich geblieben")} (nunca bajaron).</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 40 }, lit: 'low', look: {}, scene: 'trend',
    fig: "Una caída, luego una recuperación",
  },
  {
    kicker: '3.4 · how an article is organized', title: "Cómo se construye un artículo", sub: "gancho, contexto, desarrollo, voz, conclusión",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${de("Wie ist der Artikel aufgebaut?")} or ${de("Welche Funktion hat der dritte Satz?")}</p>
      <p>An article written for Atlas (the street and the baker are hypothetical; the East Side Gallery is real):</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="de">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back to 1990, when artists from all over the world painted a stretch of the Berlin Wall, now the East Side Gallery. Its function is not to teach you about Berlin; it gives the new mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${de("zuerst … dann … schließlich")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "Cada oración y su función",
  },
  {
    kicker: '3.5 · literary text', title: "Un texto literario", sub: "Rilke y la forma de un poema",
    body: `
      <p class="lede">Literary Text es un tipo de tarea de lectura: un poema, un cuento, una escena. Las preguntas piden qué significa y cómo está construido.</p>
      <p>Rainer Maria Rilke, nacido en Praga en 1875, escribió esto en París hacia 1902, tras observar a una pantera en el zoológico del Jardin des Plantes:</p>
      ${verse(M.POEM.stanzas, M.POEM.who)}
      ${say(M.POEM.stanzas.flat().map(l => ['A', l]), "Escucha el poema", 'lecture')}
      <p>La estructura avanza hacia adentro, una estrofa a la vez (en rojo en la figura):</p>
      <table class="data">${M.POEM.roles.map(([d, e], i) => `<tr><td>${i + 1}</td><td lang="de">${d}</td><td>${e}</td></tr>`).join('')}</table>
      <p>La primera estrofa le da la vuelta a la jaula: los barrotes parecen pasar ante él, no él ante ellos, hasta que hay ${de("tausend Stäbe")} y detrás de ellos ${de("keine Welt")}. La segunda convierte su andar en una danza alrededor de un ${de("Mitte")} donde una gran voluntad está aturdida. La tercera deja entrar una imagen, y muere en su corazón. Su último verso es un pie más corto que los demás: el poema se detiene en seco, como la imagen.</p>
      <p>Preguntas sobre un poema como este:</p>
      <ul>
        <li>${de("Welches Stilmittel wird in Vers 3 und 4 verwendet?")} Repetición (${de("die Wiederholung")}: ${de("tausend Stäbe … tausend Stäben")}).</li>
        <li>${de("Was zeigt der Vergleich „wie ein Tanz von Kraft“?")} Fuerza sin adónde ir.</li>
        <li>Vocabulario de literatura: ${de("der Vers")} (verso), ${de("die Strophe")} (estrofa), ${de("der Reim")}, ${de("die Stimmung")} (ambiente), ${de("der Vergleich")} (símil).</li>
        <li>Las ortografías antiguas son normales en los textos antiguos: ${de('daß')} es el ${de('dass')} de hoy.</li>
      </ul>`,
    cam: { target: [ST.poem - 1, 2.6, 0], az: -10, el: 16, dist: 42 }, lit: 'panther', look: {}, scene: 'poem',
    fig: "Barrotes, un círculo, una imagen",
  },
  {
    kicker: '3.6 · promotional material', title: "Un cartel", sub: "titular, detalles y llamado a la acción",
    body: `
      <p class="lede">El material promocional está hecho para que hagas algo. Su estructura es casi siempre la misma: un titular que atrae, detalles que informan, una llamada a actuar.</p>
      <p>Un cartel escrito para Atlas (el mercado es hipotético):</p>
      ${passage(M.POSTER.lines)}
      <p>El titular (azul) nombra el evento; las líneas 2 a 5 son los datos que necesita un lector (qué, cuándo, cuánto, qué hay para los niños); la línea ${M.POSTER.call + 1} (rojo) es la llamada a actuar: ${de(M.POSTER.lines[M.POSTER.call])} Observa el ${de("Sie")} formal: un cartel alemán que se dirige a adultos que no conoce suele mantener esa distancia, incluso cuando es amistoso.</p>
      <p>Las preguntas sobre carteles apuntan al público (${de("An wen richtet sich das Plakat?")}: artesanos de la región y familias), al propósito, a los detalles y a la inferencia: ${de("Anmeldung nötig")} (inscripción necesaria) sugiere que el taller infantil tiene plazas limitadas. Dos abreviaturas que conocer: ${de("e. V.")} (${de("eingetragener Verein")}, una asociación registrada) y ${de("Uhr")} con el reloj de 24 horas.</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "Lo que te pide el cartel",
  },
  {
    kicker: '3.7 · relative clauses', title: "Unir ideas con der, die, das", sub: "pronombres relativos y el verbo al final",
    body: `
      <p class="lede">Use a variety of cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${de(M.REL.a)} ${de(M.REL.b)} In the figure the repeated ${de("der Maler")} gives way to the relative pronoun ${de('der')} (red), and the verb ${de('hat')} (red) slides to the end of its clause:</p>
      <p>${de(M.REL.joined)} (The painting is Albrecht Dürer’s self-portrait of 1500, now in the Alte Pinakothek in Munich.)</p>
      <p>Two rules make German relative clauses:</p>
      <ul>
        <li><b>The verb goes to the end.</b> A relative clause is a subordinate clause, so its conjugated verb stands last, after any participle or infinitive: ${de("…, der das Bild gemalt hat")}. A comma always opens it, and closes it if the sentence goes on.</li>
        <li><b>Gender and number from the noun; case from the clause.</b> The pronoun agrees with the noun it refers to (${de("der Maler")}: masculine singular) but takes the case of its job inside its own clause.</li>
      </ul>
      <table class="data"><tr><th></th><th>masc.</th><th>fem.</th><th>neut.</th><th>plural</th></tr>${M.RELATIVES.map(r => `<tr>${r.map((c, i) => i ? `<td lang="de">${c}</td>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</table>
      <table class="data">${M.REL_EG.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric’s organization row counts relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.6], az: 0, el: 46, dist: 48 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "El verbo se desliza al final",
  },
  {
    kicker: '3.8 · comparisons', title: "Comparar", sub: "höher als, so hoch wie, am höchsten",
    body: `
      <p class="lede">Comparar es la gramática de describir el arte: este edificio, aquel estilo, antes y ahora.</p>
      <p>En la figura la catedral (azul) cambia de altura junto al museo, y la línea roja marca la altura del museo:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="de">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>El comparativo añade ${de('-er')} y lleva ${de('als')}: ${de("schöner als")}, ${de("moderner als")}. Muchos adjetivos cortos añaden también una diéresis: ${de("alt, älter")}; ${de("groß, größer")}.</li>
        <li>Igualdad: ${de("so … wie")}; ${de("nicht so … wie")} es la manera cortés de decir menos.</li>
        <li>El superlativo: ${de("am … -sten")} después de un verbo (${de("Dieses Bild gefällt mir am besten")}), o ${de("der, die, das … -ste")} antes de un sustantivo (${de("das höchste Gebäude")}).</li>
        <li>Formas irregulares: ${M.IRREG.map(([a, b, c]) => `${de(a)} → ${de(b)}, ${de(c)}`).join('; ')}.</li>
      </ul>
      <p>Un dato real para recordar: ${de("Das Ulmer Münster ist höher als der Kölner Dom.")} La torre de Ulm mide ${M.TOWERS.ulm} m, la torre de iglesia más alta del mundo desde 1890 hasta que la Sagrada Família de Barcelona la superó en 2025; las agujas de Colonia miden ${M.TOWERS.koeln} m.</p>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "Más bajo, igual de alto, más alto",
  },
  {
    kicker: '3.9 · register', title: "Registro", sub: "un amigo, o un jurado",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${de(r.form)})</td><td lang="de">${r.de}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.de, `Escucha: ${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the possessives all move together: ${de("du kommst, dir, dein")} against ${de("Sie kommen, Ihnen, Ihr")}. Formal ${de("Sie")} and its forms are always capitalized, which is how you tell it from ${de('sie')} (she, they) in writing. To a group of friends, it is ${de('ihr')}: ${de("Kommt ihr zu meiner Präsentation?")}</p>
      <p>Your Project Presentation is a formal talk: open with ${de("Guten Tag")} or ${de("Heute möchte ich Ihnen … vorstellen")}, not ${de("Hallo Leute!")}. Avoid fillers (${de("ähm, halt, sozusagen")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "La distancia es el registro",
  },
  {
    kicker: '3.10 · research strategies', title: "Investigar el proyecto", sub: "de las fuentes a los factores",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project topic is published in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${de(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="de">${s}</td><td lang="de">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘the German-speaking world’, but brass bands in an Upper Austrian village, or Carnival (${de("die Fasnacht")}) in Basel.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in German and note them</b> (${de("Laut einem Artikel aus …")}, ${de("In einem Interview erklärt …")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not general knowledge.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit through the AP Digital Portfolio by April 30, is the only thing you may look at while you present.</p>`,
    cam: { target: [ST.research + 1, 1.6, 0], az: 0, el: 22, dist: 54 }, lit: 'sources', look: {}, scene: 'research',
    fig: "Cada fuente ligada a un factor",
  },
  {
    kicker: '3.11 · the Project Presentation', title: "La Presentación del proyecto", sub: `${M.PRES.prep} minutos para preparar, ${M.PRES.talk} para hablar`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="de">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions (${de("Erstens … Außerdem … Zum Schluss …")}); <b>language control</b>, varied structures (relative clauses, comparisons, the verb in the right place) and culturally relevant expressions (${de("das Kulturerbe")}, ${de("die Tradition pflegen")}, ${de("Gänsehaut bekommen")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Guten Tag. Heute möchte ich Ihnen vorstellen, wie die Volksmusik die Identität einer Gemeinschaft in den Schweizer Alpen ausdrückt. Ich spreche über drei Faktoren: die Instrumente, die Lieder und die Feste.", "Escucha: una apertura")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "Cinco partes, en el orden en que se dicen",
  },
  {
    kicker: '3.12 · rate and intonation', title: "Ritmo y entonación", sub: "cómo una afirmación se vuelve pregunta",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>A German yes/no question usually puts the verb first (${de("Kommst du zum Konzert?")}) and rises at the end. In speech the same rise can turn a statement into a question with no change of word order. In the figure the syllables rise and fall with the voice: ${de(M.TONE.forms[0])} falls at the end; ${de(M.TONE.forms[1])} rises on the last syllable (red), checking or surprised.</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "Escucha: la pregunta" : "Escucha: la afirmación")).join(' ')}
      <ul>
        <li>Questions with a question word (${de("Wo …? Warum …?")}) usually fall, like statements.</li>
        <li>In a list, the voice rises on each item and falls on the last: ${de("die Instrumente, die Lieder und die Feste")}.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Long words</b>: German compounds (${de("Kunsthandwerkermarkt")}) are said as one word with one main stress, on the first part. Practice your opening and transitions aloud until they flow.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 34 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "El tono, sílaba por sílaba",
  },
  {
    kicker: '3.13 · word stress', title: "Acento de palabra", sub: "la raíz, el préstamo, el prefijo",
    body: `
      <p class="lede">Clear pronunciation (the delivery row) depends on putting the stress where a German ear expects it. German writes no accent marks, so the rules have to be learned.</p>
      <p>The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="de">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "Escuchar")}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Native words</b> stress the stem, usually the first syllable: ${de("Bilder, malen, Maler, Farbe")}.</li>
        <li><b>Unstressed prefixes</b> never take the stress: ${de("be-, ge-, er-, ver-, zer-, ent-, emp-")}: ${de("beschreiben, gemalt, verstehen")}.</li>
        <li><b>Separable prefixes</b> always do: ${de("ausstellen, anfangen, vorstellen")}. So ${de("die Ausstellung")} (exhibition) is stressed on ${de('Aus-')}.</li>
        <li><b>Loanwords</b> often keep their stress late: ${de("Museum, Theater, Konzert, Musik, Skulptur")}; and endings like ${de("-ei, -ie, -tion, -ur")} are stressed: ${de("Malerei, Galerie, Tradition, Kultur")}.</li>
      </ul>
      <p>Two sounds that change meaning: the umlauts (${de('schon')} already, ${de('schön')} beautiful) and the length of a vowel (${de("Stadt")} city, short; ${de("Staat")} state, long).</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w1', look: {}, scene: 'stress',
    fig: "La sílaba tónica, palabra por palabra",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Europa Central en relieve de papel. Liechtenstein y Luxemburgo, donde el alemán también es oficial, son demasiado pequeños para las fichas de este mapa.", facts: () => [["lugares marcados", `${M.SITES.length}`]] },
  dach: { text: "Alemania, Austria y Suiza: el alemán es lengua oficial en los tres (en Suiza junto al francés, el italiano y el romanche).", facts: () => [['countries', "Deutschland, Österreich, die Schweiz"]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `El ${p.name.toLowerCase()} (${p.de}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one activity could be named, so the bars add to more than 100%.`, facts: () => S.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "La ópera: la barra más baja, que el reportaje encuentra llamativa justo en Viena.", facts: () => [[S[M.CHART_KEY][0], `${S[M.CHART_KEY][1]}%`]] },
  radio: { text: "La fuente de audio: un reportero y un joven oyente, escritos para Atlas, con voces en alemán austríaco.", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "El año en que se rompe la tendencia: el punto más bajo, después del cual cada año sube.", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["de nuevo por encima de " + T.years[0], String(T.years[up])]] },
  article: { text: "Un artículo escrito para Atlas, oración por oración: qué hace cada una.", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Rilke, Der Panther: tres estrofas de cuatro versos, con rima abab, que van de la mirada al andar y al corazón.", facts: s => { const k = M.turn(s, 'poem', 3).k; return [[`stanza ${k + 1}`, M.POEM.roles[k][0]]]; } },
  cage: { text: "Los barrotes, que parecen pasar ante él: “als ob es tausend Stäbe gäbe”.", facts: () => [['poem', "Neue Gedichte, 1907"]] },
  panther: { text: "La pantera dando vueltas alrededor de un centro donde una gran voluntad está aturdida; de vez en cuando entra una imagen y muere en su corazón.", facts: s => [['now', M.POEM.roles[M.turn(s, 'poem', 3).k][1]]] },
  poster: { text: "Un cartel escrito para Atlas: titular, detalles, llamado a la acción.", facts: () => [["llamado a la acción", M.POSTER.lines[M.POSTER.call]]] },
  first: { text: "La primera oración: nombra al pintor, el sustantivo al que se referirá el pronombre relativo.", facts: () => [['', M.REL.a]] },
  joined: { text: "Una oración con una cláusula de relativo: der remite a der Maler, y el verbo conjugado va al final.", facts: s => [['now', M.relU(M.U(s, 'rel')).go > 0.5 ? M.REL.joined : M.REL.b]] },
  towers: { text: "Un museo hipotético (izquierda) y una catedral (derecha).", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "La altura del museo, trasladada: por debajo de la cima de la catedral, niedriger als; a la misma altura, so hoch wie; por encima, höher als.", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "El registro como distancia: du para un amigo, Sie para un jurado.", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.de]]; } },
  sources: { text: `Investigación para un tema de práctica: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `La presentación en cinco partes: ${M.PRES.talk} minutos, al menos ${M.PRES.factors} factores.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "Las mismas palabras como afirmación y como pregunta: solo difiere el tono de la última sílaba.", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
};
