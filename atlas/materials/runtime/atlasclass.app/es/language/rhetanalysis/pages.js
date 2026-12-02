// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The passage is Roosevelt's own words (source in model.js); the
// prompt, theses, paragraphs and the sample essay are written for Atlas and the pages say so. Rubric wording is the
// College Board's scoring rubric for Question 2 (effective Fall 2019) and the CED (effective Fall 2024).
import * as M from './model.js';
import { ST } from './world.js';

const { EXAM, ROWS, SENT, CHOICES, MOVES, BODIES, THESES, CHAIN, BANDS, ESSAY, SCORE, TRAPS } = M;
// a quotation set off like an equation, with its source
const q = (t, who) => `<blockquote style="border-left: 1px solid var(--mid); margin: 0 0 14px; padding-left: 14px; font: 17px/1.45 var(--serif); color: var(--strong)">${t}${who ? `<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span>` : ''}</blockquote>`;
// a student's (Atlas-written) writing, set as a draft
const draft = (t, who = "escrito para Atlas") => `<div style="border: 1px dashed var(--faint); border-radius: 8px; padding: 10px 14px; margin: 0 0 14px; font: 16px/1.5 var(--serif); color: var(--strong)">${t}<br><span style="font: 11px var(--mono); color: var(--muted)">${who}</span></div>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const stable = M.PROMPT_STABLE.replace(/\[[^\]]+\]/g, m => `<i>${m}</i>`);
const tasks = `<ul>${M.PROMPT_TASKS.map(t => `<li>${t}</li>`).join('')}</ul>`;
const passage = `<ol class="passage">${SENT.map((s, i) => `<li${i && s.p !== SENT[i - 1].p ? ' class="pp"' : ''}>${s.text}</li>`).join('')}</ol>`;
const prompt = `${q(`${M.BACKGROUND} ${M.TASK}`, "una consigna de la Pregunta 2 escrita para Atlas")}<p>In your response you should do the following:</p>${tasks}`;
const range = m => `${m.a}–${m.b}`;
const pts = n => `${n} ${n === 1 ? 'point' : 'points'}`;
const B = k => BANDS[k];
const pace = M.PACE.reduce((a, p) => a + p[1], 0);

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "El ensayo de análisis retórico", sub: "Pregunta 2: qué hace un autor, y por qué",
    body: `
      <p class="lede">Question 2 hands you a passage of nonfiction, ${EXAM.words[0]} to ${EXAM.words[1]} words long, and asks what choices its writer made and why those choices work on the people the writer was addressing.</p>
      <p>The figure lays a whole passage on the table: the opening of Franklin D. Roosevelt’s first inaugural address, ${M.WORDS} words in ${SENT.length} sentences, one grey bar for each stretch of a line. A reader’s highlighter lights one choice at a time in red. Then two blue threads run from it, one to the writer’s purpose and one to the audience.</p>
      <p>A <b>rhetorical analysis</b> is an essay about those threads. Highlighting is only where it starts. The points come from explaining how each choice serves the writer’s purpose with that audience.</p>
      ${tbl(['row', 'scores', 'points'], ROWS.map(r => [r.key, r.name.toLowerCase(), `0–${r.max}`]))}
      <p>The essay is worth ${EXAM.points} points. The three essays of Section II share ${EXAM.section}, including a ${EXAM.reading}-minute reading period, and make up ${EXAM.weight}% of the exam score. About ${EXAM.minutes} minutes per essay is the recommended pace.</p>
      <p>This chapter follows the essay in the order you write it: the prompt, the situation, the choices, a thesis, a plan, evidence and commentary, each rubric row, and a full sample essay on the Roosevelt passage, scored row by row. It puts to work the skills of Chapters 1 to 4: the rhetorical situation, introductions and conclusions, claims and theses, the line of reasoning and commentary, and style.</p>`,
    cam: { target: [ST.strip + 3.2, 0.6, 0.4], az: -12, el: 44, dist: 64 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "Una elección, y para qué sirve",
  },
  {
    kicker: "P2 · la consigna", title: "El prompt", sub: "redacción fija, y la línea que la precede",
    body: `
      <p class="lede">Toda consigna de la Pregunta 2 usa las mismas palabras. Solo cambian las partes entre corchetes de un año a otro.</p>
      ${q(`<i>[Background on the rhetorical situation].</i> ${stable}`, "redacción fija de la consigna, CED de AP English Language")}
      <p>Debajo vienen cinco tareas, las mismas cada año:</p>
      ${tasks}
      <p>La línea antes de “Read the passage carefully” es el <b>contexto</b> (background): una o dos oraciones sobre quién escribió el pasaje, cuándo, para quién y en qué ocasión. Trátala como evidencia. Te da la situación retórica antes de que leas una palabra del pasaje, y se espera que la uses. Aquí tienes una consigna para el pasaje de este capítulo:</p>
      ${q(`${M.BACKGROUND} ${M.TASK}`, "una consigna de la Pregunta 2 escrita para Atlas")}
      ${tbl(["del contexto", ''], M.FACTS.map(f => [f.name, f.val]))}
      <p>Lee también con atención el final de la oración de la tarea. “To convey his message about the crisis” te dice a qué debe ligarse cada elección. Algunas consignas nombran el mensaje directamente, como la muestra del CED: “to convey her message that perseverance can make a difference.” Una tesis que solo repite esa frase replantea la consigna. La tuya tiene que decir cómo llega el autor hasta ahí.</p>
      <p>Una manera de repartir los ${pace} minutos:</p>
      ${tbl(['step', 'minutes'], M.PACE.map(p => [p[0], p[1]]))}
      <p>La figura ilumina en rojo la línea de contexto. Sus cuatro datos se despegan de la tarjeta uno a uno y se asientan en el tablero de la situación retórica.</p>`,
    cam: { target: [ST.prompt + 1.2, 0.4, 0.2], az: -6, el: 50, dist: 46 }, lit: 'background', look: {}, scene: 'prompt',
    fig: "La línea de contexto, leída como evidencia",
  },
  {
    kicker: "P2 · la situación retórica", title: "Leer para captar la situación", sub: "exigencia, audiencia, propósito, contexto",
    body: `
      <p class="lede">Antes de buscar elecciones, lee el pasaje una vez para captar su situación. Una elección solo se puede explicar frente a ella.</p>
      <p>La <b>situación retórica</b> de un texto es su exigencia, propósito, audiencia, autor, contexto y mensaje, tomados en conjunto.</p>
      <ul>
        <li>La <b>exigencia</b> (exigence) es lo que lleva al autor a escribir, y a escribir ahora.</li>
        <li>El <b>propósito</b> es lo que el autor espera lograr. Un texto puede tener más de uno.</li>
        <li>La <b>audiencia</b> tiene creencias, valores, necesidades y antecedentes, compartidos e individuales.</li>
        <li>El <b>contexto</b> es el tiempo, el lugar y la ocasión.</li>
      </ul>
      ${tbl(['', "Roosevelt, 1933"], [['writer', M.SITUATION.writer], ['audience', M.SITUATION.audience], ['exigence', M.SITUATION.exigence], ['purpose', M.SITUATION.purpose], ['context', M.SITUATION.context]])}
      <p>Busca el propósito en el propio pasaje, no solo en la consigna. Roosevelt lo enuncia dos veces. Está “convinced that you will again give that support to leadership” (oración 7), y termina: “This Nation asks for action, and action now” (oración ${SENT.length}). Todo lo que hay en medio puede leerse como preparación de esa petición.</p>
      <p>Luego pregunta qué cree, teme y necesita esta audiencia. Los autores eligen con esa imagen en mente. Los oyentes de Roosevelt habían perdido ahorros y empleos, desconfiaban de los bancos y ya habían oído a otros líderes prometer la recuperación. Necesitaban honestidad antes de poder aceptar la esperanza. Esa sola oración sobre la audiencia explicará casi todas las elecciones del pasaje.</p>
      <p>En la figura la exigencia se eleva en rojo desde el suelo del contexto. El autor responde con un mensaje, y cuando este llega a la audiencia aparece el propósito sobre ella, en azul.</p>`,
    cam: { target: [ST.situation, 1.2, 0.2], az: -10, el: 26, dist: 44 }, lit: 'exigence', look: {}, scene: 'situation',
    fig: "Quién, a quién, por qué ahora",
  },
  {
    kicker: "P2 · elecciones", title: "Elecciones, no recursos", sub: "nombra lo que hace el autor, y por qué",
    body: `
      <p class="lede">Una <b>elección retórica</b> es cualquier decisión que toma un autor para llegar a una audiencia: qué incluir, en qué orden, con qué palabras y en qué tipo de oración. Tu ensayo dice qué hace el autor, y por qué.</p>
      <ul>
        <li><b>Evidencia y ejemplos</b>: datos, anécdotas, un catálogo de detalles, una alusión a un texto que la audiencia conoce.</li>
        <li><b>Comparaciones</b>: símiles, metáforas, analogías y anécdotas, que funcionan solo si la audiencia las comparte y las entiende.</li>
        <li><b>Dicción y sintaxis</b>: la elección de palabras y la estructura de las oraciones, que moldean cómo la audiencia ve al autor.</li>
        <li><b>Métodos de desarrollo</b>: narración, causa y efecto, comparación y contraste, definición, descripción.</li>
        <li><b>Disposición</b>: qué va primero, qué se reserva, dónde gira el pasaje.</li>
      </ul>
      <p>El error común es la caza de recursos: “Roosevelt uses anaphora, metaphor and pathos.” Una etiqueta no explica nada por sí sola. La descripción que da la rúbrica de un ensayo de 1 punto es la de uno que menciona “rhetorical choices with little or no explanation.” Nombra un recurso si conoces su nombre, pero construye tu oración sobre un verbo que diga qué hace el autor.</p>
      ${tbl(['sentence', 'Roosevelt…', "una etiqueta, si quieres una", "por qué funciona"], CHOICES.map(c => [c.n, c.name, c.device, c.why]))}
      <p>Verbos que describen elecciones: concede, cataloga, contrasta, redefine, culpa, alude, retrasa, repite, elogia, se burla, advierte, invita. Cada uno lleva directo a un “por qué”.</p>
      <p>La figura recorre las cinco elecciones por turno. Cada resaltado levanta una etiqueta roja que nombra lo que hace Roosevelt, y los hilos azules la ligan a su propósito y a sus oyentes.</p>`,
    cam: { target: [ST.strip + 1.6, 0.4, -0.6], az: -6, el: 52, dist: 50 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "Cinco elecciones, una a la vez",
  },
  {
    kicker: "P2 · fila A de la rúbrica", title: "Una tesis que analiza elecciones", sub: "Fila A: un punto, y qué lo gana",
    body: `
      <p class="lede">La fila A vale un punto, para una respuesta que “responds to the prompt with a defensible thesis that analyzes the writer’s rhetorical choices.”</p>
      <p>Las reglas de decisión de la rúbrica dicen que una tesis no gana el punto si:</p>
      <ul>
        <li>solo replantea la consigna;</li>
        <li>no aborda las elecciones retóricas que hace el autor;</li>
        <li>describe o repite el pasaje en lugar de hacer una afirmación que requiera defensa.</li>
      </ul>
      <p>Y es generosa en todo lo demás. La tesis puede ocupar más de una oración, si las oraciones están cerca. Puede aparecer en cualquier parte del ensayo. Tiene que ser defendible: el pasaje debe contener al menos alguna evidencia que pueda respaldarla. No tiene que anticipar la estructura del ensayo ni enumerar sus puntos, y gana el punto aunque el resto del ensayo no la respalde bien.</p>
      ${tbl(["tesis (escrita para Atlas)", "Fila A"], [...THESES.map(t => [t.text, t.ok ? `1: ${t.why}` : `0: ${t.why}`]), ["Roosevelt uses ethos, pathos, and logos to convey his message.", "0: nombra categorías, pero no qué hace Roosevelt ni por qué"]])}
      <p>La tesis que gana el punto hace tres cosas: nombra lo que hace el autor (admite pérdidas y luego traslada la culpa), nombra el propósito al que sirven esas elecciones (confianza y luego apoyo) y nombra a la audiencia (una nación asustada). Una forma práctica: <i>Al [hacer qué], [el autor] [logra qué] con [quién].</i></p>
      <p>En la figura una tesis debe apoyarse en dos postes, una elección y un propósito. El replanteamiento no se apoya en ninguno y cae. El resumen alcanza solo el propósito y se inclina. La tesis analítica abarca ambos y se sostiene.</p>`,
    cam: { target: [ST.thesis, 2.8, 0], az: -6, el: 14, dist: 40 }, lit: 'thesisplank', look: {}, scene: 'thesis',
    fig: "Una tesis se apoya en una elección y un propósito",
  },
  {
    kicker: "P2 · organización", title: "Organizar el ensayo", sub: "por el movimiento del pasaje, o por elección",
    body: `
      <p class="lede">Dos planes funcionan bien. Elige uno antes de escribir tu primer párrafo de desarrollo.</p>
      <p><b>Por el movimiento del pasaje.</b> Sigue el pasaje en orden, con un párrafo de desarrollo para cada etapa, y explica por qué cada paso prepara el siguiente. El pasaje de Roosevelt avanza en cinco etapas:</p>
      ${tbl(['sentences', "Roosevelt"], MOVES.map(m => [range(m), m.name]))}
      <p>Este plan hace visible la línea de razonamiento, porque el orden del ensayo refleja el del propio pasaje. Las transiciones casi se escriben solas: “Having admitted the losses, Roosevelt next explains who caused them.”</p>
      <p><b>Por elección.</b> Dedica cada párrafo a una elección y reúne sus casos de todo el pasaje: ${BODIES.choice.map(b => `${b.name} (oraciones ${b.s.join(', ')})`).join('; ')}. La rúbrica lo permite; una respuesta puede rastrear “multiple instances of the same rhetorical choice if each instance further contributes to the argument, purpose, or message.” El riesgo es una lista de recursos sin una línea de razonamiento entre ellos. Termina cada párrafo conectando su elección con la siguiente.</p>
      <p>De cualquier modo, cada párrafo de desarrollo hace una afirmación sobre una elección, la respalda con evidencia y la explica con comentario. Usa transiciones para mostrar cómo una afirmación lleva a la siguiente, no solo que viene después: “Having shown…”, “Only then…”, “That trust lets him…”, en lugar de “Secondly.”</p>
      <p>La figura ata tres párrafos de desarrollo a las oraciones que citan. Organizados por movimiento, los hilos van en orden. Organizados por elección, se abren en abanico por todo el pasaje.</p>`,
    cam: { target: [ST.organize + 0.8, 0.6, 0], az: -4, el: 52, dist: 56 }, lit: 'bodies', look: {}, scene: 'organize',
    fig: "Dos planes para tres párrafos",
  },
  {
    kicker: "P2 · evidencia", title: "Evidencia: citas cortas e integradas", sub: "una afirmación y las palabras que la prueban",
    body: `
      <p class="lede">En la Pregunta 2 tu evidencia son las propias palabras del pasaje. Cita brevemente e incorpora cada cita a tu propia oración.</p>
      <ul>
        <li><b>Cita las palabras que llevan la elección</b>: unas pocas palabras, una frase, a lo sumo una cláusula. Las citas largas desplazan al comentario, y el comentario es donde están los puntos.</li>
        <li><b>Integra</b> la cita para que forme parte de la gramática de tu oración, como hacen los autores cuando incorporan material de fuentes a sus propias ideas.</li>
        <li><b>Cita con exactitud.</b> Marca con puntos suspensivos ( … ) las palabras que omites y con corchetes [ ] las que cambias.</li>
        <li><b>Indica dónde</b> si ayuda a tu lector: “in sentence 10,” “in the second paragraph.”</li>
      </ul>
      ${draft("Roosevelt says this: “We are stricken by no plague of locusts.” This is a metaphor.", "una cita suelta (escrita para Atlas)")}
      ${draft("By insisting that the nation is “stricken by no plague of locusts,” Roosevelt rules out the idea that the Depression is a natural disaster, one his listeners could only wait out.", "una cita integrada (escrita para Atlas)")}
      <p>La primera oración se detiene en la cita y añade una etiqueta. La segunda elige ${M.EMBED_WORDS} palabras, mantiene la oración como propia y ya va a mitad de camino hacia el comentario.</p>
      <p>La evidencia específica es aquella cuya redacción importa. Los ensayos de 3 y 4 puntos de la rúbrica “focus on the importance of specific words and details from the passage.” Cita “withered leaves” o “money changers”, no un párrafo entero, y luego explica por qué esas palabras.</p>
      <p>En la figura una cita corta en rojo cae en un hueco de tu oración y las palabras se cierran a su alrededor. Una larga aterriza junto a la oración y la detiene.</p>`,
    cam: { target: [ST.evidence, 0.8, -0.6], az: -8, el: 34, dist: 36 }, lit: 'embed', look: {}, scene: 'evidence',
    fig: "Una cita dentro de tu oración",
  },
  {
    kicker: "P2 · comentario", title: "Comentario", sub: "elección, efecto, propósito, audiencia",
    body: `
      <p class="lede">El <b>comentario</b> es tu razonamiento: explica cómo una pieza de evidencia respalda tu afirmación y por qué importa para tu línea de razonamiento. En el análisis retórico ese razonamiento recorre cuatro eslabones.</p>
      ${tbl(['link', 'ask', "Roosevelt"], CHAIN.map(c => [c.name, c.ask, c.ex]))}
      <p>Juntos, los eslabones forman una oración de análisis (escrita para Atlas):</p>
      ${draft("When Roosevelt insists that the nation is “stricken by no plague of locusts,” he rules out a disaster sent by nature, so that the crisis becomes a human failure that human action can repair: a hope his frightened, angry listeners can act on.")}
      <p>El comentario débil se queda en el primer eslabón:</p>
      <ul>
        <li>“This shows that things were bad.” Repite la cita con otras palabras.</li>
        <li>“This appeals to pathos.” Etiqueta el efecto sin decir qué sentimiento, en quién, con qué fin.</li>
        <li>“This makes the reader want to keep reading.” Le sirve a cualquier texto jamás escrito.</li>
      </ul>
      <p>Palabras que llevan razonamiento: <i>so that, because, which lets him, by …ing, in order to, only after</i>. Si una oración tuya pudiera pasarse a un ensayo sobre otro pasaje, todavía no es comentario sobre este.</p>
      <p>En la figura se traza un hilo azul desde la elección hasta su efecto, el propósito y los oyentes. Cada estación hace su pregunta cuando llega el hilo.</p>`,
    cam: { target: [ST.chain, 1.4, 0], az: -4, el: 22, dist: 46 }, lit: 'cpurpose', look: {}, scene: 'chain',
    fig: "Cuatro eslabones del comentario",
  },
  {
    kicker: "P2 · fila B de la rúbrica", title: "Fila B: evidencia y comentario", sub: "cuatro puntos, un párrafo mejorado banda por banda",
    body: `
      <p class="lede">La fila B vale hasta ${ROWS[1].max} puntos, la mayor parte de la rúbrica. Califica el ensayo completo; aquí un solo párrafo lo representa, reescrito banda por banda (todo escrito para Atlas).</p>
      ${tbl(['', 'evidence', 'commentary'], [['0', "repite la tesis, repite la información dada o es irrelevante", ''], ['1', "sobre todo general", "resume la evidencia; no explica cómo respalda el argumento"], ['2', "alguna evidencia específica y relevante", "explica una parte, pero sin línea de razonamiento, o con una defectuosa"], ['3', "evidencia específica para todas las afirmaciones de una línea de razonamiento", "explica una parte; explica cómo al menos una elección contribuye al propósito"], ['4', "evidencia específica para todas las afirmaciones de una línea de razonamiento", "la explica de manera consistente; explica cómo varias elecciones contribuyen al propósito"]])}
      ${draft(B(0).text, `${pts(B(0).pts)}: sin evidencia, sin elección`)}
      ${draft(B(1).text, `${pts(B(1).pts)}: resumen y una etiqueta; la evidencia es general`)}
      ${draft(B(2).text, `${pts(B(2).pts)}: citas específicas, pero “pathos” y “emotional” explican poco`)}
      ${draft(B(3).text, `${pts(B(3).pts)}: una elección ligada al propósito, en una línea de razonamiento`)}
      ${draft(B(4).text, `${pts(B(4).pts)}: la elección explicada por sus detalles y su orden, y enlazada con la siguiente afirmación`)}
      <p>Dos notas de la rúbrica. Una redacción con errores gramaticales o mecánicos que interfieren con la comunicación no puede ganar el cuarto punto. Y el cuarto punto requiere varias elecciones, pero pueden ser varios casos de la misma elección, si cada uno aporta al propósito.</p>
      <p>La figura construye el párrafo bloque a bloque: replanteamiento gris, resumen, citas rojas, explicación, un vínculo azul con el propósito, un enlace azul hacia lo siguiente. La columna roja cuenta los puntos.</p>`,
    cam: { target: [ST.bands - 0.4, 1.4, 0], az: -8, el: 26, dist: 40 }, lit: 'para', look: {}, scene: 'bands',
    fig: "Un párrafo, cinco bandas",
  },
  {
    kicker: "P2 · fila C de la rúbrica", title: "Fila C: sofisticación", sub: "complejidad, contexto y un estilo vívido",
    body: `
      <p class="lede">La fila C es un punto, para una respuesta que “demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation.”</p>
      <p>La rúbrica nombra tres maneras de ganarlo:</p>
      <ol>
        <li>explicar la importancia o relevancia de las elecciones retóricas del autor, dada la situación retórica;</li>
        <li>explicar un propósito o función de las complejidades o tensiones del pasaje;</li>
        <li>emplear un estilo constantemente vívido y persuasivo.</li>
      </ol>
      <p>No se da a un ensayo que solo hace gestos. Las aperturas grandilocuentes (“Since the beginning of time…”) no cuentan. Tampoco las alusiones a otros puntos de vista (“While some may argue…”), las elecciones examinadas una por una sin sus relaciones, las complejidades simplificadas en exceso ni el lenguaje complicado que no ayuda al análisis. La sofisticación tiene que ser parte del argumento, no una frase ni una referencia.</p>
      <p>El pasaje de Roosevelt contiene una <b>tensión</b> real. Debe admitir “${M.TENSION.candor}” sin alimentar el miedo que llama el verdadero enemigo de la nación. La resuelve con una sola afirmación, que la angustia “comes from ${M.TENSION.hinge}”: las malas noticias son también buenas noticias, porque un fracaso de personas puede ser reparado por personas. Un ensayo que explica cómo las elecciones trabajan juntas para sostener ese equilibrio ya ha hecho las dos primeras cosas de la lista.</p>
      <p>El contexto más amplio ayuda cuando explica una elección. El fragmento prepara la petición que Roosevelt hace cerca del final del discurso, de “${M.LATER.power}”. Un oyente que ha aceptado que la crisis es una emergencia causada por personas está listo para conceder ese poder.</p>
      <p>El estilo es la vía más difícil de planear. Los verbos precisos y las oraciones claras que llevan el análisis valen más que el vocabulario prestado.</p>
      <p>En la figura la franqueza y la confianza cuelgan de una misma viga. Se mece y luego se nivela sobre su bisagra, iluminada en rojo: “${M.TENSION.hinge}.”</p>`,
    cam: { target: [ST.tension, 2.4, 0], az: -6, el: 14, dist: 36 }, lit: 'fulcrum', look: {}, scene: 'tension',
    fig: "Una tensión, sostenida",
  },
  {
    kicker: "P2 · introducción y conclusión", title: "Introducción y conclusión", sub: "enmarcan el análisis y luego lo amplían",
    body: `
      <p class="lede">La introducción sitúa el pasaje en su situación y enuncia la tesis. La conclusión dice por qué importaron las elecciones.</p>
      <p>Una <b>introducción</b> presenta el tema y al autor a la audiencia, puede presentar la tesis y puede orientar al lector con contexto. En la Pregunta 2 eso significa dos o tres oraciones, no un párrafo de historia:</p>
      <ol>
        <li>la situación, a partir del contexto y del pasaje: quién, cuándo, a quién, bajo qué presión;</li>
        <li>lo que hizo difícil la tarea (aquí: la audiencia ya había oído promesas);</li>
        <li>la tesis.</li>
      </ol>
      <p>Evita las aperturas que podrían iniciar cualquier ensayo: definiciones de diccionario, “Throughout history…”, “In this essay I will…”.</p>
      <p>Una <b>conclusión</b> lleva el argumento a un final unificado. Puede explicar la importancia del argumento en un contexto más amplio, establecer conexiones o explicar implicaciones. Un resumen de tus párrafos de desarrollo no añade nada que el lector no acabe de leer. Usa la conclusión para dar un paso atrás: ¿qué logran las elecciones en conjunto y por qué esta situación las exigía? Ahí suele terminar de formarse una idea de la fila C.</p>
      ${draft(ESSAY[0].text, "la introducción del ensayo de muestra (escrita para Atlas)")}
      <p>La introducción de la muestra da la fecha, el estado de la audiencia y la dificultad en dos oraciones, y luego su tesis. Su conclusión, en las páginas siguientes, explica la tensión que resuelven las elecciones.</p>
      <p>La figura levanta los párrafos del ensayo de muestra uno a uno. La introducción y la conclusión enmarcan el desarrollo, y sus hilos también llegan hasta el pasaje.</p>`,
    cam: { target: [ST.essay + 1.4, 0.4, 0], az: -8, el: 48, dist: 58 }, lit: 'frame', look: {}, scene: 'essay',
    fig: "El marco alrededor del desarrollo",
  },
  {
    kicker: "P2 · el pasaje", title: "El pasaje", sub: "Roosevelt, 1933: una consigna y el texto",
    body: `
      <p class="lede">Here is a full Question 2 task for this chapter. The prompt is written for Atlas; the passage is the opening of Roosevelt’s first inaugural address, ${M.WORDS} words in ${M.PARAS} paragraphs, numbered by sentence.</p>
      ${prompt}
      ${passage}
      <p style="font: 12px var(--mono); color: var(--muted)">Franklin D. Roosevelt, First Inaugural Address, March 4, 1933, from Inaugural Addresses of the Presidents of the United States (Senate Document 101-10), via the Avalon Project, Yale Law School.</p>
      <p>Before you read the sample essay, try it yourself: read the passage twice, mark three choices, and write a thesis.</p>`,
    cam: { target: [ST.strip + 1.8, 0.2, 0], az: 0, el: 62, dist: 66 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "El pasaje, línea por línea",
  },
  {
    kicker: "P2 · un ensayo de muestra", title: "Un ensayo de muestra", sub: "el pasaje de Roosevelt, analizado",
    body: `
      <p class="lede">A full response to the prompt on the previous page, written for Atlas: ${M.ESSAY_WORDS} words, an introduction, three body paragraphs that follow the passage’s movement, and a conclusion.</p>
      ${ESSAY.map(p => `<p style="font: 17px/1.5 var(--serif); color: var(--strong)">${p.text}</p>`).join('')}
      <p style="font: 11px var(--mono); color: var(--muted)">sample essay written for Atlas</p>
      <p>Notice what each body paragraph does first: it states a claim about what Roosevelt does (“begins by promising candor,” “turns to its cause,” “widens the blame into a moral lesson”). The quotations are short and inside the essay’s own sentences. Every paragraph ends by saying what the choice does for his purpose with his audience.</p>
      <p>In the figure each paragraph in turn lifts off the stack, and its threads run back to the sentences it quotes.</p>`,
    cam: { target: [ST.essay + 0.2, 0.4, 0], az: -4, el: 52, dist: 60 }, lit: 'body', look: {}, scene: 'essay',
    fig: "Cada cita tiene un hilo",
  },
  {
    kicker: "P2 · la muestra calificada", title: "La muestra, calificada", sub: `fila por fila: ${SCORE.map(r => r.pts).join(' + ')} = ${M.TOTAL}`,
    body: `
      <p class="lede">La muestra gana ${M.TOTAL} de ${EXAM.points} puntos. Aquí está el porqué, fila por fila, en los términos de la rúbrica.</p>
      ${tbl(['row', 'points', 'why'], SCORE.map(r => [r.row, `${r.pts} of ${ROWS.find(x => x.key === r.row).max}`, r.why]))}
      <p><b>Fila A.</b> La última oración de la introducción nombra dos elecciones (admitir las pérdidas, trasladar su causa de la naturaleza a los banqueros), su propósito (una crisis que la audiencia “can correct”) y la respuesta que busca (apoyo para “action, and action now”). Es defendible a partir del pasaje y no replantea la consigna.</p>
      <p><b>Fila B.</b> Cada afirmación tiene evidencia específica: el catálogo de pérdidas de ${M.LOSSES} cláusulas, la “plague of locusts,” los “money changers.” El comentario es consistente: a cada cita le sigue lo que hace (“rules out” un desastre natural, “separates himself from the optimists”) y por qué importa a esta audiencia. Los párrafos de desarrollo forman una línea de razonamiento, porque cada uno parte del anterior (“Having admitted the damage…”, “Roosevelt then widens the blame…”). Se explican varias elecciones, así que se gana el cuarto punto.</p>
      <p><b>Fila C.</b> La conclusión explica una tensión del pasaje, honestidad frente a tranquilización, y cómo la resuelven las elecciones. La idea no es un adorno final: los párrafos de desarrollo la construyen, de la franqueza a la culpa y a la restauración.</p>
      <p>¿Qué la bajaría? Reemplaza el comentario con etiquetas (“This is a metaphor”) y la fila B baja a 1 o 2. Quita la tensión de la conclusión y es probable que se pierda la fila C, aunque las filas A y B seguirían puntuando.</p>
      <p>La figura deja caer los seis puntos en sus filas.</p>`,
    cam: { target: [ST.score + 0.4, 0.4, 0], az: -6, el: 46, dist: 42 }, lit: 'rowB', look: {}, scene: 'score',
    fig: "Seis puntos, fila por fila",
  },
  {
    kicker: "P2 · trampas", title: "Trampas comunes", sub: "y el remedio para cada una",
    body: `
      <p class="lede">La mayoría de las calificaciones bajas en la Pregunta 2 vienen de un puñado de hábitos. Cada uno parece análisis y no lo es.</p>
      ${tbl(['trap', 'fix'], TRAPS.map(t => [t.name, t.fix]))}
      <ul>
        <li><b>Deriva al resumen</b>: un párrafo que vuelve a contar el pasaje en orden (“Then he says…”) sin decir qué hace la parte contada. Empieza cada párrafo de desarrollo con un verbo para la elección del autor.</li>
        <li><b>Caza de recursos</b>: tres párrafos sobre tres términos. Los lectores premian la función de una elección, no su nombre.</li>
        <li><b>El efecto genérico</b>: “makes the reader think,” “grabs attention,” “creates an emotional appeal.” Nombra a la audiencia y lo que la elección le hace creer o hacer.</li>
        <li><b>La cita suelta</b>: una oración del pasaje puesta sin nada tuyo alrededor. Integra unas pocas palabras.</li>
        <li><b>El ensayo de apelaciones</b>: un párrafo cada uno sobre ethos, pathos y logos. Las apelaciones son efectos de las elecciones, no un plan para el ensayo.</li>
        <li>También: discutir si el autor tiene razón (la Pregunta 2 pregunta cómo funciona el pasaje, no si estás de acuerdo); ignorar la línea de contexto; y quedarte sin tiempo antes del último párrafo. Un ensayo terminado con tres párrafos de desarrollo cortos supera a uno sin terminar con un primer párrafo largo.</li>
      </ul>
      <p>La figura dispone la línea de razonamiento como piedras para cruzar desde el pasaje hasta la tesis. Una a una, una piedra trampa se pone roja y se hunde.</p>`,
    cam: { target: [ST.traps, 0.6, 0], az: -6, el: 26, dist: 42 }, lit: 'trap', look: {}, scene: 'traps',
    fig: "Piedras que parecen escalones",
  },
];

// live state for plates: the beat each scene is on
const ch = s => CHOICES[M.beat(s, 'strip', CHOICES.length).k];
const band = s => BANDS[M.beat(s, 'bands', BANDS.length).k];
const th = s => THESES[M.beat(s, 'thesis', 3).k];
const ep = s => ESSAY[M.beat(s, 'essay', ESSAY.length).k];
const tr = s => TRAPS[M.beat(s, 'traps', TRAPS.length).k];

export const PLATES = {
  passage: { text: `El comienzo del primer discurso inaugural de Roosevelt: ${M.WORDS} palabras en ${SENT.length} oraciones y ${M.PARAS} párrafos, dispuestos línea por línea. Cada barra gris es un tramo de una línea de texto.`, facts: () => [['delivered', "4 de marzo de 1933"], ['length', `${M.WORDS} words`], ["Pasajes de la Pregunta 2", `${EXAM.words[0]}–${EXAM.words[1]} palabras`]] },
  choice: { text: "La elección resaltada ahora: lo que hace Roosevelt y las palabras con que lo hace.", facts: s => { const c = ch(s); return [['sentence', `${c.n}`], ["Roosevelt", c.name], ["las palabras", `“${c.quote}”`], ['why', c.why]]; } },
  purpose: { text: "El propósito: lo que el autor espera lograr. Cada elección de tu ensayo se liga a él.", facts: () => [['Roosevelt’s', M.SITUATION.purpose]] },
  audience: { text: "La audiencia: los oyentes cuyas creencias, miedos y necesidades tiene en mente el autor.", facts: () => [['Roosevelt’s', M.SITUATION.audience]] },
  promptcard: { text: "La tarjeta de la consigna. La oración de la tarea y los cinco puntos son los mismos cada año; los espacios entre corchetes, el autor y el mensaje, cambian.", facts: () => [['task', "analiza las elecciones retóricas"], ['changes', "contexto, autor, mensaje"]] },
  background: { text: "La línea de contexto: quién, cuándo, a quién y en qué ocasión. Es la situación retórica, entregada antes del pasaje.", facts: s => { const k = Math.min(M.FACTS.length - 1, Math.floor((M.U(s, 'prompt') - 0.06) / 0.16)); return M.FACTS.map((f, i) => [f.name, i <= k ? f.val : '…']); } },
  situationboard: { text: "La situación retórica, completada con el contexto antes de leer el pasaje.", facts: () => M.FACTS.map(f => [f.name, f.val]) },
  context: { text: "El contexto: el tiempo, el lugar y la ocasión en que se escribió o pronunció el texto.", facts: () => [["Roosevelt", M.SITUATION.context]] },
  writer: { text: "El autor: quién habla y desde qué posición. Roosevelt habla como nuevo presidente, el día en que asume el cargo.", facts: () => [["Roosevelt", M.SITUATION.writer]] },
  exigence: { text: "La exigencia: lo que lleva al autor a escribir, y a escribir ahora.", facts: () => [["Roosevelt", M.SITUATION.exigence]] },
  crowd: { text: "La audiencia: creencias, valores, necesidades y antecedentes, compartidos e individuales, a los que responden las elecciones del autor.", facts: () => [["Roosevelt", M.SITUATION.audience]] },
  message: { text: "El mensaje: lo que el texto dice a su audiencia.", facts: () => [["Roosevelt", "la crisis es real, hecha por personas y puede deshacerse con acción"]] },
  aim: { text: "El propósito: lo que el autor espera que logre el texto. Un texto puede tener más de uno.", facts: () => [["Roosevelt", M.SITUATION.purpose]] },
  posts: { text: "En qué se apoya una tesis de la fila A: al menos una elección retórica que hace el autor y el propósito o efecto al que sirve.", facts: () => [["gana el punto", "una tesis defendible que analiza las elecciones retóricas del autor"]] },
  thesisplank: { text: "La tesis que se está probando ahora frente a la rúbrica.", facts: s => { const t = th(s); return [['thesis', t.text], ["Fila A", t.ok ? "1 punto" : "0 puntos"], ["porque ella", t.why]]; } },
  movements: { text: "El movimiento del pasaje: cinco etapas, en orden. Un ensayo puede seguirlas, un párrafo por etapa.", facts: () => MOVES.map(m => [`sentences ${range(m)}`, m.name]) },
  bodies: { text: "Tres párrafos de desarrollo y las oraciones que cita cada uno.", facts: s => { const w = M.orgW(M.U(s, 'organize')), o = w < 0.5 ? BODIES.movement : BODIES.choice; return [['organized', w < 0.5 ? "por movimiento" : "por elección"], ...o.map((b, i) => [`paragraph ${i + 1}`, `${b.name}: oraciones ${b.s.join(', ')}`])]; } },
  sentence: { text: "Tu oración. Tus palabras hacen la afirmación y el comentario; la cita queda dentro de ellas.", facts: () => [["tus palabras", "la afirmación y el comentario"], ["las del autor", "unas pocas, citadas con exactitud"]] },
  embed: { text: "Una cita corta integrada en tu oración: solo las palabras cuya elección vas a explicar.", facts: () => [['quoted', `“${M.EMBED.quote}”`], ['from', `sentence ${M.EMBED.n}`], ['length', `${M.EMBED_WORDS} words`]] },
  blockquote: { text: "Una cita suelta: un tramo largo del pasaje sin nada tuyo alrededor. Ocupa el espacio que necesita el comentario.", facts: () => [['instead', "cita unas pocas palabras y explícalas"]] },
  cchoice: { text: `${CHAIN[0].name}: ${CHAIN[0].ask}`, facts: () => [["Roosevelt", CHAIN[0].ex]] },
  ceffect: { text: `${CHAIN[1].name}: ${CHAIN[1].ask}`, facts: () => [["Roosevelt", CHAIN[1].ex]] },
  cpurpose: { text: `${CHAIN[2].name}: ${CHAIN[2].ask}`, facts: () => [["Roosevelt", CHAIN[2].ex]] },
  caudience: { text: `${CHAIN[3].name}: ${CHAIN[3].ask}`, facts: () => [["Roosevelt", CHAIN[3].ex]] },
  gauge: { text: "Fila B: evidencia y comentario, calificada de 0 a 4 para todo el ensayo.", facts: s => [["este párrafo", pts(band(s).pts)]] },
  para: { text: "El párrafo en la banda que se muestra ahora, construido con lo que contiene.", facts: s => { const b = band(s); return [['band', pts(b.pts)], ['text', b.text]]; } },
  fulcrum: { text: `La bisagra del pasaje: la angustia viene de “${M.TENSION.hinge}.” Una crisis causada por personas puede ser deshecha por personas.`, facts: () => [['sentence', '13'], ['resolves', "franqueza frente a confianza"]] },
  beam: { text: "La tensión que Roosevelt debe sostener: ser honesto sobre la crisis sin alimentar el miedo.", facts: () => [["Fila C", "explicar un propósito o función de las complejidades o tensiones del pasaje"]] },
  candor: { text: `Franqueza: “Only a foolish optimist can deny ${M.TENSION.candor}.”`, facts: () => [['sentence', '12'], ['also', "el catálogo de pérdidas, oración 10"]] },
  confidence: { text: `Confianza: “${M.TENSION.hope}.”`, facts: () => [['sentence', '5'], ['also', "“This great Nation will endure,” oración 4"]] },
  essaystrip: { text: "El pasaje, en pequeño: cada hilo del ensayo termina en una oración que cita.", facts: s => [["citada ahora", `sentences ${ep(s).s.join(', ')}`]] },
  frame: { text: "La introducción y la conclusión: la situación y la tesis en un extremo, la importancia en el otro.", facts: () => [['introduction', "situación, dificultad, tesis"], ['conclusion', "la tensión que resuelven las elecciones"]] },
  body: { text: "Los párrafos de desarrollo: cada uno una afirmación sobre una etapa del pasaje, con su evidencia y su comentario.", facts: s => { const p = ep(s); return [['paragraph', p.key], ["cita las oraciones", p.s.join(', ')]]; } },
  rowA: { text: "Fila A, tesis: 0 o 1.", facts: () => [["la muestra", `${SCORE[0].pts}: ${SCORE[0].why}`]] },
  rowB: { text: "Fila B, evidencia y comentario: 0 a 4.", facts: () => [["la muestra", `${SCORE[1].pts}: ${SCORE[1].why}`]] },
  rowC: { text: "Fila C, sofisticación: 0 o 1.", facts: () => [["la muestra", `${SCORE[2].pts}: ${SCORE[2].why}`]] },
  path: { text: "La línea de razonamiento: afirmaciones que llevan, una a una, del pasaje a la tesis.", facts: () => [["cada paso", "una afirmación, su evidencia, su comentario"]] },
  trap: { text: "Una trampa: un paso que parece análisis y no lo es.", facts: s => { const t = tr(s); return [['trap', t.name], ['fix', t.fix]]; } },
};
