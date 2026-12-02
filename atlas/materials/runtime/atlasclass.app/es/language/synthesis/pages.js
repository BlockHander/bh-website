// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Exam facts are the CED's (Fall 2024) and the Question 1 rubric's (Fall 2019). The sample prompt, its
// six sources, every sample thesis, paragraph and the sample essay are written for Atlas and hypothetical; every number
// comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const E = M.EXAM, C = M.CHART, S = k => M.SOURCES.find(s => s.key === k);
// a quotation from the CED or the rubric, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
// an Atlas-written passage (a source, a sample paragraph), set off and labelled
const BQ = 'style="margin: 10px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 16px/1.45 var(--serif); color: var(--strong)"';
const ex = (t, label) => `<blockquote ${BQ}>${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${label}</span></blockquote>`;
const intro = s => `<i>Source ${s.key} (${s.short}). ${s.who[0].toUpperCase() + s.who.slice(1)}; ${s.where}.</i>`;
const chartTable = `<table class="data"><tr><th>visitantes diarios promedio</th>${C.cats.map(c => `<th>${c}</th>`).join('')}</tr><tr><td>antes del cierre</td>${C.before.map(v => `<td>${M.n0(v)}</td>`).join('')}</tr><tr><td>durante el cierre</td>${C.during.map(v => `<td>${M.n0(v)}</td>`).join('')}</tr><tr><td>cambio</td>${M.CH_DIFF.map((d, i) => `<td>+${M.n0(d)} (${M.pct(M.CH_PCT[i])})</td>`).join('')}</tr></table>`;
const rowB = `<table class="data"><tr><th>puntos</th><th>evidencia</th><th>comentario</th></tr>${M.ROWB.map(b => `<tr><td>${b.pts}</td><td>${b.evid}</td><td>${b.comm}</td></tr>`).join('')}</table>`;
const timeTable = `<table class="data"><tr><th>cuándo</th><th>qué</th><th>minutos</th></tr>${M.PLAN.map(p => `<tr><td>${p.when}</td><td>${p.name}</td><td>${p.min}</td></tr>`).join('')}</table>`;

