// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Escuchar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Familias y comunidades", sub: "el mundo de habla italiana y cómo funciona el curso",
    body: `
      <p class="lede">AP Italiano es un curso de comunicación: entender el italiano que lees y oyes, y hacerte entender, sobre vidas reales en lugares reales.</p>
      <p>El italiano es lengua oficial de ${M.OFFICIAL.length} estados: ${M.OFFICIAL.join(', ')}. En Suiza es una de las cuatro lenguas nacionales, y se habla en el Tesino y en los valles italianos de los Grisones. También es cooficial en Istria, en Eslovenia y Croacia, donde vive una comunidad italiana histórica. Y viajó: las familias que salieron de Italia entre la década de 1870 y la de 1970 lo llevaron a Argentina, Brasil, Estados Unidos, Canadá y Australia.</p>
      <p>La figura ilumina el mundo de habla italiana un área a la vez: ${M.AREAS.map(a => it(a.it)).join(', ')}, con ${M.MICRO.map(p => it(p.it)).join(' and ')} marcados en azul. La propia Italia tiene ${M.REGIONS_IT} regiones, y la diferencia entre ${it("il Nord")} y ${it("il Sud")} (comida, acento, trabajo, incluso el ritmo del día) es un tema al que vuelven las lecturas.</p>
      <p>El College Board construye el curso sobre tres <b>modos de comunicación</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>Las seis unidades son temas, no capítulos de gramática: ${M.UNITS.join(', ')}. La gramática se enseña donde sirve a una tarea. Cada capítulo de aquí toma un tema, sus objetivos de aprendizaje, las lecturas y el audio de sus tipos de tarea, y la gramática que esas tareas necesitan.</p>
      <p>La unidad 1 pregunta: ${it("Che cosa costituisce una famiglia nelle società di lingua italiana?")} (¿Qué hace una familia en las sociedades de habla italiana?) y ${it("Come vivono il mondo di oggi le famiglie e le comunità?")} (¿Cómo viven las familias y las comunidades el mundo de hoy?)</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 50 }, lit: 'r0', look: {}, scene: 'map',
    fig: "Dónde se habla italiano",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Productos, prácticas, perspectivas", sub: "lo que la gente hace, lo que practica y por qué",
    body: `
      <p class="lede">Toda pregunta cultural del examen se reduce a tres palabras que el CED define con exactitud.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${it(p.it)}): ${p.def}.</li>`).join('')}</ul>
      <p>La figura construye un ejemplo, ${it("il pranzo della domenica")}. El <b>producto</b> es la comida y sus platos (azul), en el orden que sigue una comida italiana:</p>
      <table class="data">${M.COURSES.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>La <b>práctica</b> es la reunión: hijos, nietos y a menudo tías y primos en la mesa de los abuelos, que se quedan mucho después del café. Bajo ambos está la <b>perspectiva</b> (rojo): ${M.PPP[2].eg}.</p>
      <p>La perspectiva se dibuja como el suelo sobre el que se apoyan las otras dos, porque así la usan las pautas de calificación. En la Presentación del proyecto, una puntuación máxima en comprensión cultural necesita ejemplos que expliquen cómo se relacionan los productos o las prácticas con las perspectivas. Nombrar las lasañas vale poco; explicar que el almuerzo dura toda la tarde porque el domingo pertenece a la familia gana el punto.</p>
      <p>Ponte a prueba con cualquier ejemplo: nombra la cosa (producto), el hábito (práctica) y la creencia que los explica (perspectiva).</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Una práctica apoyada en una perspectiva",
  },
  {
    kicker: '1.2 · the main idea', title: "Leer para hallar la idea principal", sub: "un artículo: ¿de qué trata y por qué se escribió?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${it(M.ARTICLE.lines[M.ARTICLE.main])} (Her parents stayed in Naples, but distance has not changed their bond: the family has simply found new ways to be together.) The sentences after it show those ways.</p>
      <p>Three habits for main-idea questions (${it("Qual è l’idea principale dell’articolo?")}, ${it("Qual è lo scopo dell’articolo?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the title (${it("Lontani ma vicini")}, far yet close) and Giulia’s last words restate the main idea.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${it('informare')} (inform), ${it('convincere')} (persuade), ${it('criticare')}, ${it('promuovere')} (promote), ${it('confrontare')} (compare), ${it('descrivere')}.</li>
      </ul>
      <p>A regional note: ${it("tornare giù")} (to go back down) is how Italians who moved north speak of going home to the South, and ${it('salire')} (to go up) of the trip north.</p>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "La oración de la que trata el artículo",
  },
  {
    kicker: '1.3 · supporting details', title: "Detalles de apoyo", sub: "hallar el dato que pide la pregunta",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${it("Secondo l’articolo, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${it("Come resta in contatto Giulia con sua madre?")} The article says ${it("in videochiamata")}, every evening after dinner.</li>
        <li>${it("Che cosa riceve Giulia ogni mese?")} A parcel (${it("un pacco")}) from her father with pasta from Gragnano, coffee and, in December, homemade ${it('struffoli')}, the honeyed Neapolitan Christmas sweets.</li>
        <li>${it("Dove passa l’estate la famiglia?")} Three weeks at the aunt’s seaside house in Sorrento.</li>
      </ul>
      <p>Expect the paraphrase. A choice that repeats the article’s exact words is often a trap aimed at a different detail: ${it("tre settimane")} appears in the article, but about the summer, not about how often Giulia calls.</p>
      <p>Words worth knowing from this article: ${it("il legame")} (bond), ${it('trasferirsi')} (to move, to relocate), ${it('spedire')} (to send by post), ${it("fatto in casa")} (homemade), ${it("il napoletano")} (Neapolitan, the language of Naples and Campania, which the grandchildren pick up from their grandparents).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Los detalles que la muestran",
  },
  {
    kicker: '1.4 · promotional material', title: "Material promocional", sub: "un volante: a quién se dirige y qué quiere",
    body: `
      <p class="lede">El material promocional es uno de los cuatro tipos de tarea de lectura: un anuncio, un volante, un folleto, una página web que vende o invita.</p>
      <p>Este volante fue escrito para Atlas (el evento es hipotético; San Salvario es un barrio real de Turín):</p>
      ${passage(M.FLYER.lines)}
      <p>Su propósito (en rojo) está en la línea ${M.FLYER.purpose + 1}: ${it(M.FLYER.lines[M.FLYER.purpose])} Invita a los vecinos a traer un plato familiar y comer juntos en una larga mesa en la calle. Los mandatos ${it('porta')} y ${it('siediti')} hablan al lector de ${it('tu')}, como suelen hacerlo los anuncios italianos.</p>
      <p>Los textos promocionales apiñan detalles en líneas cortas, y las preguntas van tras ellos: cuándo (${it("domenica, dalle 12:30 alle 17:00")}), cuánto cuesta (${it('gratuita')}, gratis), cómo participar (${it("prenotazione obbligatoria")}, con reserva obligatoria, hasta el 10 de septiembre), cuántos lugares (${M.FLYER.seats}) y qué pasa si llueve (${it("in caso di pioggia")}: el gimnasio de la escuela). Una pregunta puede pedir una inferencia: una fecha límite de reserva y un número fijo de lugares dicen ambos “reserva pronto”.</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "Lo que quiere el volante",
  },
  {
    kicker: '1.5 · audio and chart', title: "Audio y gráfico", sub: "un reportaje de radio con una encuesta al lado",
    body: `
      <p class="lede">Audio y gráfico es un tipo de tarea de comprensión auditiva: lees un gráfico, luego oyes una fuente de audio sobre el mismo tema, y las preguntas se refieren a cada uno y a ambos juntos.</p>
      <p>El gráfico (una encuesta hipotética a ${M.SURVEY.n} familias de Bari con hijos menores de tres años; se permitía más de una respuesta):</p>
      <table class="data"><tr><th lang="it">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>Ahora el reportaje, con una reportera y una madre (escrito para Atlas):</p>
      ${say(M.REPORT, "Escucha el informe", 'report')}
      <p>Fíjate en lo que hace el audio con el gráfico. Convierte ${M.SURVEY.rows[0][1]}% en palabras (${it("sei famiglie su dieci")}, seis familias de cada diez) y destaca la barra baja (roja en la figura): ${it("meno di una famiglia su tre")} usa una guardería (${M.SURVEY.rows[M.CHART_KEY][1]}%). Luego la madre da las razones que el gráfico no puede dar: ${it("pochi posti e costa troppo")}, y la confianza en ${it("la nonna")}.</p>
      <p>Vocabulario de gráficos que debes saber de memoria: ${it("la percentuale")}, ${it("la maggioranza")}, ${it("la metà")} (la mitad), ${it("un terzo")}, ${it('aumentare')} y ${it('diminuire')} (subir, bajar). Las preguntas que combinan fuentes (${it("Secondo il grafico e l’audio, …")}) quieren el número del gráfico y la explicación de la voz.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "La barra de la que habla el reportaje",
  },
  {
    kicker: '1.6 · agreement and articles', title: "Concordancia", sub: "género y número, desde el sustantivo hacia afuera",
    body: `
      <p class="lede">In Italian the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="it">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <p>The definite article also depends on the sound that follows it:</p>
      <table class="data"><tr><th>singular</th><th>plural</th><th>before</th><th>example</th></tr>${M.ARTICLES.map(a => `<tr><td lang="it">${a.s}</td><td lang="it">${a.p}</td><td>${a.before} (${a.g === 'f' ? 'feminine' : 'masculine'})</td><td lang="it">${a.eg.join(' → ')}</td></tr>`).join('')}</table>
      <ul>
        <li>Most nouns and adjectives end in ${it("-o / -i")} (masculine) or ${it("-a / -e")} (feminine); those in ${it('-e')} have one plural, ${it('-i')}, for both: ${it("il padre, i padri; la madre, le madri")}.</li>
        <li>A <i>c</i> or <i>g</i> keeps its hard sound before ${it('-he')} in the feminine plural: ${it("simpatiche, amiche")}; the masculine often softens: ${it("simpatici, amici")}.</li>
        <li>A mixed group takes the masculine plural: ${it("i nonni")} can mean grandfather and grandmother.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "El sustantivo cambia; sus palabras lo siguen",
  },
  {
    kicker: '1.7 · essere and avere', title: "Essere y avere", sub: "ser y tener, y dónde intercambian lugares",
    body: `
      <p class="lede">${it("Essere")} (ser) y ${it('avere')} (tener) son los dos verbos más usados del italiano, y ambos forman el pasado. El tablero los conjuga en presente, una persona a la vez:</p>
      <table class="data"><tr><th></th><th lang="it">essere</th><th lang="it">avere</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="it">${p}</td><td lang="it">${M.ESSERE[i]}</td><td lang="it">${M.AVERE[i]}</td></tr>`).join('')}</table>
      <p>Donde el inglés dice “to be”, el italiano a menudo dice “avere” (tener):</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="it">${u.it}</td><td>${u.en}</td></tr>`).join('')}</table>
      <ul>
        <li>Edad, hambre, sed, frío, calor, miedo, tener razón: ${it("avere … anni, fame, sete, freddo, caldo, paura, ragione")}.</li>
        <li>${it('È')} (es) lleva acento; ${it('e')} (y) no. ${it("Ho, hai, ha, hanno")} conservan una <i>h</i> muda para no confundirse con ${it('o')} (o), ${it('ai')} (a la), ${it('a')} (a) y ${it('anno')} (año).</li>
        <li>${it("Lei")} con L mayúscula es el “usted” formal, y lleva el mismo verbo que ${it('lui')} y ${it('lei')}: ${it("Lei è di Roma?")} (¿Es usted de Roma?, dicho a un adulto que no conoces).</li>
      </ul>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Essere y avere, persona por persona",
  },
  {
    kicker: '1.8 · family vocabulary', title: "Nombrar a una familia", sub: "los parientes, y cuándo el posesivo pierde su artículo",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs, and Italian attaches a rule to them.</p>
      <p>The figure walks a red line from ${it('io')} (blue) to each relative in turn, naming each as the speaker would: ${M.WALK.map(k => it(M.TREE.find(t => t.key === k).mine)).join(', ')}.</p>
      <p>Italian possessives normally take the article (${it("la mia casa")}, my house), but with a <b>singular, unmodified</b> family noun the article drops: ${it("mia madre, mio padre, mia sorella")}. It comes back in these cases:</p>
      <table class="data">${M.ARTICLE_BACK.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>More family words, with two traps:</p>
      <table class="data">${M.MORE.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>${it("I parenti")} are all your relatives, a classic false friend. And ${it("il nipote")} covers both grandson and nephew: context tells which.</p>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 32 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "De “io” a cada pariente",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "Decir lo que te gusta y lo que piensas", sub: "piacere y los verbos como él",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first verb for it works backward from English.</p>
      <p>${it("Mi piace la festa")} means <i>I like the party</i>, but word for word it says <i>the party is pleasing to me</i>. The party is the subject, so the verb agrees with it, not with you. In the figure the thing liked (blue) becomes plural, and the verb (red) follows: ${M.PIACERE.map(g => `${it(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>Who likes it goes in the pronoun: ${M.PRONOUNS.map(([a, b]) => `${it(a)} (${b})`).join(', ')}. With a name, use ${it('a')}: ${it("A mia nonna piace ballare")}.</li>
        <li>An infinitive counts as singular: ${it("Ci piace cucinare insieme")}.</li>
        <li>In the past ${it('piacere')} takes ${it('essere')} and agrees: ${it("Mi è piaciuta la festa; mi sono piaciuti i dolci")}.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(it).join(', ')}. On the speaking tasks, an opinion with a reason (${it('perché…')}) and an example is worth far more than the opinion alone.</p>
      ${one("Ai miei nonni piacciono le feste grandi, ma a me piacciono di più le cene tranquille.", "Escucha: una opinión con un contraste")}`,
    cam: { target: [ST.piacere, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'psentence', look: {}, scene: 'piacere',
    fig: "El verbo sigue a lo que gusta",
  },
  {
    kicker: '1.10 · circumlocution', title: "Cuando no tienes la palabra", sub: "circunlocución y paráfrasis",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the Italian for <i>${M.GAP.missing}</i> (${it("il passeggino")}); a gap opens (red), and a description fills it (blue): ${it(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. The presentation’s language-control row describes the strongest responses as ones that keep the meaning clear when they hit a gap, and the weakest as ones that fall back on English. An Italian description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${it("Cioè, …")} or ${it("Volevo dire …")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "Una descripción donde estaba la palabra",
  },
  {
    kicker: '1.11 · pronunciation', title: "Acento y consonantes dobles", sub: "dónde cae la voz y cuánto se sostiene",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. Two habits do most of the work in Italian: the right stressed syllable and the double consonants.</p>
      <p>Italian has five written vowels, ${M.VOWELS.map(it).join(', ')}, each clear and steady, never gliding as English vowels do. Most words are stressed on the next-to-last syllable, and the spelling only marks stress when it falls on the <b>final</b> vowel (${it("città, perché, papà, caffè")}). The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="it">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "Escuchar")}</td></tr>`).join('')}</table>
      <p>A double consonant is held longer, and it changes the word:</p>
      <table class="data">${M.DOUBLES.map(([a, b, x, y]) => `<tr><td lang="it">${a}</td><td>${x}</td><td lang="it">${b}</td><td>${y}</td><td>${one(`${a}, ${b}`, "Escuchar")}</td></tr>`).join('')}</table>
      <p>A regional note: accents vary across Italy and Ticino (a northern <i>s</i> between vowels is voiced, a Tuscan <i>c</i> between vowels may soften to an <i>h</i>), and the exam’s voices come from many places. Comprehensible, not “perfect”, is the standard. On the essay, a missing accent on ${it('è')} or ${it('perché')} is a spelling error.</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w3', look: {}, scene: 'stress',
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
        <li>Plan for the comparison. Question 3 asks for one outright: ${it("Nella mia comunità, invece, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${it("… scusa, volevo dire …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Preguntas que cruzan el vacío",
  },
  {
    kicker: "Examen · opción múltiple", title: "Cómo funciona la opción múltiple", sub: "once conjuntos de cinco",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in Italian.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${it("Quale domanda sarebbe appropriato fare a…?")} (what would be a good question to ask the speaker) or which title would suit a report on the same topic.</p>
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
  land: { text: "Italia y sus vecinos como relieve de papel. El italiano es oficial en Italia, San Marino, la Ciudad del Vaticano y Suiza, y cooficial en Istria.", facts: () => [["oficial en", M.OFFICIAL.join(', ')], ["regiones de Italia", `${M.REGIONS_IT} (${M.SPECIAL} con estatuto especial)`]] },
  ...Object.fromEntries(M.AREAS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.it}): ${r.note}.`, facts: () => [['lit', r.it]] }])),
  micro: { text: "San Marino y la Ciudad del Vaticano: dos estados de habla italiana, cada uno rodeado por completo por Italia y demasiado pequeño para mostrarse como baldosa.", facts: () => M.MICRO.map(p => [p.name, p.note]) },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `El ${p.name.toLowerCase()} (${p.it}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: "Un artículo escrito para Atlas. La idea principal es la oración 2, no la 1; las oraciones que siguen son detalles que la muestran.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "la idea principal y sus detalles" : p.main > 0.5 && p.back < 0.5 ? "la idea principal" : "aún nada"]]; } },
  flyer: { text: "Un volante escrito para Atlas: material promocional. Su línea de propósito invita; las líneas pequeñas llevan los detalles que pide una pregunta.", facts: () => [['places', `${M.FLYER.seats}`], ['cost', "gratuita (free)"]] },
  chart: { text: `Una encuesta a ${M.SURVEY.n} familias (hipotética): quién cuida a los niños pequeños mientras los padres trabajan. Se permitía más de una respuesta, así que las barras suman más de 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "La fila que destaca el reportaje: la guardería (asilo nido), que usa menos de una familia de cada tres.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "La fuente de audio: una reportera y una madre, escrita para Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "Una oración como fichas. El sustantivo (azul) fija el género y el número; el artículo y el adjetivo concuerdan en ambos, el verbo en número. Tacos: género y luego número; el rojo es femenino o plural.", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "Essere y avere en presente. Avere también expresa la edad, el hambre, la sed, el frío, el calor y tener razón, donde el inglés dice “to be”.", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.ESSERE[k]} · ${M.AVERE[k]}`]]; } },
  family: { text: "Una familia en tres generaciones: abuelos al fondo, luego sus hijos, luego los nietos.", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "La relación de “io” con un pariente, con el posesivo y sin artículo: un sustantivo de familia en singular.", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.mine, t.en]]; } },
  psentence: { text: "Una opinión con piacere. Lo que gusta es el sujeto: el verbo concuerda con él (piace, piacciono), no con la persona a quien le gusta.", facts: s => { const p = M.piacereU(M.U(s, 'piacere')); return [['now', M.PIACERE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "Circunlocución: la oración continúa, con una descripción donde estaría la palabra.", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `La palabra que el hablante no tiene (“${M.GAP.missing}”). Pasarse al inglés pierde el punto; describirla lo conserva.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "El interlocutor (grabado) y tú. Oyes cada pregunta dos veces; respondes en 40 segundos.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Las cuatro preguntas, nunca vistas de antemano. Al menos una invita a una comparación cultural.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "La fuente de un conjunto: en la parte de lectura un texto (un artículo, un gráfico, un texto literario, un anuncio), en la parte auditiva una grabación.", facts: () => [["series en el examen", `${M.EXAM.sets}`]] },
  five: { text: "Cinco preguntas por conjunto, todas en italiano, en el orden de la fuente.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
