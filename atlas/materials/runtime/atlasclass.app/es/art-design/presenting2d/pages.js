// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; quotations are the College Board's words (AP Art and Design Course
// and Exam Description, Fall 2026, and the 2026 Scoring Guidelines).
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a quotation from the College Board, set off, with where it is from
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const lim = k => M.limit(k), F = M.SW_FIELDS, SIR = k => M.SI_ROWS.find(r => r.key === k);
const n = M.SW.works;

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Obras seleccionadas y presentación", sub: "síntesis, crítica, texto y puntuación",
    body: `
      <p class="lede">The AP 2-D Art and Design exam has no test day and no written exam. It is a portfolio: images of your work, and the words you write about them. This chapter is about the part that rests on ${n} works, and about presenting work so that readers can see what you did.</p>
      <p>The figure shows the Selected Works section as a reader meets it: ${n} works, each with its <b>written evidence</b> underneath. The two are read together. The writing is not an essay; it is a few short fields per work, each with a character limit, and it is scored.</p>
      <p>This is Big Idea 3 of the course framework, Present Art and Design:</p>
      ${q("Los artistas y diseñadores toman decisiones sobre cómo presentar su trabajo. Sus decisiones influyen en la interpretación de quien lo mira.", "CED, Gran Idea 3")}
      <p>The chapter follows that idea through the exam: what Selected Works asks for (${M.SW.weight}% of the score); <b>synthesis</b> of materials, processes and ideas, and how to describe it; the rubric and its decision rules, exactly; writing the fields for each work; citing sources; critique, context and presenting work to viewers; photographing 2-D work; how the two sections become one AP score; and choosing which ${n} works to send. The Sustained Investigation and its rubric are Chapter 6.</p>
      <p>The portfolio is submitted through the AP Digital Portfolio. The 2027 deadline is ${M.DEADLINE}.</p>`,
    cam: { target: [ST.wall, 1.6, 0], az: -6, el: 8, dist: 56 }, lit: 'works', look: {}, scene: 'wall',
    fig: "Cinco obras y su texto",
  },
  {
    kicker: '7.1', title: "Lo que pide Selected Works", sub: "cinco obras; relacionadas, sin relación, o ambas",
    body: `
      <p class="lede">Selected Works is your strongest finished work: ${n} digital images of ${n} works that each, in the CED’s words, “demonstrate synthesis of materials, processes, and ideas using 2-D art and design skills.”</p>
      <ul>
        <li><b>Any mix.</b> “The submission can be a group of related works, unrelated works, or a combination of related and unrelated works.” In the figure the first three are related (one red circle, worked three ways) and the last two are unrelated: a combination.</li>
        <li><b>Overlap is allowed.</b> These works “may also be submitted in the Sustained Investigation section, but they don’t have to be.”</li>
        <li><b>No preferred style.</b> “There is no preferred (or unacceptable) material, process, idea, style, or content as long as the work is the student’s original creation.” For 2-D: graphic design, digital imaging, photography, collage, fabric design, weaving, fashion design, fashion illustration, painting and printmaking are among the possibilities; still images from videos or film and composite images are accepted.</li>
        <li><b>2-D skills.</b> Each work should show the 2-D elements and principles at work (Chapters 1–5). Work in another form can go in, but the CED notes it is more likely to succeed if it shows synthesis “using skills related to the designated portfolio type”: here, 2-D skills.</li>
      </ul>
      <p>The ${n} works are scored <b>collectively and holistically</b> on three criteria:</p>
      ${tbl(["criterio de puntuación"], [["Hacer obras que demuestren habilidades 2-D"], ["Hacer obras que demuestren síntesis de materiales, procesos e ideas"], ["Identificar por escrito los materiales, procesos e ideas usados"]])}
      <p>The CED names what the most successful submissions show: advanced 2-D skills, synthesis of materials, processes, and ideas, and “visual evidence of the written idea in all five works of art.”</p>`,
    cam: { target: [ST.wall, 2.4, 0], az: 4, el: 6, dist: 52 }, lit: 'motif', look: { rel: 1 }, scene: 'wall',
    fig: "Relacionadas, sin relación, o ambas",
  },
  {
    kicker: '7.2', title: "Síntesis", sub: "sin relación, relacionados, sintetizados",
    body: `
      <p class="lede">Synthesis is the word the whole section turns on. The rubric defines it in four words: “coalescence/integration of materials, processes, and ideas.”</p>
      <p>The CED describes three conditions a work can be in, and the figure moves through them:</p>
      <ul>
        <li><b>Unrelated</b>: the materials, processes and ideas are “visually unrelated or disconnected within a work.” The circles stand apart.</li>
        <li><b>Related</b>: they are “related or connected.” Lines join the circles, but each is still its own thing.</li>
        <li><b>Synthesized</b>: they coalesce. The circles overlap until no one of them can be taken out without changing the others: the material carries the idea, and the process is part of the meaning.</li>
      </ul>
      <p>The test the CED gives is “the effect of combined components being greater than the effect of individual ones.” Its own example: a student photographing human damage to the environment switches to an <b>anthotype</b>, “making ephemeral images with plant-based photosensitive materials.” The image fades as the plant pigment does, so the material (plants), the process (a slow, fragile print) and the idea (a damaged environment) all say the same thing.</p>
      <p>Making for synthesis, from the CED’s list: choose materials, processes and ideas by considering their individual and combined characteristics; make “deliberate, clear, visual connections” among them; practice, experiment and revise the combinations; and ask for feedback about whether the relationships are clear.</p>`,
    cam: { target: [ST.synth, 3.6, 0], az: -4, el: 6, dist: 48 }, lit: 'whole', look: {}, scene: 'synth',
    fig: "Tres componentes, una obra",
  },
  {
    kicker: '7.2', title: "Materiales, procesos e ideas", sub: "qué significa cada palabra, y cómo describir la síntesis",
    body: `
      <p class="lede">The rubric uses the three words in exact senses, and the written fields ask for each one separately.</p>
      ${tbl(['term', "definición de la rúbrica", "por ejemplo"], [["Materiales", `“${M.MPI[0].def}”`, "gouache, cartón encontrado, papel cianotipo, hilo, el sensor de la cámara de un teléfono"], ["Procesos", `“${M.MPI[1].def}”`, "cortar, superponer, enmascarar, imprimir, coser, escanear; y conceptuales: recolectar, ordenar en secuencia, traducir, borrar"], ["Ideas", `“${M.MPI[2].def}”`, "esperar como un ritual compartido; la memoria como algo que se desgasta; un mapa como una especie de retrato"]])}
      <p>Note that processes include <i>conceptual</i> activities. Choosing to collect a material from a place, or to repeat an image until it breaks down, is a process, and it can be named in the processes field.</p>
      <p><b>Describing synthesis</b> is a skill in its own right. The CED’s steps:</p>
      <ul>
        <li>observe carefully, and identify the components one by one: point them out, list them;</li>
        <li>compare one component with another: similarities and differences;</li>
        <li>describe the relationships among all three kinds, “giving examples of visual evidence of their connections”;</li>
        <li>consider how the connections could be strengthened to show synthesis.</li>
      </ul>
      <p>A hypothetical example: “The figures are cut from bus-route maps (material), so the routes run through their bodies (process), tying strangers into one city (idea).” One sentence names all three and points at what a reader can see.</p>`,
    cam: { target: [ST.synth, 3.4, 0], az: 8, el: 10, dist: 52 }, lit: 'idea', look: {}, scene: 'synth',
    fig: "Materiales, procesos, ideas",
  },
  {
    kicker: '7.3', title: "La rúbrica de Selected Works", sub: "una puntuación de 1 a 5, con tres criterios",
    body: `
      <p class="lede">Selected Works recibe una puntuación holística de 1 a 5. Se leen juntos tres criterios: A, la evidencia escrita; B, las habilidades 2-D; C, materiales, procesos e ideas.</p>
      ${tbl(['', "A. evidencia escrita", "B. evidencia visual de habilidades 2-D", "C. relaciones visuales entre materiales, procesos e ideas"], M.LEVELS.slice().reverse().map(l => [`<b>${l}</b>`, M.RUB_A[l], M.RUB_B[l], M.RUB_C[l]]))}
      <p>Lee las columnas. <b>A</b> cambia una sola vez, entre 2 y 3: “may identify” pasa a “identifies”. <b>B</b> sube un nivel en cada paso: poco o nada, rudimentario, moderado, bueno, avanzado. <b>C</b> es “little to no evidence” tanto en 1 como en 2, luego evidente pero poco clara, evidente y, solo en 5, “evident and demonstrate synthesis.”</p>
      <p>La nota general de puntuación:</p>
      ${q("Al aplicar la rúbrica, otorga puntuaciones según la preponderancia de la evidencia. Puede que la respuesta no cumpla todos los criterios. Si la evidencia escrita no tiene ninguna relación con las obras, la puntuación máxima posible es 2.", "Lineamientos de puntuación de 2026, Selected Works")}
      <p>La <b>preponderancia</b> se define en los términos de la rúbrica como “more than half.” Las ${n} obras se puntúan como un conjunto, así que la puntuación es donde está la mayor parte de la evidencia, no la mejor obra ni la peor. En la figura, los mosaicos donde está la evidencia de un portafolio hipotético se ven en rojo claro, y el marcador de abajo muestra la puntuación que obtiene.</p>`,
    cam: { target: [ST.rubric - 0.6, 3.0, 0], az: -4, el: 6, dist: 52 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Tres criterios, cinco niveles",
  },
  {
    kicker: '7.3', title: "Las reglas de decisión", sub: "la puerta de la evidencia escrita, los niveles de habilidad, la síntesis",
    body: `
      <p class="lede">Las reglas de decisión de la rúbrica indican cómo leerla, en tres pasos.</p>
      <p><b>A. Revisar la evidencia escrita.</b></p>
      ${q("Si la evidencia escrita no identifica materiales, procesos e ideas, el portafolio solo es elegible para los puntos de puntuación 1 y 2. Si la evidencia escrita identifica materiales, procesos e ideas, el portafolio es elegible para los cinco puntos de puntuación.", "Regla de decisión A")}
      <p>Esto es una puerta, el muro azul de la figura. Por buena que sea la obra, un texto que no identifica los tres limita la puntuación a 2. Un texto “completely unrelated to the works” también se limita a 2.</p>
      <p><b>B. Revisar las habilidades 2-D</b> para hallar su nivel de logro:</p>
      ${tbl(['level', '1', '2', '3', '4', '5'], [['skills', ...M.LEVELS.map(l => M.SKILL_LVL[l])]])}
      <p><b>C. Leer la evidencia escrita y luego evaluar las relaciones visuales</b> entre materiales, procesos e ideas:</p>
      ${tbl(['level', '1', '2', '3', '4', '5'], [['relationships', ...M.LEVELS.map(l => M.MPI_LVL[l])]])}
      <p>La figura recorre ${M.CASES.length} portafolios hipotéticos. Dos con la misma buena obra (nivel 4) obtienen ${M.swScore('identifies', 4)} y ${M.swScore('missing', 4)}: el segundo dejó sus campos de ideas como títulos. La puntuación también mira solo lo que hizo el estudiante: “Automated imagery is not evidence of skill,” y las imágenes de IA generativa en la obra final no se acreditan; los evaluadores puntúan solo las partes creadas por el estudiante.</p>`,
    cam: { target: [ST.rubric - 0.6, 3.4, 0], az: 6, el: 10, dist: 54 }, lit: 'gate', look: {}, scene: 'rubric',
    fig: "La puerta de la evidencia escrita",
  },
  {
    kicker: '7.4', title: "Los campos de texto", sub: "cinco campos por obra y sus límites",
    body: `
      <p class="lede">Para cada una de las ${n} obras llenas cinco campos cortos. Cada uno tiene un límite de caracteres, “including spaces.”</p>
      ${tbl(['field', "Selected Works", "Sustained Investigation"], [["Idea(s) visualmente evidente(s)", `${lim('ideas')}`, '—'], ["Materiales usados", `${lim('materials')}`, `${M.limit('materials', 'SI')}`], ["Procesos usados", `${lim('processes')}`, `${M.limit('processes', 'SI')}`], ["Herramientas digitales", `${lim('digital')}`, `${M.limit('digital', 'SI')}`], ["Cita de la imagen", `${lim('citation')}`, `${M.limit('citation', 'SI')}`]])}
      <p>Dos diferencias con la Sustained Investigation: Selected Works pide la(s) <b>idea(s) visualmente evidente(s)</b> en cada obra, y su campo de procesos es más corto (${lim('processes')} caracteres, no ${M.limit('processes', 'SI')}). La Sustained Investigation también pide el tamaño de cada obra y dos indicaciones de ${M.SI.prompt} caracteres (capítulo 6).</p>
      <p>El CED dice qué premian los evaluadores:</p>
      ${q("Las respuestas más exitosas en términos de evaluación son las que se relacionan con claridad con las imágenes de trabajo entregadas, que abordan las indicaciones de forma directa y completa, y que aportan más evidencia de una síntesis hábil de materiales, procesos e ideas mostrada en la obra. En las respuestas no se evalúa la ortografía, la gramática ni la puntuación correctas.", "CED, sección Selected Works")}
      <p>En la figura cada barra es tan larga como lo permite su campo. La ortografía no cuenta, pero la pertinencia sí: un campo debe responder a su propia indicación, sobre la obra que tiene al lado.</p>`,
    cam: { target: [ST.fields + 0.4, 3.0, 0], az: -4, el: 6, dist: 50 }, lit: 'tracks', look: {}, scene: 'fields',
    fig: "Cinco campos y sus límites",
  },
  {
    kicker: '7.4', title: "Escribir evidencia sólida", sub: "específica, menos visible y vista en la obra",
    body: `
      <p class="lede">Weak entries are true but say only what a reader can already see. Strong ones name what matters and is harder to see, and point at the work.</p>
      <p>The CED’s own example: a drawing of a tree made with a charred twig on paper found on the ground. Instead of materials “charcoal on paper” and process “drawing,” the artist could write materials “burned twig on found paper” and processes “foraging, burning, recycling, and observational drawing.” As it puts it, “it’s important to make strong connections between visual evidence seen in the work and the words used in writing.”</p>
      <p>The figure types two sets of entries for one hypothetical work, ${M.WORK}:</p>
      ${tbl(['field', 'weak', 'strong'], F.slice(0, 3).map(f => [`${f.name} (${f.max})`, `${M.WEAK[f.key]} <span style="color:var(--muted)">${M.LEN(M.WEAK[f.key])}</span>`, `${M.STRONG[f.key]} <span style="color:var(--muted)">${M.LEN(M.STRONG[f.key])}</span>`]))}
      <ul>
        <li><b>Ideas</b> names an idea a reader can find in the work, not a title or a topic. “A bus stop” is a subject; “waiting as a quiet ritual shared by strangers” is an idea, and the pools of light show it.</li>
        <li><b>Materials</b> are specific substances: “transit maps,” not “paper.”</li>
        <li><b>Processes</b> are what you did, as verbs, including the conceptual choices.</li>
        <li><b>Digital tools</b> names software or devices used, or says none were; <b>image citation</b> names any source (next page).</li>
      </ul>
      <p>You do not need to fill every character: the strong ideas entry uses ${M.LEN(M.STRONG.ideas)} of ${lim('ideas')}. Every word should do work.</p>`,
    cam: { target: [ST.fields + 0.4, 3.4, 0], az: 6, el: 8, dist: 52 }, lit: 'entries', look: {}, scene: 'fields',
    fig: "Una entrada débil, luego una sólida",
  },
  {
    kicker: '7.4', title: "Fuentes, citas e IA", sub: "integridad artística: cita y transforma",
    body: `
      <p class="lede">Todo el trabajo entregado debe ser creación original del estudiante. Todo lo que usaste y que ya existía debe acreditarse y cambiarse por ti.</p>
      <p>Al entregar, afirmas: “I hereby affirm that all works in this portfolio were done by me and that these images accurately represent my actual work.” Una obra que usa “preexisting photographs, images, or works of any kind” debe cumplir ambas cosas:</p>
      <ul>
        <li>“Give full credit to any preexisting work” (el campo de <b>cita de la imagen</b>, hasta ${lim('citation')} caracteres);</li>
        <li>“Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.”</li>
      </ul>
      <p>En la figura, una fotografía fuente citada (azul) se corta en tiras, se desplaza, se extiende y se dibuja encima (rojo): la transformación se ve en la propia obra, no solo se afirma por escrito.</p>
      <p><b>IA</b>, según los lineamientos de puntuación de 2026:</p>
      ${tbl(['allowed', "no permitida"], [["IA generativa en las primeras etapas: investigación, ideación, práctica, experimentación, revisión", "IA generativa para crear la obra final presentada"], ["IA no generativa para editar tus propias imágenes, en cualquier etapa", "Funciones generativas dentro del software de edición, en la obra final: “Any AI feature that generates or inserts new content … is treated as generative.”"]])}
      <p>Las imágenes preexistentes incluyen “imagery generated by tools or systems”: también deben citarse y transformarse de forma observable. No acreditar las fuentes o usar IA generativa en la obra final puede llevar a que se cancele la calificación. Y la misma obra no puede entregarse en más de un portafolio de AP Art and Design.</p>`,
    cam: { target: [ST.source - 0.4, 3.2, 0], az: -4, el: 6, dist: 44 }, lit: 'transform', look: {}, scene: 'source',
    fig: "Una fuente citada, transformada",
  },
  {
    kicker: '7.5', title: "Crítica", sub: "describir, analizar, interpretar, evaluar",
    body: `
      <p class="lede">Critique is looking at a work in a fixed order, from what is there to what it is worth. The same habits write your fields and judge your five.</p>
      <ul>
        <li><b>Describe</b>: “using words to communicate relevant information” (rubric terms). Point out and list the components, as the CED keeps saying: a red circle, three gray bars, a blue square.</li>
        <li><b>Analyze</b>: how the components interact (“analyzing interactions of components”). The red circle contrasts with the gray bars; the square balances the circle across the diagonal.</li>
        <li><b>Interpret</b>: “Interpretation is understanding based on personal experiences and perspectives”. Three viewers in the figure read the same work three ways. The CED counts the maker as a viewer too.</li>
        <li><b>Evaluate</b>: “using evidence to compare work with specific criteria, such as the artist’s or designer’s goals for making the work”. For the AP portfolio the criteria are the rubric’s.</li>
      </ul>
      <p>The CED’s method for evaluating: identify the components; focus on one and its visual connections to the others; ask whether the relationships are “clear and strong,” and whether other viewers read them the same way; consider how they could be strengthened to show synthesis; and identify specific skills, for example “how color is skillfully used to emphasize shapes that are integral to a graphic design concept.” Describing skills that way, with visual evidence, is what the course asks for.</p>
      <p><b>Feedback</b> is “information about how someone responds to a work,” spontaneous or structured, spoken, written or nonverbal; “ideally, feedback is constructive (useful).” Evaluative claims, by you or a viewer, “should be supported by visual evidence within the work.”</p>`,
    cam: { target: [ST.critique + 1.2, 2.8, 1], az: -6, el: 8, dist: 56 }, lit: 'describe', look: {}, scene: 'critique',
    fig: "Cuatro maneras de mirar",
  },
  {
    kicker: '7.5', title: "Contexto y presentación", sub: "cuándo, dónde, cómo, por qué, por quién; mostrar el trabajo a quienes lo ven",
    body: `
      <p class="lede">The same work means different things in different places and to different people. That is context, and presenting is choosing it.</p>
      ${q("El contexto es la información sobre cuándo, dónde, cómo, por qué y por quién se hizo y se vio una obra. El contexto influye en cómo la interpretan quien la hizo y quienes la ven.", 'CED')}
      <p>The course asks you to describe how materials, processes and ideas relate to context. One part of context is <b>art and design traditions</b>: comparing your materials, processes and ideas with those of other makers, “from the artist or designer working next to them to prehistoric cave painters,” and deciding “whether to align with or challenge those traditions.” Documenting those influences “can demonstrate integrity by acknowledging references and influences.”</p>
      <p><b>Presenting</b> is a set of decisions: “what to show, when to show it, how to show it, and to whom it is shown,” and “different ways of presenting work can lead to different interpretations—even for the artist or designer who made the work.” It can be:</p>
      <ul>
        <li><b>informal</b>: work in progress, with questions to get feedback on one component;</li>
        <li><b>formal</b>: a collection of finished works shown publicly to many viewers, perhaps with information about materials, processes and ideas.</li>
      </ul>
      <p>Showing work and recording what viewers say (what was shown, why, how and to whom, and how they read it) “can inform thinking and making.” For the exam, the portfolio is the presentation: the CED notes that the writing is part of it too.</p>`,
    cam: { target: [ST.critique, 3.0, 1], az: 6, el: 10, dist: 56 }, lit: 'context', look: { ctx: 1 }, scene: 'critique',
    fig: "Hecha, y vista",
  },
  {
    kicker: '7.6', title: "Fotografiar obra 2-D", sub: "luz pareja, paralela al lente, recortada a los bordes",
    body: `
      <p class="lede">Los evaluadores solo ven tus imágenes. Una buena obra en una foto oscura, inclinada y desordenada se puntúa por lo que muestra la foto.</p>
      ${q("Al fotografiar digitalmente las obras de arte y diseño y la documentación del proceso para el portafolio, es importante revisar la iluminación, el enfoque y la claridad general de cada imagen para asegurar su legibilidad.", 'CED')}
      <p>El CED enumera lo que no ayuda: imágenes que están ${M.BAD_IMAGES.slice(0, -1).join(', ')}, o que tienen ${M.BAD_IMAGES.at(-1)}. La figura repasa las correcciones habituales con una obra hipotética de ${M.PHOTO.W} × ${M.PHOTO.H} pulgadas:</p>
      <ul>
        <li><b>Luz pareja.</b> Una lámpara a ${M.PHOTO.ANG}° desde la izquierda, a ${M.PHOTO.L} pulgadas del centro, deja el borde lejano con ${pc(M.ONE_LAMP)} de la luz que recibe el borde cercano (la ley del cuadrado inverso, multiplicada por el ángulo). Una lámpara igual a la derecha lleva cada punto a menos de alrededor de ${pc(M.TWO_LAMP - 1)} del centro. La luz de día difusa de una ventana, sin sol directo, también sirve.</li>
        <li><b>Paralela al lente.</b> Inclina la obra ${M.PHOTO.tilt}° respecto a una cámara a ${M.PHOTO.cam} pulgadas y su borde lejano queda ${pc(1 - M.KEY)} más angosto que el cercano: un trapecio. Pon la cámara sobre la línea central de la obra, con el lente paralelo a la superficie.</li>
        <li><b>Recortada a los bordes.</b> Llena el encuadre y luego recorta la pared, el caballete y tu mano: sin fondos que distraigan.</li>
        <li><b>Color fiel y enfocada.</b> Haz que la foto coincida con la obra tal como se ve en persona (balance de blancos, sin filtros) y mantenla nítida. Tú afirmas que tus imágenes “accurately represent my actual work.”</li>
      </ul>
      <p>El consejo del CED sobre archivos: edita en un archivo de alta resolución, luego guarda una copia que cumpla las especificaciones del AP Digital Portfolio (publicadas en apstudents.org/digitalportfolio) y guarda las imágenes “in more than one location.”</p>`,
    cam: { target: [ST.photo + 6.5, 2.6, 3], az: 6, el: 22, dist: 76 }, lit: 'lamps', look: {}, scene: 'photo',
    fig: "Luz, ángulo, recorte",
  },
  {
    kicker: '7.7', title: "Cómo el portafolio se vuelve una calificación", sub: "dos secciones, ponderadas; evaluadores; las calificaciones de 2025",
    body: `
      <p class="lede">Cada sección recibe su propia puntuación; las dos se ponderan y se combinan en una sola calificación AP de 1 a 5.</p>
      ${tbl(['part', "peso en su sección", "parte de la calificación AP"], [...M.SI_ROWS.map(r => [`Sustained Investigation, fila ${r.key}: ${r.name}`, `${r.w}%`, `${M.ofTotal(r.w)}%`]), ["Selected Works (una puntuación holística, 1–5)", '—', `${M.SW.weight}%`]])}
      <p>Así, Selected Works pesa más que cualquier fila de la Sustained Investigation: ${M.SW.weight}% frente a ${M.ofTotal(SIR('B').w)}% de la fila B o C.</p>
      <p><b>Los evaluadores.</b> Los portafolios los califican profesores universitarios y maestros AP expertos. En ambas secciones, “multiple readers independently score student work” (cada sección la leen al menos ${M.READERS} evaluadores), y si sus puntuaciones divergen, “an experienced reading leader adjudicates and assigns a final score.” Las puntuaciones “are weighted and converted into a composite AP score on a 1–5 scale.” Las calificaciones AP se refieren a criterios, no se ajustan en curva.</p>
      <p><b>Las calificaciones de 2025</b>, AP 2-D Art and Design (${M.N2025.toLocaleString('en-US')} estudiantes):</p>
      ${tbl(["Calificación AP", ...M.DIST.map(d => d.s)], [['students', ...M.DIST.map(d => `${d.p}%`)]])}
      <p>${M.PASS}% obtuvo 3 o más. La calificación más común fue 3.</p>`,
    cam: { target: [ST.score - 3, 3.0, 0], az: -4, el: 6, dist: 58 }, lit: 'weights', look: {}, scene: 'score',
    fig: "Pesos y calificaciones de 2025",
  },
  {
    kicker: '7.8', title: "Elegir las cinco", sub: "la síntesis más sólida, la habilidad más sólida, la idea visible",
    body: `
      <p class="lede">Probablemente tienes más obras terminadas que lugares. Elige las ${n} que mejor muestren lo que premia la rúbrica, porque el conjunto se puntúa junto.</p>
      <ul>
        <li><b>Primero la síntesis.</b> El nivel 5 pide relaciones que sean “evident and demonstrate synthesis.” Una obra hermosa cuyos materiales e idea no tienen nada que ver entre sí es evidencia de un nivel más bajo.</li>
        <li><b>La habilidad.</b> Prefiere obras con habilidades 2-D de buenas a avanzadas: control claro de los elementos y principios.</li>
        <li><b>La idea, visible.</b> El CED quiere “visual evidence of the written idea in all five works.” Si no puedes señalar dónde se muestra la idea, elige otra obra o reescribe.</li>
        <li><b>La consistencia.</b> La puntuación sigue la preponderancia, más de la mitad, de la evidencia. Con cuatro obras sólidas y una débil, la mayor parte de la evidencia es sólida; con tres y dos, la mayoría depende de una sola obra. Reemplaza la más débil en lugar de agregar una obra por variedad.</li>
        <li><b>Relacionadas o no</b> es decisión tuya; ambas se permiten. Un conjunto relacionado puede mostrar un rango; un conjunto sin relación debe sostenerse obra por obra.</li>
        <li><b>Después el texto</b>: cada campo, las ${n} obras, identificando materiales, procesos e ideas. Sin eso el conjunto queda limitado a 2.</li>
      </ul>
      <p>La figura ordena ${M.POOL.length} candidatas hipotéticas, cada una con la etiqueta de sus niveles de habilidad y de síntesis; las ${n} con lo más sólido en ambos, y sus ideas visibles, suben a la pared. Selected Works puede incluir obras de tu Sustained Investigation. Deja tiempo para fotografiar y escribir antes del ${M.DEADLINE}.</p>`,
    cam: { target: [ST.choose, 2.8, 1], az: -4, el: 14, dist: 58 }, lit: 'chosen', look: {}, scene: 'choose',
    fig: "Diez candidatas, cinco elegidas",
  },
];