// the six sources of Atlas's sample prompt (all hypothetical: invented people, a made-up town, invented numbers)
const TEXT = {
  A: "I have sold hardware on Main Street for twenty-two years. My customers do not carry forty-pound bags of mulch three blocks to a parking garage. During the pilot closure, my sales fell by a fifth. The people strolling past with ice cream are pleasant to see, but they are not buying lumber. If the town makes the closure permanent, my customers will drive to the store by the highway, and they will not come back.",
  C: "When a street closes to cars, restaurants and cafés gained the most in nearly every town I studied: their customers linger. Stores that sell bulky goods are another matter. Their customers need to load a car at the door, and in several towns those stores lost sales in the first year. The towns that kept them added short-term loading spaces on side streets and a carry-to-your-car service. A car-free street is not one decision but many.",
  D: "Our drivers can serve a car-free Main Street. What we cannot do is carry a refrigerator two blocks from a legal space. If the town allows deliveries on Main Street before 10 a.m. and keeps loading zones on the side streets, our members will adjust their routes. Without those two things, deliveries will be slower and more expensive, and the shops will pay for it.",
  E: "A photograph taken on a Saturday in July during the pilot: café tables in the roadway, people walking in the middle of the street, a bike rack, and a loading-zone sign at the corner of Elm Street.",
  F: "I use a wheelchair, and for thirty years I have parked in front of the pharmacy on Main Street. During the pilot, the nearest accessible space was three blocks away, up the Elm Street hill. I am glad the street was lively. I could not get to it. If the town closes Main Street for good, it must keep accessible drop-off at each end and run a shuttle on market days. Otherwise a street “for people” will be a street for some people.",
};
const PROMPT = `${M.TOPICS[2].intro.replace(' …', '')}, turning them into space for people on foot and on bicycles. Supporters point to busier, safer streets; critics worry about shops, deliveries and residents who depend on cars.`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "El ensayo de síntesis", sub: "Pregunta 1: seis fuentes, tu postura",
    body: `
      <p class="lede">La pregunta 1 te entrega seis fuentes sobre un mismo debate y te pide tu postura sobre él. Las fuentes son tu evidencia; el argumento tiene que ser tuyo.</p>
      <p>La figura es el ensayo en miniatura. Seis fuentes están sobre la mesa como tarjetas de papel: cuatro textos, una gráfica y una imagen. Tu <b>postura</b> (position) es el alfiler rojo. Cada vez que usas una fuente para apoyarla, un hilo va de esa tarjeta al alfiler. La rúbrica necesita al menos ${E.minSources} hilos, y necesita que cada uno esté atado con tu propia explicación.</p>
      <p>La descripción del propio examen: seis fuentes, ${E.visual} de ellas visuales, al menos una de estas cuantitativa (una gráfica, un diagrama, una tabla), y los textos de unas ${E.words} palabras cada uno. Debes sintetizar material de al menos ${E.minSources} y desarrollar tu propia postura. <b>Sintetizar</b> (synthesize), en palabras del CED, es “combine different perspectives from sources to form a support of a coherent position.”</p>
      <p>La pregunta vale ${E.points} puntos, calificados en tres filas: fila A, la tesis (0–1); fila B, evidencia y comentario (0–4); fila C, sofisticación (0–1). Los tres ensayos juntos son el ${Math.round(100 * E.weight)}% de la calificación del examen.</p>
      <p>Este capítulo recorre una pregunta escrita por Atlas desde la primera lectura hasta un ensayo completo, calificado fila por fila: la pregunta, el reloj, leer y clasificar las fuentes, una tesis, evidencia con comentario, citar, una línea de razonamiento, una gráfica, fuentes que discrepan y las tres filas de la rúbrica.</p>`,
    cam: { target: [ST.table + 0.6, 0.8, 0], az: -6, el: 36, dist: 56 }, lit: 'pin', look: {}, scene: 'table',
    fig: "Seis fuentes, una postura",
  },
  {
    kicker: "P1 · la pregunta", title: "El prompt y su redacción fija", sub: "dos espacios cambian; todo lo demás es igual cada año",
    body: `
      <p class="lede">Toda pregunta de síntesis se construye con el mismo marco. Solo cambian dos partes: la introducción del tema y el tema específico sobre el que tomas postura.</p>
      ${q(`[Subject introduction].<br>${M.STABLE[0]}<br>${M.STABLE[1]} [specific subject from the introduction].`, "CED, redacción fija de la pregunta 1")}
      <p>Los ejemplos del propio CED llenan los espacios con el dominio eminente (“develops your position on ${M.TOPICS[0].subject}”) y las bibliotecas públicas (“${M.TOPICS[1].subject}”). Debajo del marco, la pregunta enumera cada año las mismas cuatro tareas: una tesis con una postura defendible; evidencia de al menos tres fuentes, citadas como Source A, Source B y así sucesivamente, o por la descripción entre paréntesis; comentario que explique cómo la evidencia apoya tu línea de razonamiento; y gramática y puntuación adecuadas.</p>
      <p>Como el marco nunca cambia, léelo una vez ahora y dedica tu tiempo a los espacios. El segundo espacio es tu tarea: lo que sigue a “develops your position on” es lo que tu tesis debe responder. Esta es la pregunta de muestra de Atlas, que usa el resto del capítulo (ella y sus seis fuentes son hipotéticas):</p>
      ${ex(`${PROMPT}<br>${M.STABLE[0]} ${M.STABLE[1]} ${M.TOPICS[2].subject}.`, "Pregunta de muestra de Atlas")}
      <p>Fíjate en lo que pide “develops your position on whether towns should close their main streets to cars”: un sí, un no, o un sí o un no condicionado, argumentado. No te pide explicar el debate.</p>`,
    cam: { target: [ST.prompt + 0.8, 5.6, 0], az: -8, el: 6, dist: 46 }, lit: 'slots', look: {}, scene: 'prompt',
    fig: "El mismo marco, espacios nuevos",
  },
  {
    kicker: "P1 · el reloj", title: "Quince minutos para leer, cuarenta para escribir", sub: "el período de lectura y un plan para el ensayo",
    body: `
      <p class="lede">La sección II dura ${E.sectionMin / 60 | 0} horas ${E.sectionMin % 60} minutos para tres ensayos, e incluye un <b>período de lectura</b> (reading period) de ${E.readingMin} minutos. El CED recomienda unos ${E.perEssay} minutos por ensayo.</p>
      <p>${E.readingMin} + ${E.essays} × ${E.perEssay} = ${E.readingMin + E.essays * E.perEssay} minutos: la sección es exactamente el período de lectura y tres ensayos. La síntesis es la lectura más larga del examen (cuatro textos de unas ${E.words} palabras, una gráfica y una imagen), así que el período de lectura es el momento natural para leer sus fuentes. La figura corre la sección como una sola cinta con un reloj, y debajo el plan para la pregunta 1:</p>
      ${timeTable}
      <p>Este es el plan sugerido por Atlas, no una regla; tú administras tu propio tiempo entre los tres ensayos. Lo que protege:</p>
      <ul>
        <li><b>Lee con lápiz.</b> De cada fuente, anota su afirmación en pocas palabras, su postura ante la pregunta y una línea o un número que podrías usar.</li>
        <li><b>Decide antes de escribir.</b> Cinco minutos para elegir una postura y tres razones ahorran veinte minutos de un ensayo que cambia de opinión a la mitad.</li>
        <li><b>Relee pensando en la rúbrica.</b> ¿Cada párrafo del cuerpo cita una fuente y la explica? ¿Se citan al menos tres fuentes por letra o por descripción?</li>
      </ul>
      <p>Si el tiempo se acaba, un párrafo terminado con comentario vale más que dos resúmenes más.</p>`,
    cam: { target: [ST.timing, 1.2, 0.4], az: -4, el: 32, dist: 50 }, lit: 'plan', look: {}, scene: 'timing',
    fig: "La sección en un solo reloj",
  },
  {
    kicker: "P1 · leer las fuentes", title: "Seis fuentes, leídas desde arriba", sub: "la línea introductoria: quién, dónde y por qué",
    body: `
      <p class="lede">La pregunta te dice que leas “the introductory information for each source.” Es lo primero que debes leer en cada fuente, y lo menos aprovechado.</p>
      <p>Cada fuente abre con una línea que te dice quién la escribió o la hizo, dónde apareció y cuándo. Esa línea es tu evidencia sobre la evidencia. En la figura, cada tarjeta se levanta por turno y primero se lee su línea introductoria. Las seis de Atlas (hipotéticas):</p>
      <ul>${M.SOURCES.map(s => `<li>Source ${s.key} (${s.kind === 'text' ? 'text' : s.kind === 'chart' ? 'chart' : 'image'}): ${s.who}; ${s.where}.</li>`).join('')}</ul>
      <p>Lee cada una de manera retórica: quién habla, a quién y con qué interés en el resultado. El CED es directo en esto.</p>
      <ul>
        <li>Algunas fuentes son más confiables o creíbles que otras. Una planificadora que estudió muchos pueblos (Source C) sabe más que la temporada de un solo dueño de tienda (Source A); un dueño conoce su propia tienda mejor que nadie.</li>
        <li>Los argumentos más sólidos reconocen y admiten los <b>sesgos y limitaciones</b> de sus fuentes y los tienen en cuenta. La oficina de turismo (Source E) quiere que el pueblo se vea bien, y eligió un sábado de verano; la Oficina de Planeación (Source B) dirigió el piloto del que informa.</li>
        <li>El grado en que una fuente considera otras posturas refleja su <b>sesgo</b>. Okafor (Source A) nunca menciona el gasto de los visitantes; Lin (Source C) sopesa ganadores y perdedores.</li>
      </ul>
      <p>El sesgo no es motivo para descartar una fuente. Es motivo para decir qué puede y qué no puede mostrar, que es un tipo de comentario que la rúbrica premia.</p>
      ${ex(TEXT.A, intro(S('A')))}
      ${ex(TEXT.C, intro(S('C')))}
      ${ex(TEXT.D, intro(S('D')))}
      ${ex(TEXT.E, intro(S('E')))}
      ${ex(TEXT.F, intro(S('F')))}
      <p>La Source B es una gráfica; sus números están en la página sobre cómo leer una fuente cuantitativa.</p>`,
    cam: { target: [ST.sources, 2.6, 0], az: -4, el: 8, dist: 60 }, lit: 'reading', look: {}, scene: 'sources',
    fig: "Lee primero la línea de arriba",
  },
  {
    kicker: "P1 · clasificar las fuentes", title: "Apoyan, complican, cuestionan", sub: "dónde está cada fuente, y desde dónde",
    body: `
      <p class="lede">Antes de tomar una postura, clasifica las fuentes frente a una postura tentativa. La evidencia y las fuentes apoyarán, complementarán o contradirán una tesis.</p>
      <p>Prueba con la postura “close Main Street.” En la figura, las seis tarjetas se deslizan hacia tres pilas:</p>
      <table class="data"><tr><th>pila</th><th>fuentes</th></tr>${['for', 'complicates', 'against'].map(st => `<tr><td>${M.STANCE[st]}</td><td>${M.SOURCES.filter(s => s.stance === st).map(s => `${s.key} (${s.short})`).join(', ')}</td></tr>`).join('')}</table>
      <p>La pila del medio es la más rica. Lin (Source C) y Hale (Source D) no dicen sí ni no; dicen <i>sí, si</i>. Esas condiciones son donde un ensayo encuentra algo que decir más allá de “es bueno” o “es malo”.</p>
      <p>Una <b>postura</b> (position) y una <b>perspectiva</b> (perspective) son distintas. Okafor (Source A) y Abernathy (Source F) cuestionan ambas el cierre, pero desde perspectivas diferentes: una dueña de tienda preocupada por las ventas y una residente que no pudo llegar a la calle. Las fuentes con la misma postura pueden darte dos razones distintas y dos respuestas distintas.</p>
      <p>La clasificación también pone a prueba tu postura tentativa. Si la pila en tu contra pesa más de lo que esperabas, cámbiala: el CED señala que la nueva evidencia puede exigir revisar la tesis o la línea de razonamiento. Un ensayo que entra en la conversación aborda las posturas ya argumentadas, en lugar de ignorar la pila con la que no está de acuerdo.</p>
      <p>No hay una pila correcta desde la cual argumentar. Un ensayo defendible puede argumentar a favor de cerrar, en contra, o a favor de cerrar con condiciones, siempre que las fuentes le den evidencia.</p>`,
    cam: { target: [ST.sort, 0.4, 0.2], az: -4, el: 42, dist: 60 }, lit: 'sorted', look: {}, scene: 'sort',
    fig: "Tres pilas",
  },
  {
    kicker: "P1 · fila A de la rúbrica", title: "Tomar una postura", sub: "Fila A, la tesis: un punto",
    body: `
      <p class="lede">La fila A otorga un punto a una tesis que “responds to the prompt with a thesis that presents a defensible position.” La mayoría de los puntos que se pierden aquí se pierden de las mismas tres maneras.</p>
      <p>La figura prueba tres tesis posibles sobre la misma pregunta. Solo una hace que el alfiler se sostenga.</p>
      <ul>${M.THESES.map(t => `<li><i>${t.name}</i> (${t.pts} ${t.pts === 1 ? 'point' : 'points'}): “${t.text}”</li>`).join('')}</ul>
      <p>Las reglas de decisión de la rúbrica dicen que una respuesta no gana el punto si:</p>
      <ul>
        <li>solo repite la pregunta;</li>
        <li>no toma una postura, o la postura es vaga o hay que inferirla;</li>
        <li>es ambigua o resume los argumentos de otros pero no los del estudiante (“some people say it’s good, some people say it’s bad”);</li>
        <li>enuncia un hecho obvio en lugar de plantear una afirmación que requiere defensa (“Millbrook closed Main Street for one summer.”).</li>
      </ul>
      <p>Una tesis <b>defendible</b> (defensible) es aquella con la que un lector razonable podría discrepar, y para la cual las fuentes dan al menos evidencia mínima. No necesitas citar esa evidencia en la tesis misma.</p>
      <p>Las otras notas de la rúbrica, que conviene conocer con exactitud:</p>
      <ul>
        <li>La tesis puede ser de más de una oración, si las oraciones están cerca, y puede estar en cualquier parte de la respuesta. Ponla igualmente al final del primer párrafo, donde el lector la busca.</li>
        <li>Puede adelantar la línea de razonamiento, pero no tiene que hacerlo; una tesis no necesita enumerar los puntos que vienen.</li>
        <li>El punto se otorga por la tesis, sin importar si el resto del ensayo la apoya.</li>
      </ul>
      <p>Una postura matizada (“close it, but only once …”) sigue siendo una postura, y con frecuencia más fuerte. Una postura sin ningún lado no lo es.</p>`,
    cam: { target: [ST.pin, 1.6, 0], az: -10, el: 24, dist: 30 }, lit: 'thesis', look: {}, scene: 'pin',
    fig: "Un alfiler que se sostiene",
  },
  {
    kicker: "P1 · evidencia y comentario", title: "Evidencia, no resumen", sub: "una fuente se sostiene solo cuando la atas a tu afirmación",
    body: `
      <p class="lede">Una fuente no es un argumento. Se vuelve evidencia cuando explicas qué muestra y por qué apoya tu afirmación. Esa explicación es el <b>comentario</b> (commentary).</p>
      <p>En la figura, el hilo de la Source B cuelga suelto bajo la afirmación caída: eso es un resumen. Luego el comentario (el nudo rojo) lo ata, y la afirmación se sostiene. El CED: el uso eficaz de la evidencia emplea el comentario para establecer una relación lógica entre la evidencia y la afirmación que apoya. Los escritores introducen el material de las fuentes usando el comentario para integrarlo a su línea de razonamiento.</p>
      ${ex("Source B is a chart from the Planning Office. It shows visitors on Main Street before and during the closure. On weekends, there were more visitors during the closure.", "un borrador de estudiante, resumen (escrito por Atlas)")}
      ${ex(`The closure brought people downtown even on ordinary days: average weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} (Source B), a ${M.pct(M.CH_PCT[0])} increase that festival weekends cannot explain. A street that draws more people on a Tuesday is a street more shops can live on.`, "la misma evidencia con comentario (escrito por Atlas)")}
      <p>La segunda versión hace tres cosas que la primera no hace:</p>
      <ul>
        <li>Abre con <b>su propia afirmación</b>, no con la fuente: el lector sabe por qué está ahí el número.</li>
        <li>Elige el <b>detalle específico</b> que importa (los días entre semana, el porcentaje), en lugar de describir la gráfica.</li>
        <li>Termina diciendo <b>qué significa la evidencia</b> para el argumento.</li>
      </ul>
      <p>Una prueba útil: tapa la oración de la fuente. Si lo que queda no dice nada, el párrafo es todo resumen. La síntesis, en palabras del CED, requiere considerar, explicar e integrar los argumentos de otros en el argumento propio.</p>`,
    cam: { target: [ST.threads, 2.4, 0], az: -6, el: 12, dist: 34 }, lit: 'commentary', look: {}, scene: 'threads',
    fig: "El comentario ata el hilo",
  },
  {
    kicker: "P1 · citar", title: "Citar las fuentes", sub: "Source C, o la descripción entre paréntesis",
    body: `
      <p class="lede">Todo uso de una fuente necesita una cita, ya sea que la cites textualmente, la parafrasees o la resumas. Los escritores deben reconocer las palabras, las ideas, las imágenes y el demás trabajo de otros.</p>
      <p>La pregunta permite dos formas: “Sources may be cited as Source A, Source B, etc., or by using the description in parentheses.” La descripción es la etiqueta entre paréntesis de la lista de fuentes, como (Lin article). Cualquiera de las dos sirve; elige una y mantenla.</p>
      <p>Tres maneras de traer una fuente, todas con cita (la figura las recorre en ciclo):</p>
      <ul>${M.CITE.map(c => `<li><b>${c.name[0].toUpperCase() + c.name.slice(1)}</b>: ${c.ex}</li>`).join('')}</ul>
      <ul>
        <li><b>Cita textualmente</b> cuando importan las palabras exactas: una frase llamativa, o una afirmación que quieres mostrar que la fuente de verdad hizo. Mantén las citas cortas y encájalas en tu propia oración.</li>
        <li><b>Parafrasea</b> cuando la idea importa más que la redacción. Sigue siendo la idea de la fuente: cítala.</li>
        <li><b>Resume</b> para presentar una fuente en una cláusula, y luego gasta tu oración en lo que significa.</li>
      </ul>
      <p>Nombra a quien habla cuando ayude al argumento: “Okafor, who has sold hardware on Main Street for twenty-two years, …” convierte la línea introductoria en evidencia de credibilidad. Citar una imagen es igual: “the tourism office’s photograph (Source E) shows …”.</p>
      <p>La rúbrica cuenta las fuentes para la fila B, así que haz visible cada una que uses. Una paráfrasis sin cita es una fuente que el lector no puede contar.</p>`,
    cam: { target: [ST.cite + 0.6, 1.0, 0], az: -6, el: 22, dist: 38 }, lit: 'tag', look: {}, scene: 'cite',
    fig: "Citar textualmente, parafrasear, resumir: siempre citar",
  },
  {
    kicker: "P1 · línea de razonamiento", title: "Al menos tres fuentes, una línea de razonamiento", sub: "afirmaciones que llevan, paso a paso, a la tesis",
    body: `
      <p class="lede">La fila B premia una <b>línea de razonamiento</b> (line of reasoning): una secuencia de afirmaciones, cada una apoyada por evidencia, que juntas llevan a la tesis. Tres fuentes es el mínimo; la línea es la meta.</p>
      <p>En la figura, cada afirmación es una piedra para cruzar hacia la tesis, y cada una se sostiene con hilos de dos fuentes. La cuenta de fuentes llega a ${E.minSources} a medio camino; la línea no está terminada hasta que cada afirmación esté sostenida. El plan del ensayo de muestra:</p>
      <ol>${M.CLAIMS.map(c => `<li>${c.name[0].toUpperCase() + c.name.slice(1)}: Fuentes ${c.src.join(' and ')}.</li>`).join('')}</ol>
      <p>Al sintetizar, los escritores toman argumentos de varias fuentes, seleccionan con estrategia la información más relevante y combinan material de las fuentes que sea apto y específico como parte de su propio argumento. Eso significa:</p>
      <ul>
        <li><b>Organiza por afirmación, no por fuente.</b> Un párrafo por fuente (“Source A says … Source B says …”) es un recorrido por las fuentes. Un párrafo por afirmación, con dos fuentes en diálogo, es síntesis.</li>
        <li><b>Usa las fuentes juntas.</b> La segunda piedra de la figura une una fuente que cuestiona la postura (A) con una que la responde (C). Las fuentes que coinciden, discrepan o se matizan entre sí en el mismo párrafo son la síntesis más clara que existe.</li>
        <li><b>Ordena las afirmaciones.</b> El plan va del argumento a favor de cerrar, a su costo, a las condiciones que responden al costo. Cada afirmación necesita la anterior.</li>
        <li><b>Usa lo que necesites.</b> No se requieren las seis fuentes. Tres bien usadas valen más que seis mencionadas.</li>
      </ul>
      <p>Las transiciones llevan la línea: “More visitors do not mean every shop gains.” “The same is true of access.” Cada una dice cómo se relaciona la siguiente afirmación con la anterior.</p>`,
    cam: { target: [ST.line, 1.4, -0.8], az: -8, el: 32, dist: 60 }, lit: 'linereason', look: {}, scene: 'line',
    fig: "Cada piedra sostenida",
  },
  {
    kicker: "P1 · una fuente cuantitativa", title: "Leer una gráfica", sub: "qué mide, qué muestra y qué no",
    body: `
      <p class="lede">Al menos una fuente es cuantitativa: una gráfica, un diagrama o una tabla. Léela como lees un texto: quién la hizo, qué afirma y qué pueden y qué no pueden sustentar sus números.</p>
      ${ex(chartTable, `<i>Source B (${S('B').short}). Adapted from a report by the Millbrook Office of Planning, which ran the summer pilot. Visitors were counted by sensors at both ends of Main Street.</i> (hypothetical)`)}
      <p>Léela en orden:</p>
      <ul>
        <li><b>El título y el eje.</b> Cuenta <i>visitantes</i>, personas en la calle. No mide ventas ni quién estaba gastando.</li>
        <li><b>La comparación.</b> Antes frente a durante, para los días entre semana y los fines de semana por separado.</li>
        <li><b>Haz la aritmética.</b> Entre semana: ${M.n0(C.during[0])} − ${M.n0(C.before[0])} = ${M.n0(M.CH_DIFF[0])}, que es ${M.n0(M.CH_DIFF[0])} ÷ ${M.n0(C.before[0])} = ${M.pct(M.CH_PCT[0])}. Fines de semana: ${M.n0(C.during[1])} − ${M.n0(C.before[1])} = ${M.n0(M.CH_DIFF[1])}, o ${M.pct(M.CH_PCT[1])}. La ganancia del fin de semana es mayor tanto en personas como en porcentaje, pero no es el “doble”.</li>
        <li><b>Los límites.</b> Un verano, de la oficina que dirigió el piloto. El verano puede ser concurrido de todos modos; la gráfica no tiene una calle de comparación.</li>
      </ul>
      <p>Luego úsala como evidencia, con comentario, y mantén la afirmación dentro de lo que muestra:</p>
      ${ex(`Weekday visitors rose ${M.pct(M.CH_PCT[0])} during the closure (Source B), so the street drew people on ordinary days, not just weekends; whether those people spent money in every shop is a question the chart cannot answer, and Okafor’s falling sales suggest they did not.`, 'Atlas-written')}
      <p>Exagerar lo que dice una gráfica (“the closure doubled business”) es la forma más común de usarla mal. Una afirmación pequeña y correcta es mejor evidencia que una grande y errónea.</p>`,
    cam: { target: [ST.chart + 0.6, 3.4, 0], az: -4, el: 6, dist: 36 }, lit: 'diff', look: {}, scene: 'chart',
    fig: "Antes y durante",
  },
  {
    kicker: "P1 · fuentes que discrepan", title: "Concesión y refutación", sub: "concede lo que es cierto y responde el resto con una fuente",
    body: `
      <p class="lede">Las fuentes discreparán, y los ensayos más sólidos lo aprovechan. Los escritores aumentan su credibilidad cuando refutan, rebaten o conceden argumentos opuestos y evidencia contradictoria.</p>
      <p>El CED define ambas jugadas:</p>
      <ul>
        <li><b>Conceder</b> (concede) es aceptar como correcta toda o parte de una afirmación contraria, estar de acuerdo en que es correcta en otras circunstancias, o reconocer los límites del propio argumento.</li>
        <li><b>Refutar</b> (rebut) es ofrecer una perspectiva contrastante sobre un argumento y su evidencia, o aportar evidencia alternativa que muestre que toda o parte de la afirmación contraria no es válida.</li>
      </ul>
      <p>En la figura, la Source A empuja contra tu afirmación y esta se inclina. Concedes una parte (la cuña: <i>for most shops</i>), y la Source C empuja de vuelta. La afirmación vuelve a quedar en pie, más estrecha y más firme.</p>
      ${ex(`Okafor’s loss is real: her sales “fell by a fifth” during the pilot (Source A). But Lin found the same pattern elsewhere and the fix for it: towns that kept their bulky-goods stores “added short-term loading spaces on side streets” (Source C). The problem is not the closure but a closure without loading.`, "Escrito por Atlas: conceder y luego refutar con una fuente")}
      <p>Tres cosas que notar:</p>
      <ul>
        <li>La concesión es <b>específica</b> y está citada, no un vago “some may disagree”.</li>
        <li>La refutación usa <b>otra fuente</b>, así que las dos están en diálogo: síntesis.</li>
        <li>La afirmación sale <b>matizada</b>. Los argumentos son parte de un discurso en curso, por eso los eficaces suelen evitar los términos absolutos; modificadores como <i>most</i>, <i>often</i>, <i>only if</i> limitan una afirmación a lo que la evidencia sustenta.</li>
      </ul>`,
    cam: { target: [ST.counter, 2.6, 0], az: -6, el: 10, dist: 40 }, lit: 'concede', look: {}, scene: 'counter',
    fig: "Conceder y luego refutar",
  },
  {
    kicker: "P1 · fila B de la rúbrica", title: "Fila B, paso a paso", sub: "evidencia y comentario: 0 a 4 puntos",
    body: `
      <p class="lede">La fila B son cuatro de los seis puntos. Cada escalón hacia arriba necesita más fuentes y, sobre todo, mejor comentario.</p>
      ${rowB}
      <p>La fila B califica el ensayo completo; aquí un párrafo escrito por Atlas sube la escalera para que veas cada escalón. (Escribir con errores que interfieren con la comunicación no puede ganar el cuarto punto.)</p>
      ${ex("Closing Main Street is a good idea because it makes the town better. A better town is good for everyone, so Millbrook should do it.", "0: repite la tesis; sin fuentes")}
      ${ex("Source B is a chart about how many people visited Main Street before and during the closure. Source E is a photograph of the street with people and tables. These sources are about the closure.", "1: dos fuentes, resumidas")}
      ${ex("Source B shows that more people visited during the closure. Source C says restaurants did well. Source E shows people at tables. This proves that closing the street is good, because people like it.", "2: tres fuentes; una explicación simplista, sin línea de razonamiento")}
      ${ex(`Closing Main Street brings people downtown. Weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} during the pilot (Source B), and the tourism photo shows tables and crowds in the roadway (Source E). Lin found that restaurants and cafés “gained the most” (Source C). More people on the street means more customers for the town’s businesses.`, "3: evidencia específica de tres fuentes para la afirmación; explica parte")}
      ${ex(`Closing Main Street brings people downtown, and the kind of visit it brings matters. Weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} during the pilot (Source B), a ${M.pct(M.CH_PCT[0])} rise on ordinary days, not only on busy weekends. The tourism photo shows why: with the cars gone, the roadway becomes space to sit, and café tables fill it (Source E). That is where Lin found the gains, since restaurants and cafés “gained the most” (Source C) because their customers linger. The closure rewards the businesses people stay in, which is the case for closing the street, and also the first sign of who it may leave behind.`, "4: cada evidencia explicada, y el párrafo lleva a la siguiente afirmación")}
      <p>Del 3 al 4 la evidencia casi no cambia; el comentario sí. El 3 termina en una generalización (“more customers for the town’s businesses”) que su propia Source C contradice. El 4 explica cada detalle y orienta el párrafo hacia la siguiente afirmación.</p>`,
    cam: { target: [ST.stair, 2.6, 0], az: -18, el: 14, dist: 36 }, lit: 'climber', look: {}, scene: 'stair',
    fig: "Fila B, de 0 a 4",
  },
  {
    kicker: "P1 · fila C de la rúbrica", title: "Sofisticación", sub: "Fila C: un punto por una complejidad que es parte del argumento",
    body: `
      <p class="lede">La fila C otorga un punto por “sophistication of thought and/or a complex understanding of the rhetorical situation.” Lo gana el argumento en su conjunto, no una frase.</p>
      <p>Las reglas de decisión de la rúbrica para el ensayo de síntesis enumeran cuatro maneras de ganarlo:</p>
      <ol>${M.ROWC.map(r => `<li>${r[0].toUpperCase() + r.slice(1)}.</li>`).join('')}</ol>
      <p>Las dos primeras son las más confiables en un ensayo de síntesis. En la figura, la postura se sitúa entre dos fuentes que tiran en sentidos opuestos (más visitantes, Source B; ninguna vía de acceso, Source F), y el anillo de un contexto más amplio se ensancha a su alrededor: la pregunta de para quién es una calle pública.</p>
      <p>Una respuesta <i>no</i> gana el punto cuando:</p>
      <ul>
        <li>intenta contextualizar, pero sobre todo con generalizaciones amplias (“Throughout history, people have always loved walking”);</li>
        <li>solo insinúa o sugiere otros argumentos;</li>
        <li>usa oraciones o vocabulario complicados que no mejoran el argumento.</li>
      </ul>
      <p>Y la nota de la rúbrica: el punto se otorga solo si la sofisticación es parte del argumento del estudiante, no meramente una frase o una referencia. Un “however” en la conclusión no es un argumento matizado; una postura construida a partir de la tensión, y matizada por ella en cada párrafo, sí lo es.</p>
      <p>La falta de comprensión de las complejidades de un tema lleva a la simplificación excesiva. La sofisticación es lo contrario: ver que los visitantes de la Source B y la residente de la Source F son ambos reales, y argumentar a favor de una calle que responda a los dos. También es <b>limitación</b>: decir lo que tu mejor fuente no puede probar.</p>`,
    cam: { target: [ST.context, 1.4, 0.6], az: -6, el: 34, dist: 56 }, lit: 'tension', look: {}, scene: 'context',
    fig: "La tensión, en contexto",
  },
  {
    kicker: "P1 · un ensayo completo", title: "Un ensayo de muestra, calificado", sub: "La pregunta de Atlas, un ensayo, fila por fila",
    body: `
      <p class="lede">Un ensayo escrito por Atlas sobre la pregunta de Main Street, de unas 450 palabras, la extensión que puede alcanzar una respuesta sólida de 40 minutos. Luego la calificación, fila por fila.</p>
      ${ex("Every town’s main street was built for a purpose, and for most of the last century that purpose was the car. Millbrook’s summer pilot suggests the street can serve more people with the cars gone. <u>The town should close Main Street to cars for good, but only if it builds in the access that deliveries and residents with disabilities need; without that, the closure trades one group of users for another.</u>", "párrafo 1")}
      ${ex(`The strongest case for closing the street is that people come. During the pilot, average weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} and weekend visitors from ${M.n0(C.before[1])} to ${M.n0(C.during[1])} (Source B), an increase of more than a third on weekends. The tourism office’s photograph shows what those numbers looked like: café tables in the roadway and a crowd on foot (Source E). Both sources come from offices that want the pilot to look good, and the photo was taken on a summer Saturday, the busiest day there is. But a count is still a count, and a ${M.pct(M.CH_PCT[0])} rise on ordinary weekdays means the street drew people who were not there before. A main street that more people visit is doing its job better.`, "párrafo 2")}
      ${ex("More visitors do not mean every shop gains. Dana Okafor, who has sold hardware on Main Street for twenty-two years, writes that her sales “fell by a fifth” because her customers “do not carry forty-pound bags of mulch three blocks” (Source A). Her loss is real, and Priya Lin’s research confirms the pattern: restaurants and cafés “gained the most,” while stores selling bulky goods “lost sales in the first year” (Source C). Yet Lin also reports what fixed it: towns that kept such stores “added short-term loading spaces on side streets.” Okafor’s problem is not the closure itself but a closure without loading, and that is a problem the town can solve.", "párrafo 3")}
      ${ex("The same is true of access. The delivery drivers’ association says its members “can serve a car-free Main Street” if deliveries are allowed “before 10 a.m.” and side-street loading zones stay (Source D). Ruth Abernathy, who uses a wheelchair, found the nearest accessible space “three blocks away, up the Elm Street hill”; she was glad the street was lively but “could not get to it” (Source F). Her warning, that a street “for people” can become “a street for some people,” names the real risk. Drop-off points at each end and a market-day shuttle are small costs next to the business a busy street brings.", "párrafo 4")}
      ${ex("The question, then, is not whether cars or people own Main Street, but whether everyone can still reach it. Millbrook should close it, and should judge the closure by the people who could not come before: the shopper with a bag of mulch, the driver with a refrigerator, the woman in the wheelchair.", "párrafo 5")}
      <table class="data"><tr><th>fila</th><th>puntaje</th><th>por qué</th></tr>
        <tr><td>A tesis</td><td>1 de 1</td><td>La oración subrayada toma una postura defendible y matizada (cerrarla, solo con acceso) que las fuentes apoyan y que un lector podría debatir. No es una repetición ni un “some say.”</td></tr>
        <tr><td>B evidencia y comentario</td><td>4 de 4</td><td>Se citan las seis fuentes; se exigen al menos tres. Cada párrafo del cuerpo hace una afirmación, da evidencia específica (números, frases citadas) y la explica. Las afirmaciones forman una línea: la gente viene; la ganancia es desigual, pero se puede corregir; el acceso debe incorporarse.</td></tr>
        <tr><td>C sofisticación</td><td>1 de 1</td><td>Explora la tensión entre las fuentes a lo largo del ensayo (visitantes frente a acceso, Okafor frente a Lin), nombra los límites de su mejor evidencia (quién hizo las Sources B y E, y cuándo) y sitúa el debate en una pregunta más amplia: para quién es una calle pública.</td></tr></table>
      <p>${M.EXAM.points} de ${M.EXAM.points}. Fíjate en lo que no hace: no resume las fuentes en orden, no afirma más de lo que muestra la gráfica y nunca deja una cita sin una oración sobre lo que significa.</p>`,
    cam: { target: [ST.table + 2.4, 1.4, 0], az: -8, el: 32, dist: 62 }, lit: 'score', look: { score: 1 }, scene: 'table',
    fig: "Seis de seis",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const srcFacts = s => [['who', s.who], ['where', s.where], ['kind', s.kind], ['stance', M.STANCE[s.stance]], ['says', s.gist]];
