// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Escuchar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('');
const V2 = o => o.map(i => M.V2.words[i]).join(' ');

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Familias y comunidades", sub: "el mundo de habla alemana y cómo funciona el curso",
    body: `
      <p class="lede">AP German es un curso de comunicación: entender el alemán que lees y escuchas, y hacerte entender, sobre vidas reales en lugares reales.</p>
      <p>El alemán es lengua oficial en ${M.COUNTRIES} países: ${M.REGIONS.map(r => de(r.de)).join(', ')}, y ${M.PINS.slice(0, 3).map(p => de(p.de)).join(', ')} (el este de Bélgica, de habla alemana), y en ${de("Südtirol")}, una provincia de Italia. La figura los ilumina uno por uno; los más pequeños son alfileres. El curso te pide conocer estos lugares como comunidades, no como una lista: qué hace la gente, qué hace y por qué.</p>
      <p>El College Board construye el curso sobre tres <b>modos de comunicación</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>Las seis unidades son temas, no capítulos de gramática: ${M.UNITS.join(', ')}. La gramática se enseña donde sirve a una tarea. Cada capítulo de aquí toma un tema, sus objetivos de aprendizaje, las lecturas y el audio de sus tipos de tarea, y la gramática que esas tareas necesitan.</p>
      <p>La Unidad 1 pregunta: ${de("Wie erleben Familien und Gemeinschaften die heutige Welt?")} (¿Cómo viven las familias y las comunidades el mundo de hoy?)</p>
    `,
    cam: { target: [ST.map - 7, 0, -2.4], az: 0, el: 62, dist: 54 }, lit: 'r0', look: {}, scene: 'map',
    fig: "Dónde se habla alemán",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Productos, prácticas, perspectivas", sub: "lo que la gente hace, lo que practica y por qué",
    body: `
      <p class="lede">Toda pregunta cultural del examen se reduce a tres palabras que el CED define con exactitud.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${de(p.de)}): ${p.def}.</li>`).join('')}</ul>
      <p>La figura construye un ejemplo. El <b>producto</b> es el pastel del domingo (azul), muy a menudo horneado en casa. La <b>práctica</b> es ${de("Kaffee und Kuchen")}: hacia las tres de la tarde del domingo la familia, y a menudo los abuelos, se reúne en la mesa para tomar café con pastel. Debajo de ambos está la <b>perspectiva</b> (roja): ${M.PPP[2].eg}.</p>
      <p>Esa perspectiva está escrita en la ley. En Alemania, el artículo 140 de la Ley Fundamental mantiene la norma de la Constitución de Weimar que protege los domingos como días de descanso, y la mayoría de las tiendas cierran; Austria también cierra sus tiendas los domingos. La palabra para esto es ${de("die Sonntagsruhe")}, la quietud del domingo.</p>
      <p>La perspectiva se dibuja como el suelo sobre el que se apoyan las otras dos, porque así la usan las pautas de calificación: una puntuación máxima en comprensión cultural necesita ejemplos que expliquen cómo se relacionan los productos o las prácticas con las perspectivas. Describir el pastel vale poco; explicar que la tarde es larga porque el domingo pertenece a la familia gana el punto.</p>
    `,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Una práctica apoyada en una perspectiva",
  },
  {
    kicker: '1.2 · the main idea', title: "Leer para hallar la idea principal", sub: "un artículo: ¿de qué trata y por qué se escribió?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas. Multigenerational houses (${de("Mehrgenerationenhäuser")}) are real, backed by a federal program since 2006; this one and its people are hypothetical.</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene; sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${de(M.ARTICLE.lines[M.ARTICLE.main])} (The house is neither a care home nor a nursery school but a meeting place where young and old help each other.) Everything after it shows that help in action.</p>
      <p>Three habits for main-idea questions (${de("Was ist die Hauptidee des Artikels?")}, ${de("Was ist der Zweck des Artikels?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end restates the idea in a speaker’s words.</li>
        <li>Watch for ${de("nicht … sondern")} (not … but): German often puts its point after ${de('sondern')}.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${de('informieren')}, ${de('überzeugen')} (persuade), ${de('kritisieren')}, ${de("werben für")} (promote), ${de('vergleichen')}, ${de('beschreiben')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "La oración de la que trata el artículo",
  },
  {
    kicker: '1.3 · supporting details', title: "Detalles de apoyo", sub: "hallar el dato que pide la pregunta",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${de("Laut dem Artikel …")} or ${de("Dem Artikel nach …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${de("Wer hilft den älteren Menschen mit dem Handy?")} The article says ${de("Smartphone")} and ${de("Senioren")}; the question says ${de("Handy")} and ${de("älteren Menschen")}. The answer is the teenagers (${de("Jugendliche")}).</li>
        <li>${de("Wie viel kostet das Mittagessen?")} ${de("Vier Euro")}, and volunteers cook it.</li>
        <li>${de("Woher kommt das Geld für das Haus?")} From the city and from donations (${de("Spenden")}).</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${de("der Stadtteil")} (district), ${de("die Kita")} (daycare, short for ${de("Kindertagesstätte")}), ${de("der Rentner, die Rentnerin")} (retiree), ${de('ehrenamtlich')} or ${de('freiwillig')} (volunteer), ${de("die Spende")} (donation).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Los detalles que la muestran",
  },
  {
    kicker: '1.4 · promotional material', title: "Material promocional", sub: "un volante: a quién se dirige y qué quiere",
    body: `
      <p class="lede">El material promocional es uno de los cuatro tipos de tarea de lectura: un anuncio, un volante, un folleto, una página web que vende o invita.</p>
      <p>Este volante fue escrito para Atlas; el café de reparación, en el barrio de Lend, en Graz, Austria, es hipotético (los cafés de reparación en sí son comunes en los países de habla alemana):</p>
      ${passage(M.FLYER.lines)}
      <p>Su propósito (iluminado en rojo) está en la línea ${M.FLYER.purpose + 1}: ${de(M.FLYER.lines[M.FLYER.purpose])} Invita a la gente a traer cosas rotas y arreglarlas juntos. La forma de mandato ${de("Bring … mit")} se dirige al lector como ${de('du')}, como hace hoy la mayoría de los anuncios dirigidos al público general.</p>
      <p>Los textos promocionales apiñan detalles en líneas cortas, y las preguntas van tras ellos: cuándo (${de("jeden ersten Samstag im Monat")}), cuánto (${de("Eintritt frei")}), quién ayuda (${de('ehrenamtliche')} electricistas, sastres y carpinteros) y el límite (${M.FLYER.items} artículos por persona). El titular ${de("Wegwerfen? Nicht mit uns!")} (¿Tirarlo? ¡Con nosotros no!) nombra la perspectiva detrás de la práctica: las cosas merecen conservarse.</p>
    `,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "Lo que quiere el volante",
  },
  {
    kicker: '1.5 · audio and chart', title: "Audio y gráfico", sub: "un reportaje de radio con una encuesta al lado",
    body: `
      <p class="lede">Audio y gráfico es un tipo de tarea de comprensión auditiva: lees un gráfico, luego escuchas una fuente de audio sobre el mismo tema, y las preguntas piden sobre cada una y sobre ambas juntas.</p>
      <p>El gráfico (una encuesta hipotética de ${M.SURVEY.n} familias en Viena):</p>
      <table class="data"><tr><th lang="de">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>Ahora el reportaje, con un reportero y un vecino (escrito para Atlas; voces austriacas):</p>
      ${say(M.REPORT, "Escucha el informe", 'report', M.REPORT_LANG)}
      <p>Fíjate en lo que hace el audio con el gráfico. Convierte ${M.SURVEY.rows[0][1]}% en palabras (${de("fast zwei von drei")}, casi dos de cada tres) y destaca la barra baja (roja): ${de("weniger als jede fünfte")} familia participa en un club (${M.SURVEY.rows[M.CHART_KEY][1]}%). Luego el vecino da la razón que el gráfico no puede dar: ${de("Unter der Woche sind wir alle so eingespannt")} (entre semana todos estamos muy ocupados).</p>
      <p>Escucha Austria en las voces: el saludo ${de("Grüß Gott")}, y ${de('fix')} en el sentido austriaco de “establecido, seguro”. Las preguntas que combinan fuentes (${de("Laut der Tabelle und dem Bericht …")}) premian justo esto: el número del gráfico, la explicación de la voz.</p>
    `,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -10, el: 18, dist: 42 }, lit: 'key', look: {}, scene: 'chart',
    fig: "La barra de la que habla el reportaje",
  },
  {
    kicker: '1.6 · gender', title: "Der, die, das", sub: "tres géneros, un plural y las palabras que acompañan al sustantivo",
    body: `
      <p class="lede">Every German noun has a gender: masculine (${de('der')}), feminine (${de('die')}) or neuter (${de('das')}). The noun decides, and the article, the adjective and the verb follow it.</p>
      <p>Use a variety of grammatical structures. In the figure the noun (blue) changes first, then the words around it, their endings in red. The first stud on each tile shows gender (red feminine, blue neuter), the second number (red plural):</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="de">${f.words.join(' ')}</td><td>${M.GENDER[f.g]}</td><td>${f.en}</td></tr>`).join('')}</table>
      <ul>
        <li>Learn every noun with its article: ${de("der Tisch, die Lampe, das Fenster")}. The gender is grammatical, not natural: ${de("das Mädchen")} (the girl) is neuter, because every noun in ${de('-chen')} is.</li>
        <li>Some endings help: ${de("-ung, -heit, -keit, -schaft")} are feminine (${de("die Gemeinschaft")}); ${de("-chen, -lein")} neuter.</li>
        <li>The plural article is ${de('die')} for all three genders; the plural ending varies (${de("Nachbarn, Kinder, Feste")}).</li>
        <li>Many nouns for people add ${de('-in')} for a woman: ${de("der Nachbar, die Nachbarin")}.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "El sustantivo cambia; sus palabras lo siguen",
  },
  {
    kicker: '1.7 · the four cases', title: "Los cuatro casos", sub: "el artículo te dice quién hace qué a quién",
    body: `
      <p class="lede">El alemán marca la función de cada grupo nominal en la oración mediante su artículo. Hay cuatro de estos casos.</p>
      <p>La oración de la figura contiene los cuatro: ${de(M.SENTENCE.words.join(' ') + '.')} (${M.SENTENCE.en}) Cada sustantivo es masculino, pero su artículo cambia según su función, y el tablero de fondo ilumina la forma que toma:</p>
      <table class="data"><tr><th>caso</th><th>pregunta</th><th>aquí</th><th>función</th></tr>${M.ROLES.map(r => `<tr><td>${M.CASE_EN[r.c]}</td><td lang="de">${r.q}</td><td lang="de">${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}</td><td>${r.role}</td></tr>`).join('')}</table>
      <table class="data"><tr><th></th>${M.GENDERS.map(g => `<th lang="de">${g}</th>`).join('')}</tr>${M.ART.map((row, r) => `<tr><td lang="de">${M.CASES[r]}</td>${row.map(a => `<td lang="de">${a}</td>`).join('')}</tr>`).join('')}</table>
      <ul>
        <li>Solo el masculino cambia en el acusativo: ${de("der → den")}. ${de("Die")} y ${de('das')} se quedan igual.</li>
        <li>Las preposiciones piden un caso fijo: ${de("mit, bei, nach, von, zu, aus, seit")} llevan dativo (${de("mit dem Opa")}); ${de("für, ohne, gegen, durch, um")} acusativo (${de("für den Opa")}).</li>
        <li>El genitivo se usa sobre todo por escrito; al hablar, ${de('von')} + dativo suele sustituirlo (${de("der Ball von dem Nachbarn")}, ${de("vom Nachbarn")}).</li>
      </ul>
    `,
    cam: { target: [ST.cases, 0.4, 0.8], az: 0, el: 50, dist: 44 }, lit: 'artboard', look: {}, scene: 'cases',
    fig: "Cada artículo ilumina su caso",
  },
  {
    kicker: '1.8 · word order', title: "El verbo va en segundo lugar", sub: "cualquier cosa puede ir primero; el verbo nunca se mueve",
    body: `
      <p class="lede">En una afirmación alemana el verbo conjugado es el segundo elemento. Lo que va primero lo eliges tú; el verbo se queda donde está, y el sujeto pasa detrás de él si otra cosa ocupa el frente.</p>
      <p>La figura desliza los sintagmas de una oración alrededor del verbo (rojo) en la posición 2:</p>
      <table class="data">${M.V2.orders.map((o, i) => `<tr><td lang="de">${V2(o)}.</td><td>primero: ${M.V2.first[i]}</td></tr>`).join('')}</table>
      <p>Las tres significan ${M.V2.en} La tercera es posible solo porque los casos marcan las funciones: ${de("den Enkel")} es acusativo, así que es a quien se visita dondequiera que esté. Ponerlo primero le da peso (es el nieto, y no otra persona, a quien visita).</p>
      <ul>
        <li>Un elemento en primer lugar puede ser largo: ${de("Jeden Sonntag nach dem Mittagessen besucht …")}; aun así cuenta como uno.</li>
        <li>${de("Und, aber, oder, denn, sondern")} quedan fuera del recuento: ${de("…, aber am Sonntag besucht der Opa …")}.</li>
        <li>Las preguntas de sí o no ponen el verbo primero: ${de("Besucht der Opa den Enkel?")} Las palabras interrogativas ocupan la posición 1: ${de("Wann besucht der Opa den Enkel?")}</li>
      </ul>
      <p>Empezar con una expresión de tiempo e invertir es una forma rápida de mostrar variedad de estructuras en las tareas de expresión oral.</p>
      ${one("Am Sonntag besucht der Opa den Enkel.", "Escucha: una expresión de tiempo primero")}
    `,
    cam: { target: [ST.v2, 0.6, 0.6], az: 0, el: 40, dist: 38 }, lit: 'v2', look: {}, scene: 'v2',
    fig: "El verbo mantiene el segundo lugar",
  },
  {
    kicker: '1.9 · family vocabulary', title: "Nombrar a una familia", sub: "los parientes y las familias que la gente forma",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${de('ich')} (blue) to each relative in turn: ${M.WALK.map(k => de(M.TREE.find(t => t.key === k).de)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'ich').map(t => `<tr><td lang="de">${t.de}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Die Eltern")} (parents) and ${de("die Geschwister")} (siblings) are plural-only words for the group; ${de("die Großeltern")} the grandparents.</li>
        <li>Possessives take the noun’s gender and case: ${de("mein Vater, meine Mutter, mein Kind")}; ${de("Ich besuche meinen Vater")} (accusative).</li>
        <li>${de("Die Patchworkfamilie")}, a family with children from earlier relationships, is everyday German, and a good example of a perspective: family is the people who live it, not only the people born into it.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "De “ich” a cada pariente",
  },
  {
    kicker: '1.10 · opinions and preferences', title: "Decir lo que te gusta y lo que piensas", sub: "gefallen, mögen y las opiniones con una razón",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. One of the commonest verbs for it works backward from English.</p>
      <p>${de("Mir gefällt das Fest")} means <i>I like the festival</i>, but word for word it says <i>the festival pleases me</i>. The festival is the subject, so the verb agrees with it; the person who likes it is in the dative (${de("mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen")}). In the figure the thing liked (blue) becomes plural and the verb (red) follows: ${M.GEFALLEN.map(g => `${de(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>${de("Mögen")} works like English: ${de("Ich mag Feste")}. ${de("Gern")} with a verb says you like doing it: ${de("Ich tanze gern")}; ${de("am liebsten")} is best of all.</li>
        <li>${de("Ich finde, dass …")} and ${de("Ich glaube, dass …")} send the verb to the end: ${de("Ich finde, dass Familienfeste wichtig sind.")}</li>
        <li>${de("Meiner Meinung nach")} fills the first slot, so the verb comes next: ${de("Meiner Meinung nach sind Familienfeste wichtig.")}</li>
      </ul>
      <p>Openers, from tastes to positions: ${M.OPINION.map(de).join(', ')}. On the speaking tasks, an opinion with a reason (${de("weil …")}) and an example is worth far more than the opinion alone.</p>
      ${one("Meinen Großeltern gefallen die alten Dorffeste, aber mir gefallen die Stadtfeste besser.", "Escucha: una opinión con un contraste")}`,
    cam: { target: [ST.gefallen, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'gsentence', look: {}, scene: 'gefallen',
    fig: "El verbo sigue a lo que gusta",
  },
  {
    kicker: '1.11 · circumlocution', title: "Cuando no tienes la palabra", sub: "circunlocución y paráfrasis",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure a speaker doesn’t know a German word for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${de(`${M.GAP.before} ${M.GAP.fill.join(' ')}`)} (On Saturday we are having a party where everyone brings something.)</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>German gives you a second tool: build the word. Compounds are made of parts you know, so ${de("das Familienfest")} (family party) or ${de("das Nachbarschaftsfest")} (neighborhood party) is often understood even if no dictionary lists it.</p>
      <p>The rubric rewards this. Its language-control rows credit responses that keep communication going when they hit a gap; switching to an English word drops you out of the language.</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 60 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "Una descripción donde estaba la palabra",
  },
  {
    kicker: '1.12 · pronunciation', title: "Pronunciación y acento", sub: "diéresis, ch y la sílaba tónica",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. A few sounds and one stress rule do most of the work.</p>
      <ul>
        <li><b>Umlauts</b> change meaning, often singular to plural: ${M.UMLAUT.map(([a, b]) => `${de(a)} / ${de(b)}`).join(', ')}. For ${de('ü')}, say “ee” with rounded lips; for ${de('ö')}, “eh” with rounded lips.</li>
        <li><b>ch</b> is soft after ${de("e, i, ä, ö, ü")} and consonants (${de("ich, Milch")}) and throaty after ${de("a, o, u")} (${de("ach, Buch")}).</li>
        <li><b>ei</b> sounds like English “eye” and <b>ie</b> like “ee”: ${de("Wein")}, ${de("Wien")}. <b>w</b> is English v; <b>v</b> is usually f (${de("der Vater")}); <b>z</b> is ts.</li>
      </ul>
      <p>Stress: native German words stress their first syllable, unless it is an unstressed prefix (${de("be-, ge-, er-, ver-, zer-, ent-, emp-")}). Words from Latin and French often stress late. The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="de">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "Escuchar")}</td></tr>`).join('')}</table>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w3', look: {}, scene: 'stress',
    fig: "La sílaba tónica, palabra por palabra",
  },
  {
    kicker: '1.13 · the Project Q&A', title: "Las preguntas y respuestas del proyecto", sub: "cuatro preguntas, cada una oída dos veces, 40 segundos cada una",
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, "Escucha: la introducción", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Pregunta ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason (${de("weil …")}) and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${de("In meiner Gemeinde dagegen …")} (In my community, on the other hand).</li>
        <li>The interlocutor says ${de('du')}; answer in kind. Fill the 40 seconds: a strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${de("… Entschuldigung, ich meine …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Preguntas que cruzan el vacío",
  },
  {
    kicker: "Examen · opción múltiple", title: "Cómo funciona la opción múltiple", sub: "once conjuntos de cinco",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in German.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that goes beyond the source: ${de("Welche Frage wäre passend für …?")} (which question would suit the author) or which title would suit a report on the same topic.</p>
      <p>Habits that pay:</p>
      <ul>
        <li>Read the introduction line of each source: it names the topic, the kind of source and where it is from.</li>
        <li>Preview the questions before the audio plays, so you listen for something.</li>
        <li>Answers follow the order of the source; the last question is usually about the whole.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "Una fuente, cinco preguntas",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Europa central como relieve de papel. El alemán se habla en el centro del continente, desde el mar del Norte y el Báltico hasta los Alpes.", facts: () => [["oficial en", `${M.COUNTRIES} países y el Tirol del Sur (Italia)`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.de}).`, facts: () => [["Alemán", r.note]] }])),
  ...Object.fromEntries(M.PINS.map((p, i) => [`p${i}`, { text: `${p.name} (${p.de}).`, facts: () => [["Alemán", p.note]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `El ${p.name.toLowerCase()} (${p.de}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: "Un artículo escrito para Atlas. La idea principal es la oración 2, no la oración 1; el resto son detalles que la muestran.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "la idea principal y sus detalles" : p.main > 0.5 && p.back < 0.5 ? "la idea principal" : "aún nada"]]; } },
  flyer: { text: "Un volante escrito para Atlas: material promocional. Su línea de propósito invita; las líneas pequeñas llevan los detalles que pide una pregunta.", facts: () => [['limit', `${M.FLYER.items} artículos por persona`], ['entry', "Eintritt frei (gratis)"]] },
  chart: { text: `Una encuesta a ${M.SURVEY.n} familias (hipotética): qué hacen el fin de semana. Se permitía más de una respuesta, así que las barras suman más del 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "La fila que destaca el reportaje: los clubes, en los que participa menos de una familia de cada cinco.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "La fuente de audio: un reportero y un vecino, escrita para Atlas, con voces en alemán austriaco.", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "Una oración en fichas. El sustantivo (azul) fija el género y el número; el artículo y el adjetivo lo siguen, el verbo sigue su número. Botones: género (rojo femenino, azul neutro), luego número (rojo plural).", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')], ['gender', M.GENDER[M.FORMS[t.k].g]]]; } },
  casesent: { text: "Una oración con los cuatro casos. Aquí todos los sustantivos son masculinos, así que solo el artículo muestra qué función cumple cada uno.", facts: s => { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return [[M.CASE_EN[r.c], `${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}`], ['job', r.role]]; } },
  artboard: { text: "El artículo definido en todos los casos y géneros. Apréndelo como una cuadrícula: la columna del masculino es la que más cambia.", facts: s => { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return [['lit', `${M.CASES[r.c]}, ${M.GENDERS[r.g]}: ${M.ART[r.c][r.g]}`]]; } },
  v2: { text: "Verbo en segunda posición: un elemento delante, luego el verbo conjugado, luego el resto. El sujeto pasa detrás del verbo cuando otra cosa va primero.", facts: s => { const k = M.turn(s, 'v2', M.V2.orders.length).k; return [['now', V2(M.V2.orders[k])], ['first', M.V2.first[k]]]; } },
  family: { text: "Una familia en tres generaciones: abuelos al fondo, luego sus hijos, luego los nietos.", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "La relación desde “ich” con un pariente, nombrada como la diría el hablante.", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.de, t.en]]; } },
  gsentence: { text: "Una opinión con gefallen. Lo que gusta es el sujeto: el verbo concuerda con él (gefällt, gefallen), y la persona a quien le gusta va en dativo (mir).", facts: s => { const p = M.gefallenU(M.U(s, 'gefallen')); return [['now', M.GEFALLEN[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "Circunlocución: la oración continúa, con una descripción donde estaría la palabra.", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `La palabra que el hablante no tiene (“${M.GAP.missing}”). Pasarse al inglés pierde el punto; describirla lo conserva.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "El interlocutor (grabado) y tú. Oyes cada pregunta dos veces; respondes en 40 segundos.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Las cuatro preguntas, nunca vistas de antemano. Al menos una invita a una comparación cultural.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "La fuente de un conjunto: en la parte de lectura un texto (un artículo, un gráfico, un texto literario, un anuncio), en la parte auditiva una grabación.", facts: () => [["series en el examen", `${M.EXAM.sets}`]] },
  five: { text: "Cinco preguntas por conjunto, todas en alemán, en el orden de la fuente.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
