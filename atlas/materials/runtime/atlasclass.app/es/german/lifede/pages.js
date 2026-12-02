// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the story, the guide, the audio scripts) is written for
// Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Escuchar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;
const red = t => `<b style="color:var(--red)">${t}</b>`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Vida contemporánea", sub: "la vida diaria y cómo compararla entre comunidades",
    body: `
      <p class="lede">La Unidad 5 trata de cómo vive la gente ahora: escuela y trabajo, alimentación y salud, deportes, medios, viajes. También es donde el curso te pide comparar.</p>
      <p>Las preguntas esenciales del CED para la unidad:</p>
      <ul>${M.ESSENTIAL.map(([g, e]) => `<li>${de(g)} (${e})</li>`).join('')}</ul>
      <p>La figura pone dos días lado a lado en un pueblo bávaro. En ${de("ein Werktag")} (azul) las tiendas pueden abrir de ${M.clock(M.DAYS.work.shops[0])} a ${M.clock(M.DAYS.work.shops[1])}; la gente sale del trabajo para ${de("Feierabend")}, la tarde-noche que te pertenece, y muchas familias comen ${de("Abendbrot")}, una cena fría de pan, queso y fiambres. En ${de("ein Sonntag")} (rojo) las tiendas permanecen cerradas todo el día: una panadería puede abrir unas horas por la mañana, y la tarde es para ${de("Kaffee und Kuchen")} y un paseo.</p>
      <p>Desde 2006 cada estado alemán (${de("Tierra")}) fija sus propios horarios comerciales: Berlín deja abrir las tiendas a cualquier hora entre semana, mientras que la ley de Baviera (desde agosto de 2025) todavía las cierra de 20:00 a 6:00. El domingo es distinto: la Ley Fundamental lo conserva como un día «de descanso del trabajo y de elevación espiritual» (${de("der Arbeitsruhe und der seelischen Erhebung")}), y casi todas las tiendas del país cierran.</p>
      <p>Los contextos recomendados incluyen ${M.CONTEXTS.join(', ')}. Gramática que necesita este capítulo: las cláusulas con el verbo al final, los verbos modales, las preposiciones de dos casos y el futuro.</p>
    `,
    cam: { target: [ST.day, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'sonntag', look: {}, scene: 'day',
    fig: "Un día de trabajo y un domingo",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "Leer entre líneas", sub: "lo que el cuento muestra pero nunca dice",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely name feelings; they show them.</p>
      <p>A story written for Atlas:</p>
      ${passage(M.STORY.lines)}
      <p>Nowhere does it say that Mia and her father have made peace. But sentence 1 (lit red) shows Mia choosing, on her own, to put the phone away, and sentence 3 tells you why that matters: months of arguments at supper. Then the clues (blue) confirm it: the last piece of cheese pushed across without a word, and a song he hasn’t hummed in years.</p>
      <p>How to answer an inference question (${de("Was kann man aus dem Text schließen?")}, ${de("Was deutet … an?")}):</p>
      <ul>
        <li>Find the line the question points to, then read the lines around it.</li>
        <li>The right choice is never stated word for word, but every part of it is supported.</li>
        <li>Reject choices that go further than the text (${de("Mia gibt ihr Handy für immer ab")}) or that contradict it.</li>
      </ul>`,
    cam: { target: [ST.infer + 0.6, 2.8, 0], az: -6, el: 8, dist: 28 }, lit: 'story', look: {}, scene: 'infer',
    fig: "La línea que lo implica, las líneas que lo confirman",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "Sacar conclusiones de dos fuentes", sub: "un gráfico dice qué; el audio dice por qué",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the best conclusions need both sources.</p>
      <p>The chart (${M.BIKE.place}): ${de(M.BIKE.title)}.</p>
      ${rows(M.BIKE.rows, ([y, v]) => `<tr><td>${y}</td><td>${v}%</td></tr>`)}
      <p>The report, with a reporter and a student from Graz (written for Atlas; Austrian voices):</p>
      ${say(M.REPORT, "Escucha el informe", 'report', M.REPORT_LANG)}
      <p>The chart alone supports one conclusion: the share has risen every time, from ${M.BIKE.rows[0][1]}% to ${M.BIKE.rows.at(-1)[1]}% (the red line). The audio adds the cause the chart cannot give, ${de("der neue Radweg am Fluss")}, and the next step, more bike lanes to schools. Together they support a stronger conclusion: safe routes bring more students onto bikes.</p>
      <p>Listen for how numbers are spoken: ${de("nicht einmal jeder Fünfte")} (not even one in five: under 20%), ${de("fast jeder Dritte")} (almost one in three). And notice the student’s speech: ${de("fahr ich")} for ${de("fahre ich")}, the final <i>-e</i> dropped, as it often is in spoken German.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 40 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "La tendencia a través de las barras",
  },
  {
    kicker: '5.3 · instructional guidance', title: "Indicaciones", sub: "pasos, y la razón que omite un paso",
    body: `
      <p class="lede">Las instrucciones guiadas son un tipo de tarea de comprensión auditiva: alguien explica cómo hacer algo. Las preguntas piden qué hacer, en qué orden y por qué.</p>
      <p>Quien se muda a un piso en Alemania debe registrar la nueva dirección. Una guía escrita para Atlas, sobre las reglas reales (la Bundesmeldegesetz: registrarse en dos semanas, con la confirmación del arrendador):</p>
      ${rows(M.STEPS, (st, i) => `<tr><td>${i + 1}</td><td lang="de">${st.de}</td><td>${st.en}</td></tr>`)}
      ${say(M.STEPS.map(st => ['A', st.de]), "Escucha la guía", 'announcement')}
      <p>Las instrucciones son mandatos formales con ${de("Sie")}: el verbo primero, luego ${de("Sie")} (${de("Buchen Sie …")}, ${de("Bringen Sie … mit")}). Fíjate en los verbos separables: ${de('mitbringen')} y ${de('mitnehmen')} se dividen, y su prefijo ${de('mit')} cae al final.</p>
      <p>El paso ${M.STEP_INFER + 1} (rojo) no da ninguna razón. Se espera que la infieras: la ${de("Meldebescheinigung")} es el comprobante de domicilio que pedirá un banco, un empleador o una escuela. Una pregunta como ${de("Warum soll man die Meldebescheinigung aufbewahren?")} evalúa justo eso.</p>
    `,
    cam: { target: [ST.guide + 3.2, 0.6, 0], az: -6, el: 50, dist: 60 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Cinco pasos, uno por inferir",
  },
  {
    kicker: '5.4 · word order with weil and denn', title: "El verbo al final", sub: "weil, dass, ob mandan el verbo allí; denn no",
    body: `
      <p class="lede">El alemán coloca sus verbos por regla. En una oración principal el verbo conjugado va en segundo lugar; en una subordinada va hasta el final.</p>
      <p>Mira la figura. Las dos cláusulas comparten sus palabras; solo cambia la palabra de enlace (azul), y con ella el lugar del verbo (rojo):</p>
      ${rows(M.JOIN, j => `<tr><td lang="de">${M.MAIN} ${j.w} ${j.end ? `${M.CLAUSE[0]} ${M.CLAUSE[2]} ${red(M.CLAUSE[1])}` : `${M.CLAUSE[0]} ${red(M.CLAUSE[1])} ${M.CLAUSE[2]}`}.</td><td>${j.kind}</td></tr>`)}
      <p>Las conjunciones subordinantes mandan el verbo al final: ${M.SUBORD.map(([a, b]) => `${de(a)} (${b})`).join(', ')}. Las coordinantes dejan el orden como está: ${M.COORD.map(([a, b]) => `${de(a)} (${b})`).join(', ')}.</p>
      <ul>
        <li>${de("Ich glaube, dass sie morgen kommt.")} (Creo que ella viene mañana.)</li>
        <li>${de("Weißt du, ob der Laden heute offen ist?")} (¿Sabes si la tienda está abierta hoy?)</li>
        <li>Con dos verbos, el conjugado va el último de todos: ${de("…, weil ich heute arbeiten muss.")}</li>
        <li>Una cláusula subordinada al principio cuenta como una sola posición, así que el verbo principal viene después: ${de("Weil ich müde bin, bleibe ich zu Hause.")}</li>
      </ul>
      <p>En el habla cotidiana oirás ${de('weil')} con el verbo en segundo lugar (${de("weil ich bin müde")}); en el examen, escríbelo con el verbo al final.</p>
    `,
    cam: { target: [ST.clause, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'clause', look: {}, scene: 'clause',
    fig: "Después de weil, el verbo se desliza al final",
  },
  {
    kicker: '5.5 · modal verbs', title: "Poder, deber, tener permiso", sub: "el modal en segundo lugar, el infinitivo al final",
    body: `
      <p class="lede">Los verbos modales expresan permiso, obligación y capacidad, el lenguaje de las reglas y los planes. Vienen con un marco: el modal en segunda posición, el infinitivo al final.</p>
      <p>El tablero conjuga tres de ellos, una persona a la vez. Las formas del singular cambian su vocal y no tienen terminación en ${de('ich')} y ${de("er, sie, es")}:</p>
      <table class="data"><tr><th></th>${M.MODALS.map(m => `<th lang="de">${m.v}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="de">${p}</td>${M.MODALS.map(m => `<td lang="de">${m.f[r]}</td>`).join('')}</tr>`).join('')}</table>
      <p>Los demás: ${[...M.MODALS, ...M.MORE_MODALS].map(m => `${de(m.v)} (${m.en})`).join(', ')}.</p>
      <p>Debajo del tablero hay una regla de los domingos alemanes: ${de(M.RULE.words.join(' ') + '.')} (${M.RULE.en}) Una norma federal de ruido prohíbe las cortadoras de césped en zonas residenciales todo el día los domingos y festivos, y en días laborables de 20:00 a 7:00. El modal (rojo) va en segundo lugar; el infinitivo (azul) espera al final.</p>
      <p>Dos trampas: ${de("müssen nicht")} significa <i>no tener que</i> (${de("Am Sonntag muss man nicht arbeiten")}), mientras que <i>no deber</i> es ${de("nicht dürfen")}. Y ${de('möchten')} (quisiera) es la forma cortés de querer: ${de("Ich möchte einen Termin machen.")}</p>
    `,
    cam: { target: [ST.modal, 0, 1.2], az: 0, el: 56, dist: 34 }, lit: 'rule', look: {}, scene: 'modal',
    fig: "Los modales, persona por persona",
  },
  {
    kicker: '5.6 · two-way prepositions', title: "Adónde, o dónde", sub: "la misma preposición, dos casos",
    body: `
      <p class="lede">Nueve preposiciones llevan uno u otro caso: ${M.WECHSEL.map(de).join(', ')}. La pregunta decide. ${de('Wohin?')} (adónde: movimiento hacia un lugar) lleva acusativo; ${de('Wo?')} (dónde: una ubicación) lleva dativo.</p>
      <p>En la figura el libro vuela hacia la bolsa, y la ficha del artículo (roja) dice ${de('die')}: acusativo. Cuando queda allí, la ficha se vuelve azul y dice ${de('der')}: dativo.</p>
      ${rows(M.PUT, p => `<tr><td lang="de">${p.q}</td><td lang="de">${p.words.map((w, i) => i === M.ART ? red(w) : w).join(' ')}</td><td>${p.kase}</td><td>${p.en}</td></tr>`)}
      <p>Los verbos vienen en pares, uno para poner (acusativo) y otro para estar allí (dativo):</p>
      ${rows(M.PAIRS, ([a, b, e]) => `<tr><td lang="de">${a}</td><td lang="de">${b}</td><td>${e}</td></tr>`)}
      <p>Las contracciones esconden el caso: ${de("in dem")} → ${de('im')} (dativo), ${de("in das")} → ${de('ins')} (acusativo), ${de("an dem")} → ${de('am')}. Así ${de("Ich gehe ins Kino")} pero ${de("Ich bin im Kino")}.</p>
    `,
    cam: { target: [ST.wechsel, 1.2, 1.8], az: -6, el: 34, dist: 44 }, lit: 'book', look: {}, scene: 'wechsel',
    fig: "Dentro de la bolsa, y luego en ella",
  },
  {
    kicker: '5.7 · the future', title: "Planes", sub: "el presente con una palabra de tiempo, o werden",
    body: `
      <p class="lede">El alemán habla del futuro sobre todo en presente: la palabra de tiempo hace el trabajo. ${de("Werden")} + infinitivo sirve para predicciones, intenciones y el futuro más lejano.</p>
      <p>La figura sitúa tres planes en la tira de tiempo; los dos primeros (azul) están en presente, el tercero (rojo) usa ${de('werden')}:</p>
      ${rows(M.PLANS, q => `<tr><td lang="de">${q.de}</td><td>${q.en}</td></tr>`)}
      <p>${de("Werden")} es irregular: ${M.PERSONS.map((p, i) => de(`${p.split(',')[0]} ${M.WERDEN[i]}`)).join(', ')}. Ocupa el segundo lugar y manda el infinitivo al final, como un modal: ${de("Ich werde nächstes Jahr in Wien studieren.")}</p>
      <p>Palabras de tiempo que conviene tener a mano: ${['morgen', 'übermorgen', "nächste Woche", "nächstes Jahr", "nach dem Abitur", "in zehn Jahren", 'bald'].map(de).join(', ')}. Con una de ellas al frente, el verbo viene después: ${de("Nächstes Jahr mache ich …")}</p>
      <p>En las preguntas y respuestas del proyecto, una pregunta sobre el futuro (${de("Glaubst du, dass … in zwanzig Jahren …?")}) es una invitación a mostrar esto: ${de("Ich glaube, dass Vereine wichtig bleiben werden, weil …")}</p>
    `,
    cam: { target: [ST.future + 2.5, 1.8, 0], az: -6, el: 24, dist: 50 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "Planes en la línea",
  },
  {
    kicker: '5.8 · register in writing', title: "Querida Anna, Estimados señores", sub: "el comienzo y el cierre fijan la distancia",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience. In writing, the first and last lines show it.</p>
      <p>The figure stands writer and reader nearer or farther apart for each letter:</p>
      <table class="data"><tr><th>to</th><th>opening</th><th>closing</th><th>you</th></tr>${M.SITUATIONS.map(t => `<tr><td>${t.who}</td><td lang="de">${t.open}</td><td lang="de">${t.close}</td><td lang="de">${t.you}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Sehr geehrte Frau Krüger")}, ${de("Sehr geehrter Herr Krüger")}: the adjective agrees with the person.</li>
        <li>After the comma, the letter goes on with a small letter: ${de("Sehr geehrte Damen und Herren, ich interessiere mich für …")}</li>
        <li>${de("Sie")}, ${de("Ihnen")} and ${de("Ihr")} are capitalized; ${de('du')} and ${de('dich')} may be, in a letter, but need not be.</li>
        <li>No comma after the closing: ${de("Mit freundlichen Grüßen")}, then your name on the next line.</li>
      </ul>
      <p>Keep the register you started with. A formal email that slips into ${de('du')} halfway through, or signs off ${de("Tschüss")}, loses the point the register earned.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "Más cerca, luego más lejos",
  },
  {
    kicker: '5.9 · self-correction', title: "Corregir un desliz en voz alta", sub: "notarlo, decirlo, decirlo bien, seguir",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction. In a recorded answer, a repaired slip shows control.</p>
      <p>In the figure the slip (red) stays, because it was said, and the repair (blue) follows: ${de(M.FIX.words.join(' '))}. The speaker began with ${de('habe')}, heard it, and switched to ${de('bin')}, because ${de('fahren')}, a verb of motion, forms its perfect with ${de('sein')}.</p>
      <p>Phrases for the repair: ${["Entschuldigung, …", "ich meine …", "besser gesagt …", "nein, …"].map(de).join(', ')}. And to hold the floor while you think, German fillers rather than English ones: ${M.FILLERS.map(de).join(', ')}.</p>
      <ul>
        <li>Repair only what changes the meaning or what you are sure of. Stopping to fix every ending kills fluency, which is its own rubric row.</li>
        <li>Never go back to the start of the sentence: repair the word and carry on.</li>
        <li>Silence and ${de('ähm')} cost more than a slip does.</li>
      </ul>
      ${one("Letztes Jahr habe ich, äh, bin ich mit meiner Familie nach Wien gefahren, und wir haben dort Freunde besucht.", "Escucha: un desliz y su reparación")}`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "Un desliz y su corrección",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "Citar fuentes al hablar", sub: "nombra la fuente, luego úsala",
    body: `
      <p class="lede">En la presentación del proyecto y en las preguntas y respuestas, la investigación que nombras es investigación que el calificador puede acreditar. Una cita dicha en voz alta cuesta una sola frase.</p>
      <p>En la figura cada fuente se levanta y un hilo la une contigo:</p>
      ${rows(M.CITES, ([g, e]) => `<tr><td lang="de">${g}</td><td>${e}</td></tr>`)}
      <p>Cuida el orden de palabras que fijan las frases. ${de("Laut")} lleva dativo y abre la oración, así que el verbo sigue: ${de("Laut Quelle 1 sind fast 30 Prozent …")}. Después de ${de('dass')}, el verbo va al final: ${de("Die Grafik zeigt, dass immer mehr Jugendliche mit dem Rad fahren.")}</p>
      <p>Sé específico: ${de("ein Artikel aus der „Kleinen Zeitung“")} o ${de("ein Interview mit einer Lehrerin aus Graz")} le dice más al oyente que ${de("eine Quelle")}. Luego di qué muestra y por qué importa para tu punto.</p>
    `,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "Una fuente, nombrada tal como se usa",
  },
  {
    kicker: '5.11 · cultural comparison', title: "Hacer una comparación cultural", sub: "producto con producto, práctica con práctica, y luego el porqué",
    body: `
      <p class="lede">Las preguntas y respuestas del proyecto premian una comparación cultural en al menos una respuesta. Una buena compara lo comparable y luego llega a la perspectiva de fondo.</p>
      <p>La figura une ${M.COMPARE.left} con ${M.COMPARE.right}, fila por fila:</p>
      <table class="data"><tr><th></th><th>${M.COMPARE.left}</th><th>${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.kind}</td><td>${r.a}</td><td>${r.b}</td></tr>`).join('')}</table>
      <p>En alemán, la comparación necesita sus conectores: ${["im Gegensatz zu", 'während', 'dagegen', "genauso wie", "ähnlich wie"].map(de).join(', ')}. ${de("Während")} es subordinante, así que su verbo va al final: ${de("In Deutschland sind die Läden am Sonntag zu, während bei uns fast alles offen ist.")}</p>
      <p>Suiza está cerca de Alemania en esto. Una estudiante de Zúrich (voz suiza):</p>
      ${say(M.ZURICH, "Escucha: un domingo en Zúrich", 'interview', M.ZURICH_LANG)}
      <p>Sé justo: ${de("in meiner Gemeinde")} o ${de("in meiner Familie")}, no “en Estados Unidos”. Una comparación que termina en una perspectiva (${de("Das zeigt, dass …")}) gana el punto de comprensión cultural.</p>
    `,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "Dos domingos, unidos fila por fila",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "El Proyecto de preguntas y respuestas, a fondo", sub: "cuatro preguntas, 40 segundos cada una",
    body: `
      <p class="lede">Después de tu presentación del proyecto, un interlocutor grabado te hace cuatro preguntas que no has visto. Cada una suena dos veces; respondes durante ${M.QA.seconds} segundos. Vale ${M.QA.points} puntos y el 15% del examen.</p>
      ${say(M.QA.intro, "Escucha: la introducción", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `Pregunta ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>Una forma que llena 40 segundos: ${M.QA.shape.join(' → ')}. Responde en la primera oración, da una razón (${de("weil …")}, verbo al final), un ejemplo de tu investigación (${de("Laut …")}) y conéctalo con una perspectiva o con tu propia comunidad.</p>
      <table class="data"><tr><th>fila de la rúbrica</th><th>puntos</th><th>qué las gana</th></tr>${M.QA.rubric.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>La pregunta 3 pide una comparación de forma directa; la pregunta 4 pregunta por el futuro, que pide ${de('werden')} o una cláusula con ${de('dass')}. Adapta tu registro al del interlocutor: estas preguntas dicen ${de('du')}, así que responde como lo harías a un profesor que conoces, con cortesía pero sin ${de("Sie")}.</p>
    `,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "Una pregunta, luego 40 segundos",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  werktag: { text: "Un día de trabajo en un pueblo bávaro: las tiendas pueden abrir de 6:00 a 20:00; Feierabend, luego Abendbrot. Los horarios varían según la familia.", facts: () => M.DAYS.work.events.map(([n, h]) => [n, M.clock(h)]) },
  sonntag: { text: `Un domingo: las tiendas cierran por ley. Bajo la antigua norma federal, que sigue siendo modelo para muchos estados, una panadería podía abrir hasta ${M.BAKERY_SUNDAY} horas.`, facts: () => M.DAYS.sun.events.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Un cuento escrito para Atlas. Nunca dice que Mia y su padre hicieron las paces: lo muestra.", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "la inferencia y sus pistas" : p.clue > 0.5 && p.back < 0.5 ? "la línea que la implica" : "aún nada"]]; } },
  chart: { text: `${M.BIKE.title}: ${M.BIKE.place}.`, facts: () => M.BIKE.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "La conclusión que apoya el gráfico: la proporción sube cada vez. El reportaje aporta una causa.", facts: () => [['from', `${M.BIKE.rows[0][1]}%`], ['to', `${M.BIKE.rows.at(-1)[1]}%`]] },
  radio: { text: "El reportaje de audio: un reportero y una estudiante de Graz, Austria (escrito para Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "El registro de una nueva dirección, en cinco mandatos formales. El rojo deja su razón para que la infieras.", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["pasos fuera", `${n} of ${M.STEPS.length}`], ['inferred', "los bancos y los empleadores la piden"]]; } },
  clause: { text: "Dos cláusulas. Después de denn el verbo se queda en segundo lugar; después de weil va al final de su cláusula.", facts: s => { const j = M.JOIN[M.turn(s, 'clause', M.JOIN.length).k]; return [[j.w, j.kind]]; } },
  modals: { text: "Können, müssen, dürfen en presente. Sin terminación en ich y er, sie, es; una vocal nueva en el singular.", facts: s => { const k = M.turn(s, 'modal', 6).k; return [[M.PERSONS[k], M.MODALS.map(m => m.f[k]).join(' · ')]]; } },
  rule: { text: "Una regla del domingo: el modal en segundo lugar, el infinitivo al final.", facts: () => [['modal', M.RULE.words[M.RULE.modal]], ['infinitive', M.RULE.words[M.RULE.inf]]] },
  bag: { text: "El lugar. ¿Wohin? in die Tasche (acusativo). ¿Wo? in der Tasche (dativo).", facts: () => [['prepositions', M.WECHSEL.join(', ')]] },
  book: { text: "El libro: al moverse hacia la bolsa, lleva acusativo; al estar dentro de ella, dativo.", facts: s => { const p = M.wechselU(M.U(s, 'wechsel')), q = M.PUT[p.rest > 0.5 ? 1 : 0]; return [[q.q, q.kase]]; } },
  psentence: { text: "La oración: solo cambia el caso del artículo.", facts: s => { const p = M.wechselU(M.U(s, 'wechsel')); return [['now', M.PUT[p.rest > 0.5 ? 1 : 0].words.join(' ')]]; } },
  strip: { text: "El tiempo, desde un poco antes del ahora hasta más tarde.", facts: () => [['present', "planes con una palabra de tiempo"], ['werden', "predicciones, intenciones, el futuro lejano"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: q.kind === 'werden' ? "Un plan con werden + infinitivo." : "Un plan en presente: la palabra de tiempo lo hace futuro.", facts: () => [[q.de, q.en]] }])),
  pair: { text: "Tú y tu lector. La distancia es el registro: cerca con du, más lejos con Sie.", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, `${t.open} … ${t.close}`]]; } },
  utterance: { text: "Una oración hablada: el desliz se queda (se dijo) y la reparación lo sigue.", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "Tus fuentes: un artículo, una entrevista, un gráfico.", facts: () => [['sources', '3']] },
  speaker: { text: "Tú, presentando: cada idea llega con el nombre de su fuente.", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "Una cita dicha en voz alta.", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `Una comparación cultural: ${M.COMPARE.left} frente a ${M.COMPARE.right}, unidas fila por fila.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "El interlocutor (grabado) y tú.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "Las cuatro preguntas, cada una oída dos veces, nunca vistas de antemano.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "Cuarenta segundos para cada respuesta: unas cuatro oraciones.", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
