// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. Both required works are public domain and quoted from es.wikisource (URLs
// beside them); El conde Lucanor in its medieval spelling as the manuscript edition prints it.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const prose = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;

// https://es.wikisource.org/wiki/Romance_de_la_p%C3%A9rdida_de_Alhama (the version with the Abencerrajes)
export const ALHAMA = [
  "Paseábase el rey moro", "por la ciudad de Granada,", "desde la puerta de Elvira", "hasta la de Vivarambla", "—¡Ay de mi Alhama!", '',
  "Cartas le fueron venidas", "que Alhama era ganada.", "Las cartas echó en el fuego,", "y al mensajero matara.", "—¡Ay de mi Alhama!", '',
  "Descabalga de una mula", "y en un caballo cabalga,", "por el Zacatín arriba", "subido se había al Alhambra.", "—¡Ay de mi Alhama!", '',
  "Como en el Alhambra estuvo,", "al mismo punto mandaba", "que se toquen sus trompetas,", "sus añafiles de plata.", "—¡Ay de mi Alhama!", '',
  "Y que las cajas de guerra", "apriesa toquen el arma,", "porque lo oigan sus moros,", "los de la Vega y Granada.", "—¡Ay de mi Alhama!", '',
  "Los moros, que el son oyeron,", "que al sangriento Marte llama,", "uno a uno y dos a dos", "juntado se ha gran batalla.", "—¡Ay de mi Alhama!", '',
  "Allí habló un moro viejo,", "de esta manera hablara:", "—¿Para qué nos llamas, rey?", "¿Para qué es esta llamada?", "—¡Ay de mi Alhama!", '',
  "—Habéis de saber, amigos,", "una nueva desdichada:", "que cristianos de braveza", "ya nos han ganado Alhama.", "—¡Ay de mi Alhama!", '',
  "Allí habló un alfaquí,", "de barba crecida y cana:", "—Bien se te emplea, buen rey,", "buen rey, bien se te empleara.", "—¡Ay de mi Alhama!", '',
  "—Mataste los Bencerrajes,", "que eran la flor de Granada;", "cogiste los tornadizos", "de Córdoba la nombrada.", "—¡Ay de mi Alhama!", '',
  "Por eso mereces, rey,", "una pena muy doblada:", "que te pierdas tú y el reino,", "y aquí se pierda Granada.", "—¡Ay de mi Alhama!",
];
const SRC_ALHAMA = "Anónimo, “Romance de la pérdida de Alhama” (romance fronterizo, siglo XV)";
const SRC_LUCANOR = `Don Juan Manuel, <i>El conde Lucanor</i> (${M.LUCANOR.done}), Exemplo XXXV`;
const W = M.EXAM;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "La época medieval", sub: "marcos, fábulas y romances fronterizos",
    body: `
      <p class="lede">Durante casi ocho siglos, de ${M.YEARS.from} a ${M.YEARS.to}, la península ibérica fue compartida, y disputada, por cristianos, musulmanes y judíos. Su primera literatura en español creció en esa frontera.</p>
      <p>La figura corre el reloj desde ${M.YEARS.from}, cuando los ejércitos musulmanes cruzaron desde el norte de África, hasta ${M.YEARS.to}. La tierra azul es <i>al-Ándalus</i>, la Iberia musulmana; la roja son los reinos cristianos del norte (Asturias, luego León, Castilla, Navarra, Aragón y Portugal) mientras avanzan hacia el sur. Toledo cae en manos de Castilla en 1085, Córdoba en 1236, Sevilla en 1248. Después solo queda el reino nazarí de Granada, hasta que se rinde el 2 de enero de ${M.YEARS.to}. (La frontera se dibuja como una franja de latitud: una imagen del movimiento, no una frontera real.)</p>
      <p>Las dos obras de esta unidad vienen de esa frontera. Don Juan Manuel, sobrino del rey Alfonso X, terminó <i>El conde Lucanor</i> en ${M.LUCANOR.done}; su Exemplo XXXV transcurre entre <i>moros</i>. El anónimo “Romance de la pérdida de Alhama” llora una ciudad musulmana perdida ante Castilla en ${M.ALHAMA.taken}, diez años antes que la propia Granada.</p>
      <p>Pocas personas sabían leer. Las historias viajaban de viva voz: los <i>juglares</i> cantaban y recitaban noticias, epopeyas y romances de pueblo en pueblo, e incluso los libros escritos se hacían para leerse en voz alta. Por eso la repetición, los estribillos y un ritmo sencillo y fuerte importan tanto en esta unidad: son ayudas de memoria para los oyentes.</p>
      <p>El CED asigna a esta unidad unas ${M.CLASS_PERIODS[0]}–${M.CLASS_PERIODS[1]} sesiones de clase. Para cada obra obligatoria debes poder hacer cinco cosas: explicar sus temas, identificar sus términos literarios y su efecto, definir su género, decir cómo refleja su época y comentar los contextos que la formaron. En el examen, las ${W.mcq} preguntas de opción múltiple (${W.listen} de comprensión auditiva, ${W.read} de lectura) y las ${W.frq} preguntas de respuesta libre piden alguna combinación de esas cinco cosas.</p>`,
    cam: { target: [ST.iberia, 0, 1.5], az: 0, el: 56, dist: 44 }, lit: 'andalus', look: {}, scene: 'iberia',
    fig: "Iberia, 711–1492",
  },
  {
    kicker: "2.C", title: "El conde Lucanor y su marco", sub: "un conde, su consejero y cincuenta y un cuentos",
    body: `
      <p class="lede">Todos los cuentos de <i>El conde Lucanor</i> están dentro del mismo marco: el joven conde Lucanor le lleva un problema a su consejero Patronio, y Patronio responde con un cuento.</p>
      <p>El género es el <i>exemplo</i> (en español moderno <i>ejemplo</i>, del latín <i>exemplum</i>): un cuento corto que se cuenta para enseñar una lección. La primera parte del libro reúne ${M.LUCANOR.exemplos}. Cada uno sigue los mismos cinco pasos, que la figura recorre en orden: el conde pregunta; Patronio cuenta un cuento; lo aplica al caso del conde; Don Juan, “porque lo tovo por buen enxiemplo”, lo hace escribir en el libro; y añade dos versos que resumen la moraleja (<i>la moraleja</i>).</p>
      ${''}${prose([
        "Otra vez fablava el conde Lucanor con Patronio, et díxole:",
        "—Patronio, un mío criado me dixo quel’ traían cassamiento con una muger muy rica et aun, que es más onrada que él, et que es el casamiento muy bueno para él, sinon por un enbargo que ý ha, et el enbargo es éste: díxome quel’ dixeran que aquella muger que era la más fuerte et más brava cosa del mundo."],
        SRC_LUCANOR)}
      <p>Un cuento dentro de un cuento es un <i>metacuento</i> (un cuento marco, o cuento dentro de un cuento). El marco cambia cómo leemos el cuento interior. El Exemplo XXXV no se cuenta por sí mismo: es el consejo de un hombre poderoso a otro sobre el matrimonio de un criado, y termina ampliando la lección a “todos los omnes que ovierdes a fazer” (todas las personas con quienes tengas trato).</p>
      <p>Fíjate en la ortografía medieval: <i>fablava</i> por <i>hablaba</i>, <i>et</i> por <i>y</i>, <i>muger</i> por <i>mujer</i>, <i>dixo</i> por <i>dijo</i>. La mayoría de las ediciones escolares la modernizan, así que el examen puede imprimir “un mozo que casó con una mujer muy fuerte y muy brava”. De todos modos, el marco, el diálogo y los versos finales identifican la obra.</p>
      ${essay("Don Juan Manuel presenta cada exemplo como consejo a un noble, de modo que el cuento es siempre una herramienta para gobernar: cómo leer a las personas y cómo actuar sobre ellas.")}`,
    cam: { target: [ST.frame, 1.4, 0], az: -8, el: 24, dist: 46 }, lit: 'exemplo', look: {}, scene: 'frame',
    fig: "El marco y el cuento que hay dentro",
  },
  {
    kicker: "1.A", title: "Exemplo XXXV: la noche de bodas", sub: "un perro, un gato, un caballo y una esposa que obedece",
    body: `
      <p class="lede">A good but poor young man asks to marry the richest girl in town, whom no one will marry because she is “the strongest and fiercest thing in the world”. Her own father warns that the marriage will kill him.</p>
      <p>The families leave the couple alone for the wedding supper, as the <i>moros</i> do. Before she can say a word, he orders the dog to bring water for his hands. When it does not, he kills it. He does the same to the cat, “et fizo dél más de çient pedaços”. Then he orders his horse, his only horse, and kills it too. Only then does he turn to his wife:</p>
      ${prose([
        "Et assentósse et cató a cada parte, teniendo la espada sangrienta en el regaço; et desque cató a una parte et a otra et non vio cosa viva, bolvió los ojos contra su muger muy bravamente et díxol’ con grand saña, teniendo la espada en la mano:",
        "—Levantadvos et datme agua a las manos.",
        "La muger, que non esperava otra cosa sinon que la despedaçaría toda, levantóse muy apriessa et diol’ agua a las manos."],
        SRC_LUCANOR)}
      <p>The structure is a <i>gradación</i> (climax): three orders, three refusals, three killings, each worse than the last. The horse matters most, because it is the one thing he cannot afford to lose; killing it proves that he means it. The violence is told with <i>hipérbole</i> (hyperbole): a hundred pieces of cat, blood over the table and the cloth and the fire. The figure stacks the orders as steps. The fourth, the wife’s, is a different colour: it is the one the first three were staged for.</p>
      <p>At dawn the relatives creep to the door expecting to find him dead, and the bride hushes them in terror: “¡Callad, sinon todos, también vós como yo, todos somos muertos!” From then on, the narrator says, she was “muy bien mandada” and they lived very well.</p>
      <p>Multiple-choice questions on comprehension check that you can follow a medieval plot: who gives which order, why the horse matters, what the relatives expect at dawn.</p>`,
    cam: { target: [ST.table + 1.4, 1.2, 0], az: -12, el: 30, dist: 42 }, lit: 'animales', look: {}, scene: 'table',
    fig: "Tres órdenes antes de la cuarta",
  },
  {
    kicker: "1.B", title: "Poder, matrimonio y un escenario moro", sub: "lo que enseña el exemplo y cómo leerlo hoy",
    body: `
      <p class="lede">La moraleja no es tanto “los hombres deben mandar en sus mujeres” como “muestra quién eres desde el principio”. El cuento lo prueba con un segundo marido que intenta el mismo truco demasiado tarde.</p>
      <p>Unos días después el suegro copia a su yerno y mata a un gallo. A su esposa no le impresiona:</p>
      ${prose(["—A la fe, don fulán, tarde vos acordastes, ca ya non vos valdría nada si matássedes çient cavallos: que ante lo oviérades a començar, ca ya bien nos conosçemos."], SRC_LUCANOR)}
      <p>La figura pone los dos matrimonios en dos balanzas. La del joven se inclina a su favor la primera noche. La del suegro no se mueve, porque el momento ya pasó. Los versos de Don Juan enuncian la lección:</p>
      ${poem(["Si al comienço non muestras qui eres,", "nunca podrás después cuando quisieres."], SRC_LUCANOR)}
      <p>El CED incluye esta obra en <b>las relaciones de poder</b>, <b>el machismo</b> y <b>las sociedades en contacto</b>. Poder: la lección trata de la autoridad, y Patronio la extiende a cómo debe tratar el conde a todos con quienes tiene trato. <i>Machismo</i>: el “problema” es una mujer fuerte y brava, y el final feliz es su terror y su obediencia. Un lector moderno puede nombrarlo directamente y aun así explicar qué valora el texto. Sociedades en contacto: un noble cristiano sitúa un cuento de buena conducta entre musulmanes, “un omne bueno que era moro”, y trata sus costumbres (la cena de bodas) con respeto. El libro se nutre de colecciones de cuentos árabes y orientales además de las latinas.</p>
      <p>Sus géneros parientes son la <i>fábula</i> y el exemplum. La comparación del CED es la fábula de Esopo “La tortuga y la liebre”: ambas son narraciones cortas con una moraleja declarada, pero los actores de Esopo son animales, mientras que aquí los animales son solo víctimas y los actores son personas. <i>La fierecilla domada</i>, de Shakespeare, cuenta una historia parecida siglos después.</p>
      ${essay("El gallo, matado “tarde”, convierte un cuento sobre violencia en una lección sobre el momento oportuno: la autoridad, para Don Juan Manuel, se fija en el primer encuentro.")}`,
    cam: { target: [ST.power, 1.6, 0], az: -6, el: 18, dist: 46 }, lit: 'yerno', look: {}, scene: 'power',
    fig: "Demasiado tarde: la segunda balanza",
  },
  {
    kicker: "2.C", title: "El romancero", sub: "ocho sílabas, una asonancia, un estribillo",
    body: `
      <p class="lede">A <i>romance</i> (ballad) is a narrative poem of eight-syllable lines with one assonant rhyme in every even line. The <i>romances viejos</i> were sung in the fourteenth and fifteenth centuries and printed in the sixteenth.</p>
      <p><b>Counting syllables.</b> A Spanish verse counts to its last stressed syllable and adds one. Two vowels that meet across a word boundary merge into one syllable (<i>sinalefa</i>): “se el”, “de El”, “mi Al”. So “Paseábase el rey moro” is Pa-se-á-ba-<b>se el</b>-rey-<b>mo</b>-ro: the last stress falls on the seventh syllable, <i>mo</i>, and the line has eight. That is the <i>verso octosílabo</i>. (A line ending on a stressed syllable, <i>aguda</i>, counts one more; one ending in an <i>esdrújula</i>, one fewer.) The figure counts the opening lines block by block.</p>
      <p><b>Rhyme.</b> <i>Rima asonante en los versos pares</i>: only the vowels from the last stress on rhyme, and only in even lines. Gra<b>na</b>da, Viva<b>ram</b>bla, ga<b>na</b>da, ma<b>ta</b>ra, ca<b>bal</b>ga: every one is á-a, all the way through. Odd lines don’t rhyme at all (<i>versos sueltos</i>).</p>
      <p><b>Refrain.</b> An <i>estribillo</i> is a line that comes back. “¡Ay de mi Alhama!” returns after every four lines, ${M.ALHAMA.refrains} times in all, and it keeps the same á-a.</p>
      <p><b>Beginning in the middle.</b> Romances start <i>in medias res</i> and leave out what a listener can supply: we meet the king already pacing his city, with no account of the war.</p>
      <p>All of this is how an oral poem is built to be remembered and performed. When the CED asks you to “relate a text to its genre”, these are the features to name, and then to connect to meaning: the refrain turns a news report into a lament.</p>`,
    cam: { target: [ST.octo - 4.6, 0.8, 0], az: -4, el: 46, dist: 34 }, lit: 'rima', look: {}, scene: 'octo',
    fig: "Ocho sílabas, á-a",
  },
  {
    kicker: "1.D", title: "Romance de la pérdida de Alhama", sub: "la pérdida contada desde el lado de los que pierden",
    body: `
      <p class="lede">In February ${M.ALHAMA.taken} Castilian troops took Alhama, a fortified town about ${M.ALHAMA.km} km south-west of Granada. The ballad imagines the news reaching the king of Granada, Muley Hacén. It is a <i>romance fronterizo</i> (a frontier ballad).</p>
      <p>${listen(ALHAMA.slice(0, 11).filter(Boolean).map(l => ['A', l]), { lang: 'es-ES', label: "Escucha el romance", kind: 'reading', plays: 2 })}</p>
      ${''}${poem(ALHAMA, SRC_ALHAMA)}
      <p>Read for the <b>perspective</b>. A Christian audience sang this song about a Christian victory, yet the voice is wholly on the Moorish side: the ballad follows the king from the gate of Elvira to the Alhambra, gives the old Moor and the <i>alfaquí</i> (a scholar of Islamic law) their own words, and repeats the king’s grief, “¡Ay de mi Alhama!”, eleven times. The enemy is “cristianos de braveza”. The loss is shown as a human tragedy, not a triumph.</p>
      <p>Read for the <b>turn</b>. The king acts, but not wisely: he burns the letters and kills the messenger, as if the news could be destroyed with its bearer. The call to arms gathers his people, and then the alfaquí turns the poem: “Bien se te emplea, buen rey” (it serves you right). He blames the king’s own crimes, the killing of the Abencerrajes, “la flor de Granada”, and foretells the end: “que te pierdas tú y el reino, / y aquí se pierda Granada.” Written knowing that Granada fell in ${M.ALHAMA.fell}, the prophecy is <i>dramatic irony</i>.</p>
      <p>The CED’s terms for this poem are <i>in medias res</i>, <i>verso octosílabo</i>, <i>estribillo</i> and <i>rima asonante en los versos pares</i>; its themes, <b>las sociedades en contacto</b>, <b>las relaciones de poder</b> and <b>el imperialismo</b>.</p>
      ${essay("El estribillo se vuelve más pesado a medida que avanza el poema: primero el grito del rey ante la noticia, al final un eco del veredicto del alfaquí de que todo el reino seguirá a Alhama.")}`,
    cam: { target: [ST.alhama + 0.4, 1.4, 0.4], az: -14, el: 34, dist: 54 }, lit: 'rey', look: {}, scene: 'alhama',
    fig: "La cabalgata del rey y el veredicto",
  },
  {
    kicker: "4.B", title: "La misma pérdida en pintura, y la forma cinco siglos después", sub: "Pradilla, 1882; Lorca, 1928",
    body: `
      <p class="lede">The second short-answer question on the exam pairs an excerpt with a work of art. The CED suggests two companions for this romance: a painting of the same history, and a twentieth-century ballad in the same form.</p>
      <p><b>The painting.</b> ${M.PRADILLA.artist}’s <i>${M.PRADILLA.title}</i> (${M.PRADILLA.year}, oil on canvas, ${M.PRADILLA.where}) shows the end that the alfaquí predicts. Boabdil, the last Nasrid king, rides out from Granada with a small escort to surrender the city to Isabel and Fernando, who wait on horseback with their court and soldiers; the towers of the city stand behind. Painted in the nineteenth century as national history, it is a scene of Christian triumph, yet it gives the defeated king a central place, as the romance gives the losing side its voice.</p>
      <p>To compare a text and an artwork: name the shared theme (the loss of Granada; <b>las relaciones de poder</b>; <b>el imperialismo</b>); show how each work presents it (the romance through a voice, a refrain and a prophecy; the painting through composition, the two groups facing each other across the ground); then connect the theme to the text’s genre or period (an oral frontier ballad of the fifteenth century).</p>
      <p><b>The form, renewed.</b> Federico García Lorca’s <i>${M.LORCA.book}</i> (${M.LORCA.year}) uses the same octosílabos and even-line assonance (here ó-o) for modern ballads of Andalusian gypsies:</p>
      ${''}${poem(["Antonio Torres Heredia,", "hijo y nieto de Camborios,", "con una vara de mimbre", "va a Sevilla a ver los toros."], `Federico García Lorca, “Prendimiento de Antoñito el Camborio en el camino de Sevilla”, <i>${M.LORCA.book}</i> (${M.LORCA.year})`)}
      <p>Count it: An-to-nio-To-rres-He-<b>re</b>-dia, eight; Cam-<b>bo</b>-rios and <b>to</b>-ros rhyme ó-o in the even lines. Lorca keeps the old form’s <i>in medias res</i> opening and its spare narration, and adds a poetic voice of startling images (“Moreno de verde luna”). Chapter 6 reads the whole poem.</p>`,
    cam: { target: [ST.compare + 0.6, 2.2, 0], az: -4, el: 12, dist: 52 }, lit: 'pradilla', look: {}, scene: 'compare',
    fig: "Texto, arte y la forma renovada",
  },
  {
    kicker: "5.B", title: "La respuesta corta: explicación de texto", sub: "autor y periodo, el tema, la obra completa",
    body: `
      <p class="lede">La pregunta 1 de respuesta libre imprime un fragmento de una obra obligatoria sin título ni autor, nombra un tema del curso y te da unos ${W.q1Min} minutos para un párrafo en español. Se puntúa sobre ${W.q1Pts} puntos: contenido 1–3 y lengua 1–3.</p>
      <p>La pregunta tiene una forma fija: <i>Lee el fragmento. Luego, en un párrafo, identifica el autor y el período de la obra a la que pertenece el fragmento. Luego explica el desarrollo del tema de … en el fragmento en relación con la obra completa.</i></p>
      ${prose(["Et daquel día adelante, fue aquella su muger muy bien mandada et ovieron muy buena bida.", "Et dende a pocos días, su suegro quiso fazer assí como fiziera su yerno, et por aquella manera mató un gallo, et díxole su muger: —A la fe, don fulán, tarde vos acordastes, ca ya non vos valdría nada si matássedes çient cavallos: que ante lo oviérades a començar, ca ya bien nos conosçemos."], SRC_LUCANOR)}
      <p>Digamos que el tema es <b>las relaciones de poder</b>. La figura toma tres pruebas del fragmento, una para cada paso:</p>
      <p><b>1. Autor y periodo.</b> La ortografía (<i>muger</i>, <i>fazer</i>, <i>et</i>), el marido que mata animales para ser obedecido y la expresión “dende a pocos días” señalan el exemplo del joven y la mujer brava: Don Juan Manuel, <i>El conde Lucanor</i>, la Edad Media (siglo XIV). Un 3 en contenido exige acertar el periodo; el autor puede faltar.</p>
      <p><b>2. El tema en el fragmento.</b> El poder en el hogar se gana de una vez por todas: la esposa es “muy bien mandada” desde ese día; el gallo del suegro fracasa porque “ya bien nos conosçemos”.</p>
      <p><b>3. La obra completa.</b> Conéctalo hacia fuera: el marco convierte el cuento en un consejo para el conde sobre cómo tratar a todos, y los versos finales lo enuncian.</p>
      ${essay("Este fragmento pertenece a <i>El conde Lucanor</i> de Don Juan Manuel, obra de la Edad Media (siglo XIV). En él se desarrolla el tema de las relaciones de poder: el mancebo ya ha impuesto su autoridad la noche de bodas, y por eso su mujer queda “muy bien mandada”. En cambio, cuando el suegro mata un gallo, su esposa se burla de él porque “ya bien nos conosçemos”: el poder no se gana tarde. En la obra completa, Patronio usa este exemplo para aconsejar al conde que muestre desde el principio quién es, como dicen los versos finales: “Si al comienço non muestras qui eres, / nunca podrás después cuando quisieres.”")}
      <p>La lengua cuenta tanto como el contenido: vocabulario variado para el análisis literario (<i>se desarrolla</i>, <i>en cambio</i>, <i>la moraleja</i>), tiempos verbales y acentos correctos.</p>`,
    cam: { target: [ST.explain - 1.5, 2, 0], az: -4, el: 14, dist: 64 }, lit: 'pasos', look: {}, scene: 'explain',
    fig: "De la evidencia al párrafo",
  },
];

