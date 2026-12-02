// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the Course and Exam Description's own words.
import * as M from './model.js';
import { ST } from './world.js';

// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const CED = "AP Art and Design CED (2026)";
const F = k => M.FIELDS.find(f => f.key === k);
const fieldTable = `<table class="data"><tr><th>por obra</th><th>límite</th></tr>${M.FIELDS.map(f => `<tr><td>${f.name}</td><td>${f.max}</td></tr>`).join('')}<tr><td>los cinco campos</td><td>${M.PER_WORK}</td></tr></table>`;
const exTable = `<table class="data"><tr><th>campo</th><th>entrada hipotética</th><th>usado</th></tr>${M.FIELDS.map(f => `<tr><td>${f.name}</td><td>${M.EXAMPLE[f.key]}</td><td>${M.LEN[f.key]} / ${f.max}</td></tr>`).join('')}</table>`;
const rubricTable = `<table class="data"><tr><th></th><th>B. habilidades</th><th>C. materiales, procesos, ideas</th></tr>${M.RUBRIC.map(r => `<tr><td>${r.pt}</td><td>${r.skill}</td><td>${r.rel}</td></tr>`).join('')}</table>`;
const TP = M.TWIG.plain, TS = M.TWIG.specific;
const deg = d => `${Math.round(d)}°`;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Las Selected Works y su presentación", sub: "dos vistas, síntesis y evidencia escrita",
    body: `
      <p class="lede">La sección Selected Works vale ${M.pc(M.SW.weight)} de la calificación del portafolio AP 3-D Art and Design: ${M.SW.works} obras terminadas, cada una fotografiada desde ${M.SW.views} vistas, ${M.IMAGES} imágenes en total.</p>
      ${q("This section of the AP Art and Design Portfolio Exams offers students the opportunity to make and present final works of art and design with minimal constraints. Each work is expected to demonstrate skillful synthesis of materials, processes, and ideas.", `${CED}, sección Selected Works`)}
      <p>Mientras que la Sustained Investigation (${M.pc(M.SI.weight)}, ${M.SI.images} imágenes, Capítulo 5) muestra un conjunto de obras que crece a partir de una indagación, las Selected Works muestran tus mejores piezas terminadas. En la figura, una cámara toma las dos vistas de cada una de cinco obras inventadas por turnos, y el tablero se llena con las ${M.IMAGES} imágenes: vista 1 (roja) arriba, vista 2 (azul) abajo.</p>
      <p>Para cada obra también escribes cinco campos breves: la idea visualmente evidente, los materiales, los procesos, las herramientas digitales, si las hay, y una cita de la imagen. Las cinco obras se califican juntas, de forma holística, con una sola rúbrica de 1 a 5.</p>
      <p>Este capítulo sigue el orden en que trabajarás: elegir las cinco, tomar dos vistas de cada una, fotografiarlas bien, escribir los campos, qué significa la síntesis, cómo funcionan la rúbrica y sus reglas de decisión, la integridad artística y la entrega.</p>`,
    cam: { target: [ST.shelf, 4.6, 0], az: -6, el: 10, dist: 72 }, lit: 'camera', look: {}, scene: 'shelf',
    fig: "Cinco obras, dos vistas cada una",
  },
  {
    kicker: "SW", title: "Elegir las cinco", sub: "relacionadas, sin relación, o ambas",
    body: `
      <p class="lede">Elige las cinco obras que mejor muestren síntesis y habilidad 3D. No tienen que pertenecer al mismo conjunto.</p>
      ${q("Students should carefully select works that best demonstrate their skillful synthesis of materials, processes, and ideas. The submission can be a group of related works, unrelated works, or a combination of related and unrelated works. These works may also be submitted in the Sustained Investigation section, but they don’t have to be.", `${CED}, sección Selected Works`)}
      <p>La figura recorre las tres posibilidades: cinco variaciones de una forma retorcida (roja), cinco obras sin nada en común, y tres de la familia con otras dos. Las etiquetas azules marcan obras que también se usan en la Sustained Investigation, lo cual está permitido pero no es obligatorio.</p>
      <ul>
        <li><b>Cualquier medio.</b> ‘There is no preferred (or unacceptable) material, process, idea, style, or content as long as the work is the student’s original creation.’ El CED menciona la escultura figurativa o no figurativa, los modelos arquitectónicos, el trabajo en metal, la cerámica, el vidrio, la instalación, la performance, el ensamblaje y las artes textiles y de fibra en 3D entre las posibilidades; se aceptan fotogramas de video o cine.</li>
        <li><b>Primero las habilidades 3D.</b> Un portafolio 3D puede incluir dibujos relacionados (un dibujo conceptual de una escultura, una planta), pero para esta sección el CED dice que los portafolios ‘are more likely to be successful if divergent forms demonstrate synthesis of materials, processes, and ideas using skills related to the designated portfolio type.’</li>
        <li><b>Elige pensando en la rúbrica.</b> Una obra débil baja una calificación holística. Elige las cinco donde los materiales, los procesos y la idea trabajan mejor juntos y donde la hechura es más lograda, no las cinco que más te gustan ni en las que trabajaste más tiempo.</li>
      </ul>`,
    cam: { target: [ST.choose, 2.0, 0], az: -8, el: 14, dist: 50 }, lit: 'family', look: {}, scene: 'choose',
    fig: "Relacionadas, sin relación, o ambas",
  },
  {
    kicker: "SW", title: "Dos vistas de cada obra", sub: "por qué una sola fotografía no puede mostrar una forma de bulto redondo",
    body: `
      <p class="lede">A drawing can be read from one side; a sculpture cannot. That is why the 3-D portfolio asks for ‘digital images of two views each of five works (10 images total)’.</p>
      <p>The figure’s invented work hides most of itself. From view 1 (red), square to the front, you see a flat plane and nothing else. The sphere and the arm behind it exist only for a viewer who walks around.</p>
      <p>View 2 (blue) swings around the work. At ${deg(M.VIEW.near)} from view 1 it is almost the same picture: a face turned ${deg(M.VIEW.near)} from the camera shows only sin ${deg(M.VIEW.near)} ≈ ${M.pc(M.sideShare(M.VIEW.near))} of its true depth. At ${deg(M.VIEW.far)}, the side shows ${M.pc(M.sideShare(M.VIEW.far))} of its depth, and the hidden parts appear.</p>
      <ul>
        <li><b>Pick views that add information.</b> The second view should show what the first cannot: depth, the back, a void, how the parts join. Views about a quarter turn apart usually do this; a work whose back is its point may need views nearer 180° apart.</li>
        <li><b>Show the whole work in each view.</b> A close-up of a detail (the grey camera) is not a second view of the work: it uses up an image and shows less of the form.</li>
        <li><b>Think like the viewer.</b> Presenting is part of the work: ‘The artist or designer has the power to affect how materials, processes, and ideas within a work are perceived, based on decisions they make about how they present or display the work’.</li>
      </ul>`,
    cam: { target: [ST.views, 2.0, 2.0], az: 34, el: 30, dist: 46 }, lit: 'view2', look: {}, scene: 'views',
    fig: "La vista 2 gira alrededor de la obra",
  },
  {
    kicker: '6.3', title: "Fotografiar obra 3D", sub: "iluminación, enfoque, claridad y un fondo liso",
    body: `
      <p class="lede">Los evaluadores solo ven tus fotografías, así que, para efectos de la calificación, las fotografías son la obra.</p>
      ${q("Al fotografiar digitalmente las obras de arte y diseño y la documentación del proceso para el portafolio, es importante revisar la iluminación, el enfoque y la claridad general de cada imagen para asegurar su legibilidad.", CED)}
      ${q("Images that are unclear, out of focus, lacking in contrast and detail, distorted, too light or dark, incomplete, ambiguous, and/or include distracting backgrounds do not support success with the AP Art and Design Portfolio Exams.", `${CED}, Photographing Artwork`)}
      <p>La figura recorre los pasos en orden. El desorden detrás de la obra (gris) deja paso a una superficie lisa. El encuadre (rojo) se cierra hasta que la obra ocupa ${M.pc(M.PHOTO.work / M.PHOTO.tight)} de su ancho en lugar de ${M.pc(M.PHOTO.work / M.PHOTO.wide)}, con toda la obra aún dentro. Luego se revisan la luz, el enfoque y la claridad.</p>
      <ul>
        <li><b>Luz</b> desde un lado, suavizada, para que la forma se muestre por su luz y su sombra; la luz plana de frente hace que una obra 3D se vea plana.</li>
        <li><b>Enfoque</b> en la obra, con toda la forma nítida; un tripié y un temporizador evitan que se mueva.</li>
        <li><b>Un fondo liso</b>: una pared o una hoja de papel curvada de un solo tono neutro, sin nada más en la imagen.</li>
        <li><b>Completa y sin distorsión</b>: la cámara a la altura de la obra y lo bastante lejos para que el lente no la estire.</li>
      </ul>
      <p>El CED también aconseja editar en un archivo de alta resolución y luego guardar una copia que cumpla las especificaciones de entrega, y guardar las imágenes en más de un lugar.</p>`,
    cam: { target: [ST.photo, 2.6, 0.5], az: -26, el: 14, dist: 42 }, lit: 'frame', look: {}, scene: 'photo',
    fig: "Despejar, llenar, revisar",
  },
  {
    kicker: "SW", title: "Los campos de texto", sub: "cinco respuestas breves por cada obra, con límites estrictos",
    body: `
      <p class="lede">Para cada una de las cinco obras indicas por escrito la idea visualmente evidente, los materiales y los procesos, además de las herramientas digitales y una cita de la imagen. Cada límite cuenta caracteres, incluidos los espacios.</p>
      ${fieldTable}
      <p>Eso da como máximo ${M.PER_WORK} caracteres por obra, ${M.ALL_WORKS} para las ${M.SW.works}. Fíjate en que los procesos tienen aquí ${F('processes').max} caracteres, frente a ${M.SI_PROCESSES} por cada imagen en la Sustained Investigation.</p>
      <p>En la figura cada barra es tan larga como su límite, y el relleno rojo es la entrada de un estudiante hipotético para una escultura hipotética de cartón plegado:</p>
      ${exTable}
      <ul>
        <li><b>Qué cuenta.</b> ‘The most successful responses in terms of assessment are those that are clearly related to the images of work submitted, that directly and completely address the prompts, and that provide further evidence of skillful synthesis of materials, processes, and ideas shown in the work. Responses are not evaluated for correct spelling, grammar, or punctuation.’</li>
        <li><b>La idea debe ser visible.</b> El campo es ‘Idea(s) visually evident’: escribe la idea que un espectador puede ver en la obra, no una historia de fondo que la obra no muestra.</li>
        <li><b>La IA no es un material.</b> El glosario de la rúbrica: ‘AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.’</li>
      </ul>`,
    cam: { target: [ST.fields - 1.4, 3.2, 0], az: 0, el: 6, dist: 46 }, lit: 'typed', look: {}, scene: 'fields',
    fig: "Cinco campos, cinco límites",
  },
  {
    kicker: '6.5', title: "Escribir materiales y procesos", sub: "palabras específicas para lo que el espectador no puede ver",
    body: `
      <p class="lede">The CED defines the three things you write about: ‘Materials are physical substances that artists and designers use to make works of art and design. Processes are physical and conceptual activities including applications involved with making works of art and design. Ideas are concepts used to make works of art and design’.</p>
      ${q("When writing about materials, processes, and ideas used, it’s important to make strong connections between visual evidence seen in the work and the words used in writing. It may be helpful to avoid giving information that’s visually obvious and less important, instead focusing on more important and less visible aspects of the components used. For example, when identifying materials, processes, and ideas within a drawing of a tree that was made using a piece of charred twig and paper found on the ground, instead of identifying materials as “charcoal on paper” and process as “drawing,” the artist could identify materials as “burned twig on found paper” and processes as “foraging, burning, recycling, and observational drawing.”", CED)}
      <p>The figure draws the CED’s example: the burned end of a twig (red) draws a tree on found paper, and the plain words are struck out for the specific ones. ‘${TS.materials}’ is ${TS.materials.length} characters against ‘${TP.materials}’ at ${TP.materials.length}; ‘${TS.processes}’ is ${TS.processes.length} against ${TP.processes.length}. Both still fit easily in the ${F('materials').max}- and ${F('processes').max}-character fields, and the specific words tell an evaluator what the photograph cannot.</p>
      <p>For a 3-D work, the same move: not ‘clay’ but where the clay came from and how it was prepared; not ‘sculpture’ but the joining, carving, firing or folding you did, in the order that matters.</p>
      <ul>
        <li>Begin by ‘carefully and methodically observing the work’; then ‘use clear, concise words to provide essential information’.</li>
        <li>Name the decisions, not only the steps: why this material for this idea.</li>
      </ul>`,
    cam: { target: [ST.twig, 1.4, 0.4], az: -10, el: 42, dist: 30 }, lit: 'twig', look: {}, scene: 'twig',
    fig: "Ramita quemada sobre papel encontrado",
  },
  {
    kicker: '6.6', title: "Síntesis", sub: "sin relación, relacionados, sintetizados",
    body: `
      <p class="lede">Synthesis is the word the whole section is scored on.</p>
      ${q("Materials, processes, and ideas used to make a work of art or design may be visually unrelated or disconnected within a work. They may be related or connected; or they may be synthesized. Synthesis of materials, processes, and ideas of works of art and design is demonstrated by visual evidence of integration or coalescence of these components.", CED)}
      <p>The figure runs the three stages: a material, a process and an idea (blue) standing apart; then lined up and touching, related; then fused into one form (red) where you can no longer take one away without losing the work. The rubric’s glossary defines synthesis as ‘the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result’, and the CED as ‘the effect of combined components being greater than the effect of individual ones’.</p>
      <p>The CED’s own example: ‘a student investigating negative human impacts on the environment using digital photography might transition to using an anthotype process, making ephemeral images with plant-based photosensitive materials as a way to synthesize idea, material, and process.’ The fading material carries the idea.</p>
      <p>Criterion C of the rubric reads the same scale:</p>
      <table class="data"><tr><th>stage</th><th>rubric C</th><th>score points</th></tr>${M.SYN.map(s => `<tr><td>${s.name}</td><td>${s.c}</td><td>${s.pts}</td></tr>`).join('')}</table>
      <p>(C at 3 is ‘Evident, but unclear or inconsistently demonstrated’, at 4 plainly ‘Evident’.) A test in the studio: ask whether a different material or process would change the idea. If it would not, they are only related.</p>`,
    cam: { target: [ST.synth, 1.8, 0], az: -8, el: 16, dist: 32 }, lit: 'unified', look: {}, scene: 'synth',
    fig: "Separados, relacionados, uno",
  },
  {
    kicker: "SW", title: "La rúbrica de 1 a 5", sub: "evidencia escrita, habilidades 3D, y materiales, procesos e ideas",
    body: `
      <p class="lede">‘The five works will be evaluated collectively and holistically’ on three criteria at once, and earn one score from 1 to 5.</p>
      <ul>
        <li><b>A. Written Evidence</b>: at 1 and 2, ‘${M.RUBRIC[0].A}’; at 3 to 5, ‘${M.RUBRIC[4].A}’</li>
        <li><b>B. 2-D/3-D/Drawing Skills</b>: from ‘${M.RUBRIC[0].B}’ at 1 to ‘${M.RUBRIC[4].B}’ at 5.</li>
        <li><b>C. Materials, Processes, and Ideas</b>: from ‘${M.RUBRIC[0].C}’ to ‘${M.RUBRIC[4].C}’</li>
      </ul>
      <p>The decision rules name each level of B and C:</p>
      ${rubricTable}
      <p>The glossary translates: rudimentary is ‘emerging or undeveloped’, moderate is ‘adequate’, good is ‘proficient’ and advanced is ‘highly developed’.</p>
      <p>‘When applying the rubric, award scores based on the preponderance of evidence’ (the glossary: ‘more than half’), and ‘The response may not meet all criteria.’ In the figure the score points are steps, and the red marker climbs to the step its evidence reaches: in the first hypothetical portfolio, the column 4 descriptions fit best, so it stops at 4. How the section scores combine into the AP score is not published, so this chapter does not convert.</p>`,
    cam: { target: [ST.rubric, 3.8, 0], az: -18, el: 12, dist: 44 }, lit: 'marker', look: {}, scene: 'rubric',
    fig: "Cinco escalones",
  },
  {
    kicker: "SW", title: "Las reglas de decisión", sub: "cuando el texto limita la calificación a 2",
    body: `
      <p class="lede">Dos reglas permiten que el texto frene incluso un trabajo excelente.</p>
      ${q("If the written evidence does not identify materials, processes, and ideas, the portfolio is only eligible for score points 1 and 2.", `${CED}, rúbrica de Selected Works, regla de decisión A`)}
      ${q("If written evidence is completely unrelated to the works, the maximum possible score is 2.", `${CED}, rúbrica de Selected Works, General Scoring Notes`)}
      <p>La figura recorre tres portafolios hipotéticos. La bola gris marca la columna con la que coincide la evidencia visual; el marcador rojo es el punto más alto que el portafolio puede alcanzar. Cuando se aplica una regla, un muro azul se alza entre el 2 y el 3:</p>
      <table class="data"><tr><th>portafolio hipotético</th><th>evidencia visual</th><th>puede alcanzar</th></tr>${M.CASES.map(c => `<tr><td>${c.name}</td><td>${c.level}</td><td>${M.best(c)}</td></tr>`).join('')}</table>
      <p>La regla también funciona al revés: ‘If the written evidence identifies materials, processes, and ideas, the portfolio is eligible for all five score points.’ Identificar los tres, en cada obra, claramente relacionados con sus imágenes, es la protección de puntos más barata del portafolio.</p>
      <p><b>IA y autoría.</b> ‘Automated imagery is not evidence of skill.’ La rúbrica permite la IA generativa solo al principio: ‘Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision)’, y ‘Non-generative AI may be used to edit student-authored images in all stages of the artistic process.’ No se permite: ‘Use of generative AI tools to create final submitted artwork is prohibited’, incluidas las ‘generative AI features embedded in digital editing tools’. Si hay imágenes generativas en una obra final, los evaluadores ‘do not credit it as evidence and score only the student-authored portions of the images.’</p>`,
    cam: { target: [ST.rubric - 1.0, 3.8, 0], az: 14, el: 10, dist: 42 }, lit: 'cap', look: {}, scene: 'rubric',
    fig: "El tope de 2",
  },
  {
    kicker: "SW", title: "Integridad artística", sub: "cítala, transfórmala, entrégala una sola vez",
    body: `
      <p class="lede">‘All submitted work must be the student’s original creation.’ Usar una fuente está permitido; copiarla no.</p>
      ${q("Any use of preexisting source material—including imagery generated by tools or systems—must be cited and observably transformed through the student’s own practice, experimentation, and revision. Final submitted work must reflect the student’s authorship.", `${CED}, sección Selected Works`)}
      <p>La figura muestra la regla: una imagen preexistente (azul) se cita, y a partir de ella se construye capa por capa una forma nueva (roja) hasta que es claramente una obra distinta y tridimensional. Una obra que usa material preexistente debe:</p>
      <ul>
        <li>‘Give full credit to any preexisting work’ (el campo Image Citation, ${F('citation').max} caracteres);</li>
        <li>‘Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.’</li>
      </ul>
      <p><b>Un portafolio por obra.</b> ‘The same artwork may not be submitted for more than one AP Art and Design Portfolio Exam. Redesigning or repurposing artwork submitted to another AP Art and Design Portfolio Exam is not considered new work.’ Una obra puede aparecer en ambas secciones de tu portafolio 3D, pero no también en tu portafolio 2D o de Drawing, y una reentrega en un año posterior debe ser una obra completamente distinta.</p>
      <p><b>La declaración.</b> Al entregar, afirmas:</p>
      ${q(M.ATTEST, `${CED}, Artistic Integrity Agreement`)}
      <p>No atribuir obras preexistentes, usar herramientas de IA generativa para la obra final entregada o hacer pasar el trabajo de otra persona como propio puede llevar al College Board a cancelar la calificación.</p>`,
    cam: { target: [ST.integrity - 0.6, 2.6, 0], az: -10, el: 10, dist: 34 }, lit: 'transformed', look: {}, scene: 'integrity',
    fig: "Citada, luego transformada",
  },
  {
    kicker: "SW", title: "Entrega", sub: "el AP Digital Portfolio y la fecha límite",
    body: `
      <p class="lede">‘Students upload and submit their work through the AP Digital Portfolio (${M.SUBMIT.site}). Work is submitted digitally only. The AP Digital Portfolio opens in ${M.SUBMIT.opens} each year.’</p>
      <p>The figure uploads the ${M.IMAGES} images: view 1 (red) and view 2 (blue) of each of the five works. For the 2027 exam, final submission is due by <b>${M.SUBMIT.due}, ${M.SUBMIT.time}</b>.</p>
      <ul>
        <li><b>Upload as you finish.</b> Leave the last week for checking, not for photographing.</li>
        <li><b>Check every pair.</b> Each work has its two views, both whole, both sharp, on a plain background, and its five fields, each under its limit and clearly about the images.</li>
        <li><b>Read your writing back.</b> ‘Writing about the works is also part of the presentation. Writing should be carefully reviewed to ensure that it clearly conveys ideas in response to the prompts’.</li>
        <li><b>Keep the originals.</b> High-resolution files, stored in more than one place.</li>
      </ul>`,
    cam: { target: [ST.submit - 1.2, 2.8, 0], az: -8, el: 12, dist: 40 }, lit: 'uploads', look: {}, scene: 'submit',
    fig: "Diez imágenes, subidas",
  },
  {
    kicker: "SW", title: "Resumen: Selected Works", sub: "la sección en una página",
    body: `
      <p class="lede">${M.SW.works} obras × ${M.SW.views} vistas = ${M.IMAGES} imágenes, ${M.pc(M.SW.weight)} del portafolio, calificadas juntas de 1 a 5.</p>
      <ul>
        <li><b>Elige</b> cinco obras que mejor muestren síntesis y habilidad 3D: relacionadas, sin relación o ambas; también pueden estar en la Sustained Investigation.</li>
        <li><b>Dos vistas</b> de cada una, completas, elegidas para mostrar información distinta (profundidad, el reverso, los vacíos), a menudo separadas por un cuarto de vuelta; un detalle no es una vista.</li>
        <li><b>Fotografía</b> para que se lea bien: iluminación, enfoque, claridad general, un fondo liso, la obra llenando el encuadre.</li>
        <li><b>Escribe</b> cinco campos por obra: idea(s) visualmente evidente(s) ${F('ideas').max}, materiales ${F('materials').max}, procesos ${F('processes').max}, herramientas digitales ${F('tools').max}, cita de la imagen ${F('citation').max} caracteres. Sé específico: ‘${TS.materials}’, no ‘${TP.materials}’.</li>
        <li><b>Síntesis</b>: sin relación, con relación, sintetizados; el criterio C de la rúbrica va de little to none a ‘evident and demonstrate synthesis’.</li>
        <li><b>La rúbrica</b>: A evidencia escrita, B habilidades 3D, C materiales, procesos e ideas, juzgados por la preponderancia de la evidencia. Un texto que no identifica materiales, procesos e ideas, o que no tiene relación alguna, limita la calificación a ${M.CAP}.</li>
        <li><b>Integridad</b>: cita y transforma de forma observable cualquier fuente; nada de IA generativa en la obra final; un portafolio por obra; la declaración.</li>
        <li><b>Entrega</b> por el AP Digital Portfolio antes del ${M.SUBMIT.due}, ${M.SUBMIT.time}.</li>
      </ul>`,
    cam: { target: [ST.shelf, 4.6, 0], az: 8, el: 14, dist: 70 }, lit: 'works', look: {}, scene: 'shelf',
    fig: "Las Selected Works",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const shot = s => M.shotAt(s);
const set = s => M.SETS[M.setAt(s).k];
const v2 = s => M.view2(M.U(s, 'views'));
const fld = s => M.FIELDS[Math.min(M.fieldAt(s).k, M.FIELDS.length - 1)];
const kase = s => M.CASES[M.caseAt(s).k];
const tw = s => M.twigU(M.U(s, 'twig')).swap < 0.5 ? TP : TS;
export const PLATES = {
  works: { text: "Cinco obras inventadas, cada una de una forma distinta: apilada, arqueada, retorcida, perforada y torneada. En las Selected Works pueden estar relacionadas, sin relación o ambas.", facts: () => [['works', `${M.SW.works}`], ["vistas cada una", `${M.SW.views}`], ["parte de la calificación", M.pc(M.SW.weight)]] },
  images: { text: "Las diez imágenes: las dos vistas de cada obra, la vista 1 arriba y la vista 2 abajo, tal como las vio la cámara.", facts: s => [['taken', `${shot(s).taken} of ${M.IMAGES}`]] },
  camera: { text: "La cámara toma la vista 1 en un ángulo de tres cuartos y luego se mueve un cuarto de vuelta alrededor de la obra para la vista 2.", facts: s => { const a = shot(s); return a.k < M.SW.works ? [['work', `${a.k + 1} of ${M.SW.works}`], ['angle', deg(M.shotAz(a.u))], ["vistas de separación", deg(M.SHOT.a2 - M.SHOT.a1)]] : [["todas las imágenes", `${M.IMAGES}`]]; } },
  plinths: { text: "Cinco lugares: las Selected Works son exactamente cinco obras.", facts: () => [['works', `${M.SW.works}`]] },
  family: { text: "Un grupo de obras relacionadas: una forma retorcida, variada en altura y giro. Las obras relacionadas están permitidas, no son obligatorias.", facts: s => [['now', set(s).name], ["de la familia", `${set(s).fam.reduce((a, b) => a + b)} of ${M.SW.works}`]] },
  others: { text: "Obras sin relación: cada una con su propia forma e idea. Una entrega de obras sin relación es tan válida como un grupo relacionado.", facts: s => [['now', set(s).name], ['unrelated', `${set(s).fam.filter(f => !f).length} of ${M.SW.works}`]] },
  sitag: { text: "Obras que también se entregan en la sección Sustained Investigation: pueden estarlo, pero no es obligatorio.", facts: s => [["también en la SI", `${set(s).si.length}`]] },
  subject: { text: "Una obra hipotética que se oculta a sí misma: de frente, solo el plano; la esfera y el brazo quedan detrás.", facts: () => [['parts', "plano frontal, esfera, brazo"]] },
  view1: { text: "Vista 1, de frente: muestra el plano y nada de lo que está detrás.", facts: () => [['angle', '0°']] },
  view2: { text: "Vista 2, girada alrededor de la obra. Una cara girada d respecto a la cámara muestra sen d de su verdadera profundidad.", facts: s => [["desde la vista 1", deg(v2(s))], ["lado visto", M.pc(M.sideShare(v2(s)))]] },
  detail: { text: "Una toma de detalle: un acercamiento a una parte de la obra. No es una segunda vista de toda la obra.", facts: () => [['use', "no es una de las dos vistas"]] },
  sweep: { text: "Una superficie lisa y pareja detrás y debajo de la obra, para que nada compita con ella.", facts: () => [['tone', "un solo color neutro"]] },
  clutter: { text: "Un fondo que distrae: el CED menciona los ‘distracting backgrounds’ entre los defectos que no favorecen el éxito.", facts: s => [['now', M.photoU(M.U(s, 'photo')).clear > 0.5 ? 'cleared' : "en la imagen"]] },
  frame: { text: "El encuadre de la fotografía: toda la obra dentro, llenándolo, sin nada cortado.", facts: s => [["la obra ocupa", `${M.pc(M.fill(M.U(s, 'photo')))} de su ancho`], ['step', M.photoStep(M.U(s, 'photo'))]] },
  photowork: { text: "La obra que se fotografía, completa, sobre un pedestal bajo.", facts: () => [['check', "iluminación, enfoque, claridad general"]] },
  photocam: { text: "La cámara, a la altura de la obra y de frente a ella, para que la obra no se distorsione.", facts: () => [['height', "el centro de la obra"]] },
  limits: { text: "Los cinco campos de cada obra, cada uno tan largo como su límite de caracteres, incluidos los espacios.", facts: () => [...M.FIELDS.map(f => [f.name, `${f.max}`]), ["por obra", `${M.PER_WORK}`]] },
  typed: { text: "La entrada de un estudiante hipotético para una obra hipotética, escrita campo por campo.", facts: s => { const f = fld(s); return [['field', f.name], ['used', `${M.LEN[f.key]} of ${f.max}`]]; } },
  sheet: { text: 'Paper found on the ground, and the drawing of a tree made on it: the CED’s example.', facts: () => [['plainly', TP.materials], ['specifically', TS.materials]] },
  twig: { text: "Una ramita con el extremo quemado, usada como carboncillo. ‘Burned twig’ dice lo que ‘charcoal’ oculta.", facts: s => [['materials', `${tw(s).materials} (${tw(s).materials.length})`], ['processes', `${tw(s).processes} (${tw(s).processes.length})`]] },
  synthbase: { text: "La base sobre la que se alzan los tres componentes.", facts: () => [['components', "materiales, procesos, ideas"]] },
  components: { text: "Un material, un proceso y una idea: separados no tienen relación; alineados y en contacto, están relacionados.", facts: s => { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return [['now', t.name], ["rúbrica C", t.c]]; } },
  unified: { text: "Una obra sintetizada: los tres integrados en un solo resultado, el todo mayor que las partes.", facts: s => { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return [['now', t.name], ["puntos", t.pts]]; } },
  steps: { text: "Los cinco puntos de calificación de la rúbrica de Selected Works, cada uno con su nivel de habilidad.", facts: () => M.RUBRIC.map(r => [`${r.pt}`, `${r.skill}; ${r.rel.toLowerCase()}`]) },
  marker: { text: "El punto más alto que este portafolio hipotético puede alcanzar según la rúbrica y sus reglas de decisión.", facts: s => { const c = kase(s); return [['portfolio', c.name], ["puede alcanzar", `${M.best(c)}`]]; } },
  evidence: { text: "Donde la evidencia visual por sí sola ubicaría el portafolio: la columna cuyas descripciones mejor le corresponden.", facts: s => [['column', `${kase(s).level}`]] },
  cap: { text: "Una regla de decisión: un texto que no identifica materiales, procesos e ideas, o que no tiene relación alguna con las obras, limita la calificación a 2.", facts: s => [["se aplica ahora", M.capped(kase(s)) ? 'yes' : 'no'], ['cap', `${M.CAP}`]] },
  source: { text: "Una imagen preexistente: debe recibir crédito completo en el campo Image Citation.", facts: () => [['citation', `${F('citation').max} characters`]] },
  transformed: { text: "La obra del estudiante: la fuente transformada de forma observable mediante práctica, experimentación y revisión en una forma nueva y tridimensional.", facts: s => [["capas construidas", `${Math.round(M.integU(M.U(s, 'integrity')).rise * M.LAYERS)} of ${M.LAYERS}`]] },
  portfolio: { text: "El AP Digital Portfolio, donde se sube y se entrega el trabajo, solo de forma digital.", facts: () => [['site', M.SUBMIT.site], ['opens', M.SUBMIT.opens], ['due', `${M.SUBMIT.due}, ${M.SUBMIT.time}`]] },
  uploads: { text: "Las diez imágenes: dos vistas de cada una de cinco obras.", facts: s => [['uploaded', `${M.uploaded(M.U(s, 'submit'))} of ${M.IMAGES}`]] },
};
