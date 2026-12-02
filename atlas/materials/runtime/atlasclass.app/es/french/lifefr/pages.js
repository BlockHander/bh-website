// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Escuchar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Vida contemporánea", sub: "la vida diaria y cómo compararla entre comunidades",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${fr(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${fr(M.MEALS.fr.fr)} (red) and ${fr(M.MEALS.us.fr)} (blue). In France lunch, ${fr("le déjeuner")}, is usually around ${M.clock(M.MEALS.fr.meals[1][1])} and is often a sit-down meal; children have ${fr("le goûter")}, an afternoon snack, around ${M.clock(M.MEALS.fr.meals[2][1])} after school; and ${fr("le dîner")} comes late by US standards, around ${M.clock(M.MEALS.fr.meals[3][1])}. In many US towns dinner is over by ${M.clock(M.MEALS.us.meals[2][1] + 1)}. These are typical times, not rules; they vary by family, region and country (in Quebec and in Belgium, ${fr("le dîner")} is the midday meal and ${fr("le souper")} the evening one).</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a protected lunch hour says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'paris', look: {}, scene: 'day',
    fig: "Un día, dos comunidades",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "Leer entre líneas", sub: "un texto literario: lo que muestra pero nunca dice",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas and set in Dakar, Senegal:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "Escucha la historia", 'lecture')}
      <p>The story never says that Awa is leaving for good, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>oración ${r.line + 1}: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>The verbs ${fr("posa, parla, serra")} are the <b>passé simple</b>, the literary past tense. You will not need to produce it, but literary texts on the exam use it, so recognize it as an ordinary past: ${fr("il parla")} means ${fr("il a parlé")}.</p>
      <p>Inference questions look like ${fr("Que peut-on déduire de… ?")}, ${fr("Que suggère la phrase… ?")} or ${fr("Pourquoi personne ne parle-t-il dans la voiture ?")} The right answer is never stated, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${fr("Un aller simple")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "Lo que el cuento implica",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "Sacar conclusiones de dos fuentes", sub: "un gráfico, un reportaje y lo que se sigue de ambos",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${fr(M.SPORT.place)}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="fr">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : ' %'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas; Quebec voices):</p>
      ${say(M.REPORT, "Escucha el informe", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]} % to ${M.SPORT.rows.at(-1)[1]} %. The report gives a cause: college and a weekend job (${fr("je n’avais plus le temps")}). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose evening leagues.</p>
      <p>Listen for Quebec words: ${fr("le cégep")} is the college most Quebec students attend after secondary school, ${fr("une job")} is a job (feminine in Quebec, ${fr("un job")} in France), ${fr("la fin de semaine")} is the weekend (${fr("le week-end")} in France), and ${fr("le soccer")} is football. Note also that French writes a space before %.</p>
      <p>A logical conclusion stays inside the evidence. ${fr("Les jeunes Québécois détestent le sport")} goes far beyond it; ${fr("les horaires d’études et de travail expliquent en partie l’abandon du sport")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "La tendencia a través de las barras",
  },
  {
    kicker: '5.3 · instructional guidance', title: "Indicaciones", sub: "un conjunto de instrucciones, oídas: qué hacer y por qué",
    body: `
      <p class="lede">Las instrucciones son un tipo de tarea de comprensión auditiva: una grabación que te dice cómo hacer algo. Las preguntas piden qué hacer, en qué orden y la razón de un paso.</p>
      <p>El mensaje de un organizador de carrera para una carrera recreativa en Dakar (escrito para Atlas; una voz senegalesa):</p>
      ${say(M.STEPS.map(st => ['A', st.fr]), "Escucha la guía", 'announcement', M.GUIDE_LANG)}
      ${rows(M.STEPS, st => `<tr><td lang="fr">${st.fr}</td><td>${st.en}</td></tr>`)}
      <p>Los pasos son <b>mandatos</b> en la forma ${fr('vous')}, que es simplemente el presente sin el sujeto: ${fr("vous buvez → buvez")}, ${fr("vous récupérez → récupérez")}. Un verbo reflexivo conserva su pronombre después del verbo, unido por un guion (${fr("inscrivez-vous, arrêtez-vous")}); en la negativa vuelve a ponerse delante (${fr("ne vous arrêtez pas")}). Escucha las palabras que ordenan los pasos: ${fr("d’abord, avant de, ensuite, enfin, si…")}.</p>
      <p>El paso en rojo necesita una inferencia. ${fr(M.STEPS[M.STEP_INFER].fr)} no da ninguna razón; tú la aportas: los zapatos nuevos pueden causar ampollas, así que corre con zapatos que ya hayas usado. Una pregunta como ${fr("Pourquoi conseille-t-on de ne pas courir avec des chaussures neuves ?")} espera justamente ese paso de la instrucción a su propósito.</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Cinco pasos, uno para leer entre líneas",
  },
  {
    kicker: '5.4 · the subjunctive after doubt', title: "Duda y certeza", sub: "el desencadenante elige el modo",
    body: `
      <p class="lede">La misma cláusula cambia de modo según el verbo que la precede. La certeza mantiene el indicativo; la duda y la negación llevan el subjuntivo.</p>
      <p>Cada palanca de la figura es un desencadenante; al accionarla, el verbo de la cláusula cambia:</p>
      ${rows(M.DOUBT, d => `<tr><td lang="fr">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} este horario es/sea razonable</td><td>${d.mood === 'subj' ? 'subjunctive' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Subjuntivo</b>: ${M.MORE_DOUBT.subj.map(fr).join(', ')}.</li>
        <li><b>Indicativo</b>: ${M.MORE_DOUBT.ind.map(fr).join(', ')}.</li>
      </ul>
      <p>La trampa es la negativa: ${fr("je crois qu’il est")} pero ${fr("je ne crois pas qu’il soit")}. Pregúntate si el hablante presenta la cláusula como verdadera. Si sí, indicativo; si se duda de ella, se niega o solo es posible, subjuntivo.</p>
      <p>Dos pares engañan incluso a estudiantes fuertes: ${fr("il est possible que")} lleva subjuntivo pero ${fr("il est probable que")} indicativo; y ${fr("espérer que")}, aunque suene a deseo, lleva indicativo (${fr("j’espère qu’il viendra")}).</p>
      <p>Las tareas de opinión necesitan esto constantemente: ${fr("Je ne pense pas que le portable soit le problème ; je pense que le problème, c’est…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0.6], az: 0, el: 40, dist: 44 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "Una palanca cambia la cláusula",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "Sentimientos sobre otros", sub: "que + subjuntivo, o de + infinitivo",
    body: `
      <p class="lede">Cuando reaccionas a lo que hace otra persona, la cláusula lleva subjuntivo. Cuando reaccionas a lo que haces tú mismo, usa ${fr('de')} + el infinitivo.</p>
      <ul>
        <li>${fr(M.EMOTION.two.words.join(' ') + '.')} (${M.EMOTION.two.en}) Dos sujetos, ${fr('je')} siente y ${fr('tu')} viene: ${fr('que')} + subjuntivo (rojo).</li>
        <li>${fr(M.EMOTION.one.words.join(' ') + '.')} (${M.EMOTION.one.en}) Un solo sujeto: ${fr('de')} + infinitivo (azul).</li>
      </ul>
      <p>Desencadenantes de emoción y de juicio:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="fr">${a}…</td><td>${b}…</td></tr>`)}
      <p>El presente del subjuntivo se construye sobre la forma ${fr('ils')} del presente: quita ${fr('-ent')} y añade ${M.SUBJ_END.map(fr).join(', ')}. ${fr("Ils finissent → que je finisse")}; ${fr("ils viennent → que tu viennes")} (pero ${fr("que nous venions")}, de la forma ${fr('nous')}). Unos pocos verbos son irregulares: ${M.SUBJ_IRR.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join(', ')}.</p>
      <p>Después de ${fr("avoir peur que")}, el francés cuidado suele añadir un ${fr('ne')} que no niega, el <i>ne explétif</i>: ${fr("J’ai peur qu’il ne pleuve")} significa “temo que llueva”. Lo leerás; no tienes que usarlo.</p>
      <p>En el Proyecto de preguntas y respuestas, reaccionar con ${fr("J’ai été surpris que…")} o ${fr("C’est dommage que…")} muestra la variedad de estructuras que premia la fila de dominio del lenguaje.</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "Dos sujetos o uno",
  },
  {
    kicker: '5.6 · future and conditional', title: "Planes e hipótesis", sub: "lo que ocurrirá y lo que ocurriría",
    body: `
      <p class="lede">El futuro coloca un plan en la línea de tiempo; el condicional hace flotar una posibilidad por encima.</p>
      <p>En la figura, dos planes caen sobre la tira (azul) y una hipótesis flota sobre ella (rojo):</p>
      ${rows(M.PLANS, q => `<tr><td lang="fr">${q.fr}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>Ambos se construyen sobre el infinitivo (un verbo en <i>-re</i> pierde su <i>e</i>: ${fr("prendre → je prendrai")}). El futuro toma las terminaciones de ${fr('avoir')}; el condicional toma las terminaciones del imperfecto:</p>
      ${rows([['', 'future', 'conditional'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="fr">${c}</td>`).join('')}</tr>`)}
      <p>Las raíces irregulares son comunes a ambos: ${M.STEMS.map(([a, b]) => fr(`${a} → ${b}`)).join(', ')} (${fr("j’aurai, j’aurais")}).</p>
      <p>Dos reglas que el inglés no tiene. Después de ${fr('si')}, nunca el futuro ni el condicional: ${fr(M.PLANS[2].fr)} (${fr('si')} + imperfecto, luego el condicional). Después de ${fr('quand')} referido al futuro, el francés usa el futuro donde el inglés usa el presente: ${fr("Quand j’arriverai, je t’appellerai")} (Cuando llegue, te llamaré).</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "Planes en la línea, un deseo encima",
  },
  {
    kicker: '5.7 · depuis, pendant, il y a', title: "Cuánto tiempo y hace cuánto", sub: "tres maneras de medir el tiempo",
    body: `
      <p class="lede">El inglés dice <i>for</i> en dos situaciones distintas; el francés las separa y añade una tercera palabra para <i>ago</i>.</p>
      <p>La figura pone una vida sobre una tira de años, con el ahora a la derecha:</p>
      ${rows(M.TIMES, t => `<tr><td lang="fr">${t.fr}</td><td>${t.en}</td><td>${t.tense}</td></tr>`)}
      <ul>
        <li>${fr("Pendant")} (azul) mide un tramo que terminó, con el passé composé: los años de Dakar acabaron.</li>
        <li>${fr("Il y a")} (poste azul) sitúa un momento en el pasado: <i>hace</i>.</li>
        <li>${fr("Depuis")} (rojo) mide un tramo que sigue en curso, y por eso lleva el <b>presente</b>: ${fr("J’habite à Lyon depuis trois ans")}, donde el inglés dice “I have lived”. Decir ${fr("j’ai habité… depuis")} es el error clásico.</li>
      </ul>
      <p>La misma idea tiene otras dos formas que oirás: ${fr("Ça fait trois ans que j’habite à Lyon")} y ${fr("Il y a trois ans que j’habite à Lyon")} (ambas con el presente). ${fr("Depuis")} también responde a ${fr("depuis quand ?")} con un punto de partida: ${fr("depuis 2023, depuis septembre")}.</p>
      ${one(M.TIMES.map(t => t.fr).join(' '), "Escucha: tres maneras de medir el tiempo")}`,
    cam: { target: [ST.depuis - 1, 1.2, 0.4], az: -6, el: 30, dist: 40 }, lit: 'depuis', look: {}, scene: 'depuis',
    fig: "Terminado, hace, aún en curso",
  },
  {
    kicker: '5.8 · register', title: "Registro", sub: "qué tan cerca te paras de la persona a quien te diriges",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="fr">${s.fr}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${fr('tu')} or ${fr('vous')}. It is also how much of the sentence you keep. Casual speech drops and shortens; careful speech keeps every word:</p>
      ${rows([['casual', 'careful'], ...M.CASUAL], ([a, b]) => `<tr><td lang="fr">${a}</td><td lang="fr">${b}</td></tr>`)}
      <p>Where ${fr('tu')} begins depends on the community. In Quebec, ${fr("le tutoiement")} is common well beyond family and friends, including in many workplaces; in France, students say ${fr('vous')} to their teachers, and adults meeting at work start with ${fr('vous')} until one of them suggests ${fr("on se tutoie ?")}; in much of West Africa, ${fr('vous')} with an older person is a mark of respect. When you are unsure, ${fr('vous')} is the safe choice with an adult you don’t know.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${fr('tu')} and ${fr('vous')} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "Cerca para un amigo, lejos para un entrevistador",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "Corregir un desliz en voz alta", sub: "monitoreo, reparación y muletillas naturales",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${fr("j’ai allé")} (red), hears the wrong auxiliary, says ${fr('pardon')} and repairs it (blue):</p>
      <p>${fr(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "Escucha: un desliz y su reparación")}
      <p>Repair what a listener will notice: the wrong auxiliary (${fr('aller')} takes ${fr('être')}), a wrong tense, a word that changes the meaning. A tiny slip that is barely heard, let go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, a French connector buys it naturally:</p>
      <p>${M.FILLERS.map(fr).join(' · ')}</p>
      <p>${fr("Euh")} is the French <i>umm</i>; the fluency row’s lowest level names “frequent repetition, filler words (e.g., umm, uh)”. One ${fr('bon…')} before a thought is not that; a ${fr('euh')} in every sentence is.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "Un desliz, notado y reparado",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "Citar fuentes al hablar", sub: "nombrar de dónde viene cada idea",
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`)}
      <p>(In Quebec an interview is ${fr("une entrevue")}; in France ${fr("une interview")} or ${fr("un entretien")}.)</p>
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${fr("Comment avez-vous trouvé les informations ?")} or ${fr("Quelle source vous a le plus aidé ?")} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for (details “drawn from” your research).</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${fr("une interview avec un musicien de la communauté, donc un témoignage de première main")}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "Cada fuente enlazada con el hablante",
  },
  {
    kicker: '5.11 · cultural comparison', title: "Hacer una comparación cultural", sub: "dos comunidades, fila por fila",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "Francia", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>French school canteens follow national nutrition rules (an order of 30 September 2011 sets the four or five courses and how often each kind of dish may be served), which is itself a product that shows the perspective.</p>
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two school lunches, not a lunch and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${fr("alors que, tandis que, par contre, contrairement à, comme, de même que")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${fr("En France, le déjeuner à la cantine fait partie de l’éducation, alors que dans mon lycée, c’est une pause rapide entre deux cours ; cela montre que…")}</li>
      </ul>
      <p>Compare, don’t rank. ${fr("Leur coutume est meilleure")} is an opinion; ${fr("leur coutume reflète une autre façon de valoriser le temps")} is understanding.</p>`,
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
      <p>Una forma para cada respuesta, de unas cuatro oraciones en ${M.QA.seconds} segundos: ${M.QA.shape.join(' → ')}. Responde la pregunta en la primera oración; da una razón; un ejemplo de tu investigación (cítalo); conecta de vuelta, idealmente con una perspectiva o con tu propia comunidad.</p>
      <p>La pregunta 3 de arriba pide abiertamente la comparación; la rúbrica la exige en al menos una respuesta, así que si ninguna pregunta la pide, introdúcela tú. La pregunta 4 (${fr("sera-t-elle toujours… ?")}) invita al futuro; un “qué pasaría si” invita a ${fr('si')} + imperfecto y al condicional.</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "Una pregunta, luego 40 segundos",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  paris: { text: "Un día típico en París: desayuno, almuerzo hacia las doce y media, una merienda para los niños, cena hacia las ocho. Los horarios varían según la familia.", facts: () => M.MEALS.fr.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "Un día típico en un pueblo de EE. UU., para comparar.", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Un cuento escrito para Atlas, ambientado en Dakar. Nunca dice que Awa se va para siempre ni que alguien está triste: muestra ambas cosas.", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "la inferencia y sus pistas" : p.clue > 0.5 && p.back < 0.5 ? "la línea que la implica" : "aún nada"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b} %`]) },
  trend: { text: "La conclusión que respalda el gráfico: la proporción baja con la edad. El reportaje aporta la causa.", facts: () => [['from', `${M.SPORT.rows[0][1]} %`], ['to', `${M.SPORT.rows.at(-1)[1]} %`]] },
  radio: { text: "El reportaje de audio: un reportero y una estudiante de la ciudad de Quebec (escrito para Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "Una guía de carrera en cinco pasos, cada uno un mandato. El rojo deja su razón para que la infieras.", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["pasos fuera", `${n} of ${M.STEPS.length}`], ['inferred', "primero amoldar los zapatos nuevos"]]; } },
  levers: { text: "Desencadenantes. Accionados para la certeza, la cláusula sigue en indicativo; para la duda o la negación, lleva el subjuntivo.", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "La cláusula: las mismas palabras cada vez, solo cambia el modo del verbo.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.sub]] },
  two: { text: "Dos sujetos: una persona siente, otra actúa. Que + subjuntivo.", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "Un solo sujeto: la misma persona siente y actúa. De + infinitivo.", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "El tiempo, desde un poco antes del ahora hasta más tarde.", facts: () => [['future', "planes: futuro"], ['conditional', "hipótesis: condicional"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "Un plan, en futuro" : "Una hipótesis, en condicional, sobre la línea porque puede no ocurrir"}.`, facts: () => [[q.fr, q.en]] }])),
  life: { text: "Una vida en una tira de años, con el ahora a la derecha.", facts: () => [['from', `hace ${-M.SPAN.from} años`], ['to', 'now']] },
  pendant: { text: "Pendant: un tramo que terminó, con el passé composé.", facts: () => [[M.TIMES[0].fr, M.TIMES[0].en]] },
  ilya: { text: "Il y a: un momento en el pasado, hace.", facts: () => [[M.TIMES[1].fr, M.TIMES[1].en]] },
  depuis: { text: "Depuis: un tramo que sigue en curso hasta ahora, así que el verbo va en presente.", facts: () => [[M.TIMES[2].fr, M.TIMES[2].en]] },
  pair: { text: "Tú y la persona a quien te diriges. La distancia es el registro: cerca con tu, más lejos con vous.", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "Una oración hablada: el desliz se queda (se dijo) y la reparación lo sigue.", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "Tus fuentes: un artículo, una entrevista, un gráfico.", facts: () => [['sources', '3']] },
  speaker: { text: "Tú, presentando: cada idea llega con el nombre de su fuente.", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "Una cita dicha en voz alta.", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `Una comparación cultural: ${M.COMPARE.left} frente a ${M.COMPARE.right}, unidas fila por fila.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "El interlocutor (grabado) y tú.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "Las cuatro preguntas, cada una oída dos veces, nunca vistas de antemano.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "Cuarenta segundos para cada respuesta: unas cuatro oraciones.", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
