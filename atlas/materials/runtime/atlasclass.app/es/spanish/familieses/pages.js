// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Escuchar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Familias y comunidades", sub: "el mundo hispanohablante y cómo funciona el curso",
    body: `
      <p class="lede">AP Spanish es un curso de comunicación: entender el español que lees y oyes, y hacerte entender, sobre vidas reales en lugares reales.</p>
      <p>El español es lengua oficial en ${M.COUNTRIES} países y en Puerto Rico. La figura los ilumina región por región: ${M.REGIONS.map(r => es(r.es)).join(', ')}. El curso te pide conocer estos lugares como comunidades, no como una lista: lo que la gente hace, lo que crea y por qué.</p>
      <p>El College Board construye el curso sobre tres <b>modos de comunicación</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>Las seis unidades son temas, no capítulos de gramática: ${M.UNITS.join(', ')}. La gramática se enseña donde sirve a una tarea, y el CED dice sin rodeos que el curso ‘strives to not overemphasize grammatical accuracy at the expense of communication.’ Cada capítulo de aquí toma un tema, sus objetivos de aprendizaje, las lecturas y los audios de sus tipos de tarea, y la gramática que esas tareas necesitan.</p>
      <p>La Unidad 1 pregunta: ${es("¿Qué constituye una familia en las sociedades hispanohablantes?")} (¿qué hace a una familia en las sociedades hispanohablantes?) y cómo viven las familias y las comunidades el mundo de hoy.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'r0', look: {}, scene: 'map',
    fig: "Dónde se habla español",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Productos, prácticas, perspectivas", sub: "lo que la gente hace, lo que practica y por qué",
    body: `
      <p class="lede">Toda pregunta cultural del examen se reduce a tres palabras que el CED define con exactitud.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${es(p.es + 's')}): ${p.def}.</li>`).join('')}</ul>
      <p>La figura construye un ejemplo. El <b>producto</b> es la larga comida del domingo y sus platos (azul). La <b>práctica</b> es ${es("la sobremesa")}: la familia se queda en la mesa conversando mucho después de que los platos están vacíos. Debajo de ambos está la <b>perspectiva</b> (rojo): ${M.PPP[2].eg}.</p>
      <p>La perspectiva se dibuja como el suelo sobre el que se apoyan los otros dos, porque así la usan los criterios de calificación. En la presentación del proyecto, una puntuación máxima en comprensión cultural exige ejemplos que ‘explain how specific cultural products or practices’ se relacionan con las perspectivas. Describir la paella vale poco; explicar que la comida dura cuatro horas porque se valora el tiempo juntos gana el punto.</p>
      <p>Ponte a prueba con cualquier ejemplo: nombra la cosa (producto), el hábito (práctica) y la creencia que los explica (perspectiva). Si solo puedes nombrar los dos primeros, has descrito, no explicado.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Una práctica apoyada en una perspectiva",
  },
  {
    kicker: '1.2 · the main idea', title: "Leer para hallar la idea principal", sub: "un artículo: ¿de qué trata y por qué se escribió?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${es(M.ARTICLE.lines[M.ARTICLE.main])} (For them, living together is not a sacrifice but a way of looking after one another.) Everything after it shows that care in action.</p>
      <p>Three habits for main-idea questions (${es("¿Cuál es la idea principal del artículo?")}, ${es("¿Cuál es el propósito del artículo?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end (${es("«Aquí nadie está solo»")}) restates the main idea in a speaker’s words.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${es('informar')} (inform), ${es('persuadir')}, ${es('criticar')}, ${es('promover')} (promote), ${es('comparar')}, ${es('describir')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "La oración de la que trata el artículo",
  },
  {
    kicker: '1.3 · supporting details', title: "Detalles de apoyo", sub: "hallar el dato que pide la pregunta",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${es("Según el artículo, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${es("¿Quién ayuda a los niños con la tarea?")} The article says ${es("los deberes")}; the question says ${es("la tarea")}. Both mean homework (the first is usual in Spain, the second across Latin America). The answer is the grandmother.</li>
        <li>${es("¿Cómo pagan los gastos de la casa?")} ${es("Se dividen entre las dos parejas")}: the two couples share them.</li>
        <li>${es("¿Cuánto dura a veces la comida del domingo?")} It starts at two and the ${es('sobremesa')} can run until six: up to four hours.</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${es("el piso")} (apartment, Spain), ${es("el barrio")} (neighborhood), ${es("encargarse de")} (to be in charge of), ${es("la compra")} (the grocery shopping), ${es("los gastos")} (expenses).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Los detalles que la muestran",
  },
  {
    kicker: '1.4 · promotional material', title: "Material promocional", sub: "un volante: a quién se dirige y qué quiere",
    body: `
      <p class="lede">El Material promocional es uno de los cuatro tipos de tarea de lectura: un anuncio, un folleto, un volante, una página web que vende o invita.</p>
      <p>Este folleto se escribió para Atlas (el centro comunitario es hipotético):</p>
      ${passage(M.FLYER.lines)}
      <p>Su propósito (en rojo) está en la línea ${M.FLYER.purpose + 1}: ${es(M.FLYER.lines[M.FLYER.purpose])} Invita a abuelos y nietos a cocinar juntos recetas familiares. El mandato ${es("¡Que te enseñe la receta!")} (¡Pídele que te enseñe la receta!) se dirige directamente al nieto.</p>
      <p>Los textos promocionales condensan los detalles en líneas cortas, y las preguntas van después: cuándo (${es("los sábados de 10:00 a 12:00")}), cuánto cuesta (${es('gratis')}), cómo inscribirse (${es("en la recepción o por teléfono")}) y cuántos cupos hay (${M.FLYER.pairs} parejas). Lee la letra pequeña: ${es("plazas limitadas")} (cupos limitados) es el tipo de línea de la que una pregunta te pide inferir (inscríbete pronto).</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "Lo que quiere el volante",
  },
  {
    kicker: '1.5 · audio and chart', title: "Audio y gráfico", sub: "un reportaje de radio con una encuesta al lado",
    body: `
      <p class="lede">Audio y gráfico es un tipo de tarea de comprensión auditiva: lees un gráfico, luego oyes una fuente de audio sobre el mismo tema, y las preguntas tratan de cada uno y de ambos a la vez.</p>
      <p>El gráfico (una encuesta hipotética a ${M.SURVEY.n} familias de Puebla, México):</p>
      <table class="data"><tr><th lang="es">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>Ahora el reportaje, con una reportera y un vecino (escrito para Atlas; voces mexicanas):</p>
      ${say(M.REPORT, "Escucha el informe", 'report', M.REPORT_LANG)}
      <p>Fíjate en lo que hace el audio con el gráfico. Convierte ${M.SURVEY.rows[0][1]}% en palabras (${es("casi dos de cada tres")}, casi dos de cada tres) y destaca la barra baja (roja en la figura): ${es("menos de una familia de cada cuatro")} participan en actividades del barrio (${M.SURVEY.rows[M.CHART_KEY][1]}%). Luego el vecino da la razón que el gráfico no puede dar: ${es("entre semana trabajamos mucho")}.</p>
      <p>Las preguntas que combinan fuentes (${es("Según la tabla y el audio, …")}) premian justamente esto: el número del gráfico, la explicación de la voz.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "La barra de la que habla el reportaje",
  },
  {
    kicker: '1.6 · agreement', title: "Concordancia", sub: "género y número, desde el sustantivo hacia afuera",
    body: `
      <p class="lede">In Spanish the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="es">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Articles</b>: ${es("el, la, los, las")}; ${es("un, una, unos, unas")}.</li>
        <li><b>Adjectives</b> in ${es('-o')} have four forms; adjectives in ${es('-e')} or a consonant have two (${es("el tío amable, la tía amable; los tíos amables")}).</li>
        <li><b>Verbs</b> agree in number (and person) with the subject, not in gender: ${es('cocina')}, ${es('cocinan')}.</li>
        <li>A mixed group takes the masculine plural: ${es("los abuelos")} can mean grandfather and grandmother.</li>
      </ul>
      <p>Agreement errors rarely stop a reader understanding you, but the rubric’s language-control row reads them as a sign of control or its absence. Check every noun phrase once before you finish writing.</p>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "El sustantivo cambia; sus palabras lo siguen",
  },
  {
    kicker: '1.7 · ser and estar', title: "Ser y estar", sub: "dos verbos para to be",
    body: `
      <p class="lede">El español divide el <i>to be</i> del inglés en dos. ${es("Ser")} dice lo que algo es; ${es('estar')} dice dónde está o cómo está ahora mismo.</p>
      <p>El tablero conjuga ambos en presente, una persona a la vez:</p>
      <table class="data"><tr><th></th><th lang="es">ser</th><th lang="es">estar</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="es">${p}</td><td lang="es">${M.SER[i]}</td><td lang="es">${M.ESTAR[i]}</td></tr>`).join('')}</table>
      <p>Los pares de abajo se diferencian en un solo verbo, y el significado cambia con él:</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="es">${u.es}</td><td>${u.en}</td></tr>`).join('')}</table>
      <p>La trampa es el evento. La ubicación lleva ${es('estar')} (${es("Mi abuela está en Oaxaca")}), pero el lugar donde ocurre un evento lleva ${es('ser')}: ${es("La fiesta es en casa de mis tíos")}. Y algunos adjetivos cambian de significado: ${es("es aburrido")} (es aburrido), ${es("está aburrido")} (está aburrido); ${es("es listo")} (astuto), ${es("está listo")} (listo).</p>
      <p>${es("Vosotros")} (${es("sois, estáis")}) es el plural informal que se usa en España; Latinoamérica usa ${es('ustedes')} para cualquier grupo. Oirás ambos en el examen.</p>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Ser y estar, persona por persona",
  },
  {
    kicker: '1.8 · family vocabulary', title: "Nombrar a una familia", sub: "parientes y los lazos más allá de la sangre",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${es('yo')} (blue) to each relative in turn: ${M.WALK.map(k => es(M.TREE.find(t => t.key === k).es)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'yo').map(t => `<tr><td lang="es">${t.es}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>Two notes for using them:</p>
      <ul>
        <li>The masculine plural names the mixed group: ${es("mis padres")} (my parents), ${es("mis tíos")} (my aunts and uncles), ${es("mis hermanos")} (my brothers and sisters).</li>
        <li>${es("El padrino")} and ${es("la madrina")} are chosen at a baptism or another milestone, and in many communities the bond is lifelong: the parents and godparents call each other ${es('compadres')}. It is a practice that shows a perspective: family is made by commitment as well as by birth.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "Desde «yo» hasta cada pariente",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "Decir lo que te gusta y lo que piensas", sub: "gustar, y los verbos como él",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first verb for it works backward from English.</p>
      <p>${es("Me gusta la fiesta")} means <i>I like the party</i>, but word for word it says <i>the party pleases me</i>. The party is the subject, so the verb agrees with it, not with you. In the figure the thing liked (blue) becomes plural, and the verb (red) follows: ${M.GUSTAR.map(g => `${es(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>Who likes it goes in the pronoun: ${es("me, te, le, nos, os, les")}. ${es("A mis abuelos les encanta bailar")}: my grandparents love to dance.</li>
        <li>An infinitive counts as singular: ${es("Nos gusta cocinar y comer juntos")}.</li>
        <li>${es("Encantar")} (to love a thing), ${es('interesar')}, ${es('importar')}, ${es('molestar')} (to bother) and ${es('preocupar')} work the same way.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(es).join(', ')}. On the speaking tasks, an opinion with a reason (${es('porque…')}) and an example is worth far more than the opinion alone.</p>
      ${one("A mis abuelos les encanta bailar, pero a mí me gustan más las fiestas tranquilas.", "Escucha: una opinión con un contraste")}`,
    cam: { target: [ST.gustar, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'gsentence', look: {}, scene: 'gustar',
    fig: "El verbo sigue a lo que gusta",
  },
  {
    kicker: '1.10 · circumlocution', title: "Cuando no tienes la palabra", sub: "circunlocución y paráfrasis",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the Spanish for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${es(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. The presentation’s language-control row describes the strongest responses as ones that improve comprehensibility when they hit a gap, and the weakest as ones that rely on English. A Spanish description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${es("O sea, …")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "Una descripción donde estaba la palabra",
  },
  {
    kicker: '1.11 · pronunciation', title: "Pronunciación y acento", sub: "cinco vocales y las reglas de la tilde",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. Two habits do most of the work: pure vowels and the right stressed syllable.</p>
      <p>Spanish has five vowel sounds, ${M.VOWELS.map(es).join(', ')}, each short and steady, never gliding as English vowels do. And it writes its stress rules into its spelling:</p>
      <ul>
        <li>A word ending in a vowel, <i>n</i> or <i>s</i> is stressed on the next-to-last syllable.</li>
        <li>A word ending in any other consonant is stressed on the last syllable.</li>
        <li>Any word that breaks these rules carries a written accent on the stressed vowel.</li>
      </ul>
      <p>The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="es">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "Escuchar")}</td></tr>`).join('')}</table>
      <p>Accents also tell words apart: ${es('papa')} (potato) and ${es('papá')} (dad), ${es('el')} (the) and ${es('él')} (he), ${es('si')} (if) and ${es('sí')} (yes). On the essay, missing accents are spelling errors; in speech, the wrong stress can make a word hard to recognize.</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 34 }, lit: 'w2', look: {}, scene: 'stress',
    fig: "La sílaba tónica, palabra por palabra",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "Las preguntas y respuestas del proyecto", sub: "cuatro preguntas, cada una oída dos veces, 40 segundos cada una",
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, "Escucha: la introducción", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Pregunta ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${es("En mi comunidad, en cambio, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${es("… perdón, quise decir …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Preguntas que cruzan el vacío",
  },
  {
    kicker: "Examen · opción múltiple", title: "Cómo funciona la opción múltiple", sub: "once conjuntos de cinco",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in Spanish.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${es("¿Qué pregunta sería apropiada para…?")} (what would be a good question to ask the author) or which book or title would suit a report on the same topic.</p>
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
  land: { text: "El mundo atlántico: Europa, África y América. El español llegó a América con España a partir de 1492 y hoy se habla desde el Río Grande hasta la Tierra del Fuego.", facts: () => [["oficial en", `${M.COUNTRIES} países y Puerto Rico`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.es}).`, facts: () => [['places', r.has.join(', ').replace('Dominican Rep.', 'Dominican Republic').replace('Eq. Guinea', 'Equatorial Guinea')]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `El ${p.name.toLowerCase()} (${p.es}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: "Un artículo escrito para Atlas. La idea principal es la oración 2, no la oración 1; el resto son detalles que la muestran.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "la idea principal y sus detalles" : p.main > 0.5 && p.back < 0.5 ? "la idea principal" : "aún nada"]]; } },
  flyer: { text: "Un volante escrito para Atlas: material promocional. Su línea de propósito invita; las líneas pequeñas llevan los detalles que pide una pregunta.", facts: () => [['places', `${M.FLYER.pairs} pairs`], ['cost', "gratis (sin costo)"]] },
  chart: { text: `Una encuesta a ${M.SURVEY.n} familias (hipotética): qué hacen los domingos. Se permitía más de una respuesta, así que las barras suman más de 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "La fila que destaca el reportaje: las actividades del barrio, en las que participa menos de una familia de cada cuatro.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "La fuente de audio: una reportera y un vecino, escrita para Atlas, con voces en español mexicano.", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "Una oración como fichas. El sustantivo (azul) fija el género y el número; el artículo y el adjetivo concuerdan en ambos, el verbo en número. Tacos: género y luego número; el rojo es femenino o plural.", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "Ser y estar en presente. Ser: identidad, origen, características, hora, dónde ocurre un evento. Estar: ubicación, condiciones, resultados.", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.SER[k]} · ${M.ESTAR[k]}`]]; } },
  family: { text: "Una familia en tres generaciones: abuelos al fondo, luego sus hijos, luego los nietos.", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "La relación desde «yo» con un pariente, nombrada como la diría el hablante.", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.es, t.en]]; } },
  gsentence: { text: "Una opinión con gustar. Lo que gusta es el sujeto: el verbo concuerda con él (gusta, gustan), no con la persona a quien le gusta.", facts: s => { const p = M.gustarU(M.U(s, 'gustar')); return [['now', M.GUSTAR[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "Circunlocución: la oración continúa, con una descripción donde estaría la palabra.", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `La palabra que el hablante no tiene (“${M.GAP.missing}”). Pasarse al inglés pierde el punto; describirla lo conserva.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "El interlocutor (grabado) y tú. Oyes cada pregunta dos veces; respondes en 40 segundos.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Las cuatro preguntas, nunca vistas de antemano. Al menos una invita a una comparación cultural.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "La fuente de un conjunto: en la parte de lectura un texto (un artículo, un gráfico, un texto literario, un anuncio), en la parte auditiva una grabación.", facts: () => [["series en el examen", `${M.EXAM.sets}`]] },
  five: { text: "Cinco preguntas por conjunto, todas en español, en el orden de la fuente.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
