// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the interview, the instructions, the
// essay) is written for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="es"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]), [`<span lang="es">${M.SURVEY.title}</span>`, '%']);
// the essay's audio source (Fuente 1), in Spain's Spanish: written for Atlas, the teacher hypothetical
const FUENTE1 = [
  ['A', "En muchas escuelas se debate si los teléfonos móviles deben quedarse fuera del aula."],
  ['B', "Desde que guardamos los móviles al empezar la clase, los alumnos se concentran más. Pero cuando necesitamos buscar algo, los sacamos con permiso."],
  ['A', "Algunos padres, sin embargo, quieren que sus hijos puedan llamarlos en caso de emergencia."],
];

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Ciencia y tecnología", sub: "palabras en contexto, fuentes conectadas y el ensayo",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in Spanish-speaking communities, and it asks more of your Spanish: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>Its essential questions: ${es("¿Qué factores impulsan la innovación y los descubrimientos?")} (What drives innovation and discovery?), ${es("¿Cómo mejora la tecnología las comunicaciones globales?")}, and ${es("¿Qué impacto social tienen los avances científicos y tecnológicos?")}</p>
      <p>The unit’s reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills all build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position on a question, using all three.</p>
      <p>The figure is that task in miniature. Three sources (blue) stand on the left: ${M.SOURCES.map(s => `${s.name}, ${es(s.es)}`).join('; ')}. Each is tied in turn to a claim on the right, and the claims hold up one position (red): ${es(M.POSITION)}</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "Tres fuentes bajo una postura",
  },
  {
    kicker: '4.1 · words in context', title: "Palabras a partir del contexto", sub: "leer una palabra desconocida a partir de sus vecinas",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence has one word you may not know (red): ${es(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => es(M.CONTEXT.words[k])).join(', ')}. Farmers, moisture, soil: whatever farmers do less of because a sensor measures the soil’s moisture, it must be ${M.CONTEXT.gloss}. ${es("Regar")} is to water or irrigate.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A farm, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${es('riegan')} sits after a plural subject and ends in <i>-an</i>, so it is a verb in the present: something farmers do.</li>
        <li><b>Contrast and cause words</b>: ${es('porque')}, ${es('pero')}, ${es("en cambio")}, ${es("es decir")} (that is) often explain the word for you.</li>
        <li><b>The rest of the passage</b>: the word may come back in a form you know (${es("el riego")}, irrigation).</li>
      </ul>
      <p>Word-in-context questions look like ${es("¿Qué significa la palabra «riegan» en el contexto del artículo?")} or ${es("¿Qué quiere decir la expresión «…»?")} The right choice fits <i>this</i> sentence; a choice that is a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 56 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "Las vecinas te dan la palabra",
  },
  {
    kicker: '4.2 · word formation', title: "Desarmar palabras", sub: "prefijos, raíces y terminaciones",
    body: `
      <p class="lede">El español técnico se construye con partes que aprendes una vez y lees en todas partes.</p>
      <p>La figura divide tres palabras, con sus prefijos en rojo y sus raíces en azul:</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>Las partes que más trabajo hacen en las lecturas de esta unidad:</p>
      ${table(M.AFFIX, ['part', 'means', "por ejemplo"])}
      <p>Una palabra que nunca has visto, como ${es('reutilizable')}, se descompone en ${es('re-')} (otra vez) + ${es('utiliz-')} (uso) + ${es('-able')}: reutilizable. Combina esto con las pistas de contexto de la página anterior y la mayoría de las palabras nuevas se rinden.</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "Prefijo, raíz, terminación",
  },
  {
    kicker: '4.3 · cognates', title: "Cognados y falsos amigos", sub: "cuándo ayuda la palabra parecida en inglés y cuándo engaña",
    body: `
      <p class="lede">La ciencia y la tecnología están llenas de cognados, palabras españolas que se parecen a las inglesas porque ambas vienen del latín o del griego. La mayoría ayudan; unas pocas confunden.</p>
      <p>En la figura cada palabra española está atada a su parecido en inglés. Los cognados verdaderos se vuelven azules; los falsos se vuelven rojos, con lo que realmente significan:</p>
      ${table(M.COGNATES.map(c => [c.es, c.looks, c.means]), ["Español", "se parece a", 'means'])}
      <p>Falsos cognados que aparecen una y otra vez:</p>
      ${table(M.FALSE)}
      <p>En el examen, un distractor suele ser el falso amigo: una opción que lee ${es('actual')} como “actual” cuando el texto quiere decir “current”. Cuando un cognado vuelve extraña una oración, prueba el otro significado.</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "Parecidas verdaderas y falsas",
  },
  {
    kicker: '4.4 · article and chart', title: "Conectar un artículo y una gráfica", sub: "el mismo dato en palabras y en números",
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the school is hypothetical):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${es("casi ocho de cada diez alumnos")} is the chart’s ${M.SURVEY.rows[M.CHART_KEY][1]}%. Questions on the pair work the same way:</p>
      <ul>
        <li>${es("Según el gráfico, …")} reads one number; ${es("Según el artículo y el gráfico, …")} needs both.</li>
        <li>The article rounds and paraphrases (${es("casi ocho de cada diez")}); the chart is exact. Match the claim to the bar.</li>
        <li>The chart can complicate the article. Sentence 4’s students who use the phone to look things up are the chart’s ${M.SURVEY.rows[2][1]}% (${es(M.SURVEY.rows[2][0])}), not a handful.</li>
      </ul>`,
    cam: { target: [ST.chart + 0.4, 2.2, 0], az: -8, el: 16, dist: 46 }, lit: 'link', look: {}, scene: 'chart',
    fig: "Una oración unida a su barra",
  },
  {
    kicker: '4.5 · the interview', title: "Escuchar una entrevista", sub: "preguntas y respuestas, conectadas",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Argentine voices (the engineer and her app are hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "Escucha la entrevista", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (her grandfather ${es("regaba a ojo")}, watered by eye, and lost water in dry years) explains the invention.</li>
        <li>The invention (${es("unos sensores miden la humedad del suelo")}) answers the problem.</li>
        <li>The cost question leads to the solution for small growers: ${es("las cooperativas")} share the sensors.</li>
      </ul>
      <p>Argentine Spanish you will hear: ${es('vos')} for <i>tú</i>, and <i>ll</i> and <i>y</i> pronounced “sh” (${es('lluvia')}, ${es('ya')}). The exam draws its audio from across the Spanish-speaking world.</p>
      <p>Questions to expect: ${es("¿Por qué decidió la ingeniera crear la aplicación?")} (cause), ${es("¿Cómo resuelve el problema del costo?")} (connection), and one that goes beyond: ${es("¿Qué pregunta sería apropiada para continuar la entrevista?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "Pregunta, respuesta, pregunta, respuesta",
  },
  {
    kicker: '4.6 · instructional guidance', title: "Instrucciones y consejos", sub: "escuchar pasos, darlos",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in a Mexican voice:</p>
      ${listen(M.STEPS.map(s => ['A', s.es]), { lang: M.STEPS_LANG, label: "Escucha las instrucciones", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.es))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${es("¿Qué se debe hacer primero?")} or ${es("¿Qué recomienda la grabación que NO hagas?")} Listen for sequence words: ${es('primero')}, ${es('después')}, ${es('luego')}, ${es("por último")}, ${es("antes de")}, ${es("en cuanto")} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${es("Te recomiendo que…")}, ${es("Es mejor que…")}, ${es('Deberías…')} (you should), ${es("Si yo fuera tú, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "Cinco pasos, en orden",
  },
  {
    kicker: '4.7 · commands', title: "Imperativos", sub: "tú y usted, afirmativo y negativo",
    body: `
      <p class="lede">Four command forms cover almost every instruction you will read or give. The board lights them a row at a time.</p>
      ${table(M.CMD_VERBS.map((v, c) => [v, ...M.CMDS.map(r => r[c])]), ['', ...M.CMD_ROWS])}
      <ul>
        <li><b>Tú, affirmative</b>: the él/ella form of the present: ${es('apaga')}, ${es('guarda')}. Eight short irregulars: ${M.IRREG.map(([a, b]) => `${es(a)} → ${es(b)}`).join(', ')}.</li>
        <li><b>Tú, negative</b>, and <b>both usted forms</b>: the present subjunctive (two pages on): ${es("no apagues")}, ${es('apague')}, ${es("no apague")}. Spelling keeps the sound: ${es('apagar')} → ${es('apague')}, ${es('buscar')} → ${es('busque')}.</li>
        <li><b>Pronouns</b> attach to the end of an affirmative command and go before a negative one: ${es("Apágalo")}, ${es("No lo apagues")}. The attached form needs a written accent to keep its stress.</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${es('tú')}; a teacher, an official or the reader of a formal text gets ${es('usted')}. Printed instructions often use ${es('usted')} or the infinitive (${es("No fumar")}).</p>`,
    cam: { target: [ST.commands, 0, 0.4], az: 0, el: 56, dist: 34 }, lit: 'cmd', look: {}, scene: 'commands',
    fig: "Cuatro filas de mandatos",
  },
  {
    kicker: '4.8 · the subjunctive', title: "El subjuntivo después de recomendaciones", sub: "un desencadenante cambia la cláusula",
    body: `
      <p class="lede">Algunos verbos y expresiones accionan un interruptor: el verbo de la cláusula que les sigue pasa al subjuntivo.</p>
      <p>La figura tiene cuatro palancas. Tres se accionan, y el verbo de la cláusula cambia de ${es(M.CLAUSE.ind)} a ${es(M.CLAUSE.subj)} (rojo); la cuarta queda apagada, y el verbo sigue en indicativo (azul):</p>
      ${table(M.TRIG.map(t => [`${t.es} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li><b>Los disparadores</b> de esta unidad: recomendaciones y peticiones (${es("recomendar, aconsejar, pedir, sugerir que")}), deseos (${es("querer, esperar, preferir que")}) y juicios impersonales (${es("es importante, es necesario, es mejor, es posible que")}).</li>
        <li><b>Dos sujetos.</b> El interruptor funciona solo cuando la cláusula tiene un sujeto nuevo: ${es("Quiero que apagues el celular")} pero ${es("Quiero apagar el celular")}.</li>
        <li><b>Los hechos se quedan en indicativo</b>: ${es("es verdad que")}, ${es("es cierto que")}, ${es("sé que")}.</li>
      </ul>
      <p>Cómo se forma: toma la forma de yo del presente, quita la <i>-o</i> y cambia la vocal (los verbos en -ar toman <i>e</i>, los verbos en -er e -ir toman <i>a</i>):</p>
      ${table(M.SUBJ_FORMS.map(([a, b, c]) => [a, b, c]), ['infinitive', "yo, presente", 'subjunctive'])}
      <p>Seis irregulares: ${M.SUBJ_IRREG.map(([a, b]) => `${es(a)} → ${es(b)}`).join(', ')}.</p>`,
    cam: { target: [ST.subj, 0.8, -0.4], az: 0, el: 34, dist: 36 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "Acciona el interruptor, cambia el modo",
  },
  {
    kicker: '4.9 · se', title: "Se: nadie en particular", sub: "el se impersonal y pasivo",
    body: `
      <p class="lede">El español científico y técnico a menudo omite quién hace la acción. ${es("Se")} es la manera de hacerlo.</p>
      <p>Con un sustantivo, el verbo concuerda con el sustantivo, como lo hace gustar. En la figura el sustantivo (azul) pasa a plural y el verbo (rojo) lo sigue: ${M.SE.map(g => `${es(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>Se pasivo</b>: ${es("se + verb + noun")}, con el verbo en singular o plural según corresponda: ${es("se necesitan voluntarios")}.</li>
        <li><b>Se impersonal</b>: sin sustantivo, el verbo siempre en singular: ${es("se trabaja mucho")}, ${es("se dice que…")} (se dice que…).</li>
      </ul>
      <p>Consejo de lectura: en un artículo, ${es("se descubrió")}, ${es("se desarrolló")}, ${es("se espera")} informan lo que se descubrió, desarrolló o esperó sin nombrar a quién. Una pregunta que pide quién lo hizo puede no tener respuesta en el texto, y la opción correcta lo dice.</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "El verbo sigue al sustantivo",
  },
  {
    kicker: '4.10 · integrating sources', title: "Usar las tres fuentes", sub: "evidencia, citada, para tu postura",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B, and it is all or nothing past two: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, with the stable wording of the exam: ${es(`Vas a escribir un ensayo argumentativo para un curso universitario sobre el siguiente tema: ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources are this chapter’s: Fuente 1, an audio report (Spain’s Spanish; written for Atlas):</p>
      ${listen(FUENTE1, { lang: M.LANG, label: "Escucha la Fuente 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Fuente 2, the article on the Valparaíso school, and Fuente 3, the survey chart (four pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${es("La directora afirma: «No queremos castigar la tecnología, sino aprender a usarla» (Fuente 2).")}</li>
        <li><b>Paraphrase</b>: ${es("Un profesor explica que los alumnos se concentran más cuando guardan el móvil (Fuente 1).")}</li>
        <li><b>Cite a number</b>: ${es(`Según la encuesta, el ${M.SURVEY.rows[2][1]} % usa el celular para buscar información (Fuente 3).`)}</li>
      </ul>
      <p>The CED allows citing by title, author or source number. Verbs that introduce a source: ${es("según, afirma, explica, señala, sostiene, muestra")}.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Cada fuente unida a una afirmación",
  },
  {
    kicker: '4.11 · organization', title: "Organizar el ensayo", sub: "cinco párrafos, una postura",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name}: ${p.es}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="es">Hoy casi todos los estudiantes llevan un celular en el bolsillo. Aunque el teléfono puede distraer, creo que las escuelas deben limitar su uso, no prohibirlo, porque también sirve para aprender.</blockquote>
      <blockquote lang="es">Es cierto que el celular distrae: según la encuesta de Valparaíso (Fuente 3), el ${M.SURVEY.rows[0][1]} % de los estudiantes lo usa para enviar mensajes durante las clases. Sin embargo, el mismo gráfico muestra que el ${M.SURVEY.rows[2][1]} % lo usa para buscar información, y en el artículo (Fuente 2) algunos alumnos explican que lo necesitan para buscar palabras. Por lo tanto, una regla clara, como guardar el móvil y sacarlo con permiso (Fuente 1), es mejor que una prohibición total.</blockquote>
      <p>Notice the position in the introduction’s last sentence (Row A), all three sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${es("por lo tanto")} draws the conclusion from the evidence).</p>
      <p>Build the paragraphs around your claims, not around the sources. The CED’s scoring notes put an essay organized as ‘source-by-source summaries rather than claims’ at 1 point in Row D, not 2.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and deciding which side each supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "El ensayo, párrafo por párrafo",
  },
  {
    kicker: '4.12 · cohesive devices', title: "Conectar ideas", sub: "transiciones que le dicen al lector lo que viene",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${es(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Two notes. ${es("Aunque")} takes the indicative for a fact and the subjunctive for a concession you don’t vouch for: ${es("aunque el celular distrae")} (it does), ${es("aunque el celular distraiga")} (even if it does). And variety counts: the rubric’s top organization score names a ‘variety of cohesive devices’, so an essay that says ${es('también')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 44 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "Un conector, cuatro direcciones",
  },
  {
    kicker: "Examen · el Ensayo argumentativo", title: "Cómo se califica el ensayo", sub: "cinco filas, diez puntos",
    body: `
      <p class="lede">La pregunta 3 de la sección I: ${M.ESSAY.minutes} minutos, ${M.ESSAY.weight} del examen, calificada en cinco filas por ${M.ESSAY.points} puntos.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "lo que necesita la puntuación máxima"])}
      <p>La figura llena el tablero para un ensayo de muestra: ${M.SCORED.reduce((a, b) => a + b, 0)} de ${M.ESSAY.points}. Tomó una postura clara, usó las tres fuentes y explicó sus afirmaciones, pero su organización y su dominio del idioma dejaron puntos sin ganar.</p>
      <p>Cómo transcurre la tarea el día del examen:</p>
      <ul>
        <li>Lees la consigna y las dos fuentes impresas durante una cuenta regresiva de ${M.ESSAY.countdown} minutos antes de que suene el audio.</li>
        <li>La fuente de audio suena ${M.ESSAY.plays} veces. Toma notas la primera vez sobre el punto principal, la segunda sobre los detalles y las cifras.</li>
        <li>Las notas del CED para la Fila A: una postura matizada (‘it depends …’) igual gana el punto si responde a la consigna; un ensayo en inglés no gana nada.</li>
        <li>La Fila B cuenta las fuentes usadas para respaldar la postura, así que una fuente que solo resumes ayuda menos que una con la que discutes.</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "La rúbrica, llenada fila por fila",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "Las tres fuentes de un ensayo argumentativo: un reportaje de audio que se oye dos veces, un artículo y un gráfico. Fila B: dos fuentes valen 1 punto, las tres valen 2.", facts: s => [["unida a una afirmación", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} de 3`]] },
  position: { text: "La postura: una respuesta clara a la consigna, sostenida por afirmaciones (Fila A, 1 punto).", facts: () => [['here', M.POSITION]] },
  csentence: { text: "Una oración con una palabra desconocida. Sus vecinas son las pistas: el tema, la gramática, la palabra de causa.", facts: () => [["en inglés", M.CONTEXT.en]] },
  unknown: { text: `La palabra desconocida: riegan, de regar, es decir, irrigar o echar agua.`, facts: () => [["leído de", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "Palabras españolas atadas a sus parecidos en inglés. Los cognados verdaderos (azul) significan lo mismo; los falsos (rojo) no.", facts: () => M.COGNATES.map(c => [c.es, c.means]) },
  article: { text: "Un artículo escrito para Atlas; la escuela es hipotética. La oración 2 es la que mide el gráfico.", facts: () => [["oración vinculada", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `Una encuesta (hipotética): ${M.SURVEY.place}. Se permitía más de una respuesta.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: "La conexión: el “casi ocho de cada diez” del artículo es la primera barra del gráfico.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  speakers: { text: "Un presentador de radio y una ingeniera, escrito para Atlas, con voces argentinas.", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "Los turnos de la entrevista, en orden: preguntas en azul, respuestas en papel.", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "Instrucciones como mandatos, en orden. El mandato negativo (rojo) usa el subjuntivo.", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "Mandatos: el afirmativo de tú es la forma de él del presente; el negativo de tú y ambas formas de usted son el presente de subjuntivo.", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "Disparadores: las recomendaciones, los deseos y los juicios ponen la cláusula siguiente en subjuntivo; los enunciados de hechos no.", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.es, t.subj ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "La cláusula después del desencadenante. Su verbo cambia de modo; el resto queda igual.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  sesentence: { text: "El se pasivo: el verbo concuerda con el sustantivo que sigue.", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "Un ensayo en cinco párrafos: introducción con la postura, tres párrafos de desarrollo con fuentes, conclusión.", facts: () => M.PARAS.map(p => [p.name, p.es]) },
  connector: { text: "Un conector le dice al lector lo que hará la oración siguiente: añadir, contrastar, concluir, ilustrar.", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `La rúbrica del Argumentative Essay: filas A a E, ${M.ESSAY.points} puntos.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
