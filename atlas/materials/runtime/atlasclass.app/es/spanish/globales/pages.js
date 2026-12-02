// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="es">barrio</th><th lang="es">antes (min)</th><th lang="es">después (min)</th><th lang="es">estación</th></tr>${M.COMMUTE.map(r => `<tr><td lang="es">${r.barrio}</td><td>${r.before}</td><td>${r.after}</td><td lang="es">${r.cable ? 'sí' : 'no'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="es">Almedina</th><th lang="es">antes del cierre</th><th lang="es">dos años después</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="es">${k}</td><td>${a.toLocaleString('es-ES')}</td><td>${b.toLocaleString('es-ES')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Contextos globales", sub: "el mundo natural, el cambio y el ensayo argumentativo",
    body: `
      <p class="lede">La última unidad pregunta cómo llegan las grandes cuestiones del mundo (clima, transporte, historia, políticas) a las comunidades hispanohablantes, y qué hace la gente al respecto.</p>
      <p>Sus preguntas esenciales: ${es("¿Cómo afectan los fenómenos globales a las comunidades hispanohablantes?")} y ${es("¿Qué papel desempeñan los individuos en la comprensión y respuesta a los fenómenos globales?")} (¿Cómo afectan los fenómenos globales a las comunidades hispanohablantes, y qué papel tienen las personas en comprenderlos y responder a ellos?)</p>
      <p>La figura señala seis lugares del mundo natural, cada uno iluminado con el país que lo alberga:</p>
      <ul>${M.PLACES.map(p => `<li>${es(p.es)}: ${p.what}.</li>`).join('')}</ul>
      <p>Los contextos recomendados de la unidad son Comunicación global, el mundo natural, Historia, Políticas y planificación, y Transporte. Es también la unidad final del curso: practica todos los objetivos de aprendizaje interpretativos y todas las habilidades que califica el <b>ensayo argumentativo</b>. La segunda mitad de este capítulo construye un ensayo desde sus fuentes hasta su versión final.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'p0', look: {}, scene: 'map',
    fig: "Seis lugares, seis países",
  },
  {
    kicker: '6.1 · audio report', title: "Un reportaje de audio, oído dos veces", sub: "primero la idea general, luego los detalles y la actitud",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Bolivian voices (the village is hypothetical):</p>
      ${say(M.REPORT, "Escucha el informe", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>La ${p.name}</b> (${p.name === 'first play' ? 'blue' : 'red'} en la figura): ${p.listen}. Notas como ${p.notes.map(es).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${es("No podemos devolver el hielo a la montaña. Pero sí podemos decidir cómo vivir sin él.")} The tone is not despair but resolve: loss accepted, action chosen.</p>
      <p>Note-taking that works in Spanish: abbreviate (${es('q')} for ${es('que')}, ${es('x')} for ${es('por')}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "Dos audiciones, dos tipos de notas",
  },
  {
    kicker: '6.2 · article and chart', title: "Artículo y gráfica", sub: "un teleférico, en palabras y en números",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Cable cars as mass transit are real in Spanish-speaking cities: Medellín’s Metrocable has carried commuters since 2004 and La Paz’s Mi Teleférico since 2014. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four barrios to the center:</p>
      ${commute}
      <p>The figure draws each barrio’s time before (paper) and after (blue), and the cabin climbing behind. One bar barely moves: La Quebrada (red), the barrio without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.cable, 2.8, -1], az: -10, el: 18, dist: 56 }, lit: 'left', look: {}, scene: 'cable',
    fig: "El barrio al que el teleférico no llegó",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "Conectar dos fuentes", sub: "una afirmación en el artículo, un número en el gráfico",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${es("Según el artículo y el gráfico, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="es">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${es("Los barrios con estación tardan aproximadamente la mitad, pero La Quebrada casi no mejoró: por eso sus vecinos se quejan.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${es("el teleférico redujo la contaminación")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "Cada afirmación unida a su número",
  },
  {
    kicker: '6.4 · words in context', title: "Una palabra que no conoces", sub: "dejar que la oración la defina",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${es(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${es("meses de")} says it lasts a long time, and ${es("racionar el agua")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${es("por eso, por lo tanto, así que")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${es("pero, sino, en cambio")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${es('des-')} (undo: ${es('deshacer')}), ${es('-ero/-era')} (a person or container: ${es('panadero')}), ${es('-dad')} (an abstract noun: ${es("ciudad, libertad")}), ${es('em-/en-')} + adjective (to become: ${es('empeorar')}, to get worse).</li>
        <li><b>Cognates, with care</b>: ${es('contaminación')} is pollution, but ${es('éxito')} is success, ${es('embarazada')} is pregnant, and ${es('actual')} means current.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "Las pistas alrededor de la palabra",
  },
  {
    kicker: '6.5 · real conditions', title: "Si ocurre: si + presente", sub: "condiciones que pueden cumplirse",
    body: `
      <p class="lede">Los argumentos funcionan con condiciones: si se hace esto, ocurrirá aquello. El español marca qué tan probable es la condición con el tiempo verbal que sigue a ${es('si')}.</p>
      <p>Una condición <b>real</b>, que puede ocurrir, lleva presente después de ${es('si')}, y futuro (o un mandato, o el presente) en el resultado: ${es(M.REAL.words.join(' '))} (${M.REAL.en}) En la figura la condición (azul) sube, y el resultado (rojo) la sigue.</p>
      <ul>
        <li>${es("Si el gobierno invierte en trenes, bajarán las emisiones.")} (futuro)</li>
        <li>${es("Si ves basura en la playa, recógela.")} (mandato)</li>
        <li>${es("Si llueve, el río crece.")} (presente: lo que siempre ocurre)</li>
      </ul>
      <p>Nunca el futuro ni el presente de subjuntivo justo después de ${es('si')}: ${es("si lloverá")} y ${es("si llueva")} son incorrectos. En un ensayo, las condiciones reales hacen predicciones que puedes defender: ${es("Si las ciudades cierran el centro, el aire mejorará.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "La condición, luego su resultado",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "Si fuera así: si + imperfecto de subjuntivo", sub: "imaginar, proponer, lamentar",
    body: `
      <p class="lede">Una condición <b>hipotética</b>, que no es cierta ahora o es poco probable, lleva imperfecto de subjuntivo después de ${es('si')} y condicional en el resultado.</p>
      <p>La palanca de la figura pasa una oración de real a hipotética; primero cambia la condición, luego el resultado:</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="es">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>Los hechos no cambiaron; cambió la visión que tiene el hablante de ellos. La primera oración trata más autobuses como una posibilidad real, la segunda como algo que la ciudad no tiene.</p>
      <p>Una condición sobre el pasado que no ocurrió lleva pluscuamperfecto de subjuntivo y, por lo general, condicional compuesto: ${es(M.PAST.es)} (${M.PAST.en})</p>
      <p>En el ensayo, lo hipotético es la manera natural de proponer: ${es("Si las ciudades ampliaran el transporte público, nadie necesitaría el coche.")} Es también una estructura en la que se fija la fila de dominio del idioma.</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "Una palanca: real o hipotética",
  },
  {
    kicker: '6.7 · the imperfect subjunctive', title: "El subjuntivo imperfecto", sub: "una regla para todos los verbos",
    body: `
      <p class="lede">El imperfecto de subjuntivo no tiene verbos irregulares propios: toma prestadas las irregularidades del pretérito.</p>
      <p>Toma la forma de ${es('ellos')} del pretérito, quita ${es('-ron')} y añade ${es("-ra, -ras, -ra, -ramos, -rais, -ran")}. La forma de ${es('nosotros')} lleva tilde. El tablero ilumina una persona a la vez:</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="es">${v.inf} (${v.pret})</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="es">${p}</td>${M.VERBS.map(v => `<td lang="es">${M.imperf(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>Un segundo conjunto de terminaciones (${es("-se, -ses, -se, -semos, -seis, -sen")}: ${es("hablase, tuviese")}) significa lo mismo y es común en España y en la escritura.</p>
      <p>Dónde aparece además de ${es('si')}:</p>
      <ul>${M.TRIGGERS.map(([w, e]) => `<li>${w}: ${es(e)}</li>`).join('')}</ul>`,
    cam: { target: [ST.imperf, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'conj', look: {}, scene: 'imperf',
    fig: "Tres verbos, una persona a la vez",
  },
  {
    kicker: '6.8 · cohesive devices', title: "Conectores", sub: "la palabra entre dos ideas",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="es">${c.a} <b>${c.c}</b> ${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${es("Sin embargo")} and ${es("no obstante")} turn against what came before; ${es("en cambio")} sets two things side by side.</li>
        <li>${es("Aunque")} takes the indicative for a fact (${es("aunque cuesta más")}: it does cost more) and the subjunctive for a possibility or a point conceded without accepting it (${es("aunque cueste más")}: even if it costs more).</li>
        <li>For sequence: ${es("en primer lugar, en segundo lugar, por último")}; to conclude: ${es("en conclusión, en resumen")}; to give an example: ${es("por ejemplo, es decir")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${es('además')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "Mismas cláusulas, otra relación",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "La consigna y tres fuentes", sub: "un audio, un artículo, un gráfico",
    body: `
      <p class="lede">El ensayo argumentativo (15% del examen, 10 puntos, 55 minutos) plantea una pregunta y tres fuentes que adoptan puntos de vista distintos, una de ellas de audio que se oye dos veces. Tomas una postura y la defiendes con las tres.</p>
      <p>Una consigna de práctica completa, escrita para Atlas (la ciudad y sus cifras son hipotéticas):</p>
      <p lang="es"><b>${M.PROMPT}</b></p>
      <p><b>Fuente 1</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Escucha la Fuente 1", 'report', M.LANG, 2)}
      <p><b>Fuente 2</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="es">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Fuente 3</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>Lee las tres antes de elegir un bando, y anota para qué sirve cada una: el audio da voces (un comerciante, médicos, residentes mayores), el artículo una objeción, el gráfico las cifras que ponen a prueba a ambos.</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "Tres fuentes, repartidas",
  },
  {
    kicker: '6.10 · claims and evidence', title: "Unir afirmaciones con fuentes", sub: "cada fuente usada, cada afirmación sustentada",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="es">${c.es}</td><td>${c.srcs.map(x => `Fuente ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in Spanish: ${es("según la Fuente 3, …")}; ${es("como afirma el autor del artículo, …")}; ${es("el reportaje (Fuente 1) muestra que…")}; a short quotation in ${es('« »')} or a paraphrase. The CED allows citing by number, title or author.</p>
      <p>Then turn the claims into a position: ${es(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "Cada afirmación unida a su evidencia",
  },
  {
    kicker: '6.11 · organizing the essay', title: "El ensayo, párrafo por párrafo", sub: "un borrador final de ejemplo",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="es">${p.es}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${es("siempre que…")}), which the scoring notes allow; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${es("es cierto… no obstante…")}); the conclusion ends on a hypothetical (${es("Si las ciudades ampliaran…, nadie tendría…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "Cinco párrafos, dispuestos",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "Cómo se califica el ensayo", sub: `${M.TOTAL} puntos en cinco filas`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Two scoring notes from the CED change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it responds directly to the prompt.</li>
        <li>Responses mostly in English earn no points in language control, and a response in English earns no position point.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written Spanish, counts: accents (${es("está, más, también")}), opening marks (${es('¿…? ¡…!')}), lower case for days, months, languages and nationalities (${es("el lunes, en mayo, el español, los mexicanos")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "Cinco filas, diez puntos",
  },
  {
    kicker: "Examen · el Ensayo argumentativo", title: "Los 55 minutos", sub: "cuenta regresiva, dos audiciones, plan, escritura, revisión",
    body: `
      <p class="lede">En el examen el ensayo dura ${M.MINUTES} minutos. Antes de que suene el audio aparece una cuenta regresiva de ${M.COUNTDOWN} minutos: lee la consigna y las dos fuentes escritas mientras esperas.</p>
      <p>La figura recorre un reloj a lo largo de un plan sugerido (la división es de Atlas; solo la cuenta regresiva es del College Board):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} min</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>Durante la cuenta regresiva, subraya en cada fuente escrita un dato que podrías usar y uno al que tendrías que responder.</li>
        <li>Aprovecha las dos escuchas como lo hizo la página del reportaje: primero la idea general, luego los detalles y las actitudes de los hablantes.</li>
        <li>Planea en papel antes de escribir: la postura en una oración, tres afirmaciones, una fuente para cada una, una concesión.</li>
        <li>Escribe en español desde el principio; traducir del inglés cuesta tiempo y se nota en la fila de dominio del idioma.</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "El reloj a lo largo del plan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "El mundo atlántico: Europa, África y América, en relieve de papel.", facts: () => [["lugares marcados", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.es} (${p.en}): ${p.what}.`, facts: () => [['country', p.has.join(' and ')]] }])),
  plays: { text: "La grabación a lo largo de una tira de tiempo, reproducida dos veces: la primera (azul) para la idea general, la segunda (rojo) para los detalles y la actitud.", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "segunda reproducción" : 'first play']]; } },
  radio: { text: "El reportaje de audio: un pueblo cuya agua venía de un glaciar (escrito para Atlas, voces bolivianas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "Minutos desde cada barrio hasta el centro, antes (papel) y después (azul) del teleférico (hipotético).", facts: () => M.COMMUTE.map(r => [r.barrio, `${r.before} → ${r.after}`]) },
  left: { text: "La Quebrada: sin estación, casi sin cambio. La queja del artículo, en un número.", facts: () => { const r = M.COMMUTE.find(x => !x.cable); return [[r.barrio, `${r.before} → ${r.after} min`]]; } },
  cable: { text: "El teleférico: cuatro estaciones que unen los barrios de la ladera con el metro.", facts: () => [['stations', '4']] },
  ties: { text: "Cada afirmación del artículo unida a la fila del gráfico que la respalda.", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "Una palabra desconocida (rojo) y sus pistas (azul): cuánto dura y qué causa.", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "Una condición real: si + presente, luego el futuro. Puede ocurrir.", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "La misma oración, real o hipotética: si + imperfecto de subjuntivo, luego el condicional.", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "La elección del hablante: tratar la condición como posible o como no cumplida.", facts: () => [['real', "si + presente"], ['hypothetical', "si + imperfecto de subjuntivo"]] },
  conj: { text: "El imperfecto de subjuntivo: la forma de ellos del pretérito, sin -ron, más -ra.", facts: s => { const k = M.turn(s, 'imperf', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.imperf(v, k)).join(' · ')]]; } },
  connector: { text: "Un conector entre dos cláusulas: cámbialo y cambia la relación.", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "La pregunta del ensayo: toma una postura.", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "Las tres fuentes: un reportaje de audio (oído dos veces), un artículo de opinión, un gráfico.", facts: () => M.SOURCES.map(s => [s.es, s.name]) },
  claimties: { text: "Tres afirmaciones, cada una unida a las fuentes que la respaldan. Cada fuente usada al menos una vez.", facts: () => M.CLAIMS.map(c => [c.es, c.srcs.join(' + ')]) },
  paras: { text: "Los cinco párrafos del ensayo, en orden.", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `Las cinco filas de las pautas de calificación, ${M.TOTAL} puntos en total.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `Los ${M.MINUTES} minutos: la cuenta regresiva de ${M.COUNTDOWN} minutos y luego un plan sugerido.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "Dónde está el reloj.", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
