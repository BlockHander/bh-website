// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Escuchar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Vida contemporánea", sub: "la vida diaria y cómo compararla entre comunidades",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${it(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${M.MEALS.it.it} (red) and ${it(M.MEALS.us.it)} (blue). The meals land at different hours. In Italy ${it("il pranzo")} comes at about ${M.clock(M.MEALS.it.meals[1][1])} and ${it("la cena")} around ${M.clock(M.MEALS.it.meals[3][1])}, with a ${it('merenda')} (an afternoon snack, a fixture of children’s days) between; in many US towns lunch is at noon and dinner by ${M.clock(M.MEALS.us.meals[2][1])}. These are typical times, not rules: dinner tends to be later in the South than in the North, and families differ.</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a meal shared at the table says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'italy', look: {}, scene: 'day',
    fig: "Un día, dos comunidades",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "Leer entre líneas", sub: "un texto literario: lo que muestra pero nunca dice",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "Escucha la historia", 'lecture')}
      <p>It is told in the ${it("passato remoto")} (${it("lasciò, guardò, parlò, disse")}), the usual tense of written stories; recognize it as a past event, as you would the passato prossimo.</p>
      <p>The story never says that Giulia is emigrating, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>oración ${r.line + 1}: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>Inference questions look like ${it("Che cosa si può dedurre da…?")}, ${it("Che cosa suggerisce la frase…?")} or ${it("Perché nessuno parlò in macchina?")} The right answer is never stated in the text, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${it("Solo andata")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "Lo que el cuento implica",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "Sacar conclusiones de dos fuentes", sub: "un gráfico, un reportaje y lo que se sigue de ambos",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${M.SPORT.place}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="it">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : '%'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas):</p>
      ${say(M.REPORT, "Escucha el informe", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]}% to ${M.SPORT.rows.at(-1)[1]}%. The report gives a cause: university and a weekend job (${it("non ce la facevo più con gli orari")}, I couldn’t manage the schedule any more). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose late-evening teams.</p>
      <p>A logical conclusion stays inside the evidence. ${it("I giovani bolognesi odiano lo sport")} goes far beyond it; ${it("gli orari di studio e di lavoro influiscono sull’abbandono dello sport")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "La tendencia a través de las barras",
  },
  {
    kicker: '5.3 · instructional guidance', title: "Indicaciones", sub: "un conjunto de instrucciones, oídas: qué hacer y por qué",
    body: `
      <p class="lede">La orientación instructiva es un tipo de tarea de comprensión auditiva: una grabación que te dice cómo hacer algo. Las preguntas piden qué hacer, en qué orden y la razón de un paso.</p>
      <p>El mensaje de un organizador de carrera (escrito para Atlas):</p>
      ${say(M.STEPS.map(st => ['A', st.it]), "Escucha la guía", 'announcement')}
      ${rows(M.STEPS, st => `<tr><td lang="it">${st.it}</td><td>${st.en}</td></tr>`)}
      <p>Los pasos son <b>mandatos</b> (${it("iscriviti, ritira, bevi, fermati, avvisa")}); el mandato negativo de tu es ${it('non')} + el infinitivo (${it("non mettere")}). Escucha las palabras que los ordenan: ${it("prima, entro, poi, infine, se…")}.</p>
      <p>El paso rojo necesita una inferencia. ${it(M.STEPS[M.STEP_INFER].it)} no da ninguna razón; la pones tú: los zapatos nuevos pueden causar ampollas, así que usa zapatos que ya hayas domado. Una pregunta como ${it("Perché si consiglia di non mettere scarpe nuove?")} espera exactamente ese paso de la instrucción a su propósito.</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Cinco pasos, uno para leer entre líneas",
  },
  {
    kicker: '5.4 · the subjunctive after opinion and doubt', title: "Opinión, duda y certeza", sub: "el desencadenante elige el modo",
    body: `
      <p class="lede">La misma cláusula cambia de modo con el verbo que tiene delante. En italiano, la certeza conserva el indicativo, y la opinión y la duda llevan ambas subjuntivo (${it("il congiuntivo")}).</p>
      <p>Cada palanca de la figura es un desencadenante; al accionarla, el verbo de la cláusula cambia:</p>
      ${rows(M.DOUBT, d => `<tr><td lang="it">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} la dieta es sana</td><td>${d.mood === 'subj' ? 'congiuntivo' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Congiuntivo</b>: ${M.MORE_DOUBT.subj.map(it).join(', ')}.</li>
        <li><b>Indicativo</b>: ${M.MORE_DOUBT.ind.map(it).join(', ')}.</li>
      </ul>
      <p>La sorpresa para los hablantes de inglés y de español es ${it("credo che")} y ${it("penso che")}: una opinión no se presenta como un hecho, así que el italiano estándar la pone en subjuntivo: ${it("Credo che sia vero")}. Oirás el indicativo en el habla informal, pero en el examen el congiuntivo demuestra control. ${it("Secondo me")} evita del todo la cuestión: ${it("Secondo me la dieta è sana")}.</p>
      <p>Las tareas de opinión necesitan esto constantemente: ${it("Non penso che il telefono sia il problema; credo che il problema sia…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0], az: 0, el: 40, dist: 34 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "Una palanca cambia la cláusula",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "Sentimientos sobre otros", sub: "che + subjuntivo, o di + infinitivo",
    body: `
      <p class="lede">Cuando reaccionas a lo que hace otra persona, la cláusula lleva subjuntivo. Cuando reaccionas a lo que haces tú mismo, usa ${it('di')} + el infinitivo.</p>
      <ul>
        <li>${it(M.EMOTION.two.words.join(' ') + '.')} (${M.EMOTION.two.en}) Dos sujetos, ${it('io')} siente y ${it('tu')} viene: ${it('che')} + congiuntivo (rojo).</li>
        <li>${it(M.EMOTION.one.words.join(' ') + '.')} (${M.EMOTION.one.en}) Un solo sujeto: ${it('di')} + infinitivo (azul).</li>
      </ul>
      <p>Desencadenantes de emoción y de juicio:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="it">${a}…</td><td>${b}…</td></tr>`)}
      <p>Las formas del subjuntivo presente cambian la vocal: los verbos en <i>-are</i> llevan <i>i</i> (${it("parlare → parli")}), los verbos en <i>-ere/-ire</i> llevan <i>a</i> (${it("prendere → prenda; dormire → dorma")}), construidas sobre la forma de io (${it("venire → vengo → venga; fare → faccio → faccia")}). Las tres formas del singular son iguales, y por eso ${it("che tu venga")} conserva su ${it('tu')}.</p>
      <p>En las preguntas y respuestas del proyecto, reaccionar con ${it("Mi ha sorpreso che…")} o ${it("È un peccato che…")} muestra la variedad de estructuras que premia la fila de control del lenguaje.</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "Dos sujetos o uno",
  },
  {
    kicker: '5.6 · future and conditional', title: "Planes e hipótesis", sub: "lo que ocurrirá y lo que ocurriría",
    body: `
      <p class="lede">El futuro coloca un plan en la línea de tiempo; el condicional hace flotar una posibilidad por encima.</p>
      <p>En la figura, dos planes caen sobre la franja (azul) y una hipótesis flota sobre ella (rojo):</p>
      ${rows(M.PLANS, q => `<tr><td lang="it">${q.it}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>Ambos se construyen sobre el infinitivo (los verbos en -are cambian su <i>a</i> por <i>e</i>: ${it("parlare → parler-")}), con un solo conjunto de terminaciones cada uno:</p>
      ${rows([['', 'futuro', 'condizionale'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="it">${c}</td>`).join('')}</tr>`)}
      <p>Unos pocos verbos acortan la raíz en ambos: ${M.STEMS.map(([a, b]) => it(`${a} → ${b}`)).join(', ')} (${it("avrò, avrei")}). La ortografía conserva el sonido: ${it("cercare → cercherò")}, ${it("mangiare → mangerò")}.</p>
      <p>Dos hábitos italianos: el habla cotidiana suele usar el presente para el futuro cercano (${it("Domani parto")}), y el condicional suaviza una petición (${it("Vorrei un caffè")}, ${it("Potrebbe ripetere?")}). Para una hipótesis, ${it('se')} + congiuntivo imperfetto, luego el condicional: ${it(M.PLANS[2].it)}</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "Planes en la línea, un deseo encima",
  },
  {
    kicker: '5.7 · prepositions', title: "Preposiciones de lugar", sub: "a, in, da, per, y el artículo que las une",
    body: `
      <p class="lede">Las palabras pequeñas de lugar del italiano dependen de lo que las sigue, no solo del significado: ${it("a Roma")} pero ${it("in Italia")}.</p>
      <p>En la figura un viajero sale de ${it("da Milano")}, pasa por ${it("per Firenze")} (azul, el camino) y llega a ${it("a Napoli")} (rojo, el destino):</p>
      ${rows(M.PREP, ([w, use, a, b]) => `<tr><td lang="it">${w}</td><td>${use}</td><td lang="it">${a}</td><td>${b}</td></tr>`)}
      <p>Ante un artículo determinado, cinco preposiciones se funden con él en una sola palabra (${it("le preposizioni articolate")}):</p>
      ${rows([['', ...M.ART], ...M.ARTIC], r => `<tr>${r.map(c => `<td lang="it">${c}</td>`).join('')}</tr>`)}
      <p>Así ${it("vado al cinema")}, ${it("torno dall’ufficio")}, ${it("il libro della professoressa")}, ${it("nel 2027")}. Una región o un país con un adjetivo o un calificativo también lleva el artículo: ${it("in Italia")} pero ${it("nell’Italia del Sud")}.</p>
      <p>Expresiones fijas que conviene aprender enteras: ${it("a casa")}, ${it("in centro")}, ${it("da solo")}, ${it("per esempio")}, ${it("di solito")}.</p>`,
    cam: { target: [ST.porpara, 1, 0.6], az: -8, el: 30, dist: 54 }, lit: 'goal', look: {}, scene: 'porpara',
    fig: "Desde, por, hasta",
  },
  {
    kicker: '5.8 · register', title: "Registro", sub: "qué tan cerca te paras de la persona a quien te diriges",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="it">${s.it}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${it('tu')} or ${it("Lei")}. It is also vocabulary (${it("Mi potrebbe dire…?")} against ${it("Mi dici…?")}), greetings (${it("Buongiorno")} and ${it('ArrivederLa')} against ${it("Ciao")}), titles (${it("professore, dottoressa, avvocato")}) and how much slang you use.</p>
      <p>In Italian schools students use ${it("Lei")} with their teachers, and teachers usually use ${it('tu')} with students; at university both sides use ${it("Lei")}. When you are unsure with an adult you don’t know, ${it("Lei")} is the safe choice.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${it('tu')} and ${it("Lei")} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "Cerca para un amigo, lejos para un entrevistador",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "Corregir un desliz en voz alta", sub: "monitoreo, reparación y muletillas naturales",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${it("ho andato")} (red), hears it, says ${it('scusa')} and repairs it with the right helper (blue): ${it('andare')} is a verb of motion, so it takes ${it('essere')}.</p>
      <p>${it(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "Escucha: un desliz y su reparación")}
      <p>The repair is worth making when it is an error a listener notices, like the wrong helper or a wrong person. A tiny slip that changes nothing, let it go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, an Italian filler sounds natural where <i>umm</i> does not:</p>
      <p>${M.FILLERS.map(it).join(' · ')}</p>
      <p>The rubric’s lowest fluency level names frequent repetition and filler words like <i>umm</i>; one ${it('allora')} before a thought is not that.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "Un desliz, notado y reparado",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "Citar fuentes al hablar", sub: "nombrar de dónde viene cada idea",
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`)}
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${it("Come hai trovato le informazioni?")} or ${it("Quale fonte ti è stata più utile?")} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for: details drawn from what you found.</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${it("un’intervista a un musicista della comunità, quindi un’opinione di prima mano")}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "Cada fuente enlazada con el hablante",
  },
  {
    kicker: '5.11 · cultural comparison', title: "Hacer una comparación cultural", sub: "dos comunidades, fila por fila",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "Italia", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two lunches, not a lunch and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${it("mentre, invece, a differenza di, come, sia… sia…")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${it("In Italia molti ragazzi pranzano a casa con la famiglia, mentre nella mia scuola il pranzo è una pausa veloce tra una lezione e l’altra; questo mostra che…")}</li>
      </ul>
      <p>School days differ across Italy too: some schools run full days with a ${it('mensa')} (a school canteen), especially in primary school. Compare, don’t rank: ${it("la loro abitudine è migliore")} is an opinion; ${it("la loro abitudine riflette un altro modo di dare valore al tempo")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "Dos columnas, unidas fila por fila",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "El Proyecto de preguntas y respuestas, a fondo", sub: "cuatro preguntas, 40 segundos cada una, 9 puntos",
    body: `
      <p class="lede">Después de tu presentación, un interlocutor grabado te hace ${M.QA.qs.length} preguntas que no has visto. Oyes cada una ${M.QA.plays} veces y luego respondes durante ${M.QA.seconds} segundos. Vale el 15% del examen y ${M.QA.points} puntos.</p>
      ${say(M.QA.intro, "Escucha: la introducción", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `Pregunta ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>Las cuatro filas de las pautas de calificación:</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>Un esquema para cada respuesta, de unas cuatro oraciones en ${M.QA.seconds} segundos: ${M.QA.shape.join(' → ')}. Responde la pregunta en la primera oración; da una razón; un ejemplo de tu investigación (cítalo); y vuelve a conectar, idealmente con una perspectiva o con tu propia comunidad.</p>
      <p>La pregunta 3 de arriba pide la comparación de forma explícita; la rúbrica la exige en al menos una respuesta, así que si ninguna pregunta la pide, introdúcela tú. La pregunta 4 (${it("sarà ancora…?")}) invita al futuro; un “qué pasaría si” invita al condicional; ${it("Penso che…")} invita al congiuntivo.</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "Una pregunta, luego 40 segundos",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  italy: { text: "Un día típico en Italia: desayuno, almuerzo hacia la una, una merienda de la tarde, cena hacia las ocho y media. Los horarios varían según la familia y la región.", facts: () => M.MEALS.it.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "Un día típico en un pueblo de EE. UU., para comparar.", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Un cuento escrito para Atlas. Nunca dice que Giulia emigra, ni que alguien está triste: muestra ambas cosas.", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "la inferencia y sus pistas" : p.clue > 0.5 && p.back < 0.5 ? "la línea que la implica" : "aún nada"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "La conclusión que respalda el gráfico: la proporción baja con la edad. El reportaje aporta la causa.", facts: () => [['from', `${M.SPORT.rows[0][1]}%`], ['to', `${M.SPORT.rows.at(-1)[1]}%`]] },
  radio: { text: "El reportaje de audio: una reportera y un estudiante de Bolonia (escrito para Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "Una guía de carrera en cinco pasos, cada uno un mandato. El rojo deja su razón para que la infieras.", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["pasos fuera", `${n} of ${M.STEPS.length}`], ['inferred', "primero amoldar los zapatos nuevos"]]; } },
  levers: { text: "Desencadenantes. Si se acciona uno de certeza, la cláusula sigue en indicativo; para una opinión o una duda, lleva el congiuntivo.", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'congiuntivo' : 'indicative']]; } },
  clause: { text: "La cláusula: las mismas palabras cada vez, solo cambia el modo del verbo.", facts: () => [['indicative', M.CLAUSE.ind], ['congiuntivo', M.CLAUSE.sub]] },
  two: { text: "Dos sujetos: una persona siente, otra actúa. Che + congiuntivo.", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "Un solo sujeto: la misma persona siente y actúa. Di + infinitivo.", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "El tiempo, desde un poco antes del ahora hasta más tarde.", facts: () => [['futuro', "planes: futuro"], ['condizionale', "hipótesis: condicional"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "Un plan, en futuro" : "Una hipótesis, en condicional, sobre la línea porque puede no ocurrir"}.`, facts: () => [[q.it, q.en]] }])),
  road: { text: "El camino de ida: da (desde) donde empieza el viaje, per (por) la ciudad por la que pasa.", facts: () => M.PREP.filter(r => r[0] === 'da' || r[0] === 'per').map(r => [r[1], r[2]]) },
  goal: { text: "El destino: a ante una ciudad, in ante un país o una región.", facts: () => M.PREP.filter(r => r[0] === 'a' || r[0] === 'in').map(r => [r[1], r[2]]) },
  pair: { text: "Tú y la persona a quien te diriges. La distancia es el registro: cerca con tu, más lejos con Lei.", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "Una oración hablada: el desliz se queda (se dijo) y la reparación lo sigue.", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "Tus fuentes: un artículo, una entrevista, un gráfico.", facts: () => [['sources', '3']] },
  speaker: { text: "Tú, presentando: cada idea llega con el nombre de su fuente.", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "Una cita dicha en voz alta.", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `Una comparación cultural: ${M.COMPARE.left} frente a ${M.COMPARE.right}, unidas fila por fila.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "El interlocutor (grabado) y tú.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "Las cuatro preguntas, cada una oída dos veces, nunca vistas de antemano.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "Cuarenta segundos para cada respuesta: unas cuatro oraciones.", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
