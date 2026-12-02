// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Quotations are verbatim from Project Gutenberg texts fetched for
// this chapter (URL beside each); prompts, theses, paragraphs and the sample essay are written for Atlas.
import * as M from './model.js';
import { ST } from './world.js';

const bq = (t, who) => `<blockquote>${t}${who ? `<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span>` : ''}</blockquote>`;
const row = k => M.ROWS.find(r => r.key === k);
const E = M.EXAM, P = M.PLAN;
// https://www.gutenberg.org/cache/epub/205/pg205.txt (Walden, “Where I Lived, and What I Lived For”)
const THOREAU = "“Our life is frittered away by detail. … Simplify, simplify.”";
// https://www.gutenberg.org/cache/epub/2944/pg2944.txt (Essays, First Series, “Self-Reliance”)
const EMERSON = "“A foolish consistency is the hobgoblin of little minds.”";
const PROMPT_T = `In <i>Walden</i> (1854), Henry David Thoreau writes, ${THOREAU} ${M.STABLE} ${M.PROMPTS[0].subject}.`;
const PROMPT_E = `In “Self-Reliance” (1841), Ralph Waldo Emerson writes, ${EMERSON} ${M.STABLE} the value of consistency.`;
const rubric = `<table class="data"><tr><th>fila</th><th>qué puntúa</th><th>puntos</th></tr>${M.ROWS.map(r => `<tr><td>${r.key}</td><td>${r.name}</td><td>0–${r.max}</td></tr>`).join('')}<tr><td></td><td>total</td><td>${M.MAX}</td></tr></table>`;
const bands = `<table class="data"><tr><th>puntos</th><th>evidencia</th><th>comentario</th></tr>${M.BANDS.map(b => `<tr><td>${b.pts}</td><td>${b.evidence}</td><td>${b.commentary}</td></tr>`).join('')}</table>`;
const planTable = `<table class="data"><tr><th>minutos</th><th>qué hacer</th></tr><tr><td>0–1</td><td>${M.planStep(0.5)}</td></tr><tr><td>1–2</td><td>${M.planStep(1.5)}</td></tr><tr><td>2–4</td><td>${M.planStep(3)}</td></tr><tr><td>4–${P[0].min}</td><td>${M.planStep(4.5)}</td></tr><tr><td>${P[0].min}–${P[0].min + P[1].min}</td><td>${M.planStep(20)}</td></tr><tr><td>${P[0].min + P[1].min}–${M.PLAN_MIN}</td><td>${M.planStep(38)}</td></tr></table>`;

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "El ensayo argumentativo", sub: "Pregunta 3: una postura, defendida",
    body: `
      <p class="lede">El último ensayo del examen te da una idea y te pregunta qué piensas de ella. No hay fuentes ni pasaje: la evidencia sale de lo que sabes.</p>
      <p>La figura es todo el capítulo en una sola imagen. Un argumento es un edificio sobre el terreno del prompt. La <b>tesis</b> (thesis) es el techo: tu postura. Descansa sobre columnas, las <b>afirmaciones</b> (claims), una por cada párrafo de desarrollo. Cada columna se apoya en una base de <b>evidencia</b> (evidence). Cuando un contraargumento empuja el edificio, una refutación lo sostiene, y queda más firme tras la prueba.</p>
      <p>La Pregunta 3 es uno de los ${E.essays} ensayos de la Sección II, que dura 2 horas 15 minutos (${E.minutes} minutos, con un periodo de lectura de ${E.reading} minutos incluido) y vale el ${E.share}% de tu calificación. Se recomienda dedicar unos ${E.per} minutos a cada ensayo. Cada ensayo se califica sobre ${E.points} en tres filas:</p>
      ${rubric}
      <p>Este capítulo sigue el ensayo en el orden en que lo escribes: el prompt, sus términos, una postura, la evidencia, un plan, los párrafos, el contraargumento, luego cada fila de la rúbrica con un ejemplo, y un ensayo completo calificado fila por fila.</p>
    `,
    cam: { target: [ST.building - 3, 4.0, 0], az: -10, el: 10, dist: 62 }, lit: 'thesis', look: {}, scene: 'building',
    fig: "Un argumento, construido",
  },
  {
    kicker: "P3 · el prompt", title: "El prompt y su redacción fija", sub: "una idea y luego una oración que nunca cambia",
    body: `
      <p class="lede">Todo prompt de la Pregunta 3 tiene la misma forma: una introducción y luego la misma oración con la tarea, con un tema nuevo dentro.</p>
      <p>La introducción puede ser una cita con una línea sobre su autor, un concepto o el contexto de un tema. El ejemplo del CED cita a la aviadora Anne Morrow Lindbergh y pregunta por el valor de explorar lo desconocido. Luego viene la <b>redacción fija</b> (stable wording), la oración que es igual todos los años:</p>
      ${bq(`${M.STABLE} [specific subject from the introduction].`, "Redacción fija del prompt del CED, Pregunta 3")}
      <p>La parte entre corchetes es el <b>tema específico</b> (specific subject). Es sobre lo que tu tesis debe tomar una postura. La figura desliza tres temas escritos por Atlas en el mismo espacio: ${M.PROMPTS.map(p => `<i>${p.subject}</i>`).join('; ')}.</p>
      <p>El verbo de la tarea es <i>argue your position</i> (defender tu postura), que el CED define como “Formulate a claim and support it with evidence.” No es analizar ni resumir. No se te pide explicar la cita ni la opinión del autor. Puedes estar de acuerdo, en desacuerdo o tomar una postura intermedia con matices, pero debe ser <i>tu</i> postura, defendida.</p>
      <p>La pregunta evalúa cuatro cosas: una tesis con una postura defendible, evidencia para tu línea de razonamiento, un comentario que explique cómo la evidencia la respalda y una comprensión de la situación retórica. La gramática y la puntuación cuentan solo cuando los errores estorban el sentido.</p>
    `,
    cam: { target: [ST.prompt, 4.6, 0], az: -6, el: 6, dist: 52 }, lit: 'slot', look: {}, scene: 'prompt',
    fig: "Una oración, un tema nuevo",
  },
  {
    kicker: "P3 · cómo leer el prompt", title: "Cómo leer la idea del prompt", sub: "el tema, sus términos y sus límites",
    body: `
      <p class="lede">Spend your first minute on the subject, not on the quotation’s author. Mark its key terms: the words your position has to define.</p>
      <p>Take an Atlas prompt built on a line from Thoreau:</p>
      ${bq(PROMPT_T, "un prompt de Atlas; la cita es de Walden, “Where I Lived, and What I Lived For”")}
      <p>The subject is <i>${M.PROMPTS[0].subject}</i>. Its key terms are <i>value</i> and <i>simplifying</i>. The figure lifts each one and opens it into the questions it raises:</p>
      <ul>
        <li><b>value</b>: ${M.OPEN.value.join(' ')} Value for the person simplifying, or for the people who depend on them?</li>
        <li><b>simplifying</b>: ${M.OPEN.simplifying.join(' ')} Cutting possessions, commitments, choices, distractions?</li>
      </ul>
      <p>Your answers to those questions are your position. A writer who decides that simplifying is valuable when it is chosen, and cuts what is habit rather than duty, already has a thesis and its limits.</p>
      <p>Then think about the <b>rhetorical situation</b>: you are writing for an educated reader who does not yet agree with you and who knows nothing about your life. That reader needs your terms defined and your evidence spelled out. Definition is itself a method of development: it relates the characteristics of an idea, often with examples.</p>`,
    cam: { target: [ST.terms, 3.2, 0], az: -4, el: 10, dist: 46 }, lit: 'terms', look: {}, scene: 'terms',
    fig: "Abre los términos clave",
  },
  {
    kicker: "P3 · fila A de la rúbrica", title: "Una postura defendible", sub: "un solo lado, planteado de modo que necesite defensa",
    body: `
      <p class="lede">Row A is one point: “Responds to the prompt with a thesis that presents a defensible position.” Three common tries miss it.</p>
      <p>The figure drops four Atlas-written theses on the same columns:</p>
      <table class="data"><tr><th>thesis</th><th>Row A</th></tr>${M.THESES.map(t => `<tr><td>“${t.text}”</td><td>${t.verdict}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Restating the prompt</b> falls straight through: it says what the prompt says and takes no position.</li>
        <li><b>“Both sides”</b> splits down the middle. The decision rules say the thesis must clearly take a position “rather than just stating that there are pros/cons.”</li>
        <li><b>An obvious fact</b> needs no columns: it states something no one disputes. Effective claims “require a defense, rather than simply stating an obvious, known fact”.</li>
      </ul>
      <p>A <b>defensible position</b> is one a reasonable reader could argue against, and one you can support. It can be qualified: “worth it only when …” is still a position. A qualified thesis is not “both sides”: it takes one side and states where that side stops.</p>
      <p>Scoring notes: the thesis may be more than one sentence if they are close together, and it may be anywhere in the essay, though the introduction is the safe place. It may preview the line of reasoning, but it does not have to. And a thesis that meets the criteria earns the point even if the rest of the essay does not support it well.</p>`,
    cam: { target: [ST.roofs, 4.4, 0], az: -8, el: 8, dist: 46 }, lit: 'candidate', look: {}, scene: 'roofs',
    fig: "Solo una postura se queda en pie",
  },
  {
    kicker: "P3 · cómo encontrar evidencia", title: "De dónde sale la evidencia", sub: "lecturas, historia, actualidad, observación, experiencia",
    body: `
      <p class="lede">Question 3 gives you no sources. Your evidence is whatever you know, and the CED counts all of it.</p>
      <p>“Types of evidence may include facts, anecdotes, analogies, statistics, examples, details, illustrations, expert opinions, personal observations, personal experiences, testimonies, or experiments”. For an essay written in forty minutes, open five drawers. The figure opens them in turn, with one example each for the Thoreau prompt:</p>
      <table class="data"><tr><th>drawer</th><th>for “${M.PROMPTS[0].subject}”</th></tr>${M.SOURCES.map(s => `<tr><td>${s.name}</td><td>${s.ex}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Reading</b>: books and essays from class, including the course’s nonfiction. Name the author and title.</li>
        <li><b>History</b>: events, people and dates you know accurately.</li>
        <li><b>Current events</b>: a recent law, a court decision, a news story, with enough detail to show you know it.</li>
        <li><b>Observation</b>: what you have seen happen to others, described exactly.</li>
        <li><b>Personal experience</b>: one moment, told briefly, with the detail that proves the point. Developed as narration, it gives details about a real experience and reflects on its significance.</li>
      </ul>
      <p>Choose evidence on purpose: to illustrate, clarify, exemplify or amplify a point. Evidence is <b>sufficient</b> when its quantity and quality give apt support. Mixing kinds helps: a historical case and a personal one show the claim holds in more than one place. Never invent a statistic or a study: a reader who doubts one fact doubts the rest.</p>`,
    cam: { target: [ST.sources - 0.5, 2.4, 0], az: -6, el: 14, dist: 54 }, lit: 'drawers', look: {}, scene: 'sources',
    fig: "Cinco cajones de evidencia",
  },
  {
    kicker: "P3 · evidencia específica", title: "Lo específico gana a lo general", sub: "una base que aguanta y una que se agrieta",
    body: `
      <p class="lede">The rubric’s dividing line between a weak and a strong essay is the word <i>specific</i>.</p>
      <p>The figure puts the same claim on two footings under the same load, the reader’s doubt. One holds; one is hollow and cracks.</p>
      <table class="data cols"><tr><th>general (hollow)</th><th>specific (solid)</th></tr><tr><td>${M.SPEC.general}.</td><td>${M.SPEC.specific}.</td></tr></table>
      <p><b>General evidence</b> (“many people”, “throughout history”, “society today”) cannot be checked, so it cannot persuade. Row B’s 1-point band “tend[s] to focus on summary of evidence rather than specific details.” <b>Specific evidence</b> names a person, a place, a date, a number, a moment, a quoted phrase. The 3- and 4-point bands “focus on the importance of specific details to build an argument.”</p>
      <p>The Walden detail is real. Thoreau wrote that near the end of his first summer at the pond he was “seized and put into jail, because, as I have elsewhere related, I did not pay a tax to, or recognize the authority of, the state which buys and sells men, women, and children, like cattle at the door of its senate-house.”<!-- https://www.gutenberg.org/cache/epub/205/pg205.txt (Walden, “The Village”) --></p>
      <p>To make evidence specific, ask four questions: who exactly? when? what happened, in one concrete detail? what number or words? One specific example, explained, outweighs three general ones listed. Accuracy matters too: a wrong date or a misattributed quotation weakens the footing you meant to build.</p>`,
    cam: { target: [ST.footing, 3.4, 0], az: -6, el: 10, dist: 42 }, lit: 'hollow', look: {}, scene: 'footing',
    fig: "La misma carga, dos bases",
  },
  {
    kicker: "P3 · planeación", title: "Cinco minutos de planeación", sub: "una línea de razonamiento antes de escribir",
    body: `
      <p class="lede">The recommended ${E.per} minutes split roughly into ${P.map(p => `${p.min} to ${p.name}`).join(', ')}. The five minutes of planning decide the score more than any others.</p>
      ${planTable}
      <p>The plan is a <b>line of reasoning</b>: claims in an order that builds toward the thesis. Writers “may express a claim and then develop a line of reasoning to justify the claim”, and “the sequence of paragraphs in a text reveals the argument’s line of reasoning”. Order claims so each one depends on, or goes further than, the one before: from a case that sets up the idea, to one that tests it, to one that extends it. The figure lays the thesis bar, three claim stones joined by the line, and one evidence chip under each.</p>
      <p>Choose a <b>method of development</b> that suits the thesis: cause-effect (simplifying causes …), comparison-contrast (Thoreau’s simplicity against Franklin’s), definition (what counts as simplifying), narration (one experience, reflected on).</p>
      <p>A line of reasoning with a flaw, such as a claim that does not follow or evidence that proves something else, “may render an argument specious or illogical”. Five minutes of planning is where that gets caught. Before you write, read your three claims in order: do they add up to the thesis, and does each have evidence?</p>`,
    cam: { target: [ST.plan + 1, 2.8, 0], az: -8, el: 16, dist: 54 }, lit: 'plan', look: {}, scene: 'plan',
    fig: "Cuarenta minutos, cinco para planear",
  },
  {
    kicker: "P3 · un párrafo de desarrollo", title: "El párrafo de desarrollo", sub: "afirmación, evidencia específica, comentario",
    body: `
      <p class="lede">“The body paragraphs of a written argument make claims, support them with evidence, and provide commentary that explains how the paragraph contributes to the reasoning of the argument”.</p>
      <p>The figure builds one paragraph as one column: a footing of specific evidence, a claim above it, and the <b>commentary</b> (red) that rises to join them. Until the shaft reaches the claim, the paragraph carries nothing. Beside it stands the paragraph most students write under time: evidence and a claim, with nothing between them.</p>
      <ol>
        <li><b>Claim</b>: one sentence, a reason the thesis is true. Not a fact, not a topic.</li>
        <li><b>Evidence</b>: the specific example, introduced in a sentence or two.</li>
        <li><b>Commentary</b>: two or more sentences on how and why this evidence proves the claim, and what the claim adds to the thesis.</li>
      </ol>
      <p>Commentary “explains the significance and relevance of evidence in relation to the line of reasoning”; it “establish[es] a logical relationship between the evidence and the claim it supports”. Useful openings: <i>This matters because …</i>, <i>What the example shows is not … but …</i>, <i>If that is true, then …</i>.</p>
      <p>Commentary is not summary. “Thoreau went to jail for not paying a tax” retells the evidence. “His simple life made the refusal possible: a man who needs little cannot easily be threatened with losing it” explains it. Aim for at least as many sentences of commentary as of evidence.</p>`,
    cam: { target: [ST.column - 0.8, 3.6, 0], az: -6, el: 8, dist: 42 }, lit: 'commentary', look: {}, scene: 'column',
    fig: "El comentario une las dos",
  },
  {
    kicker: "P3 · contraargumento", title: "Contraargumento y refutación", sub: "conceder, rebatir, refutar",
    body: `
      <p class="lede">A thesis that survives the strongest objection is more convincing than one that never meets it. “Writers enhance their credibility when they refute, rebut, or concede opposing arguments and contradictory evidence”.</p>
      <p>The figure sends a <b>counterargument</b> (blue) against the building. It leans; a buttress, the rebuttal, slides in, and it stands. Three moves answer an objection:</p>
      <ul>
        <li><b>Concede</b>: accept all or part of the competing claim as correct, agree it holds “under a different set of circumstances,” or acknowledge the limits of your own argument.</li>
        <li><b>Rebut</b>: “offer a contrasting perspective on an argument and its evidence or provide alternative evidence” to show that all or part of it is invalid.</li>
        <li><b>Refute</b>: “demonstrate, using evidence, that all or a portion of a competing position or claim is invalid”.</li>
      </ul>
      <p>A strong pattern concedes what is true, then rebuts the rest: <i>Some will say simplicity is valuable for its own sake, that calm needs no further purpose. There is truth in this: rest is itself something that matters. But rest is exactly what a good cut makes room for, so the objection passes the test rather than escaping it.</i></p>
      <p>Transitions announce the turn: <i>Some argue …</i>, <i>Granted, …</i>, <i>It is true that …, but …</i>. Not every argument has to address a counterargument, and no row requires one. But a one-line “Some people may disagree” that is never answered earns nothing: Row C’s decision rules name it.</p>`,
    cam: { target: [ST.building - 5, 4.2, 0], az: 14, el: 8, dist: 66 }, lit: 'rebuttal', look: {}, scene: 'building',
    fig: "Empujado, y sostenido",
  },
  {
    kicker: "P3 · cómo matizar la tesis", title: "Una tesis matizada", sub: "un techo recortado para ajustarse a sus columnas",
    body: `
      <p class="lede">An absolute claim promises more than any forty-minute essay can hold up. Qualifying it makes it stronger, not weaker.</p>
      <p>The figure gives the roof an overhang (“always”, “everyone”) wider than its columns. It sags at the ends, where no evidence holds it. Trimmed with modifiers, it fits.</p>
      <table class="data"><tr><th>absolute</th><td>${M.QUAL.absolute}</td></tr><tr><th>qualified</th><td>${M.QUAL.qualified}</td></tr></table>
      <p>“Because arguments are usually part of ongoing discourse, effective arguments often avoid expressing claims, reasoning, and evidence in absolute terms”. Writers “use words, phrases, and clauses as <b>modifiers</b> to qualify or limit the scope of an argument”: <i>most</i>, <i>often</i>, <i>usually</i>, <i>for students</i>, <i>when …</i>, <i>unless …</i>, <i>only if …</i>.</p>
      <p>Qualify by scope (who, when, under what conditions), not by hedging every sentence. <i>Perhaps it may sometimes be possible</i> is not a qualification; it is a retreat. The qualified thesis above still takes a side and still needs a defense: it is a defensible position, and it tells the reader exactly where the essay’s claims will go.</p>
      <p>A thesis also stays open to revision. “Consideration and use of new evidence may require revision of the thesis statement and/or changes to the line of reasoning”. If your best evidence turns out to support a narrower claim, narrow the thesis to match, and leave yourself room in the introduction to do it.</p>`,
    cam: { target: [ST.trim, 4.2, 0], az: -6, el: 8, dist: 48 }, lit: 'qthesis', look: {}, scene: 'trim',
    fig: "Recortado para ajustarse",
  },
  {
    kicker: "P3 · fila B de la rúbrica", title: "Evidencia y comentario, de 0 a 4", sub: "las cinco bandas",
    body: `
      <p class="lede">La fila B vale cuatro de los seis puntos y lee todo el ensayo: la evidencia, el comentario y si juntos construyen una línea de razonamiento.</p>
      ${bands}
      <p>La figura dibuja cada banda como un edificio. Sin evidencia, la tesis queda tirada en el suelo. Con evidencia general, las bases están huecas y los fustes son muñones. Con 2 puntos, una afirmación está bien construida y las demás no, así que el techo se inclina. Con 3, todas las bases son sólidas pero el comentario de una afirmación se queda corto. Con 4, todas las columnas llegan.</p>
      <p>Las reglas de decisión dicen qué separa las bandas:</p>
      <ul>
        <li><b>2 puntos</b>: una mezcla de evidencia específica y generalidades amplias; explicaciones simplistas, imprecisas o repetitivas; un punto bien desarrollado pero no varios; conexiones entre afirmaciones sin explicar, de modo que “a line of reasoning is not clearly established.”</li>
        <li><b>3 puntos</b>: la evidencia respalda las afirmaciones de manera uniforme y el argumento está organizado como una línea de razonamiento con varias afirmaciones de apoyo, pero el comentario puede no integrar parte de la evidencia o no respaldar una afirmación clave.</li>
        <li><b>4 puntos</b>: lo mismo, con la evidencia de cada afirmación “clearly explained.”</li>
      </ul>
      <p>Una regla más: un texto cuyos errores gramaticales o de mecánica interfieren con la comunicación no puede ganar el cuarto punto.</p>
`,
    cam: { target: [ST.bands, 2.0, 0], az: -4, el: 12, dist: 78 }, lit: 'marker', look: {}, scene: 'bands',
    fig: "Fila B, banda por banda",
  },
  {
    kicker: "P3 · fila B de la rúbrica", title: "Un párrafo, de 1 a 4", sub: "un párrafo de muestra mejorado paso a paso",
    body: `
      <p class="lede">La fila B califica el ensayo completo, no un párrafo. Pero los movimientos que suben la calificación ocurren párrafo por párrafo. Aquí hay un párrafo de desarrollo escrito por Atlas sobre un prompt de Atlas, revisado tres veces.</p>
      ${bq(PROMPT_E, "un prompt de Atlas; la cita es de “Self-Reliance”")}
      <p>Tesis: <i>Changing your mind is a strength when you stay consistent about how you decide, not about what you decided.</i></p>
      ${bq("Many inventors changed their ideas and became successful. People in history were not always consistent. This shows that consistency is not always good.", "como la banda de 1 punto: evidencia general, resumen")}
      ${bq("The Wright brothers changed their minds. In 1901 their glider did not fly the way they expected, so they built a wind tunnel. This shows that changing your mind can lead to success. Many scientists also change their theories.", "como la banda de 2 puntos: algo de evidencia específica, una explicación simplista, una generalidad")}
      ${bq("The Wright brothers succeeded by abandoning their own conclusions. When their 1901 glider lifted far less than the published tables predicted, they built a wind tunnel that fall and tested about two hundred wing shapes. On December 17, 1903, they flew. Their inconsistency led to success.", "como la banda de 3 puntos: evidencia específica; comentario escaso")}
      ${bq("The Wright brothers succeeded by abandoning their own conclusions. When their 1901 glider lifted far less than the published tables predicted, they built a wind tunnel that fall and tested about two hundred wing shapes. On December 17, 1903, they flew. What carried them was not loyalty to a plan but loyalty to a method: they were consistent about testing and inconsistent about results. Emerson’s “foolish” consistency is the second kind, holding a conclusion after the evidence has turned against it. The useful kind is a commitment to how you decide, which is why stubbornness is not the same as principle.", "como la banda de 4 puntos: evidencia específica, explicada con constancia, atada a la línea de razonamiento")}
      <p>Cada revisión hace una sola cosa: reemplazar lo general con lo específico, luego quitar el resumen, y luego explicar qué prueba la evidencia y cómo hace avanzar la tesis.</p>
`,
    cam: { target: [ST.bands + 9.15, 2.0, 0], az: -10, el: 12, dist: 40 }, lit: 'band4', look: {}, scene: 'bands',
    fig: "Revisado hasta llegar",
  },
  {
    kicker: "P3 · fila C de la rúbrica", title: "Sofisticación", sub: "complejidad, contexto y un estilo que trabaja",
    body: `
      <p class="lede">La fila C vale un punto: “Demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation.” Es el punto más difícil de la rúbrica, y las reglas de decisión enumeran cuatro maneras de ganarlo.</p>
      <ol>${M.ROUTES.map(r => `<li>${r}</li>`).join('')}</ol>
      <p>La figura muestra las dos primeras. El terreno del argumento se ensancha hasta un <b>contexto más amplio</b> (broader context), y otras posturas se alzan a su alrededor. Luego dos fuerzas actúan sobre el techo desde lados opuestos, y él las sostiene: una <b>tensión</b> (tension), explorada y no ignorada.</p>
      <p>Lo que <i>no</i> lo gana, en los propios ejemplos de las reglas:</p>
      <ul>
        <li>generalizaciones amplias ofrecidas como contexto: “In a world where …”, “Since the beginning of time …”;</li>
        <li>solo insinuar otros argumentos: “While some may argue that …”, “Some people say …”;</li>
        <li>oraciones o vocabulario complicados que no mejoran el argumento.</li>
      </ul>
      <p>Y el punto “awarded only if the sophistication of thought or complex understanding is part of the student’s argument, not merely a phrase or reference.” Una oración ingeniosa en la conclusión no basta. Planéalo: elige una tesis con una tensión real (la sencillez nos libera, pero algunas obligaciones no se pueden recortar), deja que cada párrafo de desarrollo la ponga a prueba, y termina con lo que el argumento implica más allá del prompt, o con el punto donde deja de ser verdadero.</p>
`,
    cam: { target: [ST.context, 2.4, 0], az: -6, el: 18, dist: 52 }, lit: 'context', look: {}, scene: 'context',
    fig: "El argumento en su contexto",
  },
  {
    kicker: "P3 · introducciones y conclusiones", title: "Introducciones y conclusiones", sub: "entrar y salir, contra el reloj",
    body: `
      <p class="lede">Under time, the introduction’s job is to put the thesis where the reader sees it; the conclusion’s is to say why it matters. Neither needs more than a few sentences.</p>
      <p>An <b>introduction</b> “introduces the subject … to the audience” and “may present the argument’s thesis,” orienting the reader with “quotations, intriguing statements, anecdotes, questions, statistics, data, contextualized information, or a scenario”. For Question 3: one or two sentences that frame the prompt’s idea in your own terms (not a restatement), then the thesis.</p>
      <p>A <b>conclusion</b> “brings the argument to a unified end” and may explain “the significance of the argument within a broader context,” make connections, call the audience to act, propose a solution, explain implications, or connect to the introduction. Summary alone wastes it. The question to answer is <i>so what?</i></p>
      <p>The figure lays the essay out as five sheets: a short introduction carrying the thesis (red), three body paragraphs joined by the line of reasoning, and a conclusion that returns to the thesis and points outward (blue).</p>
      <ul>
        <li>Skip the dictionary definition and “Since the dawn of time.”</li>
        <li>If time runs short, write a one-sentence conclusion rather than leave the last body paragraph unfinished: Row B rewards evidence and commentary, not length of conclusion.</li>
        <li>Transitions between paragraphs show how each claim follows from the last: <i>Even so</i>, <i>The same is true</i>, <i>More telling still</i>.</li>
      </ul>`,
    cam: { target: [ST.essay + 0.5, 2.8, 0], az: -8, el: 10, dist: 46 }, lit: 'intro', look: {}, scene: 'essay',
    fig: "Entrar, avanzar y salir",
  },
  {
    kicker: "P3 · un ensayo de muestra", title: "Un ensayo de muestra completo", sub: "sobre el “Simplify, simplify” de Thoreau",
    body: `
      <p class="lede">An Atlas-written essay of the kind a strong student can write in forty minutes, on the prompt from this chapter.</p>
      ${bq(PROMPT_T, "el prompt (escrito por Atlas)")}
      <blockquote>
        <p>Thoreau went to Walden Pond to front what he called “only the essential facts of life,” and the advice he brought back, “Simplify, simplify,” sounds like a call to own less and do less. But the people who have simplified well did not end up with emptier lives; they ended up with fuller attention. Simplifying is worth it only when what we cut makes room for something that matters more, a test that many of our simplifications fail.</p>
        <p>Thoreau’s own experiment shows that simplicity was a means, not an end. He lived at the pond, by his own count, “two years and two months,” and then returned to town. Even in the woods he could not escape obligation: near the end of his first summer he was jailed for refusing to pay a tax to a state that, he wrote, “buys and sells men, women, and children.” Clearing away a hundred small details did not free him from the one large one; it let him see it. A man who needs little cannot easily be threatened with losing it, so his simple life made his refusal possible.</p>
        <p>Benjamin Franklin simplified the other way, by adding rather than removing, and his example shows that the test is purpose, not quantity. In his <i>Autobiography</i> he describes “a little book” with a page for each of thirteen virtues, ruled in red ink into a column for each day, and he gave “a week’s strict attention” to one virtue at a time. That is more detail, not less. Yet it simplified his days, because it turned a vague ambition, to be good, into one task a week. What makes an act simplifying is not how much it removes but whether it points attention at what matters.</p>
        <p>The same test explains why so many modern simplifications fail. Last spring I deleted every app on my phone except messages and a calendar, and for two weeks I felt lighter. Then I noticed I was spending the saved hours on the same feeds in a browser. I had cut the icons, not the habit, and nothing had filled the space. When I later quit one of my two clubs to take a weekend job my family needed, the cut held, because it had a purpose. Some will say that calm is valuable for its own sake. There is truth in that: rest is something that matters. But rest is exactly what a good cut makes room for, so the objection passes the test rather than escaping it.</p>
        <p>“Simplify, simplify” is half of an instruction. The other half, which Thoreau’s life supplies and his slogan leaves out, is <i>for the sake of what?</i> The question matters more now that simplicity is sold to us as another app or a tidier planner. Each promises less; the honest test is whether it gives us more of what we would choose to attend to.</p>
      </blockquote>
      <p>Its quotations are verbatim: Walden’s opening chapter, “Economy,” gives the two years and two months, and “The Village” the jailing; Franklin’s book of virtues and its weekly plan are in his <i>Autobiography</i>.<!-- https://www.gutenberg.org/cache/epub/205/pg205.txt · https://www.gutenberg.org/cache/epub/20203/pg20203.txt --></p>`,
    cam: { target: [ST.essay + 0.5, 2.6, 0], az: 10, el: 14, dist: 48 }, lit: 'body', look: {}, scene: 'essay',
    fig: "Un ensayo completo",
  },
  {
    kicker: "P3 · cómo calificar la muestra", title: "La muestra, calificada fila por fila", sub: "tesis, evidencia y comentario, sofisticación",
    body: `
      <p class="lede">La muestra obtiene ${M.SAMPLE_TOTAL} de ${M.MAX}. La figura suma sus puntos fila por fila.</p>
      <p><b>Fila A, ${M.SAMPLE.A} de ${row('A').max}.</b> La última oración de la introducción toma una postura defendible y matizada: simplificar vale la pena <i>only when</i> lo que se recorta deja espacio para algo que importa más. No es una repetición, ni los dos lados, ni un hecho obvio. Un lector razonable podría no estar de acuerdo.</p>
      <p><b>Fila B, ${M.SAMPLE.B} de ${row('B').max}.</b> Cada afirmación tiene evidencia específica: los dos años y dos meses de Thoreau y su noche en la cárcel (historia y lectura), el libro de las trece virtudes de Franklin (lectura), las aplicaciones eliminadas y el club abandonado (experiencia personal). El comentario explica de manera constante qué prueba cada ejemplo (“a man who needs little cannot easily be threatened with losing it”; “not how much it removes but whether it points attention at what matters”). Las afirmaciones forman una línea de razonamiento: la sencillez como medio (Thoreau), la prueba es el propósito (Franklin), la prueba explica los fracasos (la experiencia). Cada párrafo abre enlazándose con el anterior.</p>
      <p><b>Fila C, ${M.SAMPLE.C} de ${row('C').max}.</b> El ensayo explora una tensión de principio a fin y no solo una vez: Thoreau y Franklin simplifican en direcciones opuestas, y el ensayo los resuelve con una sola prueba. Concede y rebate una objeción real (la calma por sí misma) en lugar de solo insinuarla. Y la conclusión sitúa el argumento en un contexto más amplio, la sencillez vendida como producto, lo cual es una implicación y no una generalización amplia. La sofisticación es parte del argumento, no una frase suelta.</p>
      <p>Lo que costaría puntos: quita el comentario del párrafo de Franklin y la fila B baja a 3; cambia la tesis por “Simplifying has pros and cons” y la fila A es 0, aunque la fila B se sigue calificando; quita la concesión y el contraste con Franklin y la fila C es poco probable.</p>
`,
    cam: { target: [ST.score, 3.0, 0], az: -6, el: 10, dist: 40 }, lit: 'rowB', look: {}, scene: 'score',
    fig: "Seis de seis, fila por fila",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const bandFacts = b => () => [['points', `${b.pts} de 4`], ['evidence', b.evidence], ['commentary', b.commentary]];
const BP = Object.fromEntries(M.BANDS.map((b, i) => [`band${i}`, { text: `Fila B en ${b.pts}: ${b.pts === 0 ? "la tesis está tirada en el suelo; nada la sostiene" : b.pts === 1 ? "bases huecas, fustes que son muñones: evidencia general, resumida" : b.pts === 2 ? "una afirmación bien construida, las demás no: el techo se inclina" : b.pts === 3 ? "bases sólidas en todas partes, el comentario de una afirmación es corto" : "cada afirmación sobre evidencia específica, cada columna llega"}.`, facts: bandFacts(b) }]));
const rowFacts = k => s => { const n = M.scoreN(M.U(s, 'score')), r = row(k); const before = k === 'A' ? 0 : k === 'B' ? M.SAMPLE.A : M.SAMPLE.A + M.SAMPLE.B; return [['row', `${r.key}: ${r.name}`], ['skills', r.skills], ["la muestra obtiene", `${Math.min(Math.max(n - before, 0), M.SAMPLE[k])} of ${r.max}`]]; };
export const PLATES = {
  ground: { text: "El prompt: su tema específico es el terreno sobre el que se apoya todo el argumento. Si te construyes sobre otro, el ensayo no responde al prompt.", facts: () => [["redacción fija", `${M.STABLE} …`]] },
  evidence: { text: "Evidencia: las bases. Hechos, ejemplos, detalles y experiencias específicos, cada uno bajo una afirmación.", facts: () => [['kinds', "lecturas, historia, actualidad, observación, experiencia"]] },
  claims: { text: "Afirmaciones: las columnas, una por párrafo de desarrollo. Cada una es una razón por la que la tesis es verdadera, y cada una necesita su propia evidencia.", facts: () => [['typical', 'three']] },
  thesis: { text: "La tesis: el techo, la postura que defiende todo el ensayo. La fila A solo pide que sea defendible y responda al prompt.", facts: () => [["Fila A", `0–${row('A').max}`]] },
  counter: { text: "Un contraargumento: el caso más fuerte contra la tesis, que la empuja desde un lado.", facts: s => [['now', M.windStep(M.U(s, 'building'))]] },
  rebuttal: { text: "La refutación: concede lo que es verdad en la objeción y responde al resto, sosteniendo la tesis.", facts: () => [['moves', "conceder · rebatir · refutar"]] },
  sheet: { text: "El prompt: una introducción y luego la única oración con la tarea.", facts: () => [['task', "argue your position: una afirmación, respaldada con evidencia"]] },
  pintro: { text: "La introducción cambia cada año: una cita y su autor, un concepto o el contexto de un tema.", facts: s => [['now', M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].kind]] },
  stable: { text: "La redacción fija, igual en todos los prompts de la Pregunta 3.", facts: () => [['text', `${M.STABLE} [specific subject].`]] },
  slot: { text: "El tema específico: la parte entre corchetes, y aquello sobre lo que la tesis debe tomar una postura.", facts: s => [['now', M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].subject]] },
  subject: { text: "El tema, palabra por palabra. La mayoría de sus palabras no necesitan definición.", facts: () => [['subject', M.WORDS.join(' ')]] },
  terms: { text: "Los términos clave: las palabras cuyo significado decide tu postura.", facts: () => Object.keys(M.OPEN).map(k => [k, M.OPEN[k].join(' ')]) },
  questions: { text: "Las preguntas que plantea un término clave. Tus respuestas se vuelven la tesis y sus límites.", facts: () => Object.values(M.OPEN).flat().map(q => ['', q]) },
  claimsA: { text: "Afirmaciones sobre su evidencia, listas para sostener una tesis, si la hay.", facts: () => [['claims', '3']] },
  candidate: { text: "La tesis a prueba. Solo una postura defendible se queda sobre las columnas.", facts: s => { const t = M.THESES[M.turn(s, 'roofs', M.THESES.length).k]; return [['thesis', `“${t.text}”`], ["Fila A", t.verdict]]; } },
  drawers: { text: "Cinco cajones de evidencia. La Pregunta 3 no tiene fuentes: estos son los tuyos.", facts: s => { const sc = M.SOURCES[M.turn(s, 'sources', M.SOURCES.length).k]; return [['drawer', sc.name], ['example', sc.ex]]; } },
  pile: { text: "Tu evidencia, reunida antes de escribir: suficiente para tres afirmaciones, de más de un tipo.", facts: s => [['gathered', `${Math.min(M.turn(s, 'sources', M.SOURCES.length).k + 1, M.SOURCES.length)} of ${M.SOURCES.length}`]] },
  solid: { text: "Evidencia específica: se puede comprobar, así que aguanta.", facts: () => [['example', M.SPEC.specific]] },
  hollow: { text: "Evidencia general: no se puede comprobar, así que bajo la duda del lector se agrieta.", facts: () => [['example', M.SPEC.general]] },
  claimL: { text: "Una afirmación sobre evidencia específica.", facts: () => [['holds', 'yes']] },
  claimR: { text: "La misma afirmación sobre evidencia general.", facts: s => [['holds', M.footU(M.U(s, 'footing')).crack > 0.5 ? "no: se hunde" : "aún sin carga"]] },
  load: { text: "La duda del lector: la carga que toda afirmación debe soportar. El lector de AP es instruido, justo y aún no convencido.", facts: () => [['reader', "escéptico, no hostil"]] },
  clock: { text: `Unos ${E.per} minutos por ensayo, repartidos más o menos así: ${P.map(p => `${p.min} ${p.name}`).join(' · ')}.`, facts: s => { const m = M.planMin(M.U(s, 'plan')); return [['minute', `${m.toFixed(1)} of ${M.PLAN_MIN}`], ['now', M.planStep(m)]]; } },
  plan: { text: "El plan: una tesis, tres afirmaciones en un orden que va construyendo, una evidencia bajo cada una.", facts: () => [['time', `${P[0].min} minutes`]] },
  draft: { text: "El ensayo, escrito a partir del plan: introducción, tres párrafos de desarrollo, conclusión; y luego una relectura.", facts: () => [['paragraphs', `${M.PARTS.length}`]] },
  evid: { text: "La evidencia del párrafo: un ejemplo específico.", facts: () => [['example', M.SPEC.specific]] },
  claim: { text: "La afirmación: la primera oración del párrafo, una razón por la que la tesis se sostiene.", facts: () => [['not', "un dato, un tema o un resumen"]] },
  commentary: { text: "Comentario: cómo y por qué la evidencia prueba la afirmación, y qué le aporta la afirmación a la tesis.", facts: s => [['now', M.colStep(M.U(s, 'column'))]] },
  share: { text: "La parte de la tesis que le toca al párrafo: lo que sostiene una vez que su comentario está en su lugar.", facts: () => [["transportado por", "el comentario"]] },
  nocomment: { text: "Evidencia y una afirmación sin comentario entre ellas: se deja al lector hacer la conexión, y por lo general no la hace.", facts: () => [["Fila B", "resumen, no explicación"]] },
  claimsQ: { text: "Las afirmaciones: lo que la evidencia realmente puede respaldar.", facts: () => [['claims', '3']] },
  qthesis: { text: "La tesis, tan amplia como sus afirmaciones: matizada con modificadores de alcance y de condición.", facts: () => [['qualified', M.QUAL.qualified]] },
  overhang: { text: "El exceso: palabras absolutas que prometen más de lo que la evidencia sostiene.", facts: () => [['absolute', M.QUAL.absolute]] },
  marker: { text: "La banda que se lee. La fila B califica todo el ensayo, de 0 a 4.", facts: s => { const b = M.BANDS[M.turn(s, 'bands', M.BANDS.length).k]; return [['points', `${b.pts}`], ['evidence', b.evidence], ['commentary', b.commentary]]; } },
  ...BP,
  context: { text: "El contexto más amplio: lo que el argumento implica más allá del prompt, y dónde están sus límites.", facts: () => [["Fila C", `0–${row('C').max}`]] },
  yours: { text: "Tu argumento: la tesis sobre sus afirmaciones, ahora una voz entre otras.", facts: () => [['claims', '3']] },
  others: { text: 'Other positions: “effectively entering into an ongoing conversation about a subject means engaging the positions that have already been considered and argued about”.', facts: () => [['engage', "conceder, rebatir, refutar"]] },
  tension: { text: "Una tensión: dos cosas verdaderas a la vez que tiran en sentidos opuestos, exploradas a lo largo del ensayo y no nombradas una sola vez.", facts: () => [['example', "la sencillez nos libera; algunas obligaciones no se pueden recortar"]] },
  intro: { text: "La introducción: enmarca la idea en tus propios términos y luego enuncia la tesis.", facts: () => [['length', "de dos a cuatro oraciones"]] },
  body: { text: "Los párrafos de desarrollo: afirmación, evidencia específica y comentario, cada uno apoyándose en el anterior.", facts: () => [['count', "3, por lo general"]] },
  conclusion: { text: "La conclusión: la tesis, extendida, y por qué importa más allá del prompt.", facts: () => [['answers', "so what?"]] },
  links: { text: "La línea de razonamiento: transiciones que muestran cómo cada afirmación se sigue de la anterior.", facts: () => [['examples', "even so · the same is true · more telling still"]] },
  rowA: { text: "Fila A: una tesis que responde al prompt con una postura defendible.", facts: rowFacts('A') },
  rowB: { text: "Fila B: evidencia específica para cada afirmación, explicada con constancia, en una línea de razonamiento.", facts: rowFacts('B') },
  rowC: { text: "Fila C: sofisticación de pensamiento o una comprensión compleja de la situación retórica.", facts: rowFacts('C') },
};
