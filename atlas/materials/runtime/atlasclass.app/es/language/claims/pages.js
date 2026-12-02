// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Quotations are verbatim from public-domain texts fetched for this
// chapter (the URL is beside each); the school-start-time argument and its evidence are written for Atlas.
import * as M from './model.js';
import { ST } from './world.js';

// a passage set off, with its source
const q = (t, who) => `<blockquote>${t}<cite>${who}</cite></blockquote>`;
const N = M.EVIDENCE.length;
const evTable = `<table class="data"><tr><th>tipo</th><th>para la afirmación ‘${M.TOPIC}’</th></tr>${M.EVIDENCE.map(e => `<tr><td>${e.name}</td><td>${e.eg}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Afirmaciones y evidencia", sub: "tesis, evidencia y matización",
    body: `
      <p class="lede">An argument is a structure. It stands only if every part rests on something.</p>
      <p>The figure builds one from the ground up. Pieces of <b>evidence</b> go down first, each kind its own shape. On them stand <b>claims</b>, the reasons the writer gives. On the claims rests the <b>thesis</b> (red), the one main position the whole argument exists to defend.</p>
      <p>The College Board puts the idea in one sentence: writers make claims about subjects, rely on evidence that supports the reasoning that justifies the claim, and often acknowledge or respond to other, possibly opposing, arguments. This chapter takes each part of that sentence in turn:</p>
      <ul>
        <li>what a claim is, the ${N} kinds of evidence the course names, and when evidence is enough;</li>
        <li>the thesis, and how it can preview an argument’s structure;</li>
        <li>qualifying a claim with modifiers, counterarguments and alternative perspectives.</li>
      </ul>
      <p>These skills carry real weight. On the multiple-choice section, claims-and-evidence questions are ${M.WEIGHT.read} (reading) and ${M.WEIGHT.write} (writing). In all three essays, Row A of the rubric is the thesis point, and Row B, worth ${M.RUBRIC.rowB} of the ${M.RUBRIC.total} points, scores your evidence and commentary.</p>`,
    cam: { target: [ST.arch, 2.6, 0], az: -14, el: 14, dist: 46 }, lit: 'thesis', look: {}, scene: 'arch',
    fig: "Un argumento, construido desde el suelo",
  },
  {
    kicker: "3.A · afirmaciones", title: "Afirmaciones y evidencia", sub: "una postura que requiere defensa, y lo que la defiende",
    body: `
      <p class="lede">Una afirmación es una postura de la que un lector podría dudar razonablemente. La evidencia es lo que hace desaparecer esa duda.</p>
      <p>Los escritores transmiten sus posturas mediante una o más afirmaciones que requieren defensa, y las defienden con evidencia y/o razonamiento. Dos pruebas separan una afirmación de todo lo demás en un texto:</p>
      <ul>
        <li><b>Una afirmación se puede discutir.</b> ‘The first bell rings at 7:25’ es un hecho: revisa el horario y el asunto queda cerrado. ‘The first bell rings too early’ es una afirmación: alguien podría no estar de acuerdo, así que necesita respaldo.</li>
        <li><b>Una afirmación necesita defensa.</b> Las afirmaciones eficaces despiertan interés y requieren una defensa, en lugar de limitarse a enunciar un hecho obvio y conocido que no requiere defensa ni justificación.</li>
      </ul>
      <p>En la figura, el pilar rojo es una afirmación sin nada debajo: una opinión que se tambalea. Luego se deslizan dos bloques de evidencia y se sostiene.</p>
      <p>Las afirmaciones de un escritor vienen en tamaños. La tesis es la más grande: la afirmación principal y global. Debajo están las afirmaciones de apoyo, que suelen ser las oraciones temáticas de los párrafos de desarrollo. Y una sola oración puede llevar una afirmación pequeña propia. Las preguntas de lectura te piden encontrar afirmaciones de los tres tamaños y distinguirlas de la evidencia que se ofrece para respaldarlas.</p>
      <p>Una distinción más: el <b>razonamiento</b> (reasoning) es el pensamiento que conecta la evidencia con una afirmación (‘because the body clock shifts later in the teenage years, an earlier bell cuts sleep’). La evidencia sin razonamiento es un montón de datos; el razonamiento sin evidencia es una opinión con forma lógica.</p>
`,
    cam: { target: [ST.pillar, 2.6, 0], az: -12, el: 12, dist: 30 }, lit: 'claim1', look: {}, scene: 'pillar',
    fig: "Una afirmación, y aquello en lo que se apoya",
  },
  {
    kicker: "3.A · tipos de evidencia", title: "Tipos de evidencia", sub: "hechos, anécdotas, estadísticas, testimonios …",
    body: `
      <p class="lede">El curso nombra ${N} tipos de evidencia. Cada uno tiene una forma distinta en la figura; cada uno se levanta por turno.</p>
      <p>Los tipos de evidencia pueden incluir hechos, anécdotas, analogías, estadísticas, ejemplos, detalles, ilustraciones, opiniones de expertos, observaciones personales, experiencias personales, testimonios o experimentos. Aquí hay uno de cada uno para la misma afirmación, ‘${M.TOPIC}’ (todos escritos para Atlas; las personas y los números son hipotéticos):</p>
      ${evTable}
      <p>Algunos pares son fáciles de confundir:</p>
      <ul>
        <li>Una <b>anécdota</b> es un relato con una secuencia de sucesos; un <b>ejemplo</b> es un caso de un punto general, con relato o sin él.</li>
        <li>La <b>observación personal</b> es lo que el escritor vio que les pasaba a otros; la <b>experiencia personal</b> es lo que le pasó al escritor.</li>
        <li>El <b>testimonio</b> es el relato de un testigo; la <b>opinión de expertos</b> es un juicio basado en formación. La enfermera que cuenta las visitas por dolor de cabeza da testimonio; el investigador del sueño que explica por qué da una opinión.</li>
        <li>Una <b>analogía</b> no prueba nada por sí sola. Explica por comparación, y vale tanto como la semejanza que afirma.</li>
      </ul>
      <p>En el examen te pedirán nombrar qué tipo de evidencia usa un pasaje y, más a menudo, qué hace ahí.</p>
`,
    cam: { target: [ST.kinds, 0.4, 0.6], az: -6, el: 46, dist: 44 }, lit: 'ev_statistic', look: {}, scene: 'kinds',
    fig: "Doce tipos de evidencia",
  },
  {
    kicker: "3.A · el trabajo que hace la evidencia", title: "Evidencia con un propósito", sub: "ilustrar, aclarar, crear un ambiente, ejemplificar, asociar o amplificar",
    body: `
      <p class="lede">Los escritores eligen la evidencia para un trabajo. Pregunta de cada pieza: ¿qué hace aquí?</p>
      <p>Los escritores usan la evidencia de manera estratégica y con propósito para <b>ilustrar</b> (illustrate), <b>aclarar</b> (clarify), <b>crear un ambiente</b> (set a mood), <b>ejemplificar</b> (exemplify), <b>asociar</b> (associate) o <b>amplificar</b> (amplify) un punto. La evidencia seleccionada de forma estratégica hace tres cosas a la vez: refuerza la validez y el razonamiento del argumento, se relaciona con las emociones y los valores de la audiencia, y aumenta la credibilidad del escritor.</p>
      <p>Jacob Riis, al argumentar en 1890 que las viviendas de vecindad de Nueva York estaban matando a sus inquilinos, usa tres tipos de evidencia en unas pocas oraciones:</p>
      ${q("In this block between Bayard, Park, Mulberry, and Baxter Streets, “the Bend” proper, the late Tenement House Commission counted 155 deaths of children in a specimen year (1882). Their per centage of the total mortality in the block was 68.28, while for the whole city the proportion was only 46.20. The infant mortality in any city or place as compared with the whole number of deaths is justly considered a good barometer of its general sanitary condition.", "Jacob Riis, <i>How the Other Half Lives</i> (1890), cap. 5 (se omite una marca de nota al pie)")}
      ${''}
      <ul>
        <li>Las <b>estadísticas</b> amplifican: 68.28 frente a 46.20 convierte ‘many children die here’ en un exceso medido y comparable.</li>
        <li>La fuente, una comisión del gobierno, genera credibilidad: los números no son una suposición del escritor.</li>
        <li>La tercera oración es razonamiento, no evidencia: le dice al lector por qué las muertes de niños miden la salud de un barrio.</li>
      </ul>
      ${q("These figures speak for themselves, when it is shown that in the model tenement across the way at Nos. 48 and 50, where the same class of people live in greater swarms (161, according to the record), but under good management, and in decent quarters, the hearse called that year only twice, once for a baby.", "Riis, cap. 5")}
      <p>La comparación está elegida con cuidado: ‘the same class of people’, más apiñados, en mejores edificios. Responde al lector que culparía a los inquilinos y atribuye la causa a la vivienda. El coche fúnebre que llega ‘only twice’ es un detalle que crea un ambiente que las estadísticas solas no podrían crear.</p>
`,
    cam: { target: [ST.kinds + 1.7, 0.8, 0], az: 16, el: 26, dist: 26 }, lit: 'ev_expert', look: {}, scene: 'kinds',
    fig: "Para qué sirve cada tipo",
  },
  {
    kicker: "4.A · evidencia suficiente", title: "Suficiente, y al punto", sub: "pertinente, específica, suficiente",
    body: `
      <p class="lede">Un argumento eficaz contiene evidencia suficiente; la evidencia es suficiente cuando su cantidad y su calidad dan un apoyo adecuado al argumento.</p>
      <p>Cuentan tanto la cantidad como la calidad. Tres piezas débiles no suman una fuerte. Somete cada pieza de evidencia a cuatro preguntas:</p>
      <ul>
        <li><b>Pertinente</b>: ¿tiene que ver con esta afirmación, o con algo cercano? En la figura, la afirmación 2 es ‘${M.SAG.claim}’ Uno de sus bloques (en rojo) es ‘${M.SAG.weak}’ Quizá sea cierto, pero trata de dinero, no de carreteras. Un lector cuidadoso lo deja de lado, como lo saca la figura, y la afirmación queda con muy poco: se hunde, y la tesis se inclina con ella.</li>
        <li><b>Específica</b>: ¿nombra un momento, un lugar, un número, una persona? ‘Many students are tired’ es general; ‘in a survey of our ${M.SURVEY.n.toLocaleString('en-US')} students, ${Math.round(100 * M.SURVEY.under7)}% sleep under seven hours’ es específica.</li>
        <li><b>Exacta y creíble</b>: ¿es verdadera, y su fuente está en posición de saberlo?</li>
        <li><b>Representativa</b>: ¿es típica, o es un caso llamativo disfrazado de patrón? Un choque es una anécdota, no una tendencia.</li>
      </ul>
      <p>La rúbrica del ensayo (fila B) usa la misma escala. La evidencia ‘mostly general’ gana ${M.RUBRIC.general} punto de ${M.RUBRIC.rowB}; se necesita ‘specific evidence to support all claims in a line of reasoning’ para llegar a ${M.RUBRIC.specific} o ${M.RUBRIC.rowB}.</p>
      <p>Luego se desliza un bloque pertinente y específico (en azul), y la afirmación 2 vuelve a quedar nivelada.</p>
`,
    cam: { target: [ST.sag + 1, 2.6, 0], az: -18, el: 14, dist: 40 }, lit: 'weak', look: {}, scene: 'sag',
    fig: "Saca el bloque irrelevante",
  },
  {
    kicker: "3.B · la tesis", title: "La tesis", sub: "la afirmación principal y global",
    body: `
      <p class="lede">Una tesis es la afirmación principal y global que un escritor busca defender o probar mediante un razonamiento respaldado por evidencia.</p>
      <p>Todo argumento tiene una tesis, pero no todo argumento la enuncia en una sola oración. La tesis de un escritor no es necesariamente una sola oración ni un enunciado explícito, y puede requerir una lectura minuciosa del texto para identificarla; cuando se expresa directamente, se llama <b>enunciado de tesis</b> (thesis statement).</p>
      <p>‘Civil Disobedience’ (1849), de Henry David Thoreau, abre con un lema famoso, pero el lema no es del todo su tesis:</p>
      ${q("I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” and when men are prepared for it, that will be the kind of government which they will have.", "Henry David Thoreau, ‘Civil Disobedience’ (1849)")}
      ${''}
      <p>Unos párrafos después la acota a aquello que de verdad va a defender:</p>
      ${q("But, to speak practically and as a citizen, unlike those who call themselves no-government men, I ask for, not at once no government, but <i>at once</i> a better government.", "Thoreau")}
      <p>Para encontrar una tesis, pregunta: ¿qué existe en todo lo demás de este texto para probar? La tesis suele estar en la introducción, pero puede aparecer tarde, repartirse en dos oraciones o quedar implícita. Una tesis tampoco es el tema general (el gobierno) ni el tema particular (cuánto gobierno necesitamos); es la postura del escritor sobre él.</p>
`,
    cam: { target: [ST.arch, 4.0, 0], az: 10, el: 8, dist: 38 }, lit: 'thesis', look: {}, scene: 'arch',
    fig: "La tesis descansa sobre sus afirmaciones",
  },
  {
    kicker: "3.B · anticipar la estructura", title: "Una tesis que anticipa", sub: "las afirmaciones por venir, en orden",
    body: `
      <p class="lede">Un enunciado de tesis puede anticipar la línea de razonamiento de un argumento: las afirmaciones por venir y su orden.</p>
      <p>En la figura, la tesis lleva tres pilares fantasma antes de que exista ninguna afirmación: son promesas. Luego las afirmaciones se elevan hasta ellos: primero, después, por último.</p>
      <p>Mary Wollstonecraft le cuenta a sus lectores cómo estará construido su libro:</p>
      ${q("This discussion naturally divides the subject. I shall first consider women in the grand light of human creatures, who, in common with men, are placed on this earth to unfold their faculties; and afterwards I shall more particularly point out their peculiar designation.", "Mary Wollstonecraft, <i>A Vindication of the Rights of Woman</i> (1792), introducción")}
      ${''}
      <p>John Stuart Mill hace lo mismo al comienzo de un capítulo, y enuncia su postura en el mismo aliento:</p>
      ${q("It is necessary to consider separately these two hypotheses, each of which has a distinct branch of the argument corresponding to it. We can never be sure that the opinion we are endeavouring to stifle is a false opinion; and if we were sure, stifling it would be an evil still.", "John Stuart Mill, <i>On Liberty</i> (1859), cap. 2")}
      ${''}
      <p>Las dos hipótesis son que la opinión silenciada puede ser verdadera, y que, aunque sea falsa, silenciarla hace daño. Cada una se convierte en una rama del capítulo.</p>
      <p>Anticipar está permitido, no es obligatorio. El CED es explícito: esto no quiere decir que un enunciado de tesis deba enumerar los puntos de un argumento, los aspectos que se analizarán o la evidencia específica que se usará. Una tesis que solo enumera (‘This essay will discuss X, Y and Z’) anticipa sin tomar una postura, y no gana nada.</p>
`,
    cam: { target: [ST.preview, 3.0, 0], az: -10, el: 12, dist: 42 }, lit: 'pthesis', look: {}, scene: 'preview',
    fig: "La tesis promete sus afirmaciones",
  },
  {
    kicker: "4.B · una tesis defendible", title: "Una tesis que requiere defensa", sub: "ni un hecho, ni el prompt, ni los dos lados",
    body: `
      <p class="lede">En cada ensayo, la fila A de la rúbrica vale un punto: una tesis que presenta una postura defendible en respuesta al prompt.</p>
      <p>La figura prueba cuatro posibles tesis para un prompt, ‘${M.PROMPT}’ Solo una necesita afirmaciones debajo:</p>
      <ul>
        ${M.THESES.map(t => `<li>‘${t.text}’ <i>${t.kind}</i>.</li>`).join('')}
      </ul>
      <p>Las reglas de decisión de la rúbrica nombran las maneras de perder el punto: la tesis solo repite el prompt; no toma ninguna postura, o la postura es vaga o hay que inferirla; enuncia un hecho obvio en lugar de hacer una afirmación que requiera defensa; o simplemente dice que hay pros y contras.</p>
      <p>Para escribir una que gane el punto:</p>
      <ul>
        <li><b>Responde la pregunta que hace el prompt</b>, con tus propias palabras, y con un lado.</li>
        <li><b>Hazla discutible</b>: un lector razonable podría no estar de acuerdo.</li>
        <li><b>Agrega una razón</b> (‘because …’) si puedes. Una tesis puede establecer una línea de razonamiento, pero no tiene que hacerlo para ganar el punto.</li>
        <li><b>Colócala donde un lector la encuentre</b>. Puede estar en cualquier parte, y puede ser más de una oración si las oraciones están juntas, pero el final de la introducción es el lugar seguro.</li>
      </ul>
      <p>Una tesis puede ser compleja sin quedarse en la cerca: ‘Later start times help most students, but only if bus routes are redrawn to match’ toma una postura y la matiza.</p>
`,
    cam: { target: [ST.defend, 4.2, 0], az: -10, el: 12, dist: 44 }, lit: 'candidate', look: {}, scene: 'defend',
    fig: "Solo una necesita sostén",
  },
  {
    kicker: "4.A · afirmación, evidencia, comentario", title: "El párrafo de desarrollo", sub: "afirmación, evidencia y el comentario que las une",
    body: `
      <p class="lede">El uso eficaz de la evidencia emplea el comentario para establecer una relación lógica entre la evidencia y la afirmación que respalda.</p>
      <p>Un párrafo de desarrollo tiene tres partes que trabajan, y la figura las apila: la afirmación arriba, la evidencia abajo y el <b>comentario</b> (commentary, en rojo) en medio. Sin comentario, la afirmación flota sobre su evidencia, sin sujeción. El comentario es lo que las ata.</p>
      <ol class="passage">
        <li><b>Afirmación.</b> ${M.PARA.claim}</li>
        <li><b>Evidencia.</b> ${M.PARA.evidence} (un distrito hipotético)</li>
        <li><b>Comentario.</b> ${M.PARA.commentary}</li>
      </ol>
      <p>El comentario no es un resumen de la evidencia (‘This shows that crashes went down’). Responde a <i>so what</i> (¿y eso qué?): por qué esta evidencia prueba esta afirmación, qué descarta, qué debería creer ahora el lector. Una buena prueba: tapa la evidencia; si la oración que queda aún explica algo que la evidencia sola no decía, es comentario.</p>
      <p>La fila B lo califica directamente. Una respuesta que ‘summarizes the evidence but does not explain how the evidence supports the argument’ gana ${M.RUBRIC.general} punto; una que ‘consistently explains how the evidence supports a line of reasoning’ gana ${M.RUBRIC.rowB}.</p>
      <p>Una proporción aproximada para un párrafo de desarrollo: una afirmación, una o dos piezas de evidencia y al menos tanto comentario como evidencia.</p>
`,
    cam: { target: [ST.para, 2.4, 0], az: -14, el: 12, dist: 30 }, lit: 'commentary', look: {}, scene: 'para',
    fig: "El comentario ata la evidencia a la afirmación",
  },
  {
    kicker: "4.A · uso de fuentes", title: "Fuentes, integradas y citadas", sub: "citar, parafrasear, resumir; atribuir cada una",
    body: `
      <p class="lede">Los escritores relacionan el material de las fuentes con su propio argumento integrando sintácticamente información citada, parafraseada o resumida de una o más fuentes dentro de sus propias ideas.</p>
      <p>En la figura, tres fuentes hipotéticas envían cada una un hilo (rojo) al argumento, y cada hilo termina en una cita. Tres maneras de traer una fuente:</p>
      <ul>
        <li><b>Cita textual</b> (quotation): las palabras exactas de la fuente, dentro de tu oración: Crash records show that the change ‘coincided with a decline’ (Source A).</li>
        <li><b>Paráfrasis</b> (paraphrase): un pasaje reformulado con tus palabras, más o menos de la misma extensión que el original.</li>
        <li><b>Resumen</b> (summary): la idea principal de la fuente, mucho más corta.</li>
      </ul>
      <p>Uses la que uses, los escritores introducen el material de las fuentes usando el comentario para integrarlo adecuadamente en su línea de razonamiento, y deben reconocer las palabras, ideas, imágenes, textos y demás propiedad intelectual de otros mediante la <b>atribución</b> (attribution), la cita o la referencia.</p>
      <p>Cómo elegir entre fuentes (el ensayo de síntesis, en el capítulo 5, lo desarrolla por completo):</p>
      <ul>
        <li>Algunas fuentes son más fiables o creíbles que otras. Pregunta quién la escribió, qué sabe y qué gana con ello.</li>
        <li>Una <b>postura</b> (position) y una <b>perspectiva</b> (perspective) son cosas distintas. Dos fuentes pueden tomar la misma postura desde perspectivas diferentes: un investigador de seguridad vial y un padre que conduce un autobús pueden ambos preferir horarios de entrada más tardíos por razones distintas.</li>
        <li>Los argumentos más sólidos reconocen los sesgos y las limitaciones de su material y los tienen en cuenta. El grado en que una fuente considera o no otras posturas refleja el grado en que está sesgada.</li>
        <li>La <b>síntesis</b> (synthesis) requiere considerar, explicar e integrar los argumentos de otros dentro del propio: selecciona la información más pertinente y combina material de las fuentes adecuado y específico como parte de tu argumento, no un recorrido por las fuentes una por una.</li>
      </ul>
`,
    cam: { target: [ST.sources, 1.6, 0], az: -8, el: 22, dist: 42 }, lit: 'cite', look: {}, scene: 'sources',
    fig: "Cada fuente, entretejida y etiquetada",
  },
  {
    kicker: "3.C · matizar una afirmación", title: "Matizar con modificadores", sub: "recortar una afirmación a lo que la evidencia puede sostener",
    body: `
      <p class="lede">Como los argumentos suelen formar parte de un discurso en curso, los argumentos eficaces a menudo evitan expresar afirmaciones, razonamientos y evidencia en términos absolutos.</p>
      <p>No comprender las complejidades de un tema o de un asunto puede llevar a la <b>simplificación excesiva</b> (oversimplification) o a las <b>generalizaciones</b> (generalizations). En la figura, la afirmación ‘${M.QUALIFY.absolute}’ se pasa de su respaldo por ambos lados, y el exceso (en rojo) se cae. Los modificadores la recortan a lo que los pilares pueden sostener: ‘${M.QUALIFY.qualified}’</p>
      <p>Los escritores pueden usar estratégicamente palabras, frases y cláusulas como <b>modificadores</b> (modifiers) para matizar o limitar el alcance de un argumento:</p>
      <table class="data">
        <tr><th>palabras</th><td>${M.MODIFIERS.words.join(', ')}</td></tr>
        <tr><th>frases</th><td>${M.MODIFIERS.phrases.join('; ')}</td></tr>
        <tr><th>cláusulas</th><td>${M.MODIFIERS.clauses.join('; ')}</td></tr>
      </table>
      <p>Thoreau, unas líneas después del inicio de ‘Civil Disobedience’, matiza con precisión:</p>
      ${q("Government is at best but an expedient; but most governments are usually, and all governments are sometimes, inexpedient.", "Thoreau, ‘Civil Disobedience’ (1849)")}
      ${''}
      <p>‘At best’, ‘most … usually’, ‘all … sometimes’: cada modificador fija exactamente el tamaño de la afirmación. ‘All governments are inexpedient’ sería fácil de refutar; ‘all governments are sometimes inexpedient’ es difícil de negar.</p>
      <p>Matizar no es debilitar. Una afirmación matizada es una que el escritor puede defender por completo; una absoluta invita al único contraejemplo que la derriba. Matizar de más (‘it might perhaps sometimes be possible’) es el fallo opuesto: una afirmación demasiado pequeña para importar.</p>
`,
    cam: { target: [ST.qualify, 3.6, 0], az: -10, el: 10, dist: 42 }, lit: 'overreach', look: {}, scene: 'qualify',
    fig: "Recortada para ajustarse a su respaldo",
  },
  {
    kicker: "3.C · contraargumentos", title: "Contraargumento, concesión, refutación", sub: "responder al otro lado",
    body: `
      <p class="lede">Los escritores aumentan su credibilidad cuando refutan, rebaten o conceden argumentos opuestos y evidencia contradictoria.</p>
      <p>Un <b>contraargumento</b> (counterargument) es una afirmación opuesta, o evidencia en contra de la tuya. En la figura empuja desde un lado (rojo). El escritor puede responderle de tres maneras, y el CED define cada una:</p>
      <ul>
        <li><b>Conceder</b> (concede): aceptar como correcta toda una postura o afirmación contraria o una parte de ella, estar de acuerdo en que es correcta en otro conjunto de circunstancias, o reconocer las limitaciones del propio argumento. La figura cede una pieza.</li>
        <li><b>Rebatir</b> (rebut): ofrecer una perspectiva contrastante sobre un argumento y su evidencia, o aportar evidencia alternativa, para proponer que toda una afirmación contraria o una parte de ella no es válida. La figura se apuntala.</li>
        <li><b>Refutar</b> (refute): demostrar, con evidencia, que toda una postura o afirmación contraria o una parte de ella no es válida. Una rebatida responde; una refutación prueba.</li>
      </ul>
      <p>Thomas Paine, al argumentar a favor de la independencia de Estados Unidos en 1776, hace las tres cosas en dos párrafos:</p>
      ${q("I have heard it asserted by some, that as America hath flourished under her former connexion with Great-Britain, that the same connexion is necessary towards her future happiness, and will always have the same effect. Nothing can be more fallacious than this kind of argument. We may as well assert that because a child has thrived upon milk, that it is never to have meat, or that the first twenty years of our lives is to become a precedent for the next twenty.", "Thomas Paine, <i>Common Sense</i> (1776)")}
      ${q("But she has protected us, say some. That she has engrossed us is true, and defended the continent at our expence as well as her own is admitted, and she would have defended Turkey from the same motive, viz. the sake of trade and dominion.", "Paine")}
      ${''}
      <p>‘I have heard it asserted by some’ y ‘say some’ introducen los contraargumentos; ‘Nothing can be more fallacious’ y la analogía de la leche y la carne rebaten el primero. ‘Is true … is admitted’ concede el hecho de la protección, y el giro (‘from the same motive’) rebate lo que se pretendía probar con ella: Gran Bretaña protegió su comercio, no a Estados Unidos.</p>
      <p>Pueden usarse transiciones para introducir contraargumentos: <i>some argue</i>, <i>critics claim</i>, <i>admittedly</i>, <i>granted</i>, <i>of course</i>, <i>it is true that</i>, seguidas del giro: <i>but</i>, <i>yet</i>, <i>however</i>, <i>even so</i>. No todos los argumentos abordan explícitamente un contraargumento.</p>
`,
    cam: { target: [ST.counter - 2.5, 3.0, 0], az: -12, el: 12, dist: 46 }, lit: 'push', look: {}, scene: 'counter',
    fig: "Un empujón, una pieza cedida, un apuntalamiento",
  },
  {
    kicker: "4.C · matizar tu propia afirmación", title: "Conceder en tu propia escritura", sub: "admitir un punto y luego darle la vuelta",
    body: `
      <p class="lede">The exam asks you to qualify a claim using modifiers, counterarguments, or alternative perspectives. The most useful sentence shape for it is the concession followed by a turn.</p>
      <p>Dwight Eisenhower’s farewell address (1961) concedes and turns in two short sentences, about a defense industry he had helped build:</p>
      ${q("We recognize the imperative need for this development. Yet we must not fail to comprehend its grave implications.", "Dwight D. Eisenhower, Farewell Address, January 17, 1961")}
      ${q("In the councils of government, we must guard against the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.", "Eisenhower")}
      ${''}
      <p>The concession (‘imperative need’) costs him nothing he needs: he never argued against having a defense industry. The turn (‘Yet’) carries his real claim. And the modifiers in the second sentence set its size: not all influence, but ‘unwarranted influence’; not only influence someone seeks, but ‘whether sought or unsought’.</p>
      <p>Three moves for your own essays:</p>
      <ul>
        <li><b>Concede, then turn</b>: <i>Although</i> early start times let students work afternoon jobs, <i>the</i> lost sleep costs more than the extra hours earn.</li>
        <li><b>Set conditions</b>: Later start times help most, <i>provided</i> bus routes are redrawn.</li>
        <li><b>Name a perspective</b>: <i>For a student who drives to school</i>, the change is a matter of safety, not comfort.</li>
      </ul>
      <p>In the figure the rebuttal (blue) braces the structure after the concession has been given up. A concession you cannot answer is not a concession; it is the other side’s win. Concede only what you can afford, and always turn.</p>`,
    cam: { target: [ST.counter - 4, 2.8, 0], az: 18, el: 10, dist: 36 }, lit: 'brace', look: {}, scene: 'counter',
    fig: "Concede lo que puedas permitirte, y luego apuntala",
  },
  {
    kicker: "3.C · perspectivas alternativas", title: "Una conversación en curso", sub: "evidencia que apoya, complementa o contradice",
    body: `
      <p class="lede">Entrar de manera eficaz en una conversación en curso sobre un tema significa abordar las posturas que ya se han considerado y discutido.</p>
      <p>Mill defiende que se debe conocer el otro lado mejor que casi cualquier escritor desde entonces:</p>
      ${q("He who knows only his own side of the case, knows little of that. His reasons may be good, and no one may have been able to refute them. But if he is equally unable to refute the reasons on the opposite side; if he does not so much as know what they are, he has no ground for preferring either opinion.", "John Stuart Mill, <i>On Liberty</i> (1859), cap. 2")}
      ${''}
      <p>La evidencia y las fuentes <b>apoyarán</b> (support), <b>complementarán</b> (complement) o <b>contradirán</b> (contradict) la tesis de un escritor. En la figura llegan tres bloques nuevos:</p>
      <ul>
        ${M.NEWEV.map(e => `<li><b>${e.name}</b>: ${e.text}.</li>`).join('')}
      </ul>
      <p>El apoyo añade peso a una afirmación ya hecha; un complemento añade una razón nueva; una contradicción cae bajo la parte de la tesis que pretendía demasiado (rojo), y se hunde. Considerar y usar evidencia nueva puede requerir revisar el enunciado de tesis y/o cambiar la línea de razonamiento. Así, ‘${M.REVISED.before}’ se convierte en ‘${M.REVISED.after}’</p>
      <p>Una <b>perspectiva alternativa</b> (alternative perspective) es una manera distinta de ver el asunto (la del conductor del autobús, la del entrenador, la del padre que trabaja de noche), no solo la postura contraria. Nombrar una y mostrar dónde tu afirmación sigue valiendo, o dónde no, es una manera de matizar una afirmación, y es uno de los movimientos que premia el punto de sofisticación (fila C): ‘identifying and exploring complexities or tensions’.</p>
`,
    cam: { target: [ST.revise + 1.5, 3.0, 0], az: -14, el: 14, dist: 44 }, lit: 'rcontradict', look: {}, scene: 'revise',
    fig: "Evidencia nueva, y una tesis revisada",
  },
  {
    kicker: "3.A · preguntas de lectura", title: "Preguntas de lectura sobre afirmaciones", sub: "la afirmación, la evidencia y para qué sirve",
    body: `
      <p class="lede">Cerca de la mitad de la Sección I son preguntas de lectura sobre dos pasajes. Las preguntas sobre afirmaciones y evidencia vienen en algunas formas reconocibles.</p>
      <ul>
        <li><b>Identificar la afirmación</b>: ‘Which of the following best states the writer’s claim in lines 12–18?’ o ‘the writer’s position on …’. Elige la opción que enuncia una postura que el pasaje defiende, no un detalle suelto ni el tema.</li>
        <li><b>La función de la evidencia</b>: ‘The example in the third paragraph serves primarily to …’. La respuesta nombra lo que la evidencia hace por una afirmación (ilustra, apoya, refuta, matiza), no solo lo que dice.</li>
        <li><b>Tipo de evidencia</b>: ‘In lines 20–24 the writer relies chiefly on …’ (anécdota, estadísticas, testimonio de un experto, analogía).</li>
        <li><b>La tesis y su anticipo</b>: ‘Which of the following best describes the overarching thesis?’ o ‘The first paragraph prepares the reader for …’.</li>
        <li><b>Matización</b>: ‘The writer qualifies the claim in line 9 by …’, o ‘the phrase “at best” serves to …’ (limitar, conceder, reconocer).</li>
        <li><b>Contraargumento</b>: ‘In lines 30–35 the writer addresses the objection that …’; ‘the writer concedes that … but argues …’.</li>
      </ul>
      <p>Hábitos que ayudan:</p>
      <ul>
        <li>Antes de leer las opciones, di con tus palabras qué hacen esas líneas en el argumento.</li>
        <li>Una opción puede ser cierta respecto del pasaje y aun así ser incorrecta para la pregunta: describe otro párrafo, o lo que dice la evidencia en lugar de lo que hace.</li>
        <li>Fíjate en los verbos y en el tamaño. ‘Proves’, ‘always’, ‘rejects entirely’ suelen ser más fuertes que el pasaje; ‘suggests’, ‘acknowledges’, ‘qualifies’ suelen corresponder a un escritor cuidadoso.</li>
      </ul>
`,
    cam: { target: [ST.arch, 2.4, 0], az: 24, el: 22, dist: 44 }, lit: 'claims', look: {}, scene: 'arch',
    fig: "Encuentra cada parte y lo que sostiene",
  },
  {
    kicker: "4.A · preguntas de escritura", title: "Preguntas de escritura sobre la evidencia", sub: "qué evidencia respalda mejor la afirmación",
    body: `
      <p class="lede">Las preguntas de escritura te dan el borrador de un estudiante con oraciones numeradas y te piden revisarlo como el escritor pretende. Las de afirmaciones y evidencia están entre las más frecuentes.</p>
      <ul>
        <li><b>Best supports</b> (respalda mejor): ‘The writer wants to add evidence to support the claim in sentence 4. Which of the following best accomplishes this goal?’ La respuesta es específica y pertinente para esa afirmación, no para el tema del trabajo en general.</li>
        <li><b>Best establishes the position</b> (establece mejor la postura): ‘Which version of sentence 3 best establishes the writer’s position on the main argument?’ Lee primero todo el borrador: la versión correcta enuncia la afirmación que defiende el resto del borrador.</li>
        <li><b>Ampliar una concesión</b> o <b>introducir un contraargumento</b>: la respuesta enuncia con justicia la afirmación del otro lado, sobre el mismo asunto.</li>
        <li><b>Matizar una afirmación</b>: la respuesta limita su alcance con un modificador que la evidencia del borrador justifica.</li>
      </ul>
      <p>En la figura se ofrecen tres opciones para el hueco bajo una afirmación (en rojo), ‘${M.SAG.claim}’:</p>
      <ul>
        ${M.CHOICES.map(c => `<li><b>${c.name}</b>: ‘${c.text}’</li>`).join('')}
      </ul>
      <p>El bloque demasiado general trata del tema pero no llega a la afirmación: cansado no es lo mismo que inseguro. El bloque fuera de la afirmación trata de un beneficio distinto. Solo el tercero trata de los conductores adolescentes y de la seguridad, y es lo bastante específico para contar.</p>
      <p>Las trampas se repiten: una opción que es verdadera pero se sale de la afirmación; una que es pertinente pero vaga; una que es vívida pero no representativa; una que apoya la postura contraria; una que solo repite la afirmación con otras palabras.</p>
`,
    cam: { target: [ST.choose + 3, 2.8, 0], az: -12, el: 14, dist: 36 }, lit: 'fit', look: {}, scene: 'choose',
    fig: "¿Qué bloque encaja con la afirmación?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kind = s => M.EVIDENCE[M.turn(s, 'kinds', N).k];
const evPlate = e => ({ text: `${e.name}: ${e.def}.`, facts: () => [["se usa a menudo para", e.use], ["por ejemplo", e.eg]] });
export const PLATES = {
  evidence: { text: "Evidencia: aquello en lo que se apoyan las afirmaciones. Cada tipo tiene aquí su propia forma; bajo estas tres afirmaciones, seis piezas de seis tipos.", facts: () => [["tipos aquí", M.ARCH.flat().map(k => M.EV[k].name.toLowerCase()).join(', ')]] },
  claims: { text: "Afirmaciones: las razones por las que la tesis es verdadera, cada una una postura que necesita su propia defensa. En un ensayo, a menudo la oración temática de un párrafo de desarrollo.", facts: () => [['claims', `${M.ARCH.length}`], ["cada una sobre", "2 piezas de evidencia"]] },
  thesis: { text: "La tesis: la afirmación principal y global que todo el argumento existe para defender. Descansa sobre las afirmaciones, no directamente sobre la evidencia.", facts: s => [['now', M.archStep(M.U(s, 'arch')) || "bajando"]] },
  claim1: { text: "Una afirmación: una postura de la que un lector podría dudar. Sin evidencia es solo una opinión.", facts: s => [['now', M.pillarStep(M.U(s, 'pillar'))]] },
  support: { text: "Su evidencia: aquí, estadísticas y la opinión de un experto. La evidencia y/o el razonamiento son lo que defiende una afirmación.", facts: () => [['kinds', "estadísticas, opinión de expertos"]] },
  kinds: { text: `Los ${N} tipos de evidencia que enumera el CED, uno por mosaico. Cada uno se levanta por turno.`, facts: s => [['now', kind(s).name], ['', kind(s).def]] },
  ...Object.fromEntries(M.EVIDENCE.map(e => [`ev_${e.key}`, evPlate(e)])),
  held: { text: "Evidencia pertinente: tiene que ver con la afirmación bajo la que está.", facts: () => [['claim', M.SAG.claim]] },
  weak: { text: "Evidencia irrelevante: quizá cierta, pero sobre algo distinto de esta afirmación. Quitarla no cambia nada de lo que la afirmación necesita, y muestra qué la sostenía de verdad.", facts: () => [["dice", M.SAG.weak], ["la afirmación trata de", "la seguridad vial, no el dinero"]] },
  strong: { text: "Evidencia pertinente y específica: sobre esta afirmación, con un momento, un lugar o un número. Lo que la afirmación necesitaba desde el principio.", facts: () => [['sufficient', "cantidad y calidad juntas"]] },
  sagclaim: { text: "Dos afirmaciones bajo una parte de la tesis. Una afirmación está tan nivelada como su apoyo más débil, y la tesis se inclina con ella.", facts: s => [['now', M.sagStep(M.U(s, 'sag'))]] },
  pthesis: { text: "Una tesis que anticipa: sus pilares fantasma son las afirmaciones que promete, en el orden en que las nombra.", facts: () => [['order', M.PREVIEW.join(', ')], ['required?', "no: una tesis puede anticipar, no tiene que hacerlo"]] },
  ppillars: { text: "Las afirmaciones, cada una elevándose hasta el lugar que la tesis prometió. La línea de razonamiento sigue al anticipo.", facts: s => [["en su lugar", `${M.previewU(M.U(s, 'preview')).filter(v => v > 0.9).length} of ${M.PREVIEW.length}`]] },
  prompt: { text: "El prompt. Una tesis debe responderle, con una postura propia, no repetirlo.", facts: () => [['prompt', M.PROMPT]] },
  dpillars: { text: "Afirmaciones y evidencia: solo una tesis defendible las necesita. Un hecho ya descansa sobre el suelo.", facts: () => [["necesitada por", "una postura que alguien podría disputar"]] },
  candidate: { text: "Una posible tesis, puesta a prueba con la fila A.", facts: s => { const t = M.THESES[M.turn(s, 'defend', M.THESES.length).k]; return [['thesis', t.text], ['verdict', t.kind]]; } },
  pclaim: { text: "La afirmación: la oración temática, una postura que este párrafo va a probar.", facts: () => [['', M.PARA.claim]] },
  pevidence: { text: "La evidencia: respaldo específico y pertinente (aquí, los registros de choques de un distrito hipotético).", facts: () => [['', M.PARA.evidence]] },
  commentary: { text: "Comentario: la explicación del escritor de cómo y por qué la evidencia prueba la afirmación. Sin él, la afirmación flota.", facts: () => [['', M.PARA.commentary]] },
  essay: { text: "Tu argumento: las fuentes se usan dentro de él, no en su lugar.", facts: () => [["fuentes citadas", `${M.SOURCES.length}`]] },
  ...Object.fromEntries(M.SOURCES.map(sr => [`src${sr.key}`, { text: `${sr.name}: ${sr.what} (hipotético).`, facts: () => [["traída por", sr.mode], ['perspective', sr.perspective]] }])),
  cite: { text: "Cita: cada cita textual, paráfrasis o resumen atribuido a su fuente. En el ensayo de síntesis, (Source A) o la descripción de la fuente.", facts: s => [['cited', `${Math.min(3, Math.floor(M.srcU(M.U(s, 'sources')).n + 0.05))} of ${M.SOURCES.length}`]] },
  gap: { text: "Una afirmación a la que le falta un apoyo, inclinada hacia el hueco.", facts: () => [['claim', M.SAG.claim]] },
  ...Object.fromEntries(M.CHOICES.map(c => [c.key, { text: `${c.name}: ‘${c.text}’`, facts: () => [["¿encaja?", c.key === 'fit' ? "sí: sobre la afirmación y específica" : c.key === 'general' ? "no: sobre el tema, demasiado vaga para llegar a la afirmación" : "no: sobre otro beneficio"]] }])),
  qpillars: { text: "El respaldo: dos afirmaciones sobre su evidencia. Una afirmación puede ser así de amplia, y no más.", facts: () => [['evidence', "4 piezas"]] },
  qslab: { text: "La afirmación matizada, recortada con modificadores a lo que sostiene la evidencia.", facts: () => [['qualified', M.QUALIFY.qualified]] },
  overreach: { text: "El exceso: una afirmación absoluta que se pasa de su respaldo. Un solo contraejemplo la derribaría.", facts: () => [['absolute', M.QUALIFY.absolute], ["recortar con", M.MODIFIERS.words.slice(0, 5).join(', ')]] },
  cstruct: { text: "Un argumento: dos afirmaciones bajo una tesis.", facts: s => [['now', M.counterStep(M.U(s, 'counter'))]] },
  push: { text: "Un contraargumento: una afirmación opuesta, o evidencia contradictoria, que presiona sobre la tesis.", facts: () => [["introducido por", "some argue, critics claim, it is said"]] },
  concede: { text: "Una concesión: aceptar como correcta una parte del otro lado, o correcta en otras circunstancias, o admitir un límite del propio argumento.", facts: () => [['signals', "admittedly, granted, it is true that"]] },
  brace: { text: "Una rebatida: una perspectiva contrastante o evidencia alternativa que muestra que la afirmación contraria, o una parte, no es válida. Con evidencia que lo pruebe, una refutación.", facts: () => [['signals', "but, yet, however, even so"]] },
  rthesis: { text: "La tesis, antes y después de la evidencia nueva.", facts: s => { const p = M.reviseU(M.U(s, 'revise')); return [['now', p.fix > 0.5 && p.back < 0.5 ? M.REVISED.after : M.REVISED.before]]; } },
  rcut: { text: "Lo que la tesis pretendía demasiado: “every” high school. La evidencia contradictoria muestra dónde no se sostiene.", facts: () => [['before', M.REVISED.before], ['after', M.REVISED.after]] },
  ...Object.fromEntries(M.NEWEV.map(e => [`r${e.key}`, { text: `Evidencia nueva que ${e.name.toLowerCase()} la tesis.`, facts: () => [['', e.text]] }])),
};
