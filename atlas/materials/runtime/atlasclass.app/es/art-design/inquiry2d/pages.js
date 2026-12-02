// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, rule and quotation comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const q = s => `“${s}”`;
const rule = row => tbl(['', "regla de decisión (2026-27)", "si no"], M.RULES[row].steps.map((st, i) => [`${i + 1}`, st.q.replace(/ AND /g, ' <b>AND</b> '), `${st.no}`]).concat([['', "todas las respuestas son sí", `${M.RULES[row].yes}`]]));
const desc = row => tbl(['score', "la rúbrica dice"], M.DESC[row].map((d, i) => [`${i + 1}`, d]));
const W = M.WEIGHT, F = M.field;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "La investigación sostenida", sub: "indagación, práctica, experimentación y revisión",
    body: `
      <p class="lede">El portafolio de AP Arte y Diseño 2-D no tiene examen escrito. ${M.SI.share}% de la puntuación viene de una sola sección: una <b>Sustained Investigation</b> de ${M.SI.images} imágenes, un año de trabajo guiado por una pregunta que tú elegiste.</p>
      <p>La rúbrica la define: una sustained investigation es ${q(`un estudio basado en la indagación y a fondo de materiales, procesos e ideas a lo largo del tiempo`)}. El CED la llama ${q("obra unificada por una sola indagación guía")}. Implica práctica, experimentación y revisión, y se espera que muestre una síntesis hábil de materiales, procesos e ideas.</p>
      <p>La figura llena una pared con las ${M.SI.images} imágenes de una estudiante hipotética, en el orden que ella eligió. El hilo rojo es su indagación: una pregunta que recorre todas. Cada grabado superpone hojas azules translúcidas sobre un disco rojo, la hora del día en que lo hizo; a lo largo de las imágenes cambian el número y el orden de las capas, porque eso es lo que ella investigaba.</p>
      <p>Este capítulo recorre la sección de principio a fin: qué pide; en qué se distingue una indagación de un tema; cómo generar posibilidades e investigarlas; qué entiende la rúbrica por práctica, experimentación y revisión; cómo se relacionan materiales, procesos e ideas; cómo se puntúa cada una de las cuatro filas de la rúbrica; los textos y los campos de cada imagen; cómo citar fuentes y las reglas sobre la IA; y cómo planear el año. Selected Works, el otro ${M.SW.share}%, es el capítulo 7.</p>`,
    cam: { target: [ST.wall, 0.2, 0], az: -6, el: 6, dist: 46 }, lit: 'thread', look: { tags: 0 }, scene: 'wall',
    fig: "Quince imágenes, una indagación",
  },
  {
    kicker: '6.1', title: "Lo que pide la sección", sub: "15 imágenes: obras, proceso y detalles",
    body: `
      <p class="lede">Entregas ${M.SI.images} imágenes digitales. Se evalúan juntas, como un solo conjunto de evidencia, no una por una.</p>
      <p>El CED exige que las ${M.SI.images} imágenes demuestren:</p>
      <ul>${M.NEEDS.map(n => `<li>${n}</li>`).join('')}</ul>
      <p>Las imágenes pueden ser <b>obras terminadas</b>, <b>documentación del proceso</b> (estudios, pruebas, obras en curso) y <b>detalles</b>. Las imágenes de detalle solo deben entregarse cuando es importante ver un acercamiento de una obra como evidencia de práctica, experimentación y revisión o de síntesis. Las imágenes de proceso deben dar una idea de tu indagación, tu pensamiento y tu manera de hacer. Los lineamientos de puntuación indican evaluar las obras terminadas y la documentación del proceso con los mismos criterios.</p>
      <p>No hay <b>ningún orden obligatorio</b>. Ordena las imágenes para mostrar mejor cómo se desarrolla la investigación, y piensa en cómo se relacionan con lo que escribes. En la figura, las ${M.SI.images} de la estudiante hipotética son ${M.KIND_N('work')} obras, ${M.KIND_N('process')} imágenes de proceso y ${M.KIND_N('detail')} detalle; las etiquetas marcan aquellas cuyo tamaño ella anota como N/A.</p>
      <p>Cualquier forma 2-D cuenta: diseño gráfico, imagen digital, fotografía, collage, diseño de telas, tejido, diseño de moda, ilustración de moda, pintura y grabado son algunas de las posibilidades, igual que las imágenes fijas de video o cine y las imágenes compuestas. El trabajo puede venir de la clase o de tu tiempo libre, y puede abarcar más de un ciclo escolar. Las obras de esta sección también pueden entregarse en Selected Works, pero no es obligatorio.</p>`,
    cam: { target: [ST.wall, 0.6, 0], az: 4, el: 10, dist: 44 }, lit: 'process', look: { tags: 1 }, scene: 'wall',
    fig: "Obras, proceso y un detalle",
  },
  {
    kicker: '6.2', title: "Indagación, no tema", sub: "la primera regla de decisión de la rúbrica",
    body: `
      <p class="lede">La fila A de la rúbrica empieza con una pregunta, y muchos portafolios se quedan ahí: ¿la evidencia escrita identifica una indagación <i>al describir el descubrimiento y la exploración</i>?</p>
      <p>La rúbrica añade: ${q("Una pregunta o una afirmación que solo identifica un tema o un tópico no es una indagación.")} Su terminología precisa la diferencia:</p>
      <ul>
        <li><b>Indagación</b>: ${q(M.TERMS.inquiry)}.</li>
        <li><b>Tema</b>: ${q(M.TERMS.theme)}.</li>
      </ul>
      <p>Un tema dice <i>de qué</i> trata la obra. Una indagación dice qué vas a <i>descubrir</i> al hacer: qué materiales, procesos o ideas vas a probar y qué podría cambiar. Un signo de interrogación no hace una indagación (${q(M.STATEMENTS[2].text)} solo nombra un tema), y una indagación ni siquiera tiene que ser una pregunta: una afirmación puede plantear lo que se va a explorar.</p>
      <p>La figura pasa seis enunciados hipotéticos por la puerta:</p>
      ${tbl(['statement', 'verdict'], M.STATEMENTS.map(s => [s.text, s.inquiry ? "<b>indagación</b>" : "tema o tópico"]))}
      <p>La prueba no es la ambición ni la extensión. Una indagación corta aprueba si describe el descubrimiento y la exploración; un párrafo largo y sentido sobre un asunto sigue sin aprobar.</p>`,
    cam: { target: [ST.sort - 1.5, 1.2, 0], az: -4, el: 6, dist: 56 }, lit: 'gate', look: {}, scene: 'sort',
    fig: "¿Indagación o tema?",
  },
  {
    kicker: '6.2', title: "Preguntas que crecen", sub: "formular y afinar la indagación (habilidades 1.B, 2.A)",
    body: `
      <p class="lede">Una indagación suele formularse al inicio del desarrollo del portafolio, a partir de tus propias experiencias e ideas, y luego se desarrolla a lo largo del proceso. Las preguntas se formulan, documentan, desarrollan y evalúan de forma continua.</p>
      <p>El CED enumera maneras de encontrar una: reflexionar sobre la documentación de tus experiencias; pensar en tu trabajo, conocimientos, habilidades, intenciones y metas pasados y presentes; preguntar por materiales, procesos e ideas; escribir preguntas abiertas que empiecen con <i>¿y si…?</i>, <i>¿cómo?</i>, <i>¿por qué?</i>; agrupar preguntas parecidas; y evaluarlas y clasificarlas por su <b>potencial de descubrimiento</b>. Intercambia comentarios con tus compañeros sobre si las preguntas de cada quien podrían sostener un año de trabajo.</p>
      <p>Después, el hacer responde la pregunta y la cambia. En la figura, una estudiante hipotética empieza en ${M.QUESTS[0].when} con ${q(M.QUESTS[0].q)} Sus pruebas muestran que ${M.QUESTS[0].found}, así que en ${M.QUESTS[1].when} se pregunta ${q(M.QUESTS[1].q)} La crítica muestra que ${M.QUESTS[1].found}, y en ${M.QUESTS[2].when} su pregunta es ${q(M.QUESTS[2].q)}</p>
      <p>Cada versión es más acotada y más comprobable que la anterior, y cada cambio surgió de algo que reveló el trabajo. Ese rastro, documentado en imágenes y texto, es lo que la rúbrica llama una indagación que <b>guía</b> la investigación: ${q(M.TERMS.guides)}.</p>`,
    cam: { target: [ST.qtree, 0.6, 0], az: -4, el: 6, dist: 62 }, lit: 'questions', look: {}, scene: 'qtree',
    fig: "Una pregunta, revisada al hacer",
  },
  {
    kicker: '6.3', title: "Generar posibilidades", sub: 'experience, documentation and feedback',
    body: `
      <p class="lede">The first skill is to generate possibilities for investigation. Possibilities start in experience, and survive by being documented.</p>
      <ul>
        <li>An <b>experience</b> is an event or occurrence: interacting with your actual surroundings, imagining abstract and fictional concepts, communication, and research. Reflecting on experiences often sparks questions.</li>
        <li><b>Documentation</b> is recording information. It takes many formats: ${M.DOC_FORMATS.join(', ')}. It becomes a resource you return to, and it can be shared with viewers or become part of the investigation itself.</li>
        <li><b>Feedback</b> is information about how someone responds to a work, informal or structured, spoken, written or nonverbal. Ideally it is constructive.</li>
      </ul>
      <p>The figure fills a sketchbook page with ${M.THUMBS} thumbnails, each a different arrangement of the same few parts. The student ranks ${M.RANKED.length} by their potential for discovery and enlarges one into a study. Quantity first, then judgment: a page of possibilities gives you something to choose between, and the rejected ones are still documentation.</p>
      <p>Thumbnails, photographs of the places you return to, swatches of a material, a list of what-if questions, a recording of a conversation: all of it can become evidence later. Date it and keep it.</p>`,
    cam: { target: [ST.thumbs - 0.2, 0.4, 0], az: -6, el: 8, dist: 44 }, lit: 'ranked', look: {}, scene: 'thumbs',
    fig: "Nueve posibilidades, una elegida",
  },
  {
    kicker: '6.3', title: "Investigación, tradiciones y contexto", sub: "investigar materiales, procesos e ideas (habilidades 1.C–1.E)",
    body: `
      <p class="lede">Investigation includes research: discovering or verifying information. It can confirm your thinking or challenge it.</p>
      <ul>
        <li><b>Indirect and direct research.</b> Research can be indirect, such as examining how a designer’s work shows evidence of inquiry, or direct, such as talking with a physicist about the questions they asked and how they investigated them.</li>
        <li><b>Selecting components</b>. Choosing a material can be spontaneous or strategic. Consider its <b>inherent</b> attributes (observable, physical) and its <b>interpreted</b> ones (determined by context). Selecting one component leads to questions about the others: a material raises questions of process (how can it be used?) and of idea (what concepts and connotations go with it?).</li>
        <li><b>Context</b> is information about when, where, how, why and by whom a work was made and viewed. It affects how the maker and viewers interpret the work.</li>
        <li><b>Traditions.</b> Comparing your materials, processes and ideas with those of artists and designers in other contexts reveals what is distinctive about each. Knowing a tradition lets you decide whether to align with it or challenge it, and documenting its influence demonstrates integrity by acknowledging your references.</li>
        <li><b>Interpretation</b> is understanding based on personal experiences and perspectives. Viewers associate what they see with their own experiences, so asking them what they see is research too.</li>
      </ul>
      <p>In the figure, three kinds of research feed one material, ${M.MATERIAL.name}. Inherent: ${M.MATERIAL.inherent.join(', ')}. Interpreted: ${M.MATERIAL.interpreted.join(', ')}. Choosing it at once raises a question of process and a question of idea.</p>`,
    cam: { target: [ST.select, 0.4, 0], az: -4, el: 6, dist: 60 }, lit: 'material', look: {}, scene: 'select',
    fig: "Un material, tres fuentes, dos preguntas",
  },
  {
    kicker: '6.4', title: "Práctica, experimentación, revisión", sub: "las tres palabras de la rúbrica, definidas",
    body: `
      <p class="lede">La fila B se puntúa por la práctica, la experimentación y la revisión, y la rúbrica define cada una. Usa sus palabras tal cual cuando escribas.</p>
      ${tbl(['term', "terminología de la rúbrica", "en la figura"], [["<b>Práctica</b>", q(M.TERMS.practice), `un estudio de línea probado ${M.PRACTICE_N} veces; la línea se vuelve más firme`], ["<b>Experimentación</b>", q(M.TERMS.experimentation), "un motivo, una variable cambiada por mosaico"], ["<b>Revisión</b>", q(M.TERMS.revision), "un grabado modificado tras detenerse a evaluarlo"]])}
      <p>El CED añade detalles. La práctica debe apoyar el aprendizaje y el desarrollo. Un experimento puede empezar con una pregunta tan sencilla como <i>¿y si…?</i>; implica probar algo distinto, y los resultados pueden sorprender. La revisión puede ser espontánea (cambios rápidos mientras trabajas) o metódica (cambios sustanciales después de detenerte a evaluar), y a menudo se basa en acercar los <b>estados real y deseado</b> de la obra.</p>
      <p>Los experimentos de la figura cambian una variable a la vez: ${M.TRIALS.slice(1).map(t => t.v).join(', ')}. Cambiar una sola cosa a la vez es lo que hace legible un resultado: puedes decir qué causó la diferencia.</p>
      <p>Las tres solo cuentan para la fila B cuando se relacionan con la investigación. Quince experimentos sin relación muestran curiosidad, no una sustained investigation.</p>`,
    cam: { target: [ST.per - 0.5, 0, 0], az: -4, el: 6, dist: 46 }, lit: 'experiment', look: {}, scene: 'per',
    fig: "Práctica, experimentación, revisión",
  },
  {
    kicker: '6.4', title: "Documentación del proceso", sub: "evidencia de desarrollo y de autoría",
    body: `
      <p class="lede">A lo largo de la investigación documentas, con imágenes y palabras, tu práctica, experimentación y revisión. De ese registro eliges las imágenes que mejor la muestran.</p>
      <p>La terminología de la rúbrica: la <b>documentación del proceso</b> es ${q(M.TERMS.processDoc)}</p>
      <ul>
        <li>Puede incluir los estudios o materiales exploratorios que usaste, siempre que muestren con claridad tu autoría y el desarrollo de ideas, materiales y procesos.</li>
        <li>Las imágenes de proceso deben mostrar evidencia de práctica, experimentación y revisión, o de síntesis: una mirada a tu indagación, tu pensamiento y tu manera de hacer.</li>
        <li>Para una imagen que documenta el proceso o muestra un detalle, anota N/A en el tamaño. Para una obra terminada, indica alto × ancho × profundidad en pulgadas; para una obra digital o virtual, el tamaño de la presentación prevista.</li>
        <li>Los lineamientos de puntuación advierten: la documentación del proceso por sí sola no establece la autoría. Quienes evalúan buscan relaciones visuales y síntesis entre las imágenes de proceso y las obras.</li>
      </ul>
      <p>La figura sigue una obra hipotética: un ${M.STAGES.slice(0, -1).join(', a ')}, luego el grabado terminado de ${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in, y un detalle del lugar donde se superponen tres capas, la evidencia que la imagen completa es demasiado pequeña para mostrar.</p>
      <p>Fotografía mientras avanzas. El CED advierte que las imágenes poco claras, desenfocadas, sin contraste, distorsionadas, demasiado claras u oscuras, o con fondos que distraen, no favorecen el éxito.</p>`,
    cam: { target: [ST.doc - 1.8, 0.2, 0], az: -4, el: 6, dist: 58 }, lit: 'stages', look: {}, scene: 'doc',
    fig: "Etapas, una obra, un detalle",
  },
  {
    kicker: '6.5', title: "Materiales, procesos e ideas", sub: "sin relación, relacionados, sintetizados",
    body: `
      <p class="lede">Toda obra se compone de tres tipos de componentes, y la fila C pregunta cómo se relacionan.</p>
      ${tbl(['component', "terminología de la rúbrica"], M.MPI.map(c => [`<b>${c.name}</b>`, `${c.def}`]))}
      <p>La terminología añade: ${q(M.AI_NOT_MATERIAL)}</p>
      <p>El CED describe tres posibilidades: los materiales, procesos e ideas pueden ser visualmente ajenos o estar desconectados dentro de una obra; pueden estar relacionados o conectados; o pueden estar <b>sintetizados</b>, que es ${q(M.TERMS.synthesis)}. La figura mueve los tres planos por esos estados, que son los tres puntos de puntuación de la fila C.</p>
      <p>Escribe sobre los componentes menos obvios. El ejemplo del CED: un dibujo de un árbol hecho con una ramita carbonizada sobre papel encontrado en el suelo. En lugar de ${q("carboncillo sobre papel")} y ${q('drawing')}, escribe materiales ${q("ramita quemada sobre papel encontrado")} y procesos ${q("recolectar, quemar, reciclar y dibujar de observación")}. La segunda versión muestra cómo el material y el proceso llevan la idea.</p>
      <p>El ejemplo del CED de avanzar hacia la síntesis: una estudiante que investiga los impactos humanos negativos en el medio ambiente con fotografía digital podría cambiar a un proceso de <b>antotipia</b>, haciendo imágenes efímeras con materiales fotosensibles de origen vegetal, de modo que el material y el proceso mismos digan lo que dice la idea.</p>`,
    cam: { target: [ST.mpi, 0.4, 0], az: -6, el: 8, dist: 38 }, lit: 'ideas', look: {}, scene: 'mpi',
    fig: "Tres componentes que se unen",
  },
  {
    kicker: '6.6', title: "Fila A: Indagación", sub: "evidencia escrita y visual de una indagación",
    body: `
      <p class="lede">La fila A lee tu respuesta a la indicación de escritura 1 y luego las imágenes. Sus reglas de decisión se aplican en orden, empezando por el punto de puntuación 1; el primer «no» decide la puntuación.</p>
      ${rule('A')}
      <p>La primera regla lleva la nota de la página 6.2: una pregunta o afirmación que solo identifica un tema o un tópico no es una indagación, y recibe 1 por buenas que sean las imágenes. La regla 2 pregunta si las imágenes muestran que se explora la indagación; la <b>exploración</b> es ${q("un recorrido de experimentación y descubrimiento dirigido por la indagación")}. La regla 3 pregunta si la indagación <b>guía</b> el desarrollo: si dirige la experimentación, las decisiones de composición, las decisiones sobre materiales o la profundización conceptual, con un cambio visible como resultado.</p>
      ${desc('A')}
      <p>La figura hace bajar tres portafolios hipotéticos por la escalera. Un portafolio cuya indagación es clara y cuyas imágenes la exploran, pero cuyo trabajo deja de cambiar pronto, se detiene en la regla 3: puntuación 2.</p>`,
    cam: { target: [ST.rowA + 1.2, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'ruleA', look: {}, scene: 'rowA',
    fig: "Fila A, decisión por decisión",
  },
  {
    kicker: '6.6', title: "Fila B: Práctica, experimentación, revisión", sub: "evidencia visual y un texto que la describe",
    body: `
      <p class="lede">La fila B lee tu respuesta a la indicación de escritura 2 junto con las imágenes. Necesita los dos tipos de evidencia, y la puntuación máxima exige que cada uno haga algo específico.</p>
      ${rule('B')}
      ${desc('B')}
      <p>Fíjate en el salto. Para un 2, la evidencia visual y escrita de práctica, experimentación y revisión debe <i>relacionarse</i> con la investigación. Para un 3, las imágenes deben <i>demostrar desarrollo</i> (${q(M.TERMS.development)}) y el texto debe <i>describir de qué maneras</i> se desarrolló la investigación. Un texto que enumera pasos («hice un grabado, luego otro») relaciona; un texto que dice qué mostró cada prueba y cómo cambió la obra siguiente por ello describe el desarrollo.</p>
      <p>Las buenas imágenes de proceso son las que hacen visible el desarrollo: una prueba junto a la obra que cambió, o un antes y un después.</p>`,
    cam: { target: [ST.rowB + 1.2, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'ruleB', look: {}, scene: 'rowB',
    fig: "Fila B, decisión por decisión",
  },
  {
    kicker: '6.6', title: "Filas C y D: síntesis y habilidades 2-D", sub: "puntuadas solo por las imágenes",
    body: `
      <p class="lede">Las filas C y D se juzgan por la evidencia visual. En la fila C, la evidencia escrita no se puntúa, pero leer las respuestas puede aportar a la evidencia de relaciones visuales.</p>
      <p><b>Fila C: Materiales, procesos e ideas.</b></p>
      ${rule('C')}
      <p><b>Fila D: Habilidades 2-D.</b> Los niveles están definidos: rudimentario significa ${M.LEVELS.rudimentary}; moderado, ${M.LEVELS.moderate}; bueno, ${M.LEVELS.good}; avanzado, ${M.LEVELS.advanced}.</p>
      ${rule('D')}
      <p>La tercera regla de la fila D es la que hay que planear: un 3 exige una <b>gama de habilidades de buenas a avanzadas en todas las obras</b>, no una sola obra estrella. Una obra avanzada entre otras débiles se queda en 2.</p>
      <p>Las habilidades 2-D son los elementos (${M.ELEMENTS.join(', ')}) y los principios (${M.PRINCIPLES.join(', ')}). Los lineamientos de puntuación añaden: ${q("Las imágenes automatizadas no son evidencia de habilidad.")} Los criterios de evaluación se aplican por igual a todos los medios.</p>`,
    cam: { target: [ST.rowCD - 0.5, 0.6, 0], az: -4, el: 6, dist: 56 }, lit: 'ruleD', look: {}, scene: 'rowCD',
    fig: "Filas C y D",
  },
  {
    kicker: '6.6', title: "Cómo suman las filas", sub: "filas independientes, ponderadas; preponderancia de la evidencia",
    body: `
      <p class="lede">Las ${M.SI.images} imágenes se evalúan en conjunto según cuatro criterios, cada uno puntuado por separado de 1 a 3.</p>
      <p>Las notas generales de puntuación: puntúa cada fila de forma independiente con los criterios de la rúbrica, las reglas de decisión y la <b>preponderancia de la evidencia</b>; empieza por el punto de puntuación 1; las puntuaciones pueden diferir entre filas. La terminología define la preponderancia como ${q(M.TERMS.preponderance)}. En la fila hipotética de la figura, ${M.PREP.k} de ${M.PREP.of} imágenes muestran el criterio: más de la mitad. Una imagen brillante no sostiene una fila; una imagen débil tampoco la hunde.</p>
      <p>La puntuación de la sección se calcula a partir del peso relativo de las cuatro filas:</p>
      ${tbl(['row', 'criterion', 'weight'], [['A', "Indagación", `${W.A}%`], ['B', "Práctica, experimentación y revisión", `${W.B}%`], ['C', "Materiales, procesos e ideas (síntesis)", `${W.C}%`], ['D', "Habilidades 2-D", `${W.D}%`]])}
      <p>Las filas B y C juntas aportan ${W.B + W.C}% de la sección. La figura recorre tres portafolios hipotéticos con patrones distintos: las filas son de verdad independientes, así que un portafolio puede sacar 1 en indagación y 3 en síntesis.</p>
      <p>Cada sección la leen al menos ${M.READERS} evaluadores. Cómo se combinan las puntuaciones de las secciones en la calificación AP de 1 a 5 se explica en el capítulo 7.</p>`,
    cam: { target: [ST.weights - 0.8, 0.6, 0], az: -6, el: 8, dist: 46 }, lit: 'weights', look: {}, scene: 'weights',
    fig: "Cuatro filas, ponderadas",
  },
  {
    kicker: '6.7', title: "El texto y los campos", sub: "dos indicaciones de 850 caracteres; cinco campos por imagen",
    body: `
      <p class="lede">Respondes dos indicaciones, de ${M.SI.prompt} caracteres como máximo cada una, con espacios incluidos. No se evalúan la ortografía, la gramática ni la puntuación; sí la pertinencia.</p>
      <p><b>Indicación 1</b> (puntuada en la fila A): ${q(M.PROMPTS[0])}</p>
      <p><b>Indicación 2</b> (puntuada en la fila B): ${q(M.PROMPTS[1])}</p>
      <p>Las respuestas más exitosas se relacionan con claridad con las imágenes, abordan las indicaciones de forma directa y completa, y aportan evidencia de una sustained investigation basada en la indagación, mediante la práctica, la experimentación y la revisión.</p>
      <p>Para cada imagen también identificas:</p>
      ${tbl(['field', 'maximum'], M.FIELDS.map(f => [f.name, f.max ? `${f.max} caracteres, con espacios incluidos` : "N/A para imágenes de proceso o de detalle"]))}
      <p>Aquí los procesos tienen ${F('proc').max} caracteres, frente a ${M.SW_PROC} en Selected Works: espacio para nombrar las pruebas y los cambios detrás de cada imagen.</p>
      <p>Una respuesta hipotética a la indicación 1, de ${M.SAMPLE1_LEN} caracteres: ${q(M.SAMPLE1)} Nombra un proceso probado sobre una idea, dice qué se descubrió y cómo la investigación y un chat de IA dieron forma a las preguntas, no a las imágenes.</p>`,
    cam: { target: [ST.write - 4.5, 0.8, 0], az: -4, el: 6, dist: 48 }, lit: 'prompts', look: {}, scene: 'write',
    fig: "Dos indicaciones y cinco campos",
  },
  {
    kicker: '6.8', title: "Integridad, fuentes e IA", sub: "el Acuerdo de Integridad Artística y las reglas de IA de 2026-27",
    body: `
      <p class="lede">Todo el trabajo entregado debe ser creación original tuya. Al entregarlo declaras: ${q(M.AFFIRM)}</p>
      <p><b>Obras preexistentes.</b> Todo trabajo que use fotografías, imágenes u obras preexistentes de cualquier tipo debe cumplir ambas cosas:</p>
      <ul>${M.PREEXISTING.map(p => `<li>${p}</li>`).join('')}</ul>
      <p>Cita la fuente en el campo de cita de la imagen. Las <b>imágenes automatizadas</b> son ${q(M.TERMS.automated)} Cuentan como material fuente preexistente, deben citarse y transformarse, y no pueden ser un componente visual principal de la obra final.</p>
      <p><b>IA</b>, tal como la establecen los lineamientos de puntuación de 2026-27:</p>
      ${tbl(['allowed', "no permitida"], [[M.AI_ALLOWED[0], M.AI_NOT[0]], [M.AI_ALLOWED[1], M.AI_NOT[1]]])}
      <p>Si aparecen imágenes de IA generativa en la obra final presentada, los evaluadores no las acreditan como evidencia y puntúan solo las partes creadas por el estudiante. No citar obras preexistentes, usar IA generativa en la obra final o hacer pasar por propio el trabajo de otra persona puede llevar al College Board a cancelar la calificación. La misma obra no puede entregarse en más de un portafolio de AP Art and Design.</p>`,
    cam: { target: [ST.ai, 1.2, 0], az: -4, el: 6, dist: 62 }, lit: 'genAI', look: {}, scene: 'ai',
    fig: "Dónde se permite la IA",
  },
  {
    kicker: '6.9', title: "Planear el año", sub: "de las primeras posibilidades a la fecha límite de mayo",
    body: `
      <p class="lede">El AP Digital Portfolio abre en ${M.OPENS}. La fecha límite es ${M.DEADLINE}. Entre ambas hay un año de trabajo, y ${M.SI.images} imágenes son menos de lo que parece cuando cuentas las pruebas y las revisiones.</p>
      <p>La figura presenta un plan hipotético, mes por mes:</p>
      ${tbl(['month', 'images', 'focus'], M.PLAN.map((p, i) => [p.m, `${M.PLAN_CUM[i]}`, p.task]))}
      <p>Hábitos que ayudan en todas las filas:</p>
      <ul>
        <li><b>Escribe la indagación pronto y sigue revisándola.</b> Ponle fecha a cada versión y anota qué la hizo cambiar. Ese registro es casi toda la indicación 1.</li>
        <li><b>Fotografía cada etapa</b>, bien iluminada y enfocada, para poder elegir imágenes de proceso después en lugar de lamentar no tenerlas.</li>
        <li><b>Cambia una sola cosa a la vez</b> cuando experimentes, y anota lo que mostró cada prueba. Ese registro es casi toda la indicación 2.</li>
        <li><b>Usa la rúbrica mientras trabajas.</b> El CED sugiere aplicarla de forma formativa durante todo el año, en críticas con tus compañeros y tu maestro.</li>
        <li><b>Deja el último mes para elegir y ordenar.</b> Escoge las ${M.SI.images} imágenes que mejor muestren el desarrollo, ponlas en un orden que lo cuente y escribe dentro de los límites.</li>
      </ul>`,
    cam: { target: [ST.year + 0.6, 1.0, 0], az: -4, el: 6, dist: 70 }, lit: 'images', look: {}, scene: 'year',
    fig: "Un año, mes por mes",
  },
];

const wallU = s => M.U(s, 'wall');
const ruleFacts = row => s => { const c = M.cycle(s, `row${row}`, M.CASES[row].length), x = M.CASES[row][c.k]; return [['portfolio', x.who], ['answers', x.ans.map(a => a ? 'yes' : 'no').slice(0, M.stopAt(x.ans) + 1).join(', ')], ['score', `${M.score(row, x.ans)}`]]; };
const ruleText = row => `Fila ${row}, ${M.RULES[row].name}: ${M.RULES[row].steps.length} decisiones, leídas desde el punto de puntuación 1.`;
export const PLATES = {
  thread: { text: "La indagación: una pregunta guía que recorre toda la sección, imagen tras imagen.", facts: s => [["imágenes mostradas", `${M.wallShown(wallU(s))} of ${M.SI.images}`], ['section', `${M.SI.share}% de la puntuación`]] },
  works: { text: "Obras terminadas: cada grabado superpone hojas translúcidas sobre el disco rojo de la hora (hipotético).", facts: () => [['works', `${M.KIND_N('work')}`], ['size', "alto × ancho × profundidad, en pulgadas"]] },
  process: { text: "Imágenes de proceso: estudios y pruebas. Se evalúan con los mismos criterios que las obras terminadas.", facts: () => [["imágenes de proceso", `${M.KIND_N('process')}`], ['size', 'N/A']] },
  detail: { text: "Un detalle: un acercamiento, que se entrega solo cuando muestra evidencia que la imagen completa no puede.", facts: () => [['details', `${M.KIND_N('detail')}`], ['size', 'N/A']] },
  belt: { text: "Enunciados hipotéticos que un estudiante podría escribir para la indicación 1, uno a la vez.", facts: s => { const c = M.cycle(s, 'sort', M.STATEMENTS.length); return [['statement', `${c.k + 1} of ${M.STATEMENTS.length}`]]; } },
  gate: { text: "La primera decisión de la fila A: ¿la evidencia escrita identifica una indagación al describir el descubrimiento y la exploración?", facts: () => [["no es una indagación", "una pregunta o afirmación que solo identifica un tema o un tópico"]] },
  inquiryTray: { text: "Enunciados que describen lo que se explorará y descubrirá.", facts: () => [['count', `${M.STATEMENTS.filter(s => s.inquiry).length} of ${M.STATEMENTS.length}`]] },
  themeTray: { text: "Enunciados que solo nombran un asunto: un tema o un tópico. La fila A otorga 1.", facts: () => [['count', `${M.STATEMENTS.filter(s => !s.inquiry).length} of ${M.STATEMENTS.length}`]] },
  statement: { text: "El enunciado que se juzga.", facts: s => { const st = M.STATEMENTS[M.cycle(s, 'sort', M.STATEMENTS.length).k]; return [['verdict', st.inquiry ? 'inquiry' : "tema o tópico"], ['why', st.why]]; } },
  questions: { text: "Tres versiones de una misma indagación hipotética, cada una afinada por lo que encontró el hacer.", facts: () => M.QUESTS.map(x => [x.when, x.q]) },
  making: { text: "El hacer entre versiones: la práctica y la experimentación que responden la pregunta y la cambian.", facts: () => M.QUESTS.slice(0, -1).map(x => [x.when, `found: ${x.found}`]) },
  book: { text: "Un cuaderno de bocetos: la documentación de las experiencias se vuelve un recurso para el artista.", facts: () => [['formats', M.DOC_FORMATS.slice(0, 4).join(', ') + ' …']] },
  thumbs: { text: "Miniaturas: posibilidades rápidas, cada una un arreglo distinto de las mismas partes.", facts: () => [['thumbnails', `${M.THUMBS}`]] },
  ranked: { text: 'The possibilities ranked by their potential for discovery.', facts: () => [['ranked', `${M.RANKED.length} of ${M.THUMBS}`]] },
  pursued: { text: "La elegida: ampliada en un estudio.", facts: () => [['pursued', '1']] },
  material: { text: `Un material seleccionado, ${M.MATERIAL.name}.`, facts: () => [['inherent', M.MATERIAL.inherent.join(', ')], ['interpreted', M.MATERIAL.interpreted.join(', ')]] },
  research: { text: "Investigación: descubrir o verificar información. Indirecta (estudiar obras) o directa (hablar con alguien).", facts: () => M.SOURCES.map(x => [x.name.toLowerCase(), x.text]) },
  asks: { text: 'Selecting one component leads to questions about the others.', facts: () => M.ASKS.map(a => [a.to.toLowerCase(), a.q]) },
  practice: { text: `Práctica: «${M.TERMS.practice}».`, facts: () => [['tries', `${M.PRACTICE_N}`], ['shows', "la línea se vuelve más firme"]] },
  experiment: { text: `Experimentación: «${M.TERMS.experimentation}».`, facts: () => M.TRIALS.slice(1).map((t, i) => [`test ${i + 1}`, t.v]) },
  revision: { text: `Revisión: «${M.TERMS.revision}».`, facts: () => [["basado en", "estados real y deseado de la obra"]] },
  stages: { text: "Documentación del proceso: evidencia de desarrollo usada para demostrar la autoría.", facts: () => M.STAGES.slice(0, -1).map(x => [x, "tamaño N/A"]) },
  final: { text: "La obra terminada a la que llevaron las etapas (hipotética).", facts: () => [['size', `${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in`]] },
  detailD: { text: "Una imagen de detalle: el acercamiento donde se superponen tres capas.", facts: () => [['size', 'N/A']] },
  materials: { text: `Materiales: ${M.MPI[0].def}.`, facts: () => [["no son materiales", "Herramientas de IA (para fines de puntuación)"]] },
  processes: { text: `Procesos: ${M.MPI[1].def}.`, facts: () => [["límite del campo", `${F('proc').max} caracteres por imagen`]] },
  ideas: { text: `Ideas: ${M.MPI[2].def}.`, facts: s => [['now', M.MPI_STATES[M.mpiAt(M.U(s, 'mpi')).k]]] },
  unified: { text: "Síntesis: los tres integrados en un resultado unificado.", facts: () => [["fila C", '3']] },
  ...Object.fromEntries(M.ROWS.flatMap(r => [
    [`rule${r}`, { text: ruleText(r), facts: () => M.RULES[r].steps.map((st, i) => [`${i + 1}. if no`, `${st.no}`]).concat([["todo sí", `${M.RULES[r].yes}`]]) }],
    [`score${r}`, { text: "Puntos de puntuación del 1 al 3. El primer «no» otorga la puntuación que tiene al lado.", facts: ruleFacts(r) }],
    [`token${r}`, { text: "Un portafolio hipotético que baja por las reglas.", facts: ruleFacts(r) }],
  ])),
  weights: { text: "El peso de las cuatro filas en la sección.", facts: () => M.ROWS.map(r => [`row ${r}`, `${W[r]}%`]) },
  rowScores: { text: "Cada fila se puntúa con sus propios criterios, de 1 a 3. Las puntuaciones pueden diferir entre filas.", facts: s => { const p = M.PORTFOLIOS[M.cycle(s, 'weights', M.PORTFOLIOS.length).k]; return [[p.name, M.ROWS.map(r => `${r} ${p.s[r]}`).join(' · ')]]; } },
  prep: { text: "Preponderancia: más de la mitad de la evidencia.", facts: () => [["lo muestra", `${M.PREP.k} of ${M.PREP.of}`]] },
  prompts: { text: `Dos indicaciones, de ${M.SI.prompt} caracteres como máximo cada una, con espacios incluidos.`, facts: () => [["indicación 1", "fila A"], ["indicación 2", "fila B"], ['sample', `${M.SAMPLE1_LEN} characters`]] },
  fields: { text: "Lo que identificas para cada una de las 15 imágenes.", facts: () => M.FIELDS.map(f => [f.name.toLowerCase(), f.max ? `${f.max}` : "N/A para proceso o detalle"]) },
  phases: { text: "El proceso artístico, desde la investigación hasta la obra final presentada.", facts: () => [['stages', M.PHASES.join(', ')]] },
  genAI: { text: "IA generativa: permitida en las primeras etapas; prohibida en la obra final presentada.", facts: () => [['allowed', M.PHASES.filter((_, i) => M.genAllowed(i)).join(', ')], ['prohibited', M.PHASES.at(-1)]] },
  editAI: { text: "La IA no generativa puede usarse para editar imágenes creadas por el estudiante en todas las etapas.", facts: () => [['allowed', "todas las etapas"]] },
  source: { text: "Una imagen preexistente: con todo el crédito, y transformada de forma observable mediante la práctica, la experimentación y la revisión del propio estudiante.", facts: () => [['field', `cita de la imagen, ${F('cite').max} caracteres`]] },
  months: { text: "El ciclo escolar, de agosto a mayo.", facts: () => [['opens', M.OPENS], ['deadline', M.DEADLINE]] },
  images: { text: "Imágenes hechas, mes por mes (un plan hipotético).", facts: s => { const k = M.yearMonth(M.U(s, 'year')); return [['month', M.PLAN[k].m], ['images', `${M.PLAN_CUM[k]} of ${M.SI.images}`]]; } },
  deadline: { text: "La fecha límite de entrega de 2027.", facts: () => [['deadline', M.DEADLINE]] },
};