export const PLATES = {
  tablesrc: { text: "Las seis fuentes de la pregunta de muestra de Atlas, todas hipotéticas: cuatro textos, una gráfica (Source B) y una imagen (Source E).", facts: () => [['texts', "A, C, D, F"], ['visual', "B (cuantitativa), E"], ["cita al menos", `${E.minSources}`]] },
  pin: { text: "Tu postura: la afirmación que defiende el ensayo. Cada evidencia está atada a ella.", facts: () => [["Fila A", "una postura defendible, 1 punto"]] },
  threads6: { text: "Un hilo por cada fuente usada como evidencia. Las bandas altas de la rúbrica piden evidencia específica de al menos tres.", facts: s => [['threads', `${M.tableN(M.U(s, 'table'))} of ${M.SOURCES.length}`], ['needed', `${E.minSources}`]] },
  score: { text: "El puntaje del ensayo de muestra, un cubo por punto.", facts: () => [["Fila A", "1 de 1"], ["Fila B", "4 de 4"], ["Fila C", "1 de 1"], ['total', `${E.points} of ${E.points}`]] },
  sheet: { text: "La redacción fija: el marco de toda pregunta de síntesis, igual cada año.", facts: () => [['always', M.STABLE[0]], ['then', `${M.STABLE[1]} …`]] },
  slots: { text: "Los dos espacios que cambian: la introducción del tema (azul) y el tema específico que tu postura debe responder (rojo).", facts: s => { const t = M.TOPICS[M.promptAt(s).k]; return [['now', t.from], ["position on", t.subject]]; } },
  section: { text: `Sección II: ${E.sectionMin} minutos para tres ensayos, incluido un período de lectura de ${E.readingMin} minutos.`, facts: () => [["por ensayo", `unos ${E.perEssay} minutos (CED)`], ['weight', `${Math.round(100 * E.weight)}% del examen`]] },
  plan: { text: "El plan sugerido por Atlas para la pregunta 1: leer en el período de lectura, luego un plan breve, el cuerpo y una relectura.", facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "El reloj, recorriendo la sección.", facts: s => { const m = M.timeMin(M.U(s, 'timing')); return [['minute', `${Math.floor(m)} of ${E.sectionMin}`], ['doing', M.planAt(m)]]; } },
  ...Object.fromEntries(M.SOURCES.map(s => [`src${s.key}`, { text: `Source ${s.key}, leída desde su línea introductoria (hipotética).`, facts: () => srcFacts(s) }])),
  reading: { text: "La línea introductoria: quién hizo la fuente, dónde apareció y, por tanto, qué interés puede tener.", facts: s => { const t = M.SOURCES[M.srcAt(s).k]; return [['source', t.key], ['who', t.who], ['where', t.where]]; } },
  trays: { text: "Tres pilas frente a una postura tentativa: apoyan, complican, cuestionan.", facts: () => ['for', 'complicates', 'against'].map(st => [M.STANCE[st], M.SOURCES.filter(s => s.stance === st).map(s => s.key).join(', ')]) },
  position2: { text: "Una postura tentativa contra la cual clasificar las fuentes. Puede cambiar una vez clasificadas.", facts: () => [['position', "close Main Street to cars"]] },
  sorted: { text: "Las seis fuentes, cada una colocada según su postura. Las Sources A y F comparten postura desde perspectivas distintas.", facts: () => M.SOURCES.map(s => [`Source ${s.key}`, M.STANCE[s.stance]]) },
  board: { text: "La pregunta que plantea el enunciado: si los pueblos deben cerrar sus calles principales a los autos.", facts: () => [["respóndela", "sí, no, o sí/no con condiciones"]] },
  thesis: { text: "La tesis propuesta. Una repetición queda tendida; “some say, others say” vacila entre dos lugares; una postura defendible se sostiene.", facts: s => { const t = M.THESES[M.pinAt(s).k]; return [['now', t.name], ['thesis', t.text], ["Fila A", `${t.pts}`]]; } },
  srcB2: { text: "La Source B, la gráfica de la Oficina de Planeación, a punto de usarse como evidencia.", facts: () => srcFacts(S('B')) },
  claim: { text: "Tu afirmación: una razón de tu postura. Se sostiene solo cuando la evidencia está atada a ella.", facts: () => [['claim', "the closure brings people downtown"]] },
  evthread: { text: "La evidencia. Resumida sin comentario, cuelga suelta: está cerca de la afirmación pero no la sostiene.", facts: s => [['now', M.threadsU(M.U(s, 'threads')).tie < 0.5 ? 'summary' : "atada con comentario"]] },
  commentary: { text: "Comentario: tu explicación de lo que muestra la evidencia y por qué apoya la afirmación.", facts: () => [['CED', "establece una relación lógica entre la evidencia y la afirmación"]] },
  sentence: { text: "Tu oración: tus propias palabras llevan las de la fuente.", facts: () => [['rule', "todo uso de una fuente se cita"]] },
  borrowed: { text: "La parte tomada de la fuente: una cita textual (palabras exactas), una paráfrasis (su idea con tus palabras) o un resumen (su punto principal, comprimido).", facts: s => { const c = M.CITE[M.citeAt(s).k]; return [['now', c.name], ['example', c.ex]]; } },
  tag: { text: "La cita: Source C, o la descripción entre paréntesis, (Lin article).", facts: s => [['now', M.CITE[M.citeAt(s).k].tag]] },
  cards6: { text: "Las seis fuentes. Una línea de razonamiento usa las que necesita: al menos tres.", facts: s => [["citadas hasta ahora", `${M.lineSources(M.U(s, 'line'))}`]] },
  linereason: { text: "La línea de razonamiento: tres afirmaciones, cada una lleva a la siguiente, cada una sostenida por dos fuentes.", facts: () => M.CLAIMS.map((c, i) => [`claim ${i + 1}`, `${c.name} (${c.src.join(', ')})`]) },
  thesis2: { text: "La tesis a la que llevan las afirmaciones.", facts: () => [['thesis', M.THESES[2].text]] },
  lineev: { text: "Los hilos de evidencia, una fuente a la vez.", facts: s => [['threads', `${M.lineShown(M.U(s, 'line'))} of ${M.LINE_N}`], ['sources', `${M.lineSources(M.U(s, 'line'))}`]] },
  chartbars: { text: `Source B (hipotética): ${C.title.toLowerCase()}, antes (azul) y durante (rojo) el cierre.`, facts: () => C.cats.map((c, i) => [c, `${M.n0(C.before[i])} → ${M.n0(C.during[i])}`]) },
  diff: { text: "La diferencia, durante menos antes, y como porcentaje del valor de antes. Mide visitantes, no ventas.", facts: () => C.cats.map((c, i) => [c, `+${M.n0(M.CH_DIFF[i])} (${M.pct(M.CH_PCT[i])})`]) },
  claim2: { text: "Tu afirmación, puesta a prueba por una fuente que discrepa.", facts: s => [['now', M.counterStep(M.U(s, 'counter'))]] },
  opposing: { text: "La Source A empuja en contra: una dueña de ferretería cuyas ventas cayeron durante el piloto.", facts: () => srcFacts(S('A')) },
  concede: { text: "La concesión: concede la parte que es cierta. La afirmación se reduce a la mayoría de las tiendas, no a todas.", facts: () => [['CED', "aceptar toda o parte de una afirmación contraria"]] },
  rebut: { text: "La refutación: otra fuente (Lin, Source C) responde el resto de la objeción.", facts: () => [['CED', "evidencia alternativa de que parte de la afirmación no es válida"]] },
  stair: { text: "La fila B como una escalera: cada escalón es una banda de la rúbrica.", facts: () => M.ROWB.map(b => [`${b.pts}`, b.comm]) },
  climber: { text: "Una respuesta, que sube a medida que mejoran su evidencia y su comentario.", facts: s => { const b = M.ROWB[M.stairAt(s).k]; return [['points', `${b.pts}`], ['evidence', b.evid], ['commentary', b.comm]]; } },
  tension: { text: "Una tensión entre las fuentes: más visitantes (Source B) frente a residentes que no pueden llegar a la calle (Source F).", facts: () => [["Ruta de la fila C", M.ROWC[0]]] },
  pin3: { text: "Tu postura, sostenida entre las dos fuentes y matizada por ambas.", facts: () => [['position', "close it, with access built in"]] },
  ctx: { text: "El contexto más amplio: el debate como parte de una pregunta mayor.", facts: () => [["Ruta de la fila C", M.ROWC[1]]] },
};
