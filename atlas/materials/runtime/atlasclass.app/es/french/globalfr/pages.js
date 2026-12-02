// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="fr">quartier</th><th lang="fr">avant (min)</th><th lang="fr">après (min)</th><th lang="fr">station</th></tr>${M.COMMUTE.map(r => `<tr><td lang="fr">${r.q}</td><td>${r.before}</td><td>${r.after}</td><td lang="fr">${r.tram ? 'oui' : 'non'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="fr">Valmont</th><th lang="fr">avant la fermeture</th><th lang="fr">deux ans après</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="fr">${k}</td><td>${a.toLocaleString('fr-FR')}</td><td>${b.toLocaleString('fr-FR')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Contextos globales", sub: "el mundo natural, el cambio y el ensayo argumentativo",
    body: `
      <p class="lede">La última unidad pregunta cómo llegan a las comunidades francófonas las grandes preguntas del mundo (clima, energía, transporte, desastres, políticas) y qué hace la gente al respecto.</p>
      <p>Sus preguntas esenciales: ${fr("Comment les phénomènes mondiaux influencent-ils les communautés francophones ?")} y ${fr("Quel rôle les individus jouent-ils dans la compréhension et la réponse aux phénomènes mondiaux ?")} (¿Cómo afectan los fenómenos globales a las comunidades francófonas, y qué papel tienen las personas en entenderlos y responder a ellos?)</p>
      <p>La figura señala seis lugares, cada uno iluminado con la tierra que lo rodea:</p>
      <ul>${M.PLACES.map(p => `<li>${fr(p.fr)} (${p.where}): ${p.what}.</li>`).join('')}</ul>
      <p>Los contextos recomendados de la unidad son Comunicación global, El mundo natural, Historia, Políticas y planificación, y Transporte. También es la culminación del curso: practica cada objetivo de aprendizaje interpretativo y cada destreza que califica el <b>Ensayo argumentativo</b>. La segunda mitad de este capítulo construye un ensayo desde sus fuentes hasta su borrador final.</p>`,
    cam: { target: [ST.map + 3, 0, 0], az: 0, el: 64, dist: 80 }, lit: 'p0', look: {}, scene: 'map',
    fig: "Seis lugares, un mundo",
  },
  {
    kicker: '6.1 · audio report', title: "Un reportaje de audio, oído dos veces", sub: "primero la idea general, luego los detalles y la actitud",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Senegalese voices (the village is hypothetical; the Great Green Wall is real):</p>
      ${say(M.REPORT, "Escucha el informe", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map((p, i) => `<li><b>La ${p.name}</b> (${i ? 'red' : 'blue'} en la figura): ${p.listen}. Notas como ${p.notes.map(fr).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${fr(M.REPORT.at(-1)[1])} The tone is not despair but resolve: the drought accepted, staying and planting chosen.</p>
      <p>Note-taking that works in French: abbreviate as French students do (${fr('bcp')} for ${fr('beaucoup')}, ${fr('pcq')} for ${fr("parce que")}, ${fr('qqch')} for ${fr("quelque chose")}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "Dos audiciones, dos tipos de notas",
  },
  {
    kicker: '6.2 · article and chart', title: "Artículo y gráfica", sub: "una línea de tranvía, en palabras y en números",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Trams came back to French-speaking cities as mass transit: Nantes reopened a line in 1985, and Casablanca’s tram opened in 2012. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four quartiers to the center:</p>
      ${commute}
      <p>The figure draws each quartier’s time before (paper) and after (blue), and the tram running its line behind. One bar barely moves: ${fr(M.COMMUTE.find(r => !r.tram).q)} (red), the quartier without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.tram, 1.6, -3], az: -10, el: 38, dist: 54 }, lit: 'left', look: {}, scene: 'tram',
    fig: "El barrio que el tranvía no alcanzó",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "Conectar dos fuentes", sub: "una afirmación en el artículo, un número en el gráfico",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${fr("D’après l’article et le tableau, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="fr">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${fr("Les quartiers desservis mettent environ deux fois moins de temps, mais les Hauts-de-Brune n’ont presque rien gagné : c’est pourquoi leurs habitants se plaignent.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${fr("le tramway a réduit la pollution")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 44 }, lit: 'ties', look: {}, scene: 'link',
    fig: "Cada afirmación unida a su número",
  },
  {
    kicker: '6.4 · words in context', title: "Una palabra que no conoces", sub: "dejar que la oración la defina",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${fr(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${fr("des mois de")} says it lasts a long time, and ${fr("rationner l’eau")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${fr("donc, c’est pourquoi, par conséquent")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${fr("mais, pourtant, en revanche")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${fr('dé-')} (undo: ${fr('défaire')}), ${fr('re-/ré-')} (again: ${fr('reboiser')}, to replant a forest), ${fr('-eur/-euse')} (a person: ${fr('vendeur')}), ${fr('-té')} (an abstract noun: ${fr('pauvreté')}), ${fr('-ment')} on an adjective (an adverb: ${fr('rapidement')}), ${fr('en-/em-')} + adjective or noun (to make or become: ${fr('enrichir')}, ${fr('embellir')}).</li>
        <li><b>Cognates, with care</b>: ${fr("la pollution")} is pollution, but ${fr('actuellement')} means currently, ${fr('éventuellement')} possibly, ${fr("une librairie")} a bookshop, and ${fr('sensible')} sensitive.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "Las pistas alrededor de la palabra",
  },
  {
    kicker: '6.5 · real conditions', title: "Si ocurre: si + présent", sub: "condiciones que pueden cumplirse",
    body: `
      <p class="lede">Los argumentos funcionan con condiciones: si se hace esto, seguirá aquello. El francés marca qué tan probable es la condición con el tiempo que va después de ${fr('si')}.</p>
      <p>Una condición <b>real</b>, que puede ocurrir, lleva el presente después de ${fr('si')}, y el futuro (o un mandato, o el presente) en el resultado: ${fr(M.REAL.words.join(' '))} (${M.REAL.en}) En la figura la condición (azul) sube y el resultado (rojo) la sigue.</p>
      <ul>
        <li>${fr("Si le gouvernement investit dans les trains, les émissions baisseront.")} (futur)</li>
        <li>${fr(M.SI[0].fr)} (impératif)</li>
        <li>${fr("Si on chauffe la glace, elle fond.")} (présent: lo que siempre ocurre)</li>
      </ul>
      <p>La regla que más rompen los angloparlantes: <b>nunca el futuro ni el condicional justo después de ${fr('si')}</b>. ${fr("Si il pleuvra")} y ${fr("si il pleuvrait")} son incorrectos (y ${fr("si il")} se elide a ${fr('s’il')}; ${fr("si elle")} no). El francés tampoco tiene subjuntivo después de ${fr('si')}, a diferencia del español. En un ensayo, las condiciones reales hacen predicciones que puedes defender: ${fr("Si les villes ferment le centre, l’air s’améliorera.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "La condición, luego su resultado",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "Si fuera así: si + imparfait", sub: "imaginar y proponer",
    body: `
      <p class="lede">Una condición <b>hipotética</b>, que no es verdadera ahora o es improbable, lleva el <b>imparfait</b> después de ${fr('si')} y el <b>conditionnel présent</b> en el resultado. Nunca el condicional después del propio ${fr('si')}.</p>
      <p>La palanca de la figura cambia una oración de real a hipotética; primero cambia la condición y luego el resultado:</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="fr">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>Los hechos no cambiaron; cambió la visión que el hablante tiene de ellos. La primera oración trata los autobuses adicionales como una posibilidad real, la segunda como algo que la ciudad no tiene.</p>
      <ul>
        <li>El <b>imparfait</b>: la forma ${fr('nous')} del presente sin ${fr('-ons')}, más ${fr("-ais, -ais, -ait, -ions, -iez, -aient")} (${fr("nous avons → j’avais")}; ${fr("nous finissons → je finissais")}). Solo ${fr('être')} es irregular: ${fr('j’étais')}.</li>
        <li>El <b>conditionnel</b>: la raíz del futuro más las mismas terminaciones (${fr("laisser → je laisserais")}; ${fr("avoir → j’aurais")}, ${fr("être → je serais")}, ${fr("faire → je ferais")}, ${fr("pouvoir → je pourrais")}).</li>
      </ul>
      <p>En el ensayo, la hipótesis es la manera natural de proponer: ${fr("Si les villes développaient les transports en commun, personne n’aurait besoin de sa voiture.")} También es una estructura que la fila de dominio del lenguaje nota.</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "Una palanca: real o hipotética",
  },
  {
    kicker: '6.7 · unreal past conditions', title: "Si hubiera sido así: si + plus-que-parfait", sub: "el conditionnel passé, para el arrepentimiento y la retrospectiva",
    body: `
      <p class="lede">Una condición sobre el pasado que no ocurrió lleva el <b>plus-que-parfait</b> después de ${fr('si')} y el <b>conditionnel passé</b> en el resultado: ${fr(M.PAST.fr)} (${M.PAST.en})</p>
      <p>Los tres patrones lado a lado:</p>
      <table class="data"><tr><th>condición</th><th>después de si</th><th>en el resultado</th><th></th></tr>${M.SI.map(r => `<tr><td>${r.kind}</td><td lang="fr">${r.si}</td><td lang="fr">${r.res}</td><td lang="fr">${r.fr}</td></tr>`).join('')}</table>
      <p>El conditionnel passé es ${fr('avoir')} o ${fr('être')} en condicional, y luego el participio pasado. Los verbos que toman ${fr('être')} en el passé composé lo toman aquí también, y su participio concuerda con el sujeto. El tablero ilumina una persona a la vez:</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="fr">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="fr">${p}</td>${M.VERBS.map(v => `<td lang="fr">${M.condPast(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>El plus-que-parfait se construye igual con el imparfait del auxiliar: ${fr("si nous avions su")}, ${fr("si elle était partie")}. Se permite la mezcla cuando una causa pasada tiene un resultado presente: ${fr("Si on avait planté ces arbres il y a vingt ans, il ferait moins chaud aujourd’hui.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'past',
    fig: "Dos verbos, una persona a la vez",
  },
  {
    kicker: '6.8 · cohesive devices', title: "Conectores", sub: "la palabra entre dos ideas",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="fr">${c.a} <b>${c.c}</b>${c.c.endsWith('’') ? '' : ' '}${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${fr("Cependant")}, ${fr('pourtant')} and ${fr('toutefois')} turn against what came before; ${fr("en revanche")} (in speech also ${fr("par contre")}) sets two things side by side.</li>
        <li>${fr("Bien que")} and ${fr('quoique')} always take the subjunctive, fact or not: ${fr("bien qu’il soit plus cher")} (although it is more expensive). ${fr("Même si")} takes the indicative: ${fr("même s’il est plus cher")}.</li>
        <li>For consequence: ${fr('donc')} inside the sentence, ${fr("par conséquent")} or ${fr("c’est pourquoi")} to open one. For sequence: ${fr("d’abord, ensuite, enfin")}; to conclude: ${fr("en conclusion, en somme")}; to give an example: ${fr("par exemple, autrement dit")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${fr("de plus")} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "Mismas cláusulas, otra relación",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "La consigna y tres fuentes", sub: "un audio, un artículo, un gráfico",
    body: `
      <p class="lede">El Ensayo argumentativo (15% del examen, 10 puntos, 55 minutos) plantea una pregunta y tres fuentes con puntos de vista distintos, una de ellas un audio que se oye dos veces. Tomas una postura y la defiendes con las tres.</p>
      <p>Las instrucciones abren igual todos los años: ${fr(M.INSTR)} Una consigna de práctica completa, escrita para Atlas (la ciudad y sus cifras son hipotéticas):</p>
      <p lang="fr"><b>${M.PROMPT}</b></p>
      <p><b>Fuente 1</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Escucha la Fuente 1", 'report', M.LANG, 2)}
      <p><b>Fuente 2</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="fr">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Fuente 3</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>Lee las tres antes de elegir un bando y anota para qué sirve cada una: el audio da voces (un panadero, médicos, vecinos mayores), el artículo una objeción, el gráfico las cifras que ponen a prueba a ambos.</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "Tres fuentes, repartidas",
  },
  {
    kicker: '6.10 · claims and evidence', title: "Unir afirmaciones con fuentes", sub: "cada fuente usada, cada afirmación sustentada",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="fr">${c.fr}</td><td>${c.srcs.map(x => `Source ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in French: ${fr("selon la Source 3, …")}; ${fr("comme l’affirme l’auteur de l’article, …")}; ${fr("le reportage (Source 1) montre que…")}; a short quotation in ${fr('« … »')} or a paraphrase. The CED allows citing by title, author or source number.</p>
      <p>Then turn the claims into a position: ${fr(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "Cada afirmación unida a su evidencia",
  },
  {
    kicker: '6.11 · organizing the essay', title: "El ensayo, párrafo por párrafo", sub: "un borrador final de ejemplo",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="fr">${p.fr}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${fr("à condition de…")}), which the scoring notes allow; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${fr("certes… cependant…")}); the conclusion ends on a hypothetical (${fr("Si les villes développaient…, personne ne devrait…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "Cinco párrafos, dispuestos",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "Cómo se califica el ensayo", sub: `${M.TOTAL} puntos en cinco filas`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Scoring notes from the CED that change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it directly responds to the prompt.</li>
        <li>A response in English earns no position point, and one mostly in English earns no language-control points.</li>
        <li>Language copied straight from the sources, without paraphrase or summary, earns no language-control points: quote briefly, then say it in your own words.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written French, counts: accents (${fr("à, où, déjà, très, forêt")}), the space before ${fr(': ; ? !')} and inside ${fr('« »')}, and lower case for days, months, languages and adjectives of nationality (${fr("le lundi, en mai, le français, une ville française")}), but a capital for the people (${fr("les Français, les Québécois")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "Cinco filas, diez puntos",
  },
  {
    kicker: "Examen · el Ensayo argumentativo", title: "Los 55 minutos", sub: "cuenta regresiva, dos audiciones, plan, escritura, revisión",
    body: `
      <p class="lede">En el examen el ensayo dura ${M.MINUTES} minutos. Antes de que suene el audio aparece una cuenta regresiva de ${M.COUNTDOWN} minutos: lee la consigna y las dos fuentes escritas mientras esperas (${fr("Lisez les instructions, le sujet de l’essai et les sources écrites en attendant le début de l’audio.")}).</p>
      <p>La figura recorre un reloj a lo largo de un plan sugerido (la división es de Atlas; solo la cuenta regresiva es del College Board):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} min</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>Durante la cuenta regresiva, subraya en cada fuente escrita un dato que podrías usar y uno al que tendrías que responder.</li>
        <li>Usa las dos audiciones como en la página del reportaje: primero la idea general, luego los detalles y las actitudes de los hablantes.</li>
        <li>Planea en papel antes de escribir: la postura en una oración, tres afirmaciones, una fuente para cada una, una concesión.</li>
        <li>Escribe en francés desde el principio; traducir del inglés cuesta tiempo y se nota en la fila de dominio del lenguaje.</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "El reloj a lo largo del plan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "El mundo atlántico: Europa, África y América, en relieve de papel.", facts: () => [["lugares marcados", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.fr} (${p.en}): ${p.what}.`, facts: () => [['where', p.where]] }])),
  plays: { text: "La grabación a lo largo de una tira de tiempo, reproducida dos veces: la primera (azul) para la idea general, la segunda (rojo) para los detalles y la actitud.", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "segunda reproducción" : "primera reproducción"]]; } },
  radio: { text: "El reportaje de audio: una aldea del Sahel y su huerto (escrito para Atlas, voces senegalesas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "Minutos desde cada barrio hasta el centro, antes (papel) y después (azul) del tranvía (hipotético).", facts: () => M.COMMUTE.map(r => [r.q, `${r.before} → ${r.after}`]) },
  left: { text: "Les Hauts-de-Brune: sin estación, así que casi ningún cambio. La queja del artículo, en un número.", facts: () => { const r = M.COMMUTE.find(x => !x.tram); return [[r.q, `${r.before} → ${r.after} min`]]; } },
  tram: { text: "La línea de tranvía, que une los barrios del norte con la estación de tren.", facts: () => [['stations', `${M.STATIONS}`]] },
  ties: { text: "Cada afirmación del artículo unida a la fila del gráfico que la respalda.", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "Una palabra desconocida (rojo) y sus pistas (azul): cuánto dura y qué causa.", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "Una condición real: si + présent, luego el futur. Puede ocurrir.", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "La misma oración, real o hipotética: si + imparfait, luego el conditionnel.", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "La elección del hablante: tratar la condición como posible o como no cumplida.", facts: () => [['real', "si + présent"], ['hypothetical', "si + imparfait"]] },
  conj: { text: "El conditionnel passé: avoir o être en condicional, luego el participio pasado (con être, concuerda).", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.condPast(v, k)).join(' · ')]]; } },
  connector: { text: "Un conector entre dos cláusulas: cámbialo y cambia la relación.", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "La pregunta del ensayo: toma una postura.", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "Las tres fuentes: un reportaje de audio (oído dos veces), un artículo de opinión, un gráfico.", facts: () => M.SOURCES.map(s => [s.fr, s.name]) },
  claimties: { text: "Tres afirmaciones, cada una unida a las fuentes que la respaldan. Cada fuente usada al menos una vez.", facts: () => M.CLAIMS.map(c => [c.fr, c.srcs.join(' + ')]) },
  paras: { text: "Los cinco párrafos del ensayo, en orden.", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `Las cinco filas de las pautas de calificación, ${M.TOTAL} puntos en total.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `Los ${M.MINUTES} minutos: la cuenta regresiva de ${M.COUNTDOWN} minutos y luego un plan sugerido.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "Dónde está el reloj.", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
