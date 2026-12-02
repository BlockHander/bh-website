// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST, mapX, mapZ } from './world.js';
import { listen } from '/es/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const shares = `<table class="data"><tr><th lang="de">Stadtteil</th><th lang="de">vorher</th><th lang="de">nachher</th><th lang="de">Radschnellweg</th></tr>${M.SHARE.map(r => `<tr><td lang="de">${r.area}</td><td>${r.before}%</td><td>${r.after}%</td><td lang="de">${r.route ? 'ja' : 'nein'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="de">Testabschnitt Wendburg</th><th lang="de">vor dem Tempolimit</th><th lang="de">zwei Jahre danach</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="de">${k}</td><td>${a}</td><td>${b}</td></tr>`).join('')}</table>`;
const R = M.REAL, H = M.HYPO;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Contextos globales", sub: "un río, seis países y el ensayo argumentativo",
    body: `
      <p class="lede">La última unidad pregunta cómo llegan las grandes cuestiones del mundo (clima, transporte, historia, políticas) a las comunidades de habla alemana, y qué hace la gente al respecto.</p>
      <p>Sus preguntas esenciales, tal como las da el CED: ${de("Wie wirken sich globale Phänomene auf deutschsprachige Regionen aus?")} y ${de("Welche Rolle können individuelle Personen beim Verstehen von und im Umgang mit globalen Phänomenen spielen?")} (¿Cómo afectan los fenómenos globales a las regiones de habla alemana, y qué papel pueden desempeñar las personas para comprenderlos y responder a ellos?)</p>
      <p>La figura sigue algo que cruza fronteras: ${de("der Rhein")}, el Rin, a través de ${M.COUNTRIES} países.</p>
      <ul>${M.STOPS.map(s => `<li>${de(s.de)}: ${s.what}.</li>`).join('')}</ul>
      <p>El río es en sí mismo un contexto global: agua de glaciares alpinos, barcos que llevan mercancías entre Suiza y el mar, fronteras trazadas a lo largo de él. Los contextos recomendados de la unidad son la Comunicación Global, el Mundo Natural, la Historia, las Políticas y la Planificación, y el Transporte.</p>
      <p>Es también la culminación del curso: practica todos los objetivos de aprendizaje interpretativos y todas las destrezas que califica el <b>Ensayo Argumentativo</b>. La segunda mitad de este capítulo construye un ensayo desde sus fuentes hasta el borrador final.</p>
    `,
    cam: { target: [mapX(7), 0, mapZ(49.4)], az: 0, el: 62, dist: 100 }, lit: 'rhine', look: {}, scene: 'map',
    fig: "El Rin, de los Alpes al mar",
  },
  {
    kicker: '6.1 · audio report', title: "Un reportaje de audio, oído dos veces", sub: "primero la idea general, luego los detalles y la actitud",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Swiss voices (the village is hypothetical; the shrinking of Swiss glaciers is real and measured every year):</p>
      ${say(M.REPORT, "Escucha el informe", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>La ${p.name}</b> (${p.name === 'first play' ? 'blue' : 'red'} en la figura): ${p.listen}. Notas como ${p.notes.map(de).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${de("Das Eis können wir nicht auf den Berg zurückbringen. Aber wir können entscheiden, wie wir ohne es leben.")} The tone is not despair but resolve: the loss accepted, the response chosen.</p>
      <p>Two things to expect from Swiss speakers: the written standard has no ${de('ß')} (${de("Grossvater")}, not ${de("Großvater")}), and Swiss Standard German has its own words (${de("das Velo")} for the bicycle). The grandfather’s words come as reported speech, ${de("der Gletscher sei unser Wasserspeicher")}: the Konjunktiv I (${de('sei')}) marks what someone else said.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "Dos audiciones, dos tipos de notas",
  },
  {
    kicker: '6.2 · article and chart', title: "Artículo y gráfica", sub: "una ciclovía rápida, en palabras y en números",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Cycle highways (${de("Radschnellwege")}) are a real policy in German cities: wide, nearly signal-free routes for commuters. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives the share of trips made by bike in four districts:</p>
      ${shares}
      <p>The figure draws each district’s share before (paper) and after (blue), and a commuter on the route behind. One bar barely moves: the Südstadt (red), the district the route does not reach. The chart shows a gap the article only reports as a complaint in its last line.</p>
      <p>Read the numbers in German: ${de("Prozent")}, ${de("der Anteil")} (the share), ${de("subió de 9 a 21 por ciento")} (rose from 9 to 21 percent), ${de("hat sich mehr als verdoppelt")} (more than doubled).</p>`,
    cam: { target: [ST.bike, 2.2, -1], az: -10, el: 22, dist: 50 }, lit: 'left', look: {}, scene: 'bike',
    fig: "El distrito al que no llegó la ruta",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "Conectar dos fuentes", sub: "una afirmación en el artículo, un número en el gráfico",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${de("Laut dem Artikel und der Grafik …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="de">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone: ${de("In den Stadtteilen mit Radschnellweg fahren mehr als doppelt so viele Menschen Rad, aber in der Südstadt hat sich fast nichts verändert: Deshalb sind die Leute dort unzufrieden.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${de("Der Radschnellweg hat die Luft verbessert")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "Cada afirmación unida a su número",
  },
  {
    kicker: '6.4 · words in context', title: "Una palabra que no conoces", sub: "dejar que la oración y las partes de la palabra la definan",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${de(M.CONTEXT.words.join(' '))} The figure lights the clues (blue) around the unknown word (red): ${de("nach Wochen der")} says it lasts a long time, and ${de("das Wasser rationieren")} says what it causes. A long spell that forces water rationing: a <b>${M.CONTEXT.en}</b>.</p>
      <p>German gives you a second clue inside the word: ${de('trocken')} (dry) + ${de('-heit')} (a noun ending) is dryness. Long words are often compounds of short ones you know; read them from the end, because the last part names the thing (${de("die Wasserknappheit")}: water + scarcity, a scarcity of water).</p>
      <ul>
        <li><b>Noun endings</b>: ${de("-heit, -keit, -ung, -schaft")} make nouns (${de("die Sicherheit")}, safety; ${de("die Erwärmung")}, warming).</li>
        <li><b>Prefixes</b>: ${de('un-')} (not: ${de('unsicher')}), ${de('ver-')} often a change or a loss (${de('verschwinden')}, to disappear), ${de('-los')} without (${de('arbeitslos')}).</li>
        <li><b>Cause and contrast</b>: ${de("deshalb, darum")} link the word to its effect; ${de("aber, sondern, dagegen")} tell you it means the opposite of something you know.</li>
        <li><b>Cognates, with care</b>: ${de("das Klima")} is the climate, but ${de("das Gift")} is poison, ${de('aktuell')} means current, and ${de('eventuell')} means possibly.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 70 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "Las pistas alrededor de la palabra",
  },
  {
    kicker: '6.5 · real conditions', title: "Si ocurre: wenn + presente", sub: "y adónde van los verbos",
    body: `
      <p class="lede">Los argumentos se apoyan en condiciones: si se hace esto, ocurrirá aquello. En alemán una condición también mueve los verbos, y la figura muestra ambos movimientos.</p>
      <p>Parte de dos oraciones simples: ${de(R.plainDe)} Unidas con ${de('wenn')}:</p>
      <p>${de(R.de)} (${R.en})</p>
      <ul>
        <li><b>En la cláusula con wenn el verbo va al final</b> (azul): ${de("wenn es morgen regnet")}. ${de("Wenn")} es una conjunción subordinante, como ${de("weil, dass, obwohl")}.</li>
        <li><b>Toda la cláusula con wenn cuenta entonces como el primer elemento</b> de la oración, así que la cláusula principal abre con su verbo (rojo), el verbo en segundo lugar: ${de("…, sagen wir den Ausflug ab")}, nunca ${de("…, wir sagen den Ausflug ab")}.</li>
        <li>El prefijo separable se queda al final: ${de('absagen')} → ${de("sagen … ab")}.</li>
      </ul>
      <p>Una condición real, que puede ocurrir, lleva el presente en ambos lados (o el futuro con ${de('werden')}, o un mandato): ${de("Wenn die Stadt mehr Radwege baut, fahren mehr Menschen Rad.")} ${de("Wenn du Müll im Wald siehst, nimm ihn mit.")} En un ensayo, las condiciones reales hacen predicciones que puedes defender.</p>
    `,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 50 }, lit: 'wenn', look: {}, scene: 'real',
    fig: "Dos cláusulas se vuelven una",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "Si fuera así: el Konjunktiv II", sub: "hätte, wäre, würde",
    body: `
      <p class="lede">Una condición <b>hipotética</b>, que no es verdad ahora o es improbable, lleva el Konjunktiv II: ${de('hätte')}, ${de('wäre')} o ${de('würde')} + infinitivo.</p>
      <p>La palanca cambia una oración de real a hipotética; el verbo de la condición cambia, y en el resultado ${de('würden')} ocupa el segundo lugar mientras el infinitivo (rojo) va hasta el final:</p>
      <table class="data"><tr><td lang="de">${H.realDe}</td><td>${H.realEn}</td></tr><tr><td lang="de">${H.hypoDe}</td><td>${H.hypoEn}</td></tr></table>
      <p>Los hechos no cambiaron; cambió la visión que el hablante tiene de ellos. Las formas que debes conocer:</p>
      <table class="data"><tr><th></th>${M.KII.map(v => `<th lang="de">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="de">${p}</td>${M.KII.map(v => `<td lang="de">${v.forms[r]}</td>`).join('')}</tr>`).join('')}</table>
      <p>Usa ${de('wäre')} y ${de('hätte')} en lugar de ${de("würde sein")} o ${de("würde haben")}; para la mayoría de los demás verbos, ${de('würde')} + infinitivo. Los verbos modales tienen sus propias formas: ${M.MODALS.map(([a, b]) => `${de(a)} → ${de(b)}`).join(', ')}.</p>
      <p>Una condición sobre el pasado que no ocurrió: ${de('hätte')} o ${de('wäre')} + participio pasado: ${de(M.PAST.de)} (${M.PAST.en})</p>
      <p>En el ensayo, el Konjunktiv II es la forma natural de proponer y de ser cortés al hacerlo: ${de("Es wäre sinnvoll, …")}, ${de("Die Regierung sollte …")}, ${de("Man könnte …")}.</p>
    `,
    cam: { target: [ST.hypo - 0.5, 0.6, 0.4], az: 0, el: 40, dist: 82 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "Una palanca: real o hipotética",
  },
  {
    kicker: '6.7 · the genitive in formal writing', title: "El genitivo", sub: "wegen des Regens, trotz der Kosten",
    body: `
      <p class="lede">El alemán tiene cuatro casos, y el genitivo es el que leerás mucho más de lo que oirás. La escritura formal, y el ensayo, lo esperan después de un puñado de preposiciones.</p>
      <p>En el habla cotidiana muchos alemanes dicen ${de("wegen dem Regen")} (dativo). Por escrito es ${de("wegen des Regens")}: genitivo. La figura convierte cada frase de hablada en escrita, con la ficha del artículo (roja) llevando el caso:</p>
      <table class="data">${M.GEN.map(g => `<tr><td lang="de">${g.prep} ${g.dat.join(' ')}</td><td lang="de">${g.prep} ${g.gen.join(' ')}</td><td>${g.en}</td></tr>`).join('')}</table>
      <p>Los artículos genitivos:</p>
      <table class="data">${M.ARTICLES.map(([g, e, r]) => `<tr><td>${g}</td><td lang="de">${e}</td><td>${r}</td></tr>`).join('')}</table>
      <ul>
        <li>Preposiciones con genitivo: ${de('wegen')} (a causa de), ${de('trotz')} (a pesar de), ${de('während')} (durante), ${de('statt')} (en lugar de), ${de("innerhalb, außerhalb")} (dentro, fuera de), ${de('aufgrund')} (con base en).</li>
        <li>El genitivo también muestra posesión: ${de("die Ufer des Rheins")} (las orillas del Rin), ${de("die Zukunft der Städte")}.</li>
        <li>Los sustantivos masculinos y neutros añaden ${de('-s')} (o ${de('-es')} después de s, ß, z: ${de("des Flusses")}).</li>
      </ul>
      <p>En el ensayo, uno o dos genitivos correctos (${de("trotz der hohen Kosten")}) muestran las estructuras variadas que busca la fila de control del idioma.</p>
    `,
    cam: { target: [ST.gen, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'genitive', look: {}, scene: 'gen',
    fig: "Dativo hablado, genitivo escrito",
  },
  {
    kicker: '6.8 · cohesive devices', title: "Conectores y el verbo", sub: "tres tipos, tres órdenes de palabras",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. In German, choosing a connector also chooses where the verb goes.</p>
      <p>The figure changes one connector in each sentence, and the verb (red) moves:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="de">${c.aDe}</td><td lang="de">${c.bDe}</td><td>${c.rule}</td></tr>`).join('')}</table>
      <p>Every connector belongs to one of three kinds:</p>
      <table class="data">${M.KINDS.map(k => `<tr><td>${k.kind}</td><td lang="de">${k.words.join(', ')}</td><td lang="de">${k.eg}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Deshalb")} and ${de('trotzdem')} are adverbs: they take the first place themselves, so the verb follows at once.</li>
        <li>${de("Weil")} and ${de('obwohl')} open a subordinate clause: a comma before, the conjugated verb last.</li>
        <li>${de("Denn")} and ${de('weil')} both mean because, but only ${de('weil')} moves the verb.</li>
        <li>For sequence: ${de("erstens, zweitens, schließlich")}; to conclude: ${de("zusammenfassend, insgesamt")}; to give an example: ${de("zum Beispiel, das heißt")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${de('außerdem')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.6], az: 0, el: 46, dist: 40 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "El conector mueve el verbo",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "La consigna y tres fuentes", sub: "un Hörtext, un Artikel, una Infografik",
    body: `
      <p class="lede">El Ensayo Argumentativo (15% del examen, 10 puntos, 55 minutos) plantea una pregunta y tres fuentes que adoptan puntos de vista distintos, una de ellas en audio que se escucha dos veces. Tomas una postura y la defiendes con las tres.</p>
      <p>Un enunciado de práctica completo, escrito para Atlas con la forma del CED (el tramo de prueba y sus cifras son hipotéticos; que gran parte de la Autobahn no tenga límite general de velocidad, solo una recomendada de 130 km/h, es real):</p>
      <p lang="de">${M.INSTR} <b>${M.PROMPT}</b></p>
      <p><b lang="de">${M.SOURCES[0].de}</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Escucha Quellenmaterial 1", 'report', M.LANG, 2)}
      <p><b lang="de">${M.SOURCES[1].de}</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="de">${M.ESSAY_ARTICLE}</blockquote>
      <p><b lang="de">${M.SOURCES[2].de}</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>Lee las tres antes de elegir un bando, y anota para qué sirve cada una: el audio da voces (un conductor, la policía, un club automovilístico), el artículo una objeción, el gráfico los números que ponen a prueba ambas.</p>
    `,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "Tres fuentes, repartidas",
  },
  {
    kicker: '6.10 · claims and evidence', title: "Unir afirmaciones con fuentes", sub: "cada fuente usada, cada afirmación sustentada",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="de">${c.de}</td><td>${c.srcs.map(x => `Quelle ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in German: ${de("laut Quelle 3 …")} or ${de("laut der Infografik …")}; ${de("wie der Artikel (Quelle 2) betont, …")}; ${de("im Hörtext berichtet die Polizei, dass …")}; a short quotation in ${de('„…“')}, or a paraphrase. The CED allows citing by title, author or source number.</p>
      <p>Then turn the claims into a position: ${de(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "Cada afirmación unida a su evidencia",
  },
  {
    kicker: '6.11 · organizing the essay', title: "El ensayo, párrafo por párrafo", sub: "un borrador final de ejemplo",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="de">${p.de}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${de("wenn der Staat gleichzeitig …")}), which the scoring notes allow; every body paragraph opens with its claim (${de("Erstens, Zweitens")}) and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${de("Es stimmt zwar, dass … Trotzdem …")}); the conclusion ends on a Konjunktiv II (${de("Wenn der Staat … investieren würde, müsste niemand …")}). It also reports speech in the Konjunktiv I (${de("er komme kaum später an")}), as German newspapers do.</p>`,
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
        <li>A qualified or conditional position (‘It depends…’) can still earn the position point, as long as it directly responds to the prompt.</li>
        <li>A response in English, or in any language other than German, earns no position point.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written German, counts:</p>
      <ul>
        <li>Every noun takes a capital: ${de("die Stadt, das Tempolimit, die Sicherheit")}; so does the formal ${de("Sie")}.</li>
        <li>Umlauts and ${de('ß')} (${de("größer, außerdem, Straße")}); if a keyboard lacks them, ${de("ae, oe, ue, ss")} are the accepted spellings.</li>
        <li>A comma before every subordinate clause: ${de("…, dass …")}, ${de("…, weil …")}, ${de("…, wenn …")}.</li>
        <li>Quotation marks ${de('„so“')}, and verbs in their places: second in a main clause, last in a subordinate one.</li>
      </ul>
      <p>Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "Cinco filas, diez puntos",
  },
  {
    kicker: "Examen · el Ensayo argumentativo", title: "Los 55 minutos", sub: "cuenta regresiva, dos audiciones, plan, escritura, revisión",
    body: `
      <p class="lede">En el examen el ensayo tiene ${M.MINUTES} minutos. Antes de que suene el audio aparece una cuenta regresiva de ${M.COUNTDOWN} minutos; las instrucciones dicen, en alemán, que leas las instrucciones, el enunciado y las fuentes escritas mientras esperas (${de("Lesen Sie die Anweisungen, das Aufsatzthema und die schriftlichen Quellenmaterialien, während Sie auf den Beginn des Hörtextes warten.")}).</p>
      <p>La figura recorre un reloj a lo largo de un plan sugerido (la división es de Atlas; solo la cuenta regresiva es del College Board):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} min</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>Durante la cuenta regresiva, marca en cada fuente escrita un dato que podrías usar y uno que tendrías que refutar.</li>
        <li>Usa las dos escuchas como lo hizo la página del reportaje: primero la idea general, luego los detalles y las actitudes de los hablantes.</li>
        <li>Planea en papel antes de escribir: la postura en una oración, tres afirmaciones, una fuente para cada una, una concesión.</li>
        <li>Escribe en alemán desde el principio; traducir desde el inglés cuesta tiempo y arrastra el orden de palabras del inglés, con los verbos en el lugar equivocado.</li>
      </ul>
    `,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "El reloj a lo largo del plan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const NAME = { Switzerland: "Suiza (die Schweiz)", Austria: "Austria (Österreich)", Germany: "Alemania (Deutschland)", France: "Francia (Frankreich)", Netherlands: "los Países Bajos (die Niederlande)" };
export const PLATES = {
  land: { text: "Europa central y occidental en relieve de papel.", facts: () => [["países del Rin", `${M.COUNTRIES}`]] },
  rhine: { text: "El Rin, desde su nacimiento en los Alpes suizos, pasando por el lago de Constanza y a lo largo de la frontera franco-alemana, a través de Alemania y los Países Bajos hasta el mar del Norte.", facts: s => [["ahora en", M.STOPS[M.stopNow(M.U(s, 'map'))].de]] },
  ...Object.fromEntries(["Suiza", "Austria", "Alemania", "Francia", "Países Bajos"].map(c => [`c${c}`, { text: `${NAME[c]}: un país del Rin.`, facts: () => [['stops', M.STOPS.filter(s => s.has.includes(c)).map(s => s.de).join(', ')]] }])),
  ...Object.fromEntries(M.STOPS.map((s, i) => [`s${i}`, { text: `${s.de} (${s.en}): ${s.what}.`, facts: () => [["países iluminados", s.has.length ? s.has.join(', ') : "Liechtenstein, demasiado pequeño para las fichas del mapa"]] }])),
  plays: { text: "La grabación a lo largo de una tira de tiempo, reproducida dos veces: la primera (azul) para la idea general, la segunda (rojo) para los detalles y la actitud.", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "segunda reproducción" : 'first play']]; } },
  radio: { text: "El reportaje de audio: un pueblo de montaña cuya agua de verano venía de un glaciar (escrito para Atlas, voces suizas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  shares: { text: "La proporción de viajes hechos en bicicleta en cada distrito, antes (papel) y después (azul) de la ciclovía rápida (hipotético).", facts: () => M.SHARE.map(r => [r.area, `${r.before}% → ${r.after}%`]) },
  left: { text: "La Südstadt: la ruta no llega hasta allí, así que casi no hay cambio. La queja del artículo, en un número.", facts: () => { const r = M.SHARE.find(x => !x.route); return [[r.area, `${r.before}% → ${r.after}%`]]; } },
  route: { text: "La ciclovía rápida: ancha, casi sin semáforos, de los distritos del norte a la estación central.", facts: () => [['length', "12 km"]] },
  ties: { text: "Cada afirmación del artículo unida a la fila del gráfico que la respalda.", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "Una palabra desconocida (rojo) y sus pistas (azul): cuánto dura y qué causa.", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? `${M.CONTEXT.parts.join(' + ')}: ${M.CONTEXT.en}` : '…']]; } },
  wenn: { text: "Una condición real. En la cláusula con wenn el verbo va al final; la cláusula ocupa el primer lugar, así que la oración principal empieza con su verbo.", facts: () => [['', M.REAL.de], ['', M.REAL.en]] },
  hyposi: { text: "La misma oración, real o hipotética: hätten en la condición, würden en segundo lugar en el resultado, el infinitivo al final.", facts: s => { const h = M.hypoU(M.U(s, 'hypo')).go > 0.5; return [['now', h ? M.HYPO.hypoDe : M.HYPO.realDe]]; } },
  lever: { text: "La elección del hablante: tratar la condición como posible o como no cumplida.", facts: () => [['real', "wenn + presente"], ['hypothetical', "wenn + Konjunktiv II"]] },
  genitive: { text: "Una preposición que lleva genitivo por escrito; el artículo lleva el caso.", facts: s => { const g = M.GEN[M.turn(s, 'gen', M.GEN.length).k]; return [['spoken', `${g.prep} ${g.dat.join(' ')}`], ['written', `${g.prep} ${g.gen.join(' ')}`]]; } },
  connector: { text: "Dos oraciones, un conector cambiado en cada una. Deshalb ocupa el primer lugar, así que el verbo lo sigue; weil inicia una cláusula subordinada, así que el verbo va al final.", facts: () => M.CONN.map(c => [`${c.from} → ${c.to}`, c.rule]) },
  prompt: { text: "La pregunta del ensayo: toma una postura.", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "Las tres fuentes: un reportaje de audio (oído dos veces), un artículo de opinión, un gráfico.", facts: () => M.SOURCES.map(s => [s.de, s.name]) },
  claimties: { text: "Tres afirmaciones, cada una unida a las fuentes que la respaldan. Cada fuente usada al menos una vez.", facts: () => M.CLAIMS.map(c => [c.de, c.srcs.join(' + ')]) },
  paras: { text: "Los cinco párrafos del ensayo, en orden.", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `Las cinco filas de las pautas de calificación, ${M.TOTAL} puntos en total.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `Los ${M.MINUTES} minutos: la cuenta regresiva de ${M.COUNTDOWN} minutos y luego un plan sugerido.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "Dónde está el reloj.", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
