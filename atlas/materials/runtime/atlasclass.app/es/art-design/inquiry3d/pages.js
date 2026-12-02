// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the College Board's own words (AP Art and Design
// Course and Exam Description, effective Fall 2026). Students, works, questions and viewers are hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const P = M.PATH, Q = M.QS, T = M.QS[M.TOP];
const rankTable = `<table class="data"><tr><th>lugar</th><th>pregunta</th><th>calificaciones</th><th>total</th></tr>${M.ORDER.map((i, r) => `<tr><td>${r + 1}</td><td>${Q[i].q}</td><td>${Q[i].r.join(' + ')}</td><td>${Q[i].pot}</td></tr>`).join('')}</table>`;
const pathTable = `<table class="data"><tr><th>obra</th><th>abertura</th><th>la pregunta que planteó</th></tr>${P.map((w, k) => `<tr><td>${k + 1}</td><td>${pc(M.removed(w.v))}</td><td>${w.q}</td></tr>`).join('')}</table>`;
const tradTable = `<table class="data"><tr><th>tradición</th><th>cómo se hace</th><th>la obra del estudiante</th></tr>${M.TRAD.map(d => `<tr><td>${d.name}</td><td>${d.how}</td><td>${d.rel}: ${d.why}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Indagación e investigación", sub: "preguntas, documentación, contexto y tradiciones",
    body: `
      <p class="lede">Todo portafolio AP 3D comienza con algo que el estudiante se cuestiona. El College Board llama a ese cuestionamiento una <b>inquiry</b> (indagación), y a la obra que impulsa, una <b>sustained investigation</b>.</p>
      ${q(`Inquiry: ${M.TERMS.inquiry}`, "CED, AP Art and Design Rubric Terminology")}
      <p>La figura muestra una línea de indagación de un estudiante hipotético. La primera obra es un bloque sólido y una pregunta: ¿y si se abriera? Cada respuesta plantea una pregunta nueva, y cada obra nueva abre más el bloque, de ${pc(M.removed(P[0].v))} a ${pc(M.removed(P[P.length - 1].v))} de su cara. El hilo rojo es la indagación: pasa por cada obra y las une en una sola investigación.</p>
      <p>Este capítulo es la Big Idea 1, <b>Investigate materials, processes, and ideas</b>, con el comienzo de la Big Idea 2: cómo las experiencias se convierten en preguntas documentadas; por qué un tema no es una indagación; cómo generar y ordenar preguntas; cómo una indagación guía la práctica, la experimentación y la revisión; cómo el contexto da forma a la interpretación; cómo relacionar una obra con las tradiciones del arte y el diseño; cómo elegir materiales, procesos e ideas; y cómo evaluar una obra con retroalimentación.</p>
      <p>Nada de esto es un examen escrito. Así se hace la Sustained Investigation (${M.SI.images} imágenes), y la fila A de su rúbrica, Inquiry, la califica.</p>`,
    cam: { target: [ST.path, 1.6, 0], az: -50, el: 16, dist: 54 }, lit: 'thread', look: {}, scene: 'path',
    fig: "Una indagación a través de seis obras",
  },
  {
    kicker: '4.1', title: "Las experiencias despiertan preguntas", sub: "lo que informa por qué, cómo y qué hacen los artistas",
    body: `
      <p class="lede">Una investigación comienza antes de hacer nada: con algo que te pasó y que observaste con tanta atención que te dio por preguntarte sobre ello.</p>
      ${q("An experience is an event or occurrence. Experiences include interacting with actual surroundings; imagining abstract and fictional concepts; communication; and research. Reflecting on experiences often sparks questions and inspires investigation.", 'CED')}
      <p>En la figura, la forma roja es la experiencia: ${M.EXPERIENCE}. Sostenerla plantea preguntas con las que un escultor puede trabajar: ¿por qué un agujero hace que una piedra pesada se vea más ligera? ¿Y si un bloque se desgastara abierto a propósito? Preguntas como estas son el origen de la línea de indagación de la apertura.</p>
      <ul>
        <li><b>Entorno real</b>: una caminata, un edificio por el que pasas todos los días, un utensilio de cocina, cómo dobla tu abuela un trapo.</li>
        <li><b>Imaginación</b>: una criatura, un lugar que no puede existir, una idea abstracta como el peso o la ausencia.</li>
        <li><b>Comunicación</b>: una conversación, un relato, un mensaje, una crítica.</li>
        <li><b>Investigación</b>: leer, visitar un museo, hablar con un experto de otro campo.</li>
      </ul>
      <p>El CED es claro sobre la fuente: los estudiantes ‘should formulate their inquiry based on their own experiences and ideas.’ Una indagación tomada de una lista de temas no tiene ninguna experiencia detrás, y suele notarse.</p>`,
    cam: { target: [ST.doc, 1.8, 0.4], az: -10, el: 16, dist: 38 }, lit: 'experience', look: {}, scene: 'doc',
    fig: "Una experiencia",
  },
  {
    kicker: '4.2', title: "Documentación", sub: "registrar información, para que se vuelva un recurso",
    body: `
      <p class="lede">Una experiencia que no registras se desvanece. Documentarla la convierte en material al que puedes volver, comparar y sobre el cual construir.</p>
      ${q("Documentation is recording information. Documentation takes many formats, including images (e.g., drawings, photos, diagrams, videos), samples of materials, models, verbal description, and sound.", 'CED')}
      <p>En la figura, la piedra se documenta de ${M.FORMATS.length} maneras, una tras otra (azul): ${M.FORMATS.join(', ')}. Luego los registros se juntan en una pila. El CED repite una línea para cada tipo de documentación: ‘becomes a resource for the artist/designer’, y ‘can be shared with viewers; it can be presented as a work and/or as part of a sustained investigation.’</p>
      <p>Para un estudiante de 3D esto es práctico: una maqueta rápida de barro registra una forma mejor que un boceto; una foto de la piedra desde tres lados registra su profundidad; una muestra de la superficie desgastada registra su textura. La documentación del proceso puede estar entre las ${M.SI.images} imágenes de la Sustained Investigation.</p>
      <p>Tres términos más del mismo objetivo de aprendizaje:</p>
      ${q("Viewers are people who look at a work of art or design (the artist or designer who made the work is also a viewer).", 'CED')}
      ${q("Interpretation is understanding based on personal experiences and perspectives.", 'CED')}
      ${q("Feedback is information about how someone responds to a work of art or design.", 'CED')}`,
    cam: { target: [ST.doc, 1.4, 0], az: 12, el: 24, dist: 46 }, lit: 'docs', look: {}, scene: 'doc',
    fig: "Seis maneras de registrarla",
  },
  {
    kicker: "SI", title: "Una indagación, no un tema", sub: "la primera regla de decisión de la fila A",
    body: `
      <p class="lede">La forma más común de perder puntos en la fila A es nombrar un tema en lugar de plantear una pregunta que impulse el descubrimiento.</p>
      ${q(`Does the written evidence identify an inquiry by describing discovery and exploration? (${M.NOT_INQUIRY})`, "Rúbrica de la Sustained Investigation, fila A, reglas de decisión")}
      <p>Si la respuesta es no, la fila A vale 1 punto, sin importar cómo se vea la obra. Los términos de la rúbrica trazan bien la línea: un <b>theme</b> (tema) es ‘${M.TERMS.theme}’; la <b>exploration</b> (exploración) es ‘${M.TERMS.exploration}’.</p>
      <p>En la figura (ambas hileras son hipotéticas), la hilera azul es un tema, ‘${M.THEME.name}’: ${M.THEME.works.join(', ')}. Cada obra trata del equilibrio, pero ninguna surge de la anterior; podrías barajarlas. La hilera roja es una indagación: ‘${M.INQ.q}’ Cada obra responde parándose sobre menos, de ${pc(M.INQ.contact[0])} de su base a ${pc(M.INQ.contact[M.INQ.contact.length - 1])}, y cada una se inclina más que la anterior. El orden importa, porque cada obra es lo que el estudiante aprendió de la anterior.</p>
      <ul>
        <li>Tema: ‘Mi investigación trata de la naturaleza.’ Indagación: ‘¿Cómo puede una forma hecha de hojas conservar su figura mientras se secan?’</li>
        <li>Tema: ‘Identidad.’ Indagación: ‘¿Y si un retrato se hiciera solo con objetos que una persona lleva todos los días?’</li>
      </ul>
      <p>La primera pregunta de la fila A, palabra por palabra (máximo de ${M.SI.prompt} caracteres, con espacios):</p>
      ${q(M.PROMPT1, "Sustained Investigation, writing prompt 1")}`,
    cam: { target: [ST.theme, 1.6, 0], az: -6, el: 30, dist: 56 }, lit: 'inquiryrow', look: {}, scene: 'theme',
    fig: "Un tema y una indagación",
  },
  {
    kicker: '4.4', title: "Generar y ordenar preguntas", sub: "qué pasaría si, cómo, por qué: y cuál tiene más por descubrir",
    body: `
      <p class="lede">A good inquiry is usually chosen, not found: write many questions, sort them, and keep the one with the most room to grow.</p>
      <p>The CED lists ways to identify an inquiry. Among them:</p>
      <ul>
        <li>‘Open-ended queries that begin with what if, how, why’</li>
        <li>‘Organizing questions by grouping similar ones together’</li>
        <li>‘Evaluating and ranking questions according to their potential for discovery’</li>
        <li>‘Exchanging constructive feedback about clarity and the potential for each other’s questions to inspire in-depth investigation over time’</li>
      </ul>
      <p>In the figure, a hypothetical student writes ${Q.length} questions about shelter. They are grouped by how they open (${M.STEMS.map(s => `‘${s}’`).join(', ')}), then three classmates rate each one’s potential, 1 to 5, and the totals rank them:</p>
      ${rankTable}
      <p>‘${T.q}’ ranks first with ${T.pot} of ${3 * 5}: it can be answered many ways, in many materials, and each answer suggests the next. ‘${Q[3].q}’ ranks last: it has one answer, a technique, and when it is solved the investigation is over.</p>`,
    cam: { target: [ST.rank, 2.2, 0], az: -4, el: 14, dist: 46 }, lit: 'chosen', look: {}, scene: 'rank',
    fig: "Preguntas, agrupadas y ordenadas",
  },
  {
    kicker: '4.5', title: "Cómo la indagación guía la investigación", sub: "preguntar, practicar, experimentar, revisar, aprender",
    body: `
      <p class="lede">An inquiry earns its place by steering the work: deciding what you try next, what you change, and what you ask after.</p>
      ${q("A sustained investigation through art and design is an inquiry-based, in-depth study of materials, processes, and ideas done over time. … A question is words used to find information. Questions can be as simple as asking who, what, when, where, why, how, what if, and why not.", 'CED')}
      ${q("Sustained investigation is guided by questions or inquiry. It involves research: discovering or verifying information.", 'CED')}
      <p>In the figure, the inquiry (red) travels round the stations: ${M.STATIONS.join(', ')}. Each time round the center work gains a course, and each station leaves a record (blue). The CED names what to record: ‘questions, lines of inquiry, investigative processes (e.g., practice, experimentation, revision), and outcomes (e.g., learning about materials, processes, and ideas and asking more questions).’</p>
      <p>Row A’s top score turns on exactly this: ‘The inquiry guides the development of the sustained investigation.’ The rubric defines <b>guides</b>: ‘${M.TERMS.guides}.’ Visible change is the test: a reader should see each work answer something.</p>
      <p>Research counts too, and it need not be about art. Research can be indirect (‘examining how a designer’s work shows evidence of inquiry’) or direct, ‘for example, talking with a physicist about questions they asked and how they investigated those questions.’</p>`,
    cam: { target: [ST.cycle, 1.4, 0], az: -8, el: 30, dist: 46 }, lit: 'token', look: {}, scene: 'cycle',
    fig: "La indagación dirige, vuelta tras vuelta",
  },
  {
    kicker: '4.6', title: "Las preguntas se afinan", sub: "cada obra responde una pregunta y plantea la siguiente",
    body: `
      <p class="lede">Una indagación se formula al principio, pero no es fija: la investigación la cambia.</p>
      ${q("Questions are continually formulated, documented (visually and with writing), developed, and evaluated throughout a sustained investigation. Investigation and making often inspire more questions. Learning and discovery during the investigation can lead to refinement of questions.", 'CED')}
      <p>Las páginas del portafolio en el CED dicen lo mismo: una indagación ‘is typically formulated at the beginning of portfolio development’ y debe ‘further developed by students throughout the sustained investigation.’</p>
      <p>Las seis obras de la apertura (hipotéticas), con la proporción de la cara de cada bloque que se abrió y la pregunta que dejó cada una:</p>
      ${pathTable}
      <p>Lee la última columna de arriba abajo: la primera pregunta trata de un objeto (un bloque), la última de una relación (marco y vacío). Ese cambio es el descubrimiento de la investigación, y es lo que pide el prompt 1: describir cómo desarrollaste y afinaste la indagación. En la figura, la pregunta que está sobre las obras cambia conforme sube cada una.</p>`,
    cam: { target: [ST.path + 1.0, 1.6, 0], az: 48, el: 14, dist: 54 }, lit: 'works', look: {}, scene: 'path',
    fig: "Preguntas afinadas, obra por obra",
  },
  {
    kicker: '4.7', title: "Contexto", sub: "cuándo, dónde, cómo, por qué y por quién",
    body: `
      <p class="lede">Una escultura nunca se ve sola. Dónde está, qué tan grande es y quién la hizo y para quién cambian lo que significa.</p>
      ${q("El contexto es la información sobre cuándo, dónde, cómo, por qué y por quién se hizo y se vio una obra. El contexto influye en cómo la interpretan quien la hizo y quienes la ven.", 'CED')}
      <p>En la figura (hipotética), el mismo arco (rojo) se ve dos veces. Sobre un pedestal en una galería, pequeño, se lee como ‘${M.CTX[0].reads[0]}’ o ‘${M.CTX[0].reads[1]}’. Al aire libre, a ${M.CTX[1].scale} veces su tamaño, ${M.CTX[1].where.replace(/^outdoors in a park, /, '')}, se convierte en ‘${M.CTX[1].reads[0]}’: un espectador lo atraviesa. Nada en la forma cambió; el contexto (azul) sí.</p>
      <ul>
        <li><b>Cuándo</b> y <b>dónde</b>: el año, el lugar donde se hizo y el lugar donde se muestra.</li>
        <li><b>Cómo</b>: los materiales y procesos, y la escala y el entorno que producen.</li>
        <li><b>Por qué</b> y <b>por quién</b>: el propósito de quien la hizo, y para quién se hizo.</li>
      </ul>
      <p>En una obra 3D, el contexto incluye el espacio que la rodea: un pedestal aparta la obra para mirarla; el piso o el suelo la pone entre los espectadores.</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -14, el: 14, dist: 50 }, lit: 'work', look: {}, scene: 'context',
    fig: "Una obra, dos contextos",
  },
  {
    kicker: '4.8', title: "Espectadores e interpretación", sub: "lo que la gente aporta a una obra, y cómo averiguarlo",
    body: `
      <p class="lede">Viewers do not read a work the way its maker intended. They read it through themselves.</p>
      ${q("The materials, processes, and ideas used to make a work of art or design influence the artist or designer making the work, and these components influence viewer interpretations. People associate what they perceive in a work with their own experiences, affecting their interpretation.", 'CED')}
      <p>In the figure, each viewer (blue) brings a reading. None of them is wrong; each is evidence of what the work does.</p>
      ${q("By investigating how viewers interpret art and design based on materials, processes, and ideas, artists and designers can develop understanding of how people respond to work, including work that they make.", 'CED')}
      <p>So ask. The CED’s example is a sculptor’s: ‘talking with viewers to learn how they interpret a specific material used in a sculpture’. Say a hypothetical student builds a nest of rusted wire and hears ‘abandoned’ from three viewers out of four, though she meant ‘protected’. She can keep the wire and change the form, or keep the form and change the material: either way the next work is guided by what she learned, and the conversation is documentation.</p>
      <p>Remember: the maker is a viewer too. Coming back to your own work after a week is one of the simplest ways to see it as others do.</p>`,
    cam: { target: [ST.context, 1.4, 1.2], az: 18, el: 20, dist: 40 }, lit: 'viewers', look: {}, scene: 'context',
    fig: "Lo que aportan los espectadores",
  },
  {
    kicker: '4.9', title: "Tradiciones del arte y el diseño", sub: "comparar, y luego alinearse o desafiar",
    body: `
      <p class="lede">Every way of making form has a history. Knowing it lets you choose your place in it.</p>
      ${q("Artists and designers make work in the context of art and design traditions established throughout history by diverse cultures around the world.", 'CED')}
      <p>Artists connect their work with traditions ‘by comparing materials, processes, and ideas they use with those used by artists and designers who work in different contexts, from the artist or designer working next to them to prehistoric cave painters.’</p>
      <p>In the figure, a hypothetical student’s open coils (red) are compared with four generic traditions, one at a time:</p>
      ${tradTable}
      ${q("When artists and designers relate their work to art and design traditions, they can decide whether to align with or challenge those traditions. Documenting influences of art and design traditions on work can demonstrate integrity by acknowledging references and influences.", 'CED')}
      <p>The comparison is not a history report. Its use is decisions: the student keeps the coil’s ring-on-ring building, and rejects the vessel’s closed wall, because her inquiry is about the space inside.</p>`,
    cam: { target: [ST.trad, 1.6, 0.4], az: -6, el: 28, dist: 56 }, lit: 'compare', look: {}, scene: 'trad',
    fig: "Alinearse o desafiar",
  },
  {
    kicker: '4.10', title: "Elegir materiales, procesos e ideas", sub: "inherentes e interpretados; una elección lleva a la siguiente",
    body: `
      <p class="lede">Choosing a material is never only a practical choice: what it is, and what it means, come with it.</p>
      ${q("Selection can be spontaneous, open to experimentation and discovery, or strategic, focused on a question, hypothesis, or goal. Artists and designers consider inherent (observable, physical) and interpreted (determined by context, including personal and cultural perspectives of the artist/designer and viewers) attributes.", 'CED')}
      <p>In the figure, a material is picked (red) and its attributes appear: wire is <b>inherently</b> ${M.PICKS[0].inherent}; it is <b>interpreted</b> as ${M.PICKS[0].interpreted}. Then it raises questions about the other two rows (blue), as the CED describes: ‘selecting a material to investigate can lead to questions about processes: how can the material be used? and ideas: what concepts and connotations are associated with the material?’</p>
      <p>Even this small table of ${M.SEL.materials.length} materials, ${M.SEL.processes.length} processes and ${M.SEL.ideas.length} ideas gives ${M.SEL.materials.length} × ${M.SEL.processes.length} × ${M.SEL.ideas.length} = ${M.COMBOS} combinations. An inquiry is what narrows them: wire, bent, about tension; paper, folded, about shelter.</p>
      ${q("Investigating materials, processes, and ideas beyond those traditionally used to make art and design can expand possibilities for thinking and making.", 'CED')}
      <p>Record the choices and the reasons: they are the raw material of the Materials (${M.SI.materials} characters) and Processes (${M.SI.processes} characters) fields for each Sustained Investigation image.</p>`,
    cam: { target: [ST.select, 0.8, 0], az: -4, el: 38, dist: 46 }, lit: 'pick', look: {}, scene: 'select',
    fig: "Una elección y las preguntas que plantea",
  },
  {
    kicker: '4.11', title: "Evaluación, crítica y retroalimentación", sub: "componentes, conexiones y evidencia visual",
    body: `
      <p class="lede">Evaluation is not ‘do I like it’. It is comparing the work with criteria, using what can be seen in it.</p>
      ${q("Works of art and design can be interpreted through the process of evaluation: using evidence to compare work with specific criteria, such as the artist’s or designer’s goals for making the work.", 'CED')}
      <p>The figure runs the CED’s method on a hypothetical work: ${M.EVAL.join(' → ')}.</p>
      <ul>
        <li>Identify the <b>${M.COMP.join(', ')}</b> individually (red), pointing to visual evidence for each.</li>
        <li>Look at their connections: ${M.COMP.length} components make ${M.LINKS} pairs. Are the relationships clear and strong? ‘Do additional viewers interpret the relationships similarly?’</li>
        <li>Consider ‘how connections among the components could be strengthened to show synthesis: integration or coalescence of materials, processes, and ideas.’</li>
      </ul>
      <p>In the critique, ${M.VIEWERS} classmates point to the same weak connection (blue): the ring floats apart from the rest. The revision brings it to rest on the upright, and the connection is strengthened.</p>
      ${q("Evaluative decisions about relationships of materials, processes, and ideas of a work, whether made by the artist/designer or a viewer, should be supported by visual evidence within the work.", 'CED')}
      <p>Evaluation can be informal, as you work, or formal, ‘with feedback from peer reviews, group critique, a teacher, mentor, or client’. The portfolio rubric scores the same relationships: row C asks whether visual relationships among materials, processes and ideas are evident and demonstrate synthesis.</p>`,
    cam: { target: [ST.evaluate, 2.4, 0], az: -10, el: 18, dist: 40 }, lit: 'links', look: {}, scene: 'evaluate',
    fig: "Evaluar las conexiones",
  },
  {
    kicker: '4.12', title: "Indagación e investigación, en resumen", sub: "un estudio profundo a lo largo del tiempo, basado en una indagación",
    body: `
      <p class="lede">An investigation is a chain: experience, question, work, what you learned, the next question.</p>
      <ul>
        <li><b>Experiences</b>: events, surroundings, imagination, communication, research. Reflecting on them sparks questions.</li>
        <li><b>Documentation</b>: images, samples, models, verbal description, sound. It becomes a resource and can be part of the investigation.</li>
        <li><b>Inquiry, not theme</b> (row A): ‘${M.NOT_INQUIRY}’ An inquiry describes discovery and exploration.</li>
        <li><b>Questions</b>: open-ended (what if, how, why), grouped, ranked by potential for discovery, refined as you learn.</li>
        <li><b>Guiding</b> (row A at 3 points): the inquiry leads making and results in visible change.</li>
        <li><b>Context and interpretation</b>: when, where, how, why, by whom; viewers read through their own experiences, so ask them.</li>
        <li><b>Traditions</b>: compare materials, processes and ideas; align or challenge; acknowledge influences.</li>
        <li><b>Selection</b>: inherent and interpreted attributes; one choice raises questions about the others.</li>
        <li><b>Evaluation</b>: components, connections, synthesis, all supported by visual evidence.</li>
      </ul>
      <p>The figure returns to the opener’s six works. Next chapter: how the ${M.SI.images} images and two ${M.SI.prompt}-character prompts of the Sustained Investigation are scored.</p>`,
    cam: { target: [ST.path, 1.4, 0], az: -32, el: 28, dist: 60 }, lit: 'thread', look: {}, scene: 'path',
    fig: "La investigación completa",
  },
];

// the breakdown for each assembly: what it is, and live facts
const rk = s => M.rankStep(M.U(s, 'rank')), pk = s => M.PICKS[M.turn(s, 'select', M.PICKS.length).k], tr = s => M.TRAD[M.turn(s, 'trad', M.TRAD.length).k];
export const PLATES = {
  floor: { text: "Seis pedestales en fila: el orden de las obras es el orden de la investigación.", facts: () => [['works', `${P.length}`]] },
  works: { text: "Seis obras hipotéticas, cada una un bloque con una abertura cuadrada; cada abertura es más ancha que la anterior.", facts: s => { const k = M.pathK(M.U(s, 'path')); return [['work', `${k + 1} of ${P.length}`], ['opened', pc(M.removed(P[k].v))], ["su pregunta", P[k].q]]; } },
  thread: { text: "La indagación: el proceso intencional de cuestionar que guía la exploración y el descubrimiento a lo largo del tiempo. Atraviesa todas las obras.", facts: s => [["preguntando ahora", P[M.pathK(M.U(s, 'path'))].q]] },
  table: { text: "Una mesa de trabajo: donde se guardan y se consultan los registros de una experiencia.", facts: () => [['records', `${M.FORMATS.length}`]] },
  experience: { text: 'An experience: an event or occurrence. Here, a stone worn through by water, found on a walk; hypothetical.', facts: () => [['kinds', "entorno, imaginación, comunicación, investigación"]] },
  docs: { text: 'Documentation: recording information. It becomes a resource and can be shared with viewers.', facts: s => { const n = Math.min(Math.floor(M.docAt(M.U(s, 'doc')).n), M.FORMATS.length); return [['recorded', `${n} of ${M.FORMATS.length}`], ['formats', M.FORMATS.join(', ')]]; } },
  plinths: { text: "Dos filas de cuatro pedestales: un tema atrás, una indagación adelante.", facts: () => [["obras por fila", '4']] },
  themerow: { text: `Un tema: ‘${M.THEME.name}’. Cuatro obras sobre un mismo asunto, sin un orden necesario. Un tema por sí solo no es una indagación.`, facts: () => [['works', M.THEME.works.join(', ')], ["fila A", "1 punto si no se identifica ninguna indagación"]] },
  inquiryrow: { text: `Una indagación: ‘${M.INQ.q}’ Cada obra la responde con menos base en contacto, y se inclina más.`, facts: () => [["base en contacto", M.INQ.contact.map(pc).join(' → ')]] },
  rankfloor: { text: "Donde se ordenan las preguntas.", facts: () => [['questions', `${Q.length}`]] },
  cards: { text: 'Six questions from a hypothetical student, about shelter, each beginning with what if, how or why.', facts: s => [['now', rk(s)]] },
  chosen: { text: "La pregunta mejor ordenada por su potencial de descubrimiento: guía la investigación.", facts: () => [['question', T.q], ['ratings', `${T.r.join(' + ')} = ${T.pot}`]] },
  ranks: { text: "Cada columna es la suma de las calificaciones de tres compañeros: el potencial de descubrimiento de la pregunta.", facts: () => M.ORDER.map((i, r) => [`${r + 1}`, `${Q[i].pot}: ${Q[i].short}`]) },
  ring: { text: 'The stations of an investigation: questions, practice, experimentation, revision, and outcomes that raise more questions.', facts: s => { const c = M.cycleAt(s); return [['station', M.STATIONS[c.k]], ["vuelta", `${c.lap + 1} of ${M.LAPS}`]]; } },
  growing: { text: "La obra, cambiada en cada vuelta: el cambio visible es como la rúbrica ve que una indagación guía.", facts: s => { const c = M.cycleAt(s); return [['courses', `${Math.min(c.lap + (c.x >= 3.6 ? 1 : 0), M.LAPS)}`]]; } },
  token: { text: "La indagación, dirigiendo la investigación de estación en estación.", facts: s => [['at', M.STATIONS[M.cycleAt(s).k]]] },
  record: { text: "Un registro dejado en cada estación: la documentación se vuelve un recurso para el artista.", facts: () => [["por vuelta", `${M.STATIONS.length}`]] },
  context: { text: "Contexto: cuándo, dónde, cómo, por qué y por quién se hizo y se vio una obra.", facts: s => [['now', M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1].where]] },
  work: { text: "Un arco hipotético, sin cambios: solo difieren su entorno y su tamaño.", facts: s => { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return [['scale', `×${c.scale}`], ['viewed', c.where]]; } },
  viewers: { text: 'Viewers associate what they perceive with their own experiences. Their readings are evidence of what the work does.', facts: s => { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return [['readings', c.reads.map(r => `‘${r}’`).join(', ')]]; } },
  traditions: { text: "Cuatro tradiciones genéricas de hacer forma, practicadas por muchas culturas y épocas.", facts: () => M.TRAD.map(d => [d.name, d.how]) },
  mine: { text: "La obra de una estudiante hipotética: espirales abiertas sostenidas separadas sobre tres varillas, de modo que el espacio interior es parte de la forma.", facts: () => [['built', "anillo por anillo, sin quitar nada"]] },
  compare: { text: 'A comparison of materials, processes and ideas, which lets the student decide to align with or challenge a tradition.', facts: s => { const d = tr(s); return [['with', d.name], ['decision', d.rel], ['why', d.why]]; } },
  studiotable: { text: "Una mesa de taller dispuesta en tres filas: materiales, procesos e ideas.", facts: () => [['combinations', `${M.COMBOS}`]] },
  samples: { text: "Muestras de materiales. Cada uno tiene atributos inherentes (observables, físicos) e interpretados (determinados por el contexto).", facts: () => [['materials', M.SEL.materials.join(', ')]] },
  processes: { text: "Procesos: las acciones y decisiones usadas para hacer la obra.", facts: () => [['processes', M.SEL.processes.join(', ')]] },
  ideas: { text: "Ideas: conceptos usados para hacer la obra, evidentes de forma visual o por escrito.", facts: () => [['ideas', M.SEL.ideas.join(', ')]] },
  pick: { text: 'A selection. Choosing one component leads to questions about the others.', facts: s => { const p = pk(s); return [['material', M.SEL.materials[p.m]], ['inherent', p.inherent], ['interpreted', p.interpreted]]; } },
  asks: { text: "Las preguntas que plantea un material: ¿cómo puede usarse (un proceso)? ¿qué connota (una idea)?", facts: s => { const p = pk(s); return [['process', M.SEL.processes[p.p]], ['idea', M.SEL.ideas[p.i]]]; } },
  critique: { text: `A group critique: ${M.VIEWERS} classmates give feedback, one formal kind of evaluation.`, facts: s => [['step', M.evalStep(M.U(s, 'evaluate'))]] },
  piece: { text: "Una obra hipotética: una losa, un vertical y un anillo que al principio flota separado de ellos.", facts: s => [['ring', M.evalAt(M.U(s, 'evaluate')).rev > 0.5 ? "descansando sobre el vertical" : "flotando separado"]] },
  parts3: { text: 'Components, identified individually with visual evidence for each.', facts: () => [['components', M.COMP.join(', ')]] },
  links: { text: "Las relaciones entre los componentes. Fortalecer la débil acerca la obra a la síntesis.", facts: s => [['pairs', `${M.LINKS}`], ["la débil", M.evalAt(M.U(s, 'evaluate')).rev > 0.5 ? 'strengthened' : "idea y material"]] },
};
