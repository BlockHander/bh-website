// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (the report, the article, the essay and its sources) is written for
// Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js). Every
// number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted. The figures for Italian
// emigration (about 14 million departures between 1876 and 1915, the peak years of the great emigration) are ISTAT's
// historical series as the Fondazione Migrantes summarises them.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="it">quartiere</th><th lang="it">prima (min)</th><th lang="it">dopo (min)</th><th lang="it">stazione</th></tr>${M.COMMUTE.map(r => `<tr><td lang="it">${r.quarter}</td><td>${r.before}</td><td>${r.after}</td><td lang="it">${r.cable ? 'sì' : 'no'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="it">Valdora</th><th lang="it">prima della chiusura</th><th lang="it">due anni dopo</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="it">${k}</td><td>${a.toLocaleString('it-IT')}</td><td>${b.toLocaleString('it-IT')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Contextos globales", sub: "el mundo natural, el cambio y el ensayo argumentativo",
    body: `
      <p class="lede">La última unidad pregunta cómo llegan las grandes cuestiones del mundo (clima, transporte, historia, políticas) a las comunidades de habla italiana, y qué hace la gente al respecto.</p>
      <p>Sus preguntas esenciales: ${it("In che modo i fenomeni globali incidono sulle comunità italofone?")} y ${it("Qual è il ruolo degli individui nella comprensione e nella risposta ai fenomeni globali?")} (¿Cómo afectan los fenómenos globales a las comunidades de habla italiana, y qué papel desempeñan los individuos para comprenderlos y responder a ellos?)</p>
      <p>La figura marca seis lugares, cada uno iluminado con el país que lo tiene. Tres son del mundo natural de Italia, uno se comparte con Suiza y dos están al otro lado del océano, porque la historia de Italia también es una historia de partidas: en la gran emigración, de la década de 1870 a la Primera Guerra Mundial, unos catorce millones de italianos se marcharon, muchos a Argentina, Brasil y Estados Unidos.</p>
      <ul>${M.PLACES.map(p => `<li>${it(p.it)}: ${p.what}.</li>`).join('')}</ul>
      <p>Los contextos recomendados de la unidad son la comunicación global, el mundo natural, la historia, las políticas y la planificación, y el transporte. También es la unidad culminante del curso: practica todos los objetivos de aprendizaje interpretativos y todas las destrezas que puntúa el <b>Ensayo argumentativo</b>. La segunda mitad de este capítulo construye un ensayo desde sus fuentes hasta su borrador final.</p>`,
    cam: { target: [ST.map + 2.2, 0, 0.6], az: 0, el: 64, dist: 104 }, lit: 'p0', look: {}, scene: 'map',
    fig: "Seis lugares, en casa y en el extranjero",
  },
  {
    kicker: '6.1 · audio report', title: "Un reportaje de audio, oído dos veces", sub: "primero la idea general, luego los detalles y la actitud",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas on Venice and the ${it("acqua alta")}, the high tides that flood the city (the speaker is hypothetical; the MOSE flood barriers are real and were first raised in 2020):</p>
      ${say(M.REPORT, "Escucha el informe", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>La ${p.name}</b> (${p.name === 'first play' ? 'blue' : 'red'} en la figura): ${p.listen}. Notas como ${p.notes.map(it).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${it("Non possiamo fermare il mare. Possiamo però imparare a convivere con lui.")} The tone is neither alarm nor denial but calm realism.</p>
      <p>Note-taking that works in Italian: abbreviate (${it('cmq')} for ${it('comunque')}, ${it('x')} for ${it('per')}, ${it('xché')} for ${it('perché')}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "Dos audiciones, dos tipos de notas",
  },
  {
    kicker: '6.2 · article and chart', title: "Artículo y gráfica", sub: "un teleférico, en palabras y en números",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Hillside cities climb by cable: Genoa’s funiculars and lifts are part of its public transport. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four quarters to the centre:</p>
      ${commute}
      <p>The figure draws each quarter’s time before (paper) and after (blue), and the cabin climbing behind. One bar barely moves: ${M.COMMUTE.find(r => !r.cable).quarter} (red), the quarter without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.cable, 2.8, -1], az: -10, el: 18, dist: 56 }, lit: 'left', look: {}, scene: 'cable',
    fig: "El barrio que el teleférico no alcanzó",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "Conectar dos fuentes", sub: "una afirmación en el artículo, un número en el gráfico",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${it("Secondo l’articolo e il grafico, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="it">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${it("I quartieri con la stazione ci mettono circa la metà del tempo, ma La Valletta è quasi rimasta com’era: per questo i suoi abitanti si lamentano.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${it("la funivia ha ridotto l’inquinamento")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "Cada afirmación unida a su número",
  },
  {
    kicker: '6.4 · words in context', title: "Una palabra que no conoces", sub: "dejar que la oración la defina",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${it(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${it("mesi di")} says it lasts a long time, and ${it("razionare l’acqua")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${it("perciò, quindi, così")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${it("ma, bensì, invece")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${it('s-')} or ${it('dis-')} (undo: ${it("scaricare, disfare")}), ${it('-aio')} (a trade: ${it("il fornaio")}), ${it('-tà')} (an abstract noun: ${it("città, libertà")}), ${it("a-, in-")} + adjective + ${it('-ire')} (to become: ${it("peggiorare, invecchiare")}).</li>
        <li><b>Cognates, with care</b>: ${it('l’inquinamento')} is pollution, but ${it('attuale')} means current and ${it("la fabbrica")} is a factory.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "Las pistas alrededor de la palabra",
  },
  {
    kicker: '6.5 · real conditions', title: "Si ocurre: se + presente", sub: "condiciones que pueden cumplirse",
    body: `
      <p class="lede">Los argumentos se apoyan en condiciones: si se hace esto, ocurrirá aquello. El italiano marca lo probable que es la condición por el tiempo que sigue a ${it('se')} (${it("il periodo ipotetico")}).</p>
      <p>Una condición <b>real</b>, que puede ocurrir, lleva el presente (o el futuro) tras ${it('se')}, y el futuro, un mandato o el presente en el resultado: ${it(M.REAL.words.join(' '))} (${M.REAL.en}) En la figura la condición (azul) sube, y el resultado (rojo) la sigue.</p>
      <ul>
        <li>${it("Se il governo investe nei treni, le emissioni diminuiranno.")} (futuro)</li>
        <li>${it("Se vedi della plastica sulla spiaggia, raccoglila.")} (mandato)</li>
        <li>${it("Se piove, il fiume cresce.")} (presente: lo que siempre ocurre)</li>
      </ul>
      <p>El italiano también puede poner el futuro en ambos lados: ${it("Se pioverà, annulleremo la gita.")} Lo que nunca hace es poner el condicional tras ${it('se')}: ${it("se pioverebbe")} es un error clásico. En un ensayo, las condiciones reales hacen predicciones que puedes defender: ${it("Se le città chiudono il centro, l’aria migliorerà.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "La condición, luego su resultado",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "Si fuera así: se + subjuntivo imperfecto", sub: "imaginar, proponer, lamentar",
    body: `
      <p class="lede">Una condición <b>hipotética</b>, que no es verdadera ahora o es improbable, lleva el subjuntivo imperfecto (${it("congiuntivo imperfetto")}) tras ${it('se')} y el condicional en el resultado.</p>
      <p>La palanca de la figura pasa una oración de real a hipotética; primero cambia la condición y luego el resultado:</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="it">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>Los hechos no cambiaron; cambió la visión que el hablante tiene de ellos. La primera oración trata más autobuses como una posibilidad real; la segunda, como algo que la ciudad no tiene.</p>
      <p>Una condición sobre el pasado que no ocurrió lleva el subjuntivo pluscuamperfecto, y un condicional (presente o pasado) en el resultado: ${it(M.PAST.it)} (${M.PAST.en})</p>
      <p>En el ensayo, la hipótesis es la manera natural de proponer: ${it("Se le città potenziassero i mezzi pubblici, nessuno avrebbe bisogno dell’auto.")} Es también una estructura que nota la fila de control del lenguaje.</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "Una palanca: real o hipotética",
  },
  {
    kicker: '6.7 · the imperfect subjunctive', title: "El subjuntivo imperfecto", sub: "una regla para casi todos los verbos",
    body: `
      <p class="lede">El subjuntivo imperfecto se construye sobre el imperfetto, así que tiene muy pocos verbos irregulares propios.</p>
      <p>Toma la raíz del ${it('imperfetto')} (${it("parla-vo, ave-vo, dormi-vo")}) y añade ${it("-ssi, -ssi, -sse, -ssimo, -ste, -ssero")}. El tablero ilumina una persona a la vez:</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="it">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="it">${p}</td>${M.VERBS.map(v => `<td lang="it">${M.imperf(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>Los verbos con una raíz larga en el imperfetto la conservan: ${it("fare → facevo → facessi")}, ${it("dire → dicevo → dicessi")}, ${it("bere → bevevo → bevessi")}. Los verdaderos irregulares son pocos: ${it("essere → fossi")}, ${it("dare → dessi")}, ${it("stare → stessi")}.</p>
      <p>Dónde aparece además de tras ${it('se')}:</p>
      <ul>${M.TRIGGERS.map(([w, e]) => `<li>${w}: ${it(e)}</li>`).join('')}</ul>`,
    cam: { target: [ST.imperf, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'conj', look: {}, scene: 'imperf',
    fig: "Tres verbos, una persona a la vez",
  },
  {
    kicker: '6.8 · cohesive devices', title: "Conectores", sub: "la palabra entre dos ideas",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="it">${c.a} <b>${c.c}</b> ${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Tuttavia")} and ${it('però')} turn against what came before; ${it('invece')} sets two things side by side.</li>
        <li>${it("Sebbene")}, ${it('benché')} and ${it('nonostante')} take the subjunctive (${it("sebbene costi di più")}); ${it("anche se")} takes the indicative (${it("anche se costa di più")}).</li>
        <li>For sequence: ${it("in primo luogo, in secondo luogo, infine")}; to conclude: ${it("in conclusione, insomma")}; to give an example: ${it("per esempio, cioè")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${it('inoltre')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "Mismas cláusulas, otra relación",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "La consigna y tres fuentes", sub: "un audio, un artículo, un gráfico",
    body: `
      <p class="lede">El Ensayo argumentativo (15% del examen, 10 puntos, 55 minutos) plantea una pregunta y tres fuentes que adoptan puntos de vista distintos, una de ellas de audio que se oye dos veces. Tomas una postura y la defiendes con las tres.</p>
      <p>Un enunciado de práctica completo, con la redacción estable del examen (CED, p. 100), escrito para Atlas (la ciudad y sus cifras son hipotéticas). Cerrar un centro histórico es una cuestión italiana: la mayoría de las ciudades italianas tienen una ${it('ZTL')}, una ${it("zona a traffico limitato")}, donde los coches particulares necesitan permiso.</p>
      <p lang="it">${M.STABLE} <b>${M.PROMPT}</b></p>
      <p><b>Fonte 1</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Escucha la Fonte 1", 'report', M.LANG, 2)}
      <p><b>Fonte 2</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="it">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Fonte 3</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>Lee las tres antes de elegir un bando, y anota para qué sirve cada una: el audio da voces (un comerciante, médicos, residentes mayores), el artículo una objeción, el gráfico los números que ponen a prueba a ambos.</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "Tres fuentes, repartidas",
  },
  {
    kicker: '6.10 · claims and evidence', title: "Unir afirmaciones con fuentes", sub: "cada fuente usada, cada afirmación sustentada",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="it">${c.it}</td><td lang="it">${c.srcs.map(x => `Fonte ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in Italian: ${it("secondo la Fonte 3, …")}; ${it("come afferma l’autore dell’articolo, …")}; ${it("il servizio (Fonte 1) mostra che…")}; a short quotation in ${it('« »')} or a paraphrase. The prompt allows citing by number, title or author.</p>
      <p>Then turn the claims into a position: ${it(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "Cada afirmación unida a su evidencia",
  },
  {
    kicker: '6.11 · organizing the essay', title: "El ensayo, párrafo por párrafo", sub: "un borrador final de ejemplo",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="it">${p.it}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${it("a patto che…")}, followed by the subjunctive), which the scoring allows; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${it("è vero… tuttavia…")}); the conclusion ends on a hypothetical (${it("Se le città potenziassero…, nessuno dovrebbe…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "Cinco párrafos, dispuestos",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "Cómo se califica el ensayo", sub: `${M.TOTAL} puntos en cinco filas`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Two scoring notes change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it responds directly to the prompt.</li>
        <li>A response in English earns no position point and nothing for language.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written Italian, counts: final accents (${it("città, perché, più")}), ${it('è')} against ${it('e')}, apostrophes (${it("un’amica, po’, qual è")}), small letters for days, months, languages and nationalities (${it("il lunedì, a maggio, l’italiano, gli argentini")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "Cinco filas, diez puntos",
  },
  {
    kicker: "Examen · el Ensayo argumentativo", title: "Los 55 minutos", sub: "cuenta regresiva, dos audiciones, plan, escritura, revisión",
    body: `
      <p class="lede">En el examen el ensayo dura ${M.MINUTES} minutos. Antes de que suene el audio aparece una cuenta regresiva de ${M.COUNTDOWN} minutos: lee el enunciado y las dos fuentes escritas mientras esperas.</p>
      <p>La figura recorre un reloj a lo largo de un plan sugerido (el reparto es de Atlas; solo la cuenta regresiva es del College Board):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} min</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>Durante la cuenta regresiva, subraya en cada fuente escrita un dato que podrías usar y otro al que tendrías que responder.</li>
        <li>Usa las dos escuchas como lo hizo la página del reportaje: primero la idea general, luego los detalles y las actitudes de los hablantes.</li>
        <li>Planea en papel antes de escribir: la postura en una oración, tres afirmaciones, una fuente para cada una, una concesión.</li>
        <li>Escribe en italiano desde el principio; traducir del inglés cuesta tiempo y se nota en la fila de control del lenguaje.</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "El reloj a lo largo del plan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Europa y América en relieve de papel: Italia y los países donde se establecieron los emigrantes italianos.", facts: () => [["lugares marcados", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.it} (${p.en}): ${p.what}.`, facts: () => [['country', p.has.join(' and ')]] }])),
  plays: { text: "La grabación a lo largo de una tira de tiempo, reproducida dos veces: la primera (azul) para la idea general, la segunda (rojo) para los detalles y la actitud.", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "segunda reproducción" : 'first play']]; } },
  radio: { text: "El reportaje de audio: Venecia, las mareas altas y las barreras del MOSE (escrito para Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "Minutos desde cada barrio hasta el centro, antes (papel) y después (azul) del teleférico (hipotético).", facts: () => M.COMMUTE.map(r => [r.quarter, `${r.before} → ${r.after}`]) },
  left: { text: "El barrio sin estación: casi ningún cambio. La queja del artículo, en un número.", facts: () => { const r = M.COMMUTE.find(x => !x.cable); return [[r.quarter, `${r.before} → ${r.after} min`]]; } },
  cable: { text: "El teleférico: cuatro estaciones que unen los barrios de la ladera con el metro.", facts: () => [['stations', '4']] },
  ties: { text: "Cada afirmación del artículo unida a la fila del gráfico que la respalda.", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "Una palabra desconocida (rojo) y sus pistas (azul): cuánto dura y qué causa.", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "Una condición real: se + presente, luego el futuro. Puede ocurrir.", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "La misma oración, real o hipotética: se + subjuntivo imperfecto, luego el condicional.", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "La elección del hablante: tratar la condición como posible o como no cumplida.", facts: () => [['real', "se + presente"], ['hypothetical', "se + congiuntivo imperfetto"]] },
  conj: { text: "El subjuntivo imperfecto: la raíz del imperfetto más -ssi, -ssi, -sse, -ssimo, -ste, -ssero.", facts: s => { const k = M.turn(s, 'imperf', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.imperf(v, k)).join(' · ')]]; } },
  connector: { text: "Un conector entre dos cláusulas: cámbialo y cambia la relación.", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "La pregunta del ensayo: toma una postura.", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "Las tres fuentes: un reportaje de audio (oído dos veces), un artículo de opinión, un gráfico.", facts: () => M.SOURCES.map(s => [s.it, s.name]) },
  claimties: { text: "Tres afirmaciones, cada una unida a las fuentes que la respaldan. Cada fuente usada al menos una vez.", facts: () => M.CLAIMS.map(c => [c.it, c.srcs.join(' + ')]) },
  paras: { text: "Los cinco párrafos del ensayo, en orden.", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `Las cinco filas de las pautas de calificación, ${M.TOTAL} puntos en total.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `Los ${M.MINUTES} minutos: la cuenta regresiva de ${M.COUNTDOWN} minutos y luego un plan sugerido.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "Dónde está el reloj.", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
