// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the AP Art and Design Course and Exam
// Description (effective Fall 2026) in its own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const [A, B, C, D] = M.ROWS, P1 = M.DRAFTS[0], P2 = M.DRAFTS[1], EX = M.PLAN[M.EX_I];
const rules = row => `<ul>${row.gates.map((g, i) => `<li>${g.q.replace(/ AND /g, ' <b>and</b> ')} Si no, <b>${g.no}</b>.${i === row.gates.length - 1 ? " Si sí, <b>3</b>. " : ''}</li>`).join('')}</ul>`;
const fieldTable = `<table class="data"><tr><th>campo, por imagen</th><th>límite</th><th>imagen ${M.EX_I + 1} (hipotética)</th></tr>${M.FIELDS.map(([n, max]) => `<tr><td>${n}</td><td>${max} caracteres</td><td>${M.EX_LEN[n]}</td></tr>`).join('')}<tr><td>Size (height × width × depth)</td><td>en pulgadas</td><td>${M.sizeStr(EX)}</td></tr></table>`;
const planTable = `<table class="data"><tr><th></th><th>imagen (hipotética)</th><th>tipo</th><th>tamaño</th></tr>${M.PLAN.map((p, i) => `<tr><td>${i + 1}</td><td>${p.what}</td><td>${p.kind}</td><td>${M.sizeStr(p)}</td></tr>`).join('')}</table>`;
const rowTable = `<table class="data"><tr><th>fila</th><th>criterio</th><th>habilidades</th><th>peso</th><th>puntos</th></tr>${M.ROWS.map(r => `<tr><td>${r.key}</td><td>${r.name}</td><td>${r.skills}</td><td>${pc(r.weight)}</td><td>1–3</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "La Sustained Investigation", sub: "práctica, experimentación y revisión, con puntuación",
    body: `
      <p class="lede">La mitad más grande de tu calificación de AP 3-D Art and Design es una larga investigación hecha en materia: ${M.N_IMAGES} imágenes, guiadas por una pregunta que elegiste tú mismo.</p>
      ${q("Sustained Investigation is work united by a single guiding inquiry. It involves practice, experimentation, and revision using materials, processes, and ideas.", "CED, sección Sustained Investigation")}
      <p>No hay examen escrito. El portafolio tiene dos secciones: la <b>Sustained Investigation</b> vale ${pc(M.SHARE.si)} de la calificación total y las <b>Selected Works</b> ${pc(M.SHARE.sw)} (Capítulo 6). La Sustained Investigation pide ‘15 digital images of works of art and process documentation that demonstrate sustained investigation through practice, experimentation, and revision.’</p>
      <p>En la figura, las ${M.N_IMAGES} imágenes de una investigación inventada se van colocando una a una, y un hilo rojo, la indagación, atraviesa cada una de ellas. Algunas son obras terminadas, otras son documentación del proceso (fichas azules: pruebas, bocetos) y dos son detalles de cerca.</p>
      <p>Este capítulo trata de qué entregar y qué escribir para cada imagen; qué significan <b>práctica</b>, <b>experimentación</b> y <b>revisión</b>; cómo ordenar las imágenes; los dos prompts escritos; las cuatro filas de la rúbrica y sus reglas de decisión; y las reglas sobre autoría e IA.</p>
      <p>El trabajo puede llevar más de un ciclo escolar: el CED dice que las obras del portafolio ‘may be produced in art classes or on the student’s own time and may cover a period of time longer than a single school year.’</p>`,
    cam: { target: [ST.wall, 6.6, 0], az: -3, el: 4, dist: 84 }, lit: 'thread', look: {}, scene: 'wall',
    fig: "Quince imágenes, una indagación",
  },
  {
    kicker: "SI", title: "Qué entregar y qué escribir para cada imagen", sub: "15 imágenes; materiales, procesos, herramientas digitales, tamaño, cita",
    body: `
      <p class="lede">Para la Sustained Investigation de AP 3-D Art and Design, los estudiantes deben entregar ${M.N_IMAGES} imágenes digitales que demuestren:</p>
      <ul>
        <li>Sustained investigation through practice, experimentation, and revision</li>
        <li>Sustained investigation of materials, processes, and ideas</li>
        <li>Synthesis of materials, processes, and ideas</li>
        <li>3-D skills</li>
      </ul>
      <p>Para <b>cada imagen</b> llenas cinco campos. Los límites de caracteres incluyen los espacios. La figura los llena para la imagen ${M.EX_I + 1} de la investigación inventada, y mide la obra con tres varillas rojas:</p>
      ${fieldTable}
      <p>Processes tiene más espacio: ${M.FIELDS[1][1]} caracteres aquí, frente a ${M.SW_PROCESSES} en las Selected Works. Úsalo para decir qué hiciste y en qué orden, con números donde ayuden (cuántas unidades, qué ángulo).</p>
      ${q("For images that document process or show detail, students should enter “N/A” for size … For digital and virtual work, students should enter the size of the intended visual display.", "CED, AP 3-D Art and Design Portfolio Exam")}
      <p>Si usaste material de origen preexistente, debes identificar y citar la fuente en los campos escritos correspondientes. El CED también pide que ‘Documentation should make clear the student’s role in developing, manipulating, and transforming materials and processes throughout the investigation.’</p>`,
    cam: { target: [ST.fields + 0.5, 3.8, 0], az: -8, el: 8, dist: 60 }, lit: 'card', look: {}, scene: 'fields',
    fig: "Cinco campos por imagen",
  },
  {
    kicker: '5.2', title: "Práctica", sub: "el mismo material, proceso o idea, una y otra vez",
    body: `
      <p class="lede">The first of the three activities the whole section is scored on.</p>
      ${q("Practice is repeatedly using a material, process, or idea over a period of time. Practice should support learning and development.", 'CED')}
      <p>In the figure, a made-up student builds the same coil vessel ${M.WOB.length} times, ${M.COILS} coils each. The newest attempt is red. The coils wander less each time: about ±${M.WOB[0]} mm on the first attempt, ±${M.WOB[M.WOB.length - 1]} mm on the last.</p>
      <p>Practice in 3-D work looks like this: the same joint glued ten times until it holds, a run of cylinders thrown on the wheel, a weld bead laid over and over. On its own it can look like repetition. What makes it evidence is <b>visible change</b>: line the attempts up so a viewer can see the skill develop.</p>
      <p>The CED lists what practice, experimentation and revision can do: ‘Develop understanding of and skills using particular components’, ‘Lead to refinement, distillation, elaboration, and discovery’, and ‘Guide and further investigation, leading to discovery, transformation, and in-depth exploration’.</p>`,
    cam: { target: [ST.practice, 2.4, 0], az: -6, el: 14, dist: 66 }, lit: 'attempt', look: {}, scene: 'practice',
    fig: "La misma vasija, cinco veces",
  },
  {
    kicker: '5.3', title: "Experimentación", sub: "¿y si …?",
    body: `
      <p class="lede">La práctica repite; la experimentación cambia algo para averiguar qué pasa.</p>
      ${q("Experimentation is testing a material, process, or idea. An experiment can begin with a question as simple as <i>What if . . . ?</i> Experimenting involves trying something different. Results can be surprising, sparking new ways of thinking about and using components.", 'CED')}
      <p>En la figura, una forma apilada sencilla se prueba de tres maneras mientras una copia azul, el control, sigue como estaba:</p>
      <ul>${M.TESTS.map(t => `<li><b>${t.q}</b>${t.key === 'layer' ? " Las capas se separan y la forma se vuelve un conjunto de planos flotantes." : t.key === 'void' ? " Un tapón se desliza hacia afuera y el espacio desocupado se abre a través de la masa." : ` Cada capa gira un poco más, hasta ${t.deg}° arriba, y el bloque se vuelve una torsión.`}</li>`).join('')}</ul>
      <p>Cambia una sola cosa a la vez cuando puedas, para saber qué causó el resultado, y conserva las pruebas aunque fallen: una prueba fallida que lleva a una dirección nueva es una sólida evidencia visual. En el trabajo 3D, los experimentos ponen a prueba materiales (la misma forma en barro, alambre, cartulina), procesos (tallada en lugar de construida) o ideas (la misma forma a escala humana).</p>`,
    cam: { target: [ST.experiment + 0.2, 2.6, 0], az: -6, el: 14, dist: 66 }, lit: 'tests', look: {}, scene: 'experiment',
    fig: "¿Y si …?",
  },
  {
    kicker: '5.4', title: "Revisión", sub: "reunir el estado real y el estado deseado",
    body: `
      <p class="lede">Revision is the third activity: changing a work, or an idea, after looking hard at it.</p>
      ${q("Practice and experimentation often include revision to modify, clarify, or reimagine works and ideas. Revision can be spontaneous, quick changes made during the working process. Revision can be methodical, complex, substantial changes made after stopping to evaluate work. Revision is often based on bringing together actual and desired states of work. It can include consideration of relationships of materials, processes, and ideas.", 'CED')}
      <p>In the figure, the red stack is the <b>actual state</b> of a work: it leans. The blue ghost is the <b>desired state</b>: the same blocks balanced. First come three <b>spontaneous</b> revisions, small nudges made while working, each closing about ${pc(M.QUICK)} of the gap. Then the work stops to be evaluated, and one <b>methodical</b> revision, a substantial change, brings the two together.</p>
      <p>To show revision in the portfolio, show both states: the version before and the version after, or a process image of the change being made. The CED adds that ‘Feedback on practice, experimentation, and revision can provide insight about the effects of those activities’: a critique is often what starts a methodical revision.</p>`,
    cam: { target: [ST.revise, 3.2, 0], az: -8, el: 10, dist: 46 }, lit: 'actual', look: {}, scene: 'revise',
    fig: "Primero lo real, luego lo deseado",
  },
  {
    kicker: '5.5', title: "Cómo se desarrolla una investigación a lo largo de 15 imágenes", sub: "secuencia, documentación del proceso y detalles",
    body: `
      <p class="lede">The ${M.N_IMAGES} images are read together, so their order is part of the argument.</p>
      ${q("There is no required order; images should be presented to best demonstrate sustained investigation through practice, experimentation, and revision using materials, processes, and ideas.", "CED, Additional information about the Sustained Investigation section")}
      <p>In the figure, the made-up investigation is laid out in the studio in the order it is submitted: ${M.COUNT.work} works, ${M.COUNT.process} process images (blue) and ${M.COUNT.detail} details (ink lenses). The column grows, twists, leans, is rebalanced and finally hangs from a single wire.</p>
      ${planTable}
      <ul>
        <li><b>Process documentation</b> ‘may include any studies or exploratory materials the student used, provided they clearly demonstrate the student’s authorship and development of ideas, materials, and processes.’ The rubric reads it with the same criteria as finished works.</li>
        <li><b>Details</b> ‘should be submitted only when it is important to see a close-up view of a work as evidence of practice, experimentation, and revision or of skillful synthesis of materials, processes, and ideas.’ Here: the creases, and where the column meets its base.</li>
      </ul>
      <p>The CED says documentation ‘should include visual evidence of practice, experimentation, and revision and of their effects.’ A sequence that shows cause and then effect (the load test, then the stronger column) does that.</p>`,
    cam: { target: [ST.path, 2.6, 0], az: -2, el: 16, dist: 100 }, lit: 'cursor', look: {}, scene: 'path',
    fig: "La investigación, en orden",
  },
  {
    kicker: '5.6', title: "Writing prompt 1: la indagación", sub: `${M.PROMPT_MAX} caracteres, con espacios incluidos`,
    body: `
      <p class="lede">The first of two written responses for the whole section. It feeds row A of the rubric.</p>
      ${q("Identify the inquiry that guided your sustained investigation. Explain how you used tools, research, and experimentation (including digital or AI-assisted ideation, if applicable) to develop and refine this inquiry. If AI tools were used, describe how they expanded your questioning, reflection, or conceptual understanding, not how they generated outcomes. (850 characters maximum, including spaces)", "CED, Writing prompt 1")}
      <p>The rubric defines <b>inquiry</b> as ‘the intentional process of questioning to guide exploration and discovery over time’, and a <b>theme</b> as ‘the subject of a body of work’. A theme (‘nature’, ‘my family’) is not an inquiry. The made-up investigation’s inquiry is a question you can only answer by making things:</p>
      ${q(M.INQUIRY, "la investigación de ejemplo (hipotética)")}
      <p>The CED suggests you ‘Reflect on the questions or inquiry that were initially formulated, and on how they changed as the sustained investigation took place’ and ‘Use clear, concise words to identify questions or inquiry that guided the work’. The CED notes the inquiry ‘is typically formulated at the beginning of portfolio development’ and based on ‘their own experiences and ideas’.</p>
      <p>In the figure (red meter, one block per ${M.CELL} characters): a first draft of ${P1.draft} characters is ${P1.draft - M.PROMPT_MAX} over the limit, and is cut to ${P1.final}.</p>`,
    cam: { target: [ST.writing, 3.6, 0], az: -4, el: 8, dist: 58 }, lit: 'prompt1', look: {}, scene: 'writing',
    fig: "Prompt 1, recortado para ajustarse",
  },
  {
    kicker: '5.7', title: "Writing prompt 2: cómo se desarrolló", sub: `${M.PROMPT_MAX} caracteres, con espacios incluidos`,
    body: `
      <p class="lede">The second response explains the development the images show. It feeds row B.</p>
      ${q("Describe ways your sustained investigation developed through practice, experimentation, and revision. Include how you may have used digital tools or AI for ideation, research, experimentation, or revision to support your creative process. Describe how your reflection and decision-making guided these tools, emphasizing authorship and ethical use. (850 characters maximum, including spaces)", "CED, Writing prompt 2")}
      <p>The CED gives a plan for it:</p>
      ${q("Consider writing about what was done, how it was done (practice, experimentation, and revision in relation to questions), and why it was done (to conduct a sustained investigation through art and design)", 'CED')}
      <ul>
        <li>Name the activity: which images are practice, which experiments, which revisions.</li>
        <li>Point at the images by number, so the writing and the visual evidence meet (‘Consider connections between the words within the description and visual evidence’).</li>
        <li>If you used digital tools or AI, say what you decided, not what the tool made.</li>
      </ul>
      <p>‘Responses are not evaluated for correct spelling, grammar, or punctuation.’ They are evaluated for whether they are related to the images and address the prompt.</p>
      <p>In the figure (blue meter): a draft of ${P2.draft} characters, ${P2.draft - M.PROMPT_MAX} over, revised to ${P2.final}.</p>`,
    cam: { target: [ST.writing, 3.0, 0], az: 4, el: 8, dist: 58 }, lit: 'prompt2', look: {}, scene: 'writing',
    fig: "Prompt 2, recortado para ajustarse",
  },
  {
    kicker: "SI", title: "Fila A: Indagación", sub: `${pc(A.weight)} de la sección; evidencia escrita y visual`,
    body: `
      <p class="lede">La fila A pregunta si hay una verdadera indagación y si se nota en la obra.</p>
      <table class="data"><tr><th>1</th><th>2</th><th>3</th></tr><tr><td>Written evidence does not identify an inquiry.</td><td>Written evidence identifies an inquiry AND Visual evidence demonstrates exploration of the inquiry.</td><td>Written evidence identifies an inquiry, AND Visual evidence demonstrates the inquiry, AND The inquiry guides the development of the sustained investigation.</td></tr></table>
      <p>Las reglas de decisión, leídas en orden después del prompt 1:</p>
      ${rules(A)}
      ${q("Una pregunta o una afirmación que solo identifica un tema o un tópico no es una indagación.", "CED, reglas de decisión de la fila A")}
      <p>En la figura, cada fila de la rúbrica es un carril de compuertas, una por regla de decisión. Un portafolio inventado (rojo) recorre el carril; en el primer ‘no’ cae una barra sobre la compuerta y el portafolio recibe la calificación de esa regla. Tres portafolios corren por turnos y terminan en 1, 2 y 3.</p>
      <p>‘Guides’ tiene su propia definición: ‘the inquiry leads the process of making works of art and design through directed experimentation, compositional choices, material decisions, or conceptual deepening resulting in visible change’. El cambio visible, a lo largo de las imágenes, es lo que lleva un 2 a un 3.</p>`,
    cam: { target: [ST.rubric, 8.8, 0], az: -3, el: 6, dist: 76 }, lit: 'rowA', look: {}, scene: 'rubric',
    fig: "Fila A: las compuertas",
  },
  {
    kicker: "SI", title: "Fila B: Practice, Experimentation, and Revision", sub: `${pc(B.weight)} de la sección; evidencia escrita y visual`,
    body: `
      <p class="lede">La fila B califica el desarrollo mismo: las imágenes, luego el prompt 2.</p>
      <table class="data"><tr><th>1</th><th>2</th><th>3</th></tr><tr><td>Visual evidence of practice, experimentation, and revision does not relate to a sustained investigation.</td><td>Visual and written evidence of practice, experimentation, and revision relates to a sustained investigation.</td><td>Visual evidence of practice, experimentation, and revision demonstrates development of the sustained investigation. AND Written evidence describes ways the sustained investigation developed through practice, experimentation, and revision.</td></tr></table>
      <p>Las reglas de decisión:</p>
      ${rules(B)}
      <p>Fíjate en que tanto la evidencia visual como la escrita se revisan dos veces. Un texto que no se relaciona con la investigación mantiene la fila en 1 aun con imágenes sólidas; y un 3 necesita tanto imágenes que muestren desarrollo como un texto que lo describa.</p>
      <p>El desarrollo es ‘the furthering or advancing of an inquiry in a sustained investigation (through in-depth exploration of materials, processes, and ideas)’. Quince buenas obras que nunca cambian no lo muestran.</p>`,
    cam: { target: [ST.rubric, 7.6, 0], az: -3, el: 6, dist: 76 }, lit: 'rowB', look: {}, scene: 'rubric',
    fig: "Fila B: las compuertas",
  },
  {
    kicker: "SI", title: "Filas C y D: síntesis y habilidades 3D", sub: `${pc(C.weight)} y ${pc(D.weight)} de la sección; evidencia visual`,
    body: `
      <p class="lede">Las dos últimas filas se leen a partir de las imágenes.</p>
      <p><b>Fila C: Materials, Processes, and Ideas.</b> 1: ‘Little to no evidence of visual relationships among materials, processes, and ideas.’ 2: ‘Visual relationships among materials, processes, and ideas are evident.’ 3: ‘Visual relationships among materials, processes, and ideas are evident and demonstrate synthesis.’</p>
      ${rules(C)}
      ${q("In this row, written evidence is not scored but reading student responses may inform the evidence of visual relationships.", "CED, reglas de decisión de la fila C")}
      <p>La <b>síntesis</b> es ‘the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result.’ En el ejemplo, el proceso de plegado, el papel y la idea de ingravidez apuntan en la misma dirección.</p>
      <p><b>Fila D: 3-D Skills.</b> 1: ‘Visual evidence of rudimentary and moderate’ skills; 2: ‘moderate and good’; 3: ‘good and advanced’. Las palabras de la propia rúbrica: rudimentary es ‘emerging or undeveloped’, moderate ‘adequate’, good ‘proficient’, advanced ‘highly developed’.</p>
      ${rules(D)}
      <p>Las habilidades 3D son ‘the application of three-dimensional elements and principles’, la lista de los Capítulos 1 y 2. En la figura, las filas C y D hacen pasar sus propios portafolios por sus propias compuertas.</p>`,
    cam: { target: [ST.rubric, 5.0, 0], az: -3, el: 6, dist: 76 }, lit: 'rowC', look: {}, scene: 'rubric',
    fig: "Filas C y D",
  },
  {
    kicker: "SI", title: "Las cuatro filas juntas", sub: "cada una de 1–3, calificada por separado y luego ponderada",
    body: `
      <p class="lede">Un lector califica cada fila por separado; las cuatro calificaciones no tienen que coincidir.</p>
      ${q("When applying the rubric, score each row independently using the rubric criteria, decision rules, and the preponderance of evidence.", "CED, rúbrica de la Sustained Investigation, notas generales de calificación")}
      <ul>
        <li>‘Portfolios may include both finished works and process documentation; evaluate all images using the same criteria.’</li>
        <li>‘Begin with score point 1 and apply decision rules as written.’</li>
        <li>‘Scores may differ across rows.’</li>
      </ul>
      <p>Las filas no cuentan por igual. ‘The final score for the Sustained Investigation section is calculated based on the relative weight of each of the four scoring criteria’:</p>
      ${rowTable}
      <p>Las filas B y C llevan ${pc(B.weight + C.weight)} entre las dos: el desarrollo y la síntesis importan más que la declaración de indagación o la habilidad por sí solas. En la figura los cuatro carriles corren a la vez, y el mismo portafolio puede caer en calificaciones distintas en filas distintas.</p>
      <p>El College Board no publica cómo las calificaciones de las filas y la de las Selected Works se convierten en la calificación AP final de 1–5, así que aquí no se da ninguna conversión.</p>`,
    cam: { target: [ST.rubric, 6.8, 0], az: 0, el: 4, dist: 82 }, lit: 'sheet', look: {}, scene: 'rubric',
    fig: "Cuatro filas, cuatro calificaciones",
  },
  {
    kicker: "SI", title: "Autoría y la política de IA", sub: "qué se permite, qué no, y qué debes citar",
    body: `
      <p class="lede">A partir del otoño de 2026, la rúbrica especifica dónde puede y dónde no puede aparecer la IA.</p>
      <p><b>Permitido</b>:</p>
      <ul>
        <li>‘Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision).’</li>
        <li>‘Non-generative AI may be used to edit student-authored images in all stages of the artistic process.’</li>
      </ul>
      <p><b>No permitido</b>:</p>
      <ul>
        <li>‘Use of generative AI tools to create final submitted artwork is prohibited.’</li>
        <li>Las funciones de IA generativa incorporadas en el software de edición también están prohibidas en la obra final entregada: cualquier función que genere o inserte contenido nuevo cuenta como generativa.</li>
      </ul>
      <p>En la figura, una herramienta generativa (azul) visita cada etapa temprana, y se detiene antes de la obra final (roja), que es solo del estudiante.</p>
      <p><b>Cita y describe.</b> ‘Any use of preexisting source material—including imagery generated by tools or systems—must be cited.’ Ambos prompts preguntan cómo usaste la IA; ‘AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.’ Si aparecen imágenes de IA generativa en la obra final, los lectores ‘do not credit it as evidence and score only the student-authored portions of the images’; y ‘Process documentation alone does not establish authorship of the images’.</p>
      <p>Al entregar, declaras:</p>
      ${q("Por la presente afirmo que todas las obras de este portafolio fueron hechas por mí y que estas imágenes representan con exactitud mi trabajo real.", "CED, AP Art and Design Student Artistic Integrity Agreement")}
      <p>La misma obra no puede entregarse a más de un AP Art and Design Portfolio Exam, y usar herramientas de IA generativa para la obra final entregada es una de las infracciones por las que el College Board puede cancelar una calificación.</p>`,
    cam: { target: [ST.ai, 4.8, 0], az: -4, el: 10, dist: 74 }, lit: 'final', look: {}, scene: 'ai',
    fig: "IA en el proceso, no en la obra",
  },
  {
    kicker: "SI", title: "La Sustained Investigation, en una página", sub: "qué hacer, escribir y revisar",
    body: `
      <p class="lede">${M.N_IMAGES} imágenes, dos prompts de ${M.PROMPT_MAX} caracteres, cuatro filas: ${pc(M.SHARE.si)} del portafolio.</p>
      <ul>
        <li><b>La indagación</b>: una pregunta sobre materiales, procesos e ideas que solo puedes responder haciendo; no un tema. Normalmente se fija al principio y se afina a lo largo del trabajo.</li>
        <li><b>Práctica</b> (repetir), <b>experimentación</b> (¿y si …?), <b>revisión</b> (espontánea o metódica, de lo real hacia lo deseado): haz visibles las tres.</li>
        <li><b>Las imágenes</b>: obras y documentación del proceso, en el orden que mejor muestre el desarrollo; detalles solo cuando el acercamiento sea evidencia.</li>
        <li><b>Cada imagen</b>: materials ${M.FIELDS[0][1]}, processes ${M.FIELDS[1][1]}, digital tools ${M.FIELDS[2][1]}, citation ${M.FIELDS[3][1]} caracteres; tamaño alto × ancho × profundidad en pulgadas, o N/A para imágenes de proceso y de detalle.</li>
        <li>El <b>prompt 1</b> identifica la indagación (fila A); el <b>prompt 2</b> describe el desarrollo (fila B).</li>
        <li><b>La rúbrica</b>: A ${pc(A.weight)}, B ${pc(B.weight)}, C ${pc(C.weight)}, D ${pc(D.weight)}; cada fila de 1–3, calificada de forma independiente desde el punto 1.</li>
        <li><b>Autoría</b>: nada de IA generativa en la obra final; cita todo material preexistente, incluidas las imágenes de IA, y transfórmalo de forma observable.</li>
      </ul>
      <p>El trabajo se sube por el AP Digital Portfolio, que abre en agosto cada año. Fotografía cada pieza con buena luz, enfocada, sobre un fondo liso: el CED advierte que las imágenes que son ‘unclear, out of focus, lacking in contrast and detail, distorted, too light or dark, incomplete, ambiguous, and/or include distracting backgrounds do not support success’. La fecha límite de 2027 es ${M.DEADLINE}.</p>`,
    cam: { target: [ST.wall, 6.6, 0], az: 3, el: 4, dist: 84 }, lit: 'images', look: {}, scene: 'wall',
    fig: "La investigación completa",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const wallK = s => M.wallCount(M.U(s, 'wall'));
const rub = (s, row) => { const { k, u } = M.rubAt(s); return M.tokenAt(row, k, u); };
const rowPlate = row => ({ text: `Fila ${row.key}, ${row.name}: una compuerta por regla de decisión. En el primer ‘no’ el portafolio recibe la calificación de esa regla; si pasa todas las compuertas, 3.`, facts: s => { const t = rub(s, row); return [['weight', pc(row.weight)], ['skills', row.skills], ["este portafolio", t.drop > 0.9 ? `${t.sc}` : "recorriendo las reglas"]]; } });
export const PLATES = {
  wall: { text: "La sección Sustained Investigation: 15 imágenes digitales, leídas juntas.", facts: () => [['images', `${M.N_IMAGES}`], ["parte del portafolio", pc(M.SHARE.si)], ['prompts', `2, de ${M.PROMPT_MAX} caracteres cada una`]] },
  images: { text: "Las imágenes de una investigación inventada: obras, documentación del proceso (fichas azules) y detalles (lupas de tinta).", facts: s => [["hasta ahora", `${wallK(s)} of ${M.N_IMAGES}`], ['works', `${M.COUNT.work}`], ['process', `${M.COUNT.process}`], ['details', `${M.COUNT.detail}`]] },
  thread: { text: "La indagación: una pregunta guía que une la investigación, dibujada aquí como un hilo que atraviesa cada imagen.", facts: () => [["indagación (hipotética)", M.INQUIRY]] },
  work: { text: `Imagen ${M.EX_I + 1} del ejemplo: ${EX.what}.`, facts: () => [['size', M.sizeStr(EX)], ['materials', M.EXAMPLE['Materials used']]] },
  size: { text: "Size: alto × ancho × profundidad, en pulgadas. “N/A” para imágenes de proceso y de detalle; para trabajo digital o virtual, el tamaño de la exhibición prevista.", facts: () => [["alto × ancho × prof.", M.sizeStr(EX)]] },
  card: { text: "Los campos escritos de cada imagen, con sus límites (caracteres, incluidos los espacios).", facts: s => { const w = M.fieldsU(M.U(s, 'fields')); return M.FIELDS.map(([n, max]) => [n, `${Math.round(M.EX_LEN[n] * w)} / ${max}`]); } },
  attempts: { text: "Intentos anteriores de la misma vasija de rollos: el registro de la práctica.", facts: () => [["bamboleo, del primero al último", M.WOB.map(w => `±${w}`).join(', ') + ' mm']] },
  attempt: { text: 'The attempt being built now. Practice is repeatedly using a material, process or idea over time.', facts: s => { const a = M.pracAt(M.U(s, 'practice')); return [['attempt', `${a.k + 1} of ${M.WOB.length}`], ['coils', `${a.coils} of ${M.COILS}`], ['wobble', `±${M.WOB[a.k]} mm`]]; } },
  control: { text: "El control: la forma sin cambios, para comparar cada prueba con su punto de partida.", facts: () => [['layers', '6']] },
  tests: { text: 'Three experiments, each testing one change.', facts: s => [['now', M.TESTS[M.testAt(s).k].q]] },
  actual: { text: 'The actual state of the work, being revised toward the desired state.', facts: s => { const u = M.U(s, 'revise'); return [['now', M.reviseStep(u)], ['gap', pc(M.gapOf(u))]]; } },
  desired: { text: "El estado deseado: lo que la obra pretende ser. La revisión reúne lo real y lo deseado.", facts: () => [["cambio rápido", `cierra ${pc(M.QUICK)} de la distancia cada uno`]] },
  floor: { text: "La investigación de ejemplo dispuesta en el orden en que se entregan sus imágenes. No hay un orden obligatorio.", facts: () => [['images', `${M.N_IMAGES}`]] },
  works: { text: "Las obras: la columna crece, se tuerce, se inclina, se reequilibra y por fin cuelga de un alambre.", facts: () => [['works', `${M.COUNT.work}`], ['largest', M.sizeStr(M.PLAN[M.N_IMAGES - 1])]] },
  process: { text: "Documentación del proceso: pruebas, bocetos y estudios que muestran cómo se desarrolló la obra, y quién la hizo.", facts: () => [['images', `${M.COUNT.process}`], ['size', 'N/A']] },
  details: { text: "Detalles: acercamientos, usados solo donde la vista cercana es en sí evidencia.", facts: () => [['images', `${M.COUNT.detail}`], ['size', 'N/A']] },
  cursor: { text: "La imagen que se ve ahora, recorriendo la secuencia.", facts: s => { const p = M.PLAN[M.pathAt(M.U(s, 'path'))]; return [['image', p.what], ['kind', p.kind], ['size', M.sizeStr(p)]]; } },
  prompt1: { text: "Writing prompt 1: identificar la indagación y cómo se desarrolló y afinó. Un bloque = 50 caracteres.", facts: s => [['now', `${M.charsAt(P1, M.U(s, 'writing'))} characters`], ["borrador → final", `${P1.draft} → ${P1.final}`]] },
  prompt2: { text: "Writing prompt 2: cómo se desarrolló la investigación mediante práctica, experimentación y revisión.", facts: s => [['now', `${M.charsAt(P2, M.U(s, 'writing'))} characters`], ["borrador → final", `${P2.draft} → ${P2.final}`]] },
  limit: { text: "El límite de cada prompt, con espacios. Los bloques de tinta que lo pasan no cabrían.", facts: () => [['limit', `${M.PROMPT_MAX} characters`]] },
  sheet: { text: "La rúbrica de la Sustained Investigation: cuatro filas, cada una calificada de 1–3 de forma independiente, ponderadas para dar la calificación de la sección.", facts: () => M.ROWS.map(r => [`${r.key} ${r.name}`, pc(r.weight)]) },
  rowA: rowPlate(A), rowB: rowPlate(B), rowC: rowPlate(C), rowD: rowPlate(D),
  stages: { text: "Las etapas tempranas, donde puede usarse IA generativa (y debe citarse y describirse).", facts: () => [['stages', M.STAGES.join(', ')]] },
  final: { text: "La obra final entregada: creada por el estudiante. La IA generativa no puede crearla, ni siquiera con una función dentro de una herramienta de edición.", facts: () => [['attestation', "todas las obras hechas por mí"]] },
  barrier: { text: "La regla: está prohibido usar herramientas de IA generativa para crear la obra final entregada.", facts: () => [["si se detecta", "no se acredita; solo se califican las partes creadas por el estudiante"]] },
  genai: { text: "Una herramienta de IA generativa, que visita cada etapa temprana por turnos.", facts: s => { const k = M.aiAt(s).k; return [['now', k < M.STAGES.length ? `${M.STAGES[k]}: permitida` : "obra final: no permitida"]]; } },
};