const fieldOf = s => M.fieldsAt(M.U(s, 'fields'));
const cs = s => M.caseAt(s);
export const PLATES = {
  works: { text: `Las ${n} obras de Selected Works: cada una una obra terminada, puntuada con las demás como un solo conjunto.`, facts: s => [['now', `obra ${M.cycle(s, 'wall', n).k + 1} de ${n}`], ["peso en la sección", `${M.SW.weight}%`]] },
  motif: { text: "Un motivo compartido: el círculo rojo relaciona tres obras. Las otras dos no tienen relación, de modo que el conjunto es una combinación, lo que el CED permite.", facts: () => [['allowed', "relacionadas, sin relación, o ambas"]] },
  cards: { text: "La evidencia escrita junto a cada obra: ideas visualmente evidentes, materiales, procesos, herramientas digitales, cita de la imagen.", facts: () => F.map(f => [f.name, `${f.max} characters`]) },
  mat: { text: `Materiales: ${M.MPI[0].def}.`, facts: () => [["campo de texto", `${lim('materials')} characters`]] },
  proc: { text: `Procesos: ${M.MPI[1].def}.`, facts: () => [["campo de texto", `${lim('processes')} characters`]] },
  idea: { text: `Ideas: ${M.MPI[2].def}.`, facts: () => [["campo de texto", `${lim('ideas')} characters`]] },
  links: { text: "Conexiones visibles entre los componentes: la obra está relacionada, pero cada parte aún podría separarse.", facts: () => [["nivel de la rúbrica", "3 a 4: evidente"]] },
  whole: { text: "Síntesis: “coalescence/integration of materials, processes, and ideas.” El efecto combinado es mayor que el de las partes.", facts: s => [['now', M.STAGES[M.synthStage(M.U(s, 'synth'))]], ["nivel de la rúbrica", '5']] },
  rubric: { text: "La rúbrica: filas A (evidencia escrita), B (habilidades 2-D), C (materiales, procesos, ideas); columnas, los cinco puntos de puntuación. Rojo: dónde está la evidencia.", facts: s => [['case', cs(s).text], ['score', `${cs(s).score}`]] },
  gate: { text: "Regla de decisión A: el texto que no identifica materiales, procesos e ideas deja solo los puntos de puntuación 1 y 2; un texto sin ninguna relación limita la puntuación a 2.", facts: s => [['writing', M.WRITTEN[cs(s).written]], ['capped', cs(s).capped ? 'yes' : 'no']] },
  score: { text: "La puntuación: dónde está la evidencia visual, a menos que la regla de la evidencia escrita la limite.", facts: s => [["evidencia visual", `${cs(s).level}`], ['score', `${cs(s).score}`]] },
  tracks: { text: "El límite de cada campo, en caracteres, con espacios incluidos.", facts: () => F.map(f => [f.name, `${f.max}`]) },
  entries: { text: `Entradas para una obra hipotética, ${M.WORK}: primero el juego débil, luego el sólido.`, facts: s => { const p = fieldOf(s), e = p.strong ? M.STRONG : M.WEAK; return [['set', p.strong ? 'strong' : 'weak'], ...F.slice(0, 3).map(f => [f.name, `${M.LEN(e[f.key])} of ${f.max}`])]; } },
  sourceA: { text: "Una fotografía preexistente. Usarla está permitido, si se cita y se transforma de forma observable.", facts: () => [['must', "dar todo el crédito"]] },
  transform: { text: "La obra del estudiante: la fuente cortada en tiras, desplazada, extendida y dibujada encima. El cambio se ve en la obra.", facts: () => [['must', "ir más allá de la mera duplicación"]] },
  cite: { text: "La cita de la imagen: de dónde vino la fuente, en el campo propio de la obra.", facts: () => [['limit', `${lim('citation')} characters`]] },
  workC: { text: "Una obra hipotética de un estudiante: un círculo rojo, tres barras grises, un cuadrado azul sobre un tablero claro.", facts: () => [['components', "3 formas"]] },
  describe: { text: "Describir: señalar y enumerar lo que hay, sin juzgarlo todavía.", facts: () => [['found', "círculo rojo, barras grises, cuadrado azul"]] },
  analyze: { text: "Analizar: cómo interactúan los componentes. Contraste (rojo contra gris) y equilibrio (cuadrado contra círculo).", facts: () => [['principles', "contraste, equilibrio, repetición"]] },
  viewers: { text: "Interpretar: los espectadores leen la obra a través de sus propias experiencias. Quien la hizo también es espectador.", facts: () => [['readings', "3, todas distintas"]] },
  criteria: { text: "Evaluar: comparar la obra con criterios, usando evidencia visual. Para el portafolio, los de la rúbrica.", facts: () => [['criteria', "síntesis, habilidades 2-D, idea evidente"]] },
  context: { text: "Contexto: cuándo, dónde, cómo, por qué y por quién se hizo y se vio una obra.", facts: () => M.CONTEXT.map(c => [c, "hecha · vista"]) },
  workP: { text: `Una obra hipotética de ${M.PHOTO.W} × ${M.PHOTO.H} pulgadas en la pared. Sus grises muestran cuánta luz recibe cada parte.`, facts: s => { const p = M.photoU(M.U(s, 'photo')); return [["lámparas encendidas", p.two > 0.5 ? '2' : '1'], ['tilt', `${Math.round(M.PHOTO.tilt * p.tilt)}°`]]; } },
  lamps: { text: `Dos lámparas iguales a ${M.PHOTO.ANG}°, una de cada lado, a ${M.PHOTO.L} pulgadas del centro.`, facts: () => [["una lámpara: borde lejano", `${pc(M.ONE_LAMP)} del borde cercano`], ["dos lámparas: borde", `${pc(M.TWO_LAMP)} del centro`]] },
  camera: { text: `La cámara sobre la línea central de la obra, a ${M.PHOTO.cam} pulgadas, con el lente paralelo a la superficie.`, facts: () => [[`inclinada ${M.PHOTO.tilt}°`, `borde lejano ${pc(M.KEY)} de ancho`]] },
  photo: { text: "Lo que registra la cámara. Al final se recorta a los bordes de la obra, sin pared alrededor.", facts: s => [['now', M.photoStep(M.U(s, 'photo'))]] },
  weights: { text: `Los pesos de la calificación AP: Selected Works ${M.SW.weight}%; las cuatro filas de la Sustained Investigation ${M.SI_ROWS.map(r => `${M.ofTotal(r.w)}%`).join(', ')}.`, facts: () => [["Selected Works", `${M.SW.weight}%`], ["Sustained Investigation", `${M.SI.weight}%`]] },
  readers: { text: `Evaluadores: cada sección la leen al menos ${M.READERS}, de forma independiente; un líder de calificación decide cuando las puntuaciones divergen.`, facts: () => [["evaluadores por sección", `al menos ${M.READERS}`]] },
  dist: { text: `AP 2-D Art and Design, 2025: ${M.N2025.toLocaleString('en-US')} estudiantes. Rojo: calificaciones de 3 o más.`, facts: () => M.DIST.map(d => [`score ${d.s}`, `${d.p}%`]) },
  pool: { text: "Las candidatas que quedan sobre la mesa: habilidad o síntesis más débil, o una idea que no se ve en la obra.", facts: () => [['candidates', `${M.POOL.length}`]] },
  chosen: { text: `Las ${n} elegidas: la habilidad y la síntesis más sólidas juntas, cada una con su idea visible.`, facts: () => M.CHOSEN.map(i => [`work ${i + 1}`, `habilidad ${M.POOL[i].skill} · síntesis ${M.POOL[i].mpi}`]) },
};