const yearNow = s => Math.round(M.yearAt(M.U(s, 'iberia')));
export const PLATES = {
  iberia: { text: "La península ibérica como relieve de papel: España y Portugal.", facts: s => [['year', `${yearNow(s)}`]] },
  kingdoms: { text: "Los reinos cristianos del norte, que crecen hacia el sur a lo largo de ocho siglos (la Reconquista).", facts: () => [["Toledo", '1085'], ["Sevilla", '1248'], ["Granada", '1492']] },
  andalus: { text: "Al-Ándalus, la Iberia musulmana: casi toda la península en el siglo VIII; después de 1248, solo el reino de Granada. La frontera se dibuja como una franja de latitud: una imagen, no una frontera real.", facts: s => [['year', `${yearNow(s)}`], ['ends', `2 de enero de ${M.YEARS.to}`]] },
  cities: { text: "Ciudades donde cristianos, musulmanes y judíos vivían lado a lado, y que cambiaron de manos.", facts: () => [["Córdoba", "la capital del califato"], ["Granada", "el último reino musulmán"]] },
  time: { text: `La línea de tiempo, ${M.YEARS.from}–${M.YEARS.to}; marcas rojas: El conde Lucanor (${M.LUCANOR.done}) y la caída de Alhama (${M.ALHAMA.taken}).`, facts: () => M.EVENTS.map(e => [`${e.y}`, e.what]) },
  book: { text: `El conde Lucanor, terminado por Don Juan Manuel (${M.LUCANOR.born}–${M.LUCANOR.died}) en ${M.LUCANOR.done}.`, facts: () => [['exemplos', `${M.LUCANOR.exemplos}`], ['genre', "exemplo (cuento didáctico)"]] },
  marco: { text: "El marco: el conde Lucanor pide consejo; su consejero Patronio responde con un cuento.", facts: s => [['now', M.FRAME_STEPS[M.frameStep(M.U(s, 'frame'))]]] },
  exemplo: { text: "El exemplo: el cuento dentro del marco (un metacuento).", facts: () => [['here', "el mancebo y la mujer brava"]] },
  moraleja: { text: "Los versos finales de Don Juan, la moraleja del cuento.", facts: () => [['1', "“Si al comienço non muestras qui eres,”"], ['2', "“nunca podrás después cuando quisieres.”"]] },
  casa: { text: "La casa del joven en la noche de bodas. Según la costumbre de los moros, las familias dejan solos a los novios hasta la mañana.", facts: () => [["esperan", "encontrarlo muerto"]] },
  mozo: { text: "El joven: bueno y capaz, pero pobre. Elige el matrimonio y planea la noche.", facts: () => [["mata", "el perro, el gato, su único caballo"]] },
  mujer: { text: "La esposa: la “cosa más fuerte y más brava del mundo”, callada toda la noche, obediente después.", facts: s => [['now', M.tableU(M.U(s, 'table')).obey > 0.5 ? "le da agua" : "observa, no dice nada"]] },
  animales: { text: "Los tres animales, a cada uno se le ordena traer agua para las manos, y cada uno muere por no obedecer.", facts: () => M.ANIMALS.map((a, i) => [`${i + 1}`, a.name]) },
  escalada: { text: "La escalada (gradación): cada orden y cada muerte peor que la anterior; la cuarta orden, a la esposa, es aquella para la que eran las otras.", facts: s => [["órdenes dadas", `${Math.min(Math.floor(M.tableU(M.U(s, 'table')).k) + (M.tableU(M.U(s, 'table')).obey > 0.5 ? 1 : 0), 4)} de 4`]] },
  sala: { text: "Dos matrimonios lado a lado: el del yerno y el del suegro.", facts: () => [['moral', "muestra quién eres desde el principio"]] },
  yerno: { text: "El joven muestra su autoridad la primera noche, y la balanza de la casa se inclina a su favor.", facts: () => [['when', "al comienzo"]] },
  suegro: { text: "El suegro lo imita y mata a un gallo. Nada cambia: “ya bien nos conosçemos.”", facts: () => [['when', 'tarde']] },
  gallo: { text: "Un gallo: una imitación pequeña y tardía del caballo.", facts: () => [["su esposa", "“tarde vos acordastes”"]] },
  versos: { text: "Los primeros versos del romance, un bloque por sílaba (sinalefas unidas), con las sílabas tónicas elevadas.", facts: () => M.OCTO.map(l => [l.line, `${l.syl.length}`]) },
  rima: { text: "Rima asonante en los versos pares: á-a, desde el último acento. El estribillo también la conserva.", facts: () => [["versos pares", "Granada · Vivarambla"], ['refrain', "Alhama"]] },
  granada: { text: "Granada como plano (sin escala): las puertas de Elvira y Vivarambla, el Zacatín, la colina de la Alhambra.", facts: () => [["la cabalgata", M.RIDE.join(' → ')]] },
  alhambra: { text: "La Alhambra, el palacio-fortaleza nazarí, donde el rey manda tocar las trompetas y los tambores de guerra.", facts: () => [["ordena", "“trompetas”, “añafiles de plata”, “cajas de guerra”"]] },
  rey: { text: "El rey moro de Granada (históricamente Muley Hacén). Quema las cartas y mata al mensajero.", facts: () => [['refrain', "“¡Ay de mi Alhama!”"]] },
  cartas: { text: `Las cartas con la noticia: Alhama, a unos ${M.ALHAMA.km} km al suroeste, ha sido tomada (${M.ALHAMA.taken}).`, facts: () => [['he', "las quema"]] },
  moros: { text: "Los moros de la Vega y de Granada se reúnen a la llamada, y un moro viejo pregunta por qué.", facts: () => [["pregunta", "“¿Para qué nos llamas, rey?”"]] },
  alfaqui: { text: "El alfaquí, un experto en ley islámica: reprocha al rey la muerte de los Abencerrajes y predice la pérdida de Granada.", facts: () => [['verdict', "“Bien se te emplea, buen rey”"], ['prophecy', "“y aquí se pierda Granada”"]] },
  romance: { text: "El romance en la página; rojo: el estribillo.", facts: () => [['lines', `${M.ALHAMA.lines}`], ['refrains', `${M.ALHAMA.refrains}`]] },
  pradilla: { text: `${M.PRADILLA.title} (${M.PRADILLA.year}): Boabdil (azul) sale a entregar Granada a Isabel y Fernando y su corte (rojo).`, facts: () => [['artist', M.PRADILLA.artist], ['where', M.PRADILLA.where]] },
  lorca: { text: `“Prendimiento de Antoñito el Camborio” de Lorca (${M.LORCA.book}, ${M.LORCA.year}): octosílabos, asonancia ó-o en los versos pares.`, facts: () => [['form', 'romance']] },
  fragmento: { text: "El final del Exemplo XXXV, tal como podría imprimirlo el examen, sin título ni autor.", facts: () => M.END_MARKS.map((m, i) => [`${i + 1}`, M.END_LINES[m.line]]) },
  pasos: { text: "Los tres pasos del párrafo: identificar autor y periodo; explicar el tema en el fragmento; conectarlo con la obra completa.", facts: () => M.STEPS.map((s, i) => [`${i + 1}`, s]) },
  parrafo: { text: `Un párrafo en español: ${W.q1Pts} puntos (contenido 3, lengua 3).`, facts: () => [['time', `unos ${W.q1Min} min`]] },
};
