// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Escuchar") => say([['A', M.nb(t)]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Familias y comunidades", sub: "el mundo francófono y cómo funciona el curso",
    body: `
      <p class="lede">AP French es un curso de comunicación: entender el francés que lees y oyes, y hacerte entender, sobre vidas reales en lugares reales.</p>
      <p>El francés es lengua oficial en ${M.COUNTRIES} países, en cinco continentes. La figura los ilumina una región a la vez: ${M.REGIONS.map(r => fr(r.fr)).join(', ')}; ${M.OFF_MAP.join(', ')} son demasiado pequeños para dibujarlos. Luego, en azul, los lugares donde el francés forma parte de la vida diaria sin ser oficial: el Magreb (Marruecos, Argelia, Túnez), Malí, Burkina Faso y Níger (que declararon oficiales sus lenguas nacionales entre 2023 y 2025 y mantuvieron el francés como lengua de trabajo), y Luisiana. La Organización Internacional de la Francofonía contó ${M.SPEAKERS} millones de hablantes de francés en 2022.</p>
      <p>El College Board construye el curso sobre tres <b>modos de comunicación</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>Las seis unidades son temas, no capítulos de gramática: ${M.UNITS.join(', ')}. La gramática se enseña donde sirve a una tarea. Cada capítulo de aquí toma un tema, sus objetivos de aprendizaje, las lecturas y el audio de sus tipos de tarea, y la gramática que esas tareas necesitan.</p>
      <p>La Unidad 1 pregunta: ${fr("Quels sont quelques aspects importants des valeurs familiales et de la vie de famille dans les sociétés francophones ?")} (¿Cuáles son algunos aspectos importantes de los valores y la vida familiar en las sociedades francófonas?) y ${fr("Comment les familles et les communautés vivent-elles le monde d’aujourd’hui ?")}</p>`,
    cam: { target: [ST.map + 2.8, 0, -1], az: 0, el: 64, dist: 90 }, lit: 'r0', look: {}, scene: 'map',
    fig: "Dónde se habla francés",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Productos, prácticas, perspectivas", sub: "lo que la gente hace, lo que practica y por qué",
    body: `
      <p class="lede">Toda pregunta cultural del examen se reduce a tres palabras que define con exactitud el CED.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${fr(p.fr + 's')}): ${p.def}.</li>`).join('')}</ul>
      <p>La figura construye un ejemplo de Senegal: la ceremonia de nombre de un recién nacido, ${fr("le baptême")}, llamada ${fr('ngénte')} en wolof. El <b>producto</b> (azul) es ${M.PPP[0].eg}. La <b>práctica</b>: ${M.PPP[1].eg}; el niño que comparte nombre es el ${fr('homonyme')} de esa persona. Debajo de ambos está la <b>perspectiva</b> (rojo): ${M.PPP[2].eg}.</p>
      <p>La perspectiva se dibuja como el suelo sobre el que se apoyan las otras dos, porque así la usan las pautas de calificación. En la Presentación del proyecto, un puntaje máximo en comprensión cultural necesita ejemplos que muestren la relación entre las perspectivas culturales y los productos o las prácticas. Describir la papilla vale poco; explicar que el bebé recibe su nombre ante los vecinos porque un niño pertenece a la comunidad gana el punto.</p>
      <p>Ponte a prueba con cualquier ejemplo: nombra la cosa (producto), el hábito (práctica) y la creencia que los explica (perspectiva). Si solo puedes nombrar los dos primeros, has descrito, no explicado.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Una práctica apoyada en una perspectiva",
  },
  {
    kicker: '1.2 · the main idea', title: "Leer para hallar la idea principal", sub: "un artículo: ¿de qué trata y por qué se escribió?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${fr(M.ARTICLE.lines[M.ARTICLE.main])} (For them, living together is not a burden but a way of looking after one another.) Everything after it shows that care in action.</p>
      <p>Three habits for main-idea questions (${fr("Quelle est l’idée principale de l’article ?")}, ${fr("Quel est le but de l’article ?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end (${fr("« Ici, personne n’est seul »")}) restates the main idea in a speaker’s words.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${fr('informer')}, ${fr('persuader')}, ${fr('critiquer')}, ${fr('promouvoir')} (promote), ${fr('comparer')}, ${fr('décrire')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "La oración de la que trata el artículo",
  },
  {
    kicker: '1.3 · supporting details', title: "Detalles de apoyo", sub: "hallar el dato que pide la pregunta",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${fr("Selon l’article, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${fr("Qui aide les enfants à faire leurs devoirs ?")} The article says ${fr("va chercher les enfants à l’école et les aide")}; a choice might say ${fr("s’occupe des enfants après l’école")}. Both point to the grandmother.</li>
        <li>${fr("Comment paient-ils les dépenses de la maison ?")} ${fr("Elles sont partagées entre les deux couples")}: the two couples split them.</li>
        <li>${fr("Quand commence le déjeuner du dimanche ?")} ${fr("À quatorze heures")}: at 2 p.m. French schedules use the 24-hour clock, so ${fr("dix-neuf heures")} is 7 p.m.</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${fr("le quartier")} (neighborhood), ${fr("prendre soin de")} (to take care of), ${fr("faire les courses")} (to do the grocery shopping), ${fr("les commerçants")} (shopkeepers), ${fr("les dépenses")} (expenses).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Los detalles que la muestran",
  },
  {
    kicker: '1.4 · promotional material', title: "Material promocional", sub: "un volante: a quién se dirige y qué quiere",
    body: `
      <p class="lede">El material promocional es uno de los cuatro tipos de tarea de lectura: un anuncio, un volante, un folleto, una página web que vende o invita.</p>
      <p>Este volante de Bruselas fue escrito para Atlas (la casa comunitaria es hipotética):</p>
      ${passage(M.FLYER.lines)}
      <p>Su propósito (iluminado en rojo) está en la línea ${M.FLYER.purpose + 1}: invita a abuelos y nietos a cocinar juntos recetas familiares. Se dirige directamente al nieto con ${fr('tu')} (${fr("Ta grand-mère")}, ${fr("Viens")}), y su ejemplo es belga: ${fr("la carbonnade")}, carne de res cocida lentamente en cerveza.</p>
      <p>Los textos promocionales apiñan datos en líneas cortas, y las preguntas van tras ellos: cuándo (${fr("le samedi de 10 h à 12 h")}; el francés escribe las horas como ${fr("10 h")}), cuánto (${fr('gratuit')}), cómo inscribirse (${fr("à l’accueil ou par téléphone")}) y cuántos lugares (${M.FLYER.pairs} parejas). Lee la letra pequeña: ${fr("places limitées")} (cupos limitados) es el tipo de línea de la que una pregunta te pide inferir (inscríbete temprano).</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "Lo que quiere el volante",
  },
  {
    kicker: '1.5 · audio and chart', title: "Audio y gráfico", sub: "un reportaje de radio con una encuesta al lado",
    body: `
      <p class="lede">Audio y gráfico es un tipo de tarea de comprensión auditiva: lees un gráfico, luego oyes una fuente de audio sobre el mismo tema, y las preguntas piden sobre cada una y sobre ambas juntas.</p>
      <p>El gráfico (una encuesta hipotética a ${M.SURVEY.n} familias de la ciudad de Québec):</p>
      <table class="data"><tr><th lang="fr">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>Ahora el reportaje, con un reportero y un vecino (escrito para Atlas; voces de Québec):</p>
      ${say(M.REPORT, "Escucha el informe", 'report', M.REPORT_LANG)}
      <p>Fíjate en lo que hace el audio con el gráfico. Convierte ${M.SURVEY.rows[0][1]}% en palabras (${fr("près de deux familles sur trois")}, casi dos de cada tres) y destaca la barra baja (roja en la figura): ${fr("moins d’une famille sur quatre")} participa en las actividades del barrio (${M.SURVEY.rows[M.CHART_KEY][1]}%). Luego el vecino da la razón que el gráfico no puede dar: ${fr("la semaine, on travaille fort")}.</p>
      <p>El francés de Québec se nota en las palabras: ${fr("le souper")} es la comida de la noche (en Québec, como en Bélgica y Suiza, ${fr("déjeuner, dîner, souper")} son desayuno, almuerzo, cena), ${fr("travailler fort")} es trabajar duro, y ${fr('pis')} es la forma hablada de ${fr('puis')} (entonces). Las preguntas que combinan fuentes (${fr("Selon le tableau et l’audio, …")}) premian justamente esto: el número del gráfico, la explicación de la voz.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "La barra de la que habla el reportaje",
  },
  {
    kicker: '1.6 · agreement', title: "Concordancia", sub: "género y número, desde el sustantivo hacia afuera",
    body: `
      <p class="lede">In French the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="fr">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Articles</b>: ${fr("le, la, l’, les")}; ${fr("un, une, des")}. ${fr("Le")} and ${fr('la')} become ${fr('l’')} before a vowel: ${fr("l’oncle, l’amie")}.</li>
        <li><b>Adjectives</b> add ${fr('-e')} for the feminine and ${fr('-s')} for the plural, with patterns: ${fr("-eux → -euse")} (${fr("généreux, généreuse")}), ${fr("-if → -ive")} (${fr("sportif, sportive")}). An adjective already in ${fr('-x')} or ${fr('-s')} keeps its form in the masculine plural.</li>
        <li>A few adjectives have a third form before a vowel sound: ${M.BEAU.map(([a, b]) => `${fr(a)} (${b})`).join(', ')}. ${fr("Nouveau")} (${fr('nouvel')}) and ${fr('vieux')} (${fr('vieil')}) work the same way.</li>
        <li><b>Verbs</b> agree in number and person with the subject: ${fr('cuisine')}, ${fr('cuisinent')}. Listen to them, though: the two sound the same. Much French agreement is written, not heard, so check it on the essay even when your ear does not catch it.</li>
        <li>A mixed group takes the masculine plural: ${fr("les grands-parents")}, ${fr("mes cousins")} for cousins of both sexes.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "El sustantivo cambia; sus palabras lo siguen",
  },
  {
    kicker: '1.7 · être and avoir', title: "Être y avoir", sub: "ser y tener, y dónde el francés usa el otro",
    body: `
      <p class="lede">Los dos verbos más usados del francés, ambos irregulares, y ambos usados donde el inglés no los esperaría.</p>
      <p>El tablero conjuga los dos en presente, una persona a la vez:</p>
      <table class="data"><tr><th></th><th lang="fr">être</th><th lang="fr">avoir</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="fr">${p}</td><td lang="fr">${M.ETRE[i]}</td><td lang="fr">${M.AVOIR[i]}</td></tr>`).join('')}</table>
      <p>Donde el inglés dice <i>to be</i>, el francés a menudo dice <i>to have</i>:</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="fr">${u.fr}</td><td>${u.en}</td></tr>`).join('')}</table>
      <p>El error clásico es la edad: ${fr("J’ai seize ans")}, nunca ${fr("je suis seize")}. Otras para aprender como un bloque: ${fr("avoir chaud, avoir soif, avoir peur, avoir raison, avoir tort, avoir envie de")}. Con un oficio o una nacionalidad después de ${fr('être')}, el francés omite el artículo (${fr("Elle est avocate")}), pero después de ${fr('c’est')} lo conserva (${fr("C’est une avocate")}).</p>
      <p>${fr("On")} (la gente en general o, en conversación, nosotros) toma la tercera persona del singular: ${fr("on est")}, ${fr("on a")}. En el habla oirás ${fr('on')} mucho más a menudo que ${fr('nous')}.</p>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Être y avoir, persona por persona",
  },
  {
    kicker: '1.8 · family vocabulary', title: "Nombrar a una familia", sub: "parientes y los lazos más allá de la sangre",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${fr('moi')} (blue) to each relative in turn: ${M.WALK.map(k => fr(M.TREE.find(t => t.key === k).fr)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'moi').map(t => `<tr><td lang="fr">${t.fr}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>Three notes for using them:</p>
      <ul>
        <li>${fr('Beau-')} and ${fr('belle-')} name both the in-law and the step-relative: ${fr("mon beau-père")} is my husband’s or wife’s father, or my mother’s husband. Context decides; ${fr("la famille recomposée")} is a blended family.</li>
        <li>Possessives agree with the thing owned, not the owner: ${fr("sa mère")} is his mother or her mother. Before a vowel ${fr('ma')} becomes ${fr('mon')}: ${fr("mon amie, mon arrière-grand-mère")}.</li>
        <li>${fr("Le parrain")} and ${fr("la marraine")} are chosen at a baptism or another milestone, and in many families the bond lasts a lifetime. It is a practice that shows a perspective: family is made by commitment as well as by birth.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "De “moi” a cada pariente",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "Decir lo que te gusta y lo que piensas", sub: "aimer, adorer, détester, y el artículo que llevan",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first rule is about the article.</p>
      <p>To say what you eat, French uses the partitive (${fr("des, du, de la")}); to say what you like, it uses the definite article (${fr("le, la, les")}), because a taste is about the thing in general. In the figure the verb (blue) becomes one of liking, and the article (red) follows it: ${M.LIKE.map(g => `${fr(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>${fr("Aimer, adorer, détester, préférer")} all take ${fr("le, la, les")}: ${fr("Ma sœur déteste le poisson")}.</li>
        <li>In the negative, the definite article stays (${fr("Je n’aime pas le café")}) but ${fr("des, du, de la")} become ${fr('de')} (${fr("Je ne bois pas de café")}).</li>
        <li>An infinitive follows directly: ${fr("Mes grands-parents adorent danser")}.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(fr).join(', ')}. ${fr("Je pense que")} and ${fr("je trouve que")} take the indicative; on the speaking tasks, an opinion with a reason (${fr("parce que…")}) and an example is worth far more than the opinion alone.</p>
      ${one("Mes grands-parents adorent danser, mais moi, je préfère les fêtes tranquilles.", "Escucha: una opinión con un contraste")}`,
    cam: { target: [ST.opinion, 0.6, 0.4], az: 0, el: 42, dist: 28 }, lit: 'osentence', look: {}, scene: 'opinion',
    fig: "El artículo sigue al verbo de gustar",
  },
  {
    kicker: '1.10 · circumlocution', title: "Cuando no tienes la palabra", sub: "circunlocución y paráfrasis",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the French for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${fr(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>(There are names for it, and they differ by place: ${fr("une auberge espagnole")} in France, ${fr("un repas-partage")} in Québec. The description works everywhere.)</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. A French description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${fr("Enfin, je veux dire…")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "Una descripción donde estaba la palabra",
  },
  {
    kicker: '1.11 · pronunciation', title: "Pronunciación", sub: "letras mudas, liaison, vocales nasales",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In French the hard part is what you leave out.</p>
      <p>The figure raises, a word at a time, the piece each rule is about:</p>
      <table class="data">${M.SOUNDS.map(w => `<tr><td lang="fr">${w.parts.join('·')}</td><td>${w.rule}: ${w.why.replace(/^[^:]+: /, '')}</td><td>${one(w.word, "Escuchar")}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Silent finals.</b> Most final consonants are not said (${fr("petit, grand, les")}), but c, r, f, l usually are (${fr("avec, bonjour, neuf, avril")}). A final ${fr('-e')} without an accent is silent too, and it is what makes the consonant before it heard: ${fr('petit')} (pe-ti) but ${fr('petite')} (pe-tit).</li>
        <li><b>Liaison</b> links a silent final consonant to a following vowel inside a group: ${fr("les enfants")} (lé-zan-fan), ${fr("nous avons")}, ${fr("un ami")}. Never across ${fr('et')}: ${fr("mon frère et / elle")}.</li>
        <li><b>Nasal vowels</b>: ${M.NASALS.map(([a, b]) => `${fr(a)} como en ${fr(b)}`).join('; ')}. The n or m only marks the vowel; say it and you sound English.</li>
        <li><b>Stress</b> falls on the last syllable of each group of words, not on each word: ${fr("ma famille | habite à Dakar")}.</li>
      </ul>`,
    cam: { target: [ST.sound - 0.6, 0.5, 0.4], az: 0, el: 52, dist: 38 }, lit: 'w1', look: {}, scene: 'sound',
    fig: "La pieza de la que trata cada regla",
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
        <li>Plan for the comparison. Question 3 asks for one outright: ${fr("Dans ma communauté, par contre, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Answer in the register you are asked in: the interlocutor says ${fr('vous')}, so keep your answer polite too.</li>
        <li>Correct yourself out loud when you hear a slip (${fr("… pardon, je voulais dire …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Preguntas que cruzan el vacío",
  },
  {
    kicker: "Examen · opción múltiple", title: "Cómo funciona la opción múltiple", sub: "once conjuntos de cinco",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in French.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${fr("Quelle question serait appropriée pour…?")} (what would be a good question to ask the author) or which title would suit a report on the same topic.</p>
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
  land: { text: "El mundo atlántico: Europa, África y América. El francés se extendió desde Francia y Bélgica a través de imperios coloniales en Norteamérica, el Caribe, África y el océano Índico.", facts: () => [["oficial en", `${M.COUNTRIES} countries`], ["hablantes (OIF, 2022)", `${M.SPEAKERS} million`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.fr}).`, facts: () => [['countries', r.has.join(', ').replace('Central African Rep.', 'Central African Republic').replace('Dem. Rep. Congo', 'Democratic Republic of the Congo').replace('Eq. Guinea', 'Equatorial Guinea').replace('Congo,', 'Republic of the Congo,')]] }])),
  wide: { text: "El francés en la vida diaria sin estatus oficial: en el Magreb es lengua de la escuela, los negocios y los medios; Malí, Burkina Faso y Níger lo mantienen como lengua de trabajo; en Luisiana es una lengua patrimonial, enseñada en escuelas de inmersión en francés.", facts: () => [['places', "Marruecos, Argelia, Túnez, Malí, Burkina Faso, Níger, Luisiana"]] },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `El ${p.name.toLowerCase()} (${p.fr}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: "Un artículo escrito para Atlas. La idea principal es la oración 2, no la oración 1; el resto son detalles que la muestran.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "la idea principal y sus detalles" : p.main > 0.5 && p.back < 0.5 ? "la idea principal" : "aún nada"]]; } },
  flyer: { text: "Un volante escrito para Atlas: material promocional. Su línea de propósito invita; las líneas pequeñas llevan los detalles que pide una pregunta.", facts: () => [['places', `${M.FLYER.pairs} pairs`], ['cost', "gratuit (gratis)"]] },
  chart: { text: `Una encuesta a ${M.SURVEY.n} familias (hipotética): qué hacen los domingos. Se permitía más de una respuesta, así que las barras suman más de 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "La fila que destaca el reportaje: las actividades del barrio, en las que participa menos de una familia de cada cuatro.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "La fuente de audio: un reportero y un vecino, escrita para Atlas, con voces del francés de Québec.", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "Una oración como fichas. El sustantivo (azul) fija el género y el número; el artículo y el adjetivo concuerdan en ambos, el verbo en número. Tacos: género y luego número; el rojo es femenino o plural.", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "Être y avoir en presente. Avoir también expresa la edad, el hambre, la sed, el frío, la necesidad y el miedo: j’ai seize ans, j’ai faim.", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.ETRE[k]} · ${M.AVOIR[k]}`]]; } },
  family: { text: "Una familia en tres generaciones: abuelos al fondo, luego sus hijos, luego los nietos.", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "La relación desde “moi” hasta un pariente, nombrada como la diría el hablante.", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.fr, t.en]]; } },
  osentence: { text: "Una opinión con adorer. Un verbo de gustar habla de una cosa en general, así que el artículo es le, la o les, no des.", facts: s => { const p = M.likeU(M.U(s, 'opinion')); return [['now', M.LIKE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "Circunlocución: la oración continúa, con una descripción donde estaría la palabra.", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `La palabra que el hablante no tiene (“${M.GAP.missing}”). Pasarse al inglés pierde el punto; describirla lo conserva.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.SOUNDS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.rule}.`, facts: () => [["la pieza", w.parts[w.at]], ['rule', w.why]] }])),
  people: { text: "El interlocutor (grabado) y tú. Oyes cada pregunta dos veces; respondes en 40 segundos.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Las cuatro preguntas, nunca vistas de antemano. Al menos una invita a una comparación cultural.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "La fuente de un conjunto: en la parte de lectura un texto (un artículo, un gráfico, un texto literario, un anuncio), en la parte auditiva una grabación.", facts: () => [["series en el examen", `${M.EXAM.sets}`]] },
  five: { text: "Cinco preguntas por conjunto, todas en francés, en el orden de la fuente.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
