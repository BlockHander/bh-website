// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Escuchar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Vida contemporánea", sub: "la vida diaria y cómo compararla entre comunidades",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${es(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${M.MEALS.es.es} (red) and ${M.MEALS.us.es} (blue). The meals land at different hours. In Spain the main meal, ${es("la comida")}, comes at about ${M.clock(M.MEALS.es.meals[1][1])} and dinner around ${M.clock(M.MEALS.es.meals[3][1])}, with a ${es('merienda')} (an afternoon snack) between; in many US towns lunch is at noon and dinner by ${M.clock(M.MEALS.us.meals[2][1])}. These are typical times, not rules, and they vary by family and region.</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a long midday meal says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'madrid', look: {}, scene: 'day',
    fig: "Un día, dos comunidades",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "Leer entre líneas", sub: "un texto literario: lo que muestra pero nunca dice",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "Escucha la historia", 'lecture')}
      <p>The story never says that Lucía is emigrating, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>oración ${r.line + 1}: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>Inference questions look like ${es("¿Qué se puede inferir de…?")}, ${es("¿Qué sugiere la frase…?")} or ${es("¿Por qué nadie habló en el coche?")} The right answer is never stated in the text, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${es("Solo ida")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "Lo que el cuento implica",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "Sacar conclusiones de dos fuentes", sub: "un gráfico, un reportaje y lo que se sigue de ambos",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${M.SPORT.place}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="es">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : '%'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas; Argentine voices):</p>
      ${say(M.REPORT, "Escucha el informe", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]}% to ${M.SPORT.rows.at(-1)[1]}%. The report gives a cause: university and weekend jobs (${es("ya no me daban los tiempos")}, I didn’t have the time any more). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose evening clubs.</p>
      <p>A logical conclusion stays inside the evidence. ${es("Los jóvenes argentinos odian el deporte")} goes far beyond it; ${es("los horarios de estudio y trabajo influyen en el abandono del deporte")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "La tendencia a través de las barras",
  },
  {
    kicker: '5.3 · instructional guidance', title: "Indicaciones", sub: "un conjunto de instrucciones, oídas: qué hacer y por qué",
    body: `
      <p class="lede">La Guía de instrucciones es un tipo de tarea de comprensión auditiva: una grabación que te dice cómo hacer algo. Las preguntas piden qué hacer, en qué orden y la razón de un paso.</p>
      <p>Un mensaje del organizador de una carrera (escrito para Atlas; voz de España):</p>
      ${say(M.STEPS.map(st => ['A', st.es]), "Escucha la guía", 'announcement')}
      ${rows(M.STEPS, st => `<tr><td lang="es">${st.es}</td><td>${st.en}</td></tr>`)}
      <p>Los pasos son <b>mandatos</b> (${es("inscríbete, recoge, bebe, para, avisa")}); un mandato negativo usa la forma del subjuntivo (${es("no estrenes")}). Escucha las palabras de secuencia que los ordenan: ${es("primero, antes de, después, por último, si…")}.</p>
      <p>El paso en rojo necesita una inferencia. ${es(M.STEPS[M.STEP_INFER].es)} no da ninguna razón; la pones tú: los zapatos nuevos pueden causar ampollas, así que usa zapatos que ya hayas amoldado. Una pregunta como ${es("¿Por qué se recomienda no estrenar zapatillas?")} espera exactamente ese paso de la instrucción a su propósito.</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Cinco pasos, uno para leer entre líneas",
  },
  {
    kicker: '5.4 · the subjunctive after doubt', title: "Duda y certeza", sub: "el desencadenante elige el modo",
    body: `
      <p class="lede">La misma cláusula cambia de modo con el verbo que la precede. La certeza mantiene el indicativo; la duda y la negación piden el subjuntivo.</p>
      <p>Cada palanca de la figura es un disparador; al accionarla, el verbo de la cláusula cambia:</p>
      ${rows(M.DOUBT, d => `<tr><td lang="es">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} el horario es saludable</td><td>${d.mood === 'subj' ? 'subjunctive' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Subjuntivo</b>: ${M.MORE_DOUBT.subj.map(es).join(', ')}.</li>
        <li><b>Indicativo</b>: ${M.MORE_DOUBT.ind.map(es).join(', ')}.</li>
      </ul>
      <p>La trampa es la negación: ${es("creo que es")} pero ${es("no creo que sea")}; ${es("dudo que sea")} pero ${es("no dudo que es")}. Pregúntate si el hablante presenta la cláusula como verdadera. Si es así, indicativo; si se duda de ella, se niega o es solo posible, subjuntivo.</p>
      <p>Las tareas de opinión necesitan esto constantemente: ${es("No creo que el móvil sea el problema; creo que el problema es…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0], az: 0, el: 40, dist: 34 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "Una palanca cambia la cláusula",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "Sentimientos sobre otros", sub: "que + subjuntivo, o el infinitivo",
    body: `
      <p class="lede">Cuando reaccionas a lo que hace otra persona, la cláusula lleva subjuntivo. Cuando reaccionas a lo que haces tú mismo, usa el infinitivo.</p>
      <ul>
        <li>${es(M.EMOTION.two.words.join(' ') + '.')} (${M.EMOTION.two.en}) Dos sujetos, ${es('yo')} siente y ${es('tú')} viene: ${es('que')} + subjuntivo (rojo).</li>
        <li>${es(M.EMOTION.one.words.join(' ') + '.')} (${M.EMOTION.one.en}) Un solo sujeto: el infinitivo (azul).</li>
      </ul>
      <p>Disparadores de emoción y de juicio:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="es">${a}…</td><td>${b}…</td></tr>`)}
      <p>Las formas del presente de subjuntivo intercambian la vocal: los verbos en <i>-ar</i> toman <i>e</i> (${es("hablar → hable, hables")}), los verbos en <i>-er/-ir</i> toman <i>a</i> (${es("comer → coma; vivir → viva")}), construidas sobre la forma de yo (${es("tener → tengo → tenga; venir → vengo → venga")}).</p>
      <p>En las preguntas y respuestas del proyecto, reaccionar con ${es("Me sorprendió que…")} o ${es("Es una pena que…")} muestra la variedad de estructuras que premia la fila de dominio del idioma.</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "Dos sujetos o uno",
  },
  {
    kicker: '5.6 · future and conditional', title: "Planes e hipótesis", sub: "lo que ocurrirá y lo que ocurriría",
    body: `
      <p class="lede">El futuro coloca un plan en la línea de tiempo; el condicional hace flotar una posibilidad por encima de ella.</p>
      <p>En la figura, dos planes caen sobre la tira (azul) y una hipótesis se cierne sobre ella (rojo):</p>
      ${rows(M.PLANS, q => `<tr><td lang="es">${q.es}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>Ambos se construyen sobre el infinitivo completo, con un solo conjunto de terminaciones cada uno:</p>
      ${rows([['', 'future', 'conditional'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="es">${c}</td>`).join('')}</tr>`)}
      <p>Unos pocos verbos acortan la raíz en ambos: ${M.STEMS.map(([a, b]) => es(`${a} → ${b}`)).join(', ')} (${es("tendré, tendría")}).</p>
      <p>Para una hipótesis sobre el presente o el futuro, el patrón es ${es('si')} + imperfecto de subjuntivo, luego el condicional: ${es(M.PLANS[2].es)} Usa el futuro para lo que estás seguro (${es("En veinte años, la música seguirá…")}), el condicional para lo que imaginas, y responderás las preguntas de “¿y si…?” de las preguntas y respuestas en el modo correcto.</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "Planes en la línea, un deseo encima",
  },
  {
    kicker: '5.7 · por and para', title: "Por y para", sub: "el camino a través, y la meta",
    body: `
      <p class="lede">Ambos se traducen como <i>for</i>, pero miran en direcciones distintas: ${es('para')} apunta hacia delante, a una meta; ${es('por')} mira el camino, la causa o el intercambio.</p>
      <p>En la figura un viajero camina ${es("por el centro")} (azul, el camino recorrido) rumbo ${es("para Lima")} (rojo, el destino):</p>
      ${rows(M.PORPARA, ([w, use, a, b]) => `<tr><td lang="es">${w}</td><td>${use}</td><td lang="es">${a}</td><td>${b}</td></tr>`)}
      <p>Una prueba rápida: si puedes decir <i>con el fin de</i>, <i>hacia</i> o <i>a más tardar</i>, es ${es('para')}; si puedes decir <i>a través de</i>, <i>a causa de</i>, <i>a cambio de</i> o <i>por medio de</i>, es ${es('por')}.</p>
      <p>Las expresiones fijas con ${es('por')} conviene aprenderlas enteras: ${es("por eso")} (por esa razón), ${es("por ejemplo")}, ${es("por fin")}, ${es("por lo tanto")} (por lo tanto), ${es("por un lado… por otro…")}. Las tres últimas son los recursos de cohesión que busca la rúbrica.</p>`,
    cam: { target: [ST.porpara, 1, 0.6], az: -8, el: 30, dist: 54 }, lit: 'goal', look: {}, scene: 'porpara',
    fig: "Por el pueblo, hacia la meta",
  },
  {
    kicker: '5.8 · register', title: "Registro", sub: "qué tan cerca te paras de la persona a quien te diriges",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="es">${s.es}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${es('tú')} or ${es('usted')}. It is also vocabulary (${es("¿Me podría decir…?")} against ${es("¿Me dices…?")}), greetings (${es("Buenos días")} against ${es("¿Qué tal?")}), and how much slang you use.</p>
      <p>Which form to use depends on the place and the relationship: in Spain many students say ${es('tú')} to their teachers; in much of Latin America ${es('usted')} is usual with teachers and older people, and some families use it with grandparents. When you are unsure, ${es('usted')} is the safe choice with an adult you don’t know.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${es('tú')} and ${es('usted')} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "Cerca para un amigo, lejos para un entrevistador",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "Corregir un desliz en voz alta", sub: "monitoreo, reparación y muletillas naturales",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${es('fue')} (red) where ${es('fui')} was needed, hears it, says ${es('perdón')} and repairs it (blue):</p>
      <p>${es(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "Escucha: un desliz y su reparación")}
      <p>The repair is worth making when it changes meaning (${es('fue')} means <i>he or she went</i>; ${es('fui')} means <i>I went</i>). A tiny slip that doesn’t, let it go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, a Spanish filler sounds natural where <i>umm</i> does not:</p>
      <p>${M.FILLERS.map(es).join(' · ')}</p>
      <p>The rubric’s lowest fluency level names “frequent repetition, filler words (e.g., umm, uh)”; one ${es('pues')} before a thought is not that.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "Un desliz, notado y reparado",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "Citar fuentes al hablar", sub: "nombrar de dónde viene cada idea",
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`)}
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${es("¿Cómo encontraste la información?")} or ${es("¿Qué fuente te ayudó más?")} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for (“relevant details that are drawn from” research).</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${es("una entrevista con un músico de la comunidad, así que es una opinión de primera mano")}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "Cada fuente enlazada con el hablante",
  },
  {
    kicker: '5.11 · cultural comparison', title: "Hacer una comparación cultural", sub: "dos comunidades, fila por fila",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "España", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two midday meals, not a meal and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${es("mientras que, en cambio, a diferencia de, al igual que, tanto… como…")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${es("En España la comida es una pausa compartida, mientras que en mi instituto el almuerzo es un descanso rápido entre clases; esto muestra que…")}</li>
      </ul>
      <p>Compare, don’t rank. ${es("Su costumbre es mejor")} is an opinion; ${es("su costumbre refleja otra forma de valorar el tiempo")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "Dos columnas, unidas fila por fila",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "El Proyecto de preguntas y respuestas, a fondo", sub: "cuatro preguntas, 40 segundos cada una, 9 puntos",
    body: `
      <p class="lede">Después de tu presentación, un interlocutor grabado te hace ${M.QA.qs.length} preguntas que no has visto. Oyes cada una ${M.QA.plays} veces y luego respondes durante ${M.QA.seconds} segundos. Vale el 15% del examen y ${M.QA.points} puntos.</p>
      ${say(M.QA.intro, "Escucha: la introducción", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `Pregunta ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>Las cuatro filas de los criterios de calificación:</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>Una forma para cada respuesta, de unas cuatro oraciones en ${M.QA.seconds} segundos: ${M.QA.shape.join(' → ')}. Responde la pregunta en la primera oración; da una razón; un ejemplo de tu investigación (cítalo); conecta de vuelta, idealmente con una perspectiva o con tu propia comunidad.</p>
      <p>La pregunta 3 de arriba pide la comparación directamente; la rúbrica la exige en al menos una respuesta, así que si ninguna pregunta la pide, introdúcela tú. La pregunta 4 (${es('¿seguirá…?')}) invita al futuro; un “¿y si…?” invita al condicional.</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "Una pregunta, luego 40 segundos",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  madrid: { text: "Un día típico en Madrid: desayuno, la comida principal a media tarde, una merienda, una cena tardía. Los horarios varían según la familia.", facts: () => M.MEALS.es.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "Un día típico en un pueblo de EE. UU., para comparar.", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Un cuento escrito para Atlas. Nunca dice que Lucía está emigrando, ni que alguien está triste: muestra ambas cosas.", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "la inferencia y sus pistas" : p.clue > 0.5 && p.back < 0.5 ? "la línea que la implica" : "aún nada"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "La conclusión que respalda el gráfico: la proporción baja con la edad. El reportaje aporta la causa.", facts: () => [['from', `${M.SPORT.rows[0][1]}%`], ['to', `${M.SPORT.rows.at(-1)[1]}%`]] },
  radio: { text: "El reportaje de audio: una reportera y un estudiante de Córdoba, Argentina (escrito para Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "Una guía de carrera en cinco pasos, cada uno un mandato. El rojo deja su razón para que la infieras.", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["pasos fuera", `${n} of ${M.STEPS.length}`], ['inferred', "primero amoldar los zapatos nuevos"]]; } },
  levers: { text: "Desencadenantes. Accionados para la certeza, la cláusula sigue en indicativo; para la duda o la negación, lleva el subjuntivo.", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "La cláusula: las mismas palabras cada vez, solo cambia el modo del verbo.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.sub]] },
  two: { text: "Dos sujetos: una persona siente, otra actúa. Que + subjuntivo.", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "Un solo sujeto: la misma persona siente y actúa. El infinitivo.", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "El tiempo, desde un poco antes del ahora hasta más tarde.", facts: () => [['future', "planes: futuro"], ['conditional', "hipótesis: condicional"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "Un plan, en futuro" : "Una hipótesis, en condicional, sobre la línea porque puede no ocurrir"}.`, facts: () => [[q.es, q.en]] }])),
  road: { text: "Por: el camino a través, la causa, el intercambio, el medio.", facts: () => M.PORPARA.filter(r => r[0] === 'por').map(r => [r[1], r[2]]) },
  goal: { text: "Para: el destino, el propósito, el plazo, el destinatario.", facts: () => M.PORPARA.filter(r => r[0] === 'para').map(r => [r[1], r[2]]) },
  pair: { text: "Tú y la persona a la que te diriges. La distancia es el registro: cerca con tú, más lejos con usted.", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "Una oración hablada: el desliz se queda (se dijo) y la reparación lo sigue.", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "Tus fuentes: un artículo, una entrevista, un gráfico.", facts: () => [['sources', '3']] },
  speaker: { text: "Tú, presentando: cada idea llega con el nombre de su fuente.", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "Una cita dicha en voz alta.", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `Una comparación cultural: ${M.COMPARE.left} frente a ${M.COMPARE.right}, unidas fila por fila.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "El interlocutor (grabado) y tú.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "Las cuatro preguntas, cada una oída dos veces, nunca vistas de antemano.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "Cuarenta segundos para cada respuesta: unas cuatro oraciones.", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
