// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Bécquer's poems, quoted verbatim (source in model.js), all set inside lang="es" so translation
// leaves it alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Escuchar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (lines, who) => `<blockquote lang="es">${lines.join('<br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed();

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Arte y creatividad", sub: "lo que hace una comunidad y lo que dice",
    body: `
      <p class="lede">La Unidad 3 pregunta cómo el arte da forma a la vida diaria, cómo refleja y desafía las perspectivas de una cultura y cómo registra la historia.</p>
      <p>La figura marca cinco lugares del patrimonio artístico del mundo hispanohablante:</p>
      <ul>${M.SITES.map(s => `<li>${es(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>Los contextos de la unidad son la arquitectura, el patrimonio artístico, la belleza y la estética, la moda y el diseño, la literatura y las artes visuales y escénicas. Sus preguntas esenciales, en el español del CED: ${es("¿Qué impacto tienen el arte y la creatividad en la vida diaria?")} y ${es("¿De qué manera el arte desafía y refleja las perspectivas culturales?")}</p>
      <p>Esta unidad importa dos veces. Sus habilidades de lectura (datos, tendencias, cómo se construye un texto) recorren toda la sección de opción múltiple. Y el proyecto del curso del College Board para 2026–27 se apoya en ella, con la música como lente: la Presentación del proyecto que das el día del examen se construye en este capítulo.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'alhambra', look: {}, scene: 'map',
    fig: "Cinco lugares del patrimonio artístico",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "Un instrumento como producto", sub: "el cajón, la peña y por qué importan",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has, and music the one this year’s project asks about.</p>
      <p>The figure builds one example from Peru:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${es(p.es)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The cajón was developed by Afro-Peruvian musicians on Peru’s coast. In ${M.CAJON.year} Peru’s Instituto Nacional de Cultura declared it ${es("Patrimonio Cultural de la Nación")}. That declaration is evidence of a perspective: a state saying that this music, long associated with one community, belongs to the whole country’s heritage.</p>
      <p>This is the move the presentation rubric rewards. ‘The cajón is a wooden box’ describes a product. ‘Peruvians play it at a peña, where music, food and dance are shared’ adds a practice. ‘It was declared national heritage, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("El cajón nació en la costa del Perú, y hoy se toca en peñas de todo el país.", "Escucha: una oración sobre el cajón")}`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Un instrumento sobre una perspectiva",
  },
  {
    kicker: '3.2 · data points', title: "Leer los datos", sub: "una gráfica y el informe que habla de ella",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="es">${M.SURVEY.title}</th><th>%</th></tr>${M.SURVEY.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; voices from Spain):</p>
      ${say(M.REPORT, "Escucha el informe", 'report')}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${es("¿Qué porcentaje de jóvenes escucha rock?")} (${M.SURVEY.rows[2][1]}%).</li>
        <li><b>A comparison</b>: the report says pop and reggaeton are ${es("casi empatados")}, and the chart shows why: ${M.SURVEY.rows[0][1]}% against ${M.SURVEY.rows[1][1]}%, a gap of ${M.SURVEY.rows[0][1] - M.SURVEY.rows[1][1]} points.</li>
        <li><b>What the numbers don’t say</b>: the chart puts flamenco (red) at ${M.SURVEY.rows[M.CHART_KEY][1]}%; only the voice tells you young people know it through their families. A question that asks about both sources wants both halves.</li>
      </ul>
      <p>Respondents could choose more than one genre, so the bars add to more than 100%: read each as a share of all those asked.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "La barra de la que habla el reportaje",
  },
  {
    kicker: '3.3 · patterns and trends', title: "Patrones y tendencias", sub: "qué cambia y cuándo da un giro",
    body: `
      <p class="lede">Una tendencia es la dirección de muchos datos en conjunto. Las preguntas de tendencia piden en qué sentido, cuándo cambió y en cuánto.</p>
      <p>La figura muestra seis años de visitantes de un museo de la ciudad, en miles (hipotético):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>Léelo como una historia con un giro. Los visitantes bajaron de ${T.v[0]} mil a ${T.v[lo]} mil en ${T.years[lo]} (rojo), luego subieron cada año, superando el nivel de ${T.years[0]} en ${T.years[up]}.</p>
      <p>El español de las tendencias conviene aprenderlo en conjunto:</p>
      <ul>
        <li>${es("aumentar, subir, crecer")} (subir); ${es("disminuir, bajar, caer")} (bajar); ${es("mantenerse estable")} (mantenerse estable).</li>
        <li>${es("alcanzar su punto más alto / más bajo")} (alcanzar el máximo / el mínimo); ${es('superar')} (superar); ${es('recuperarse')} (recuperarse).</li>
        <li>${es("el doble, la mitad, un tercio")}; ${es("en un 20 %")} (en un 20%); ${es("de cada diez, siete")}.</li>
      </ul>
      <p>Una opción típica: ${es("El número de visitantes se recuperó y superó el nivel anterior.")} Verdadero aquí. Sus trampas: ${es("disminuyó de forma constante")} (cayó solo una vez) y ${es("se mantuvo estable")} (nunca lo hizo).</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "Una caída, luego una recuperación",
  },
  {
    kicker: '3.4 · how an article is organized', title: "Cómo se construye un artículo", sub: "gancho, contexto, desarrollo, voz, conclusión",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${es("¿Cómo está organizado el artículo?")} or ${es("¿Qué función tiene el tercer párrafo?")}</p>
      <p>An article written for Atlas (the neighborhood and Marta are hypothetical; the muralists are real):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="es">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back in time to Mexican muralism of the 1920s, when Rivera, Orozco and Siqueiros painted public walls so that ‘todo el pueblo pudiera ver su propia historia’. Its function is not to tell you about Rivera; it gives the San Juan mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${es("primero… después… finalmente")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "Cada oración y su función",
  },
  {
    kicker: '3.5 · literary text', title: "Un texto literario", sub: "Bécquer y la forma de un poema",
    body: `
      <p class="lede">El texto literario es un tipo de tarea de lectura: un poema, un cuento, una escena. Las preguntas piden qué significa y cómo está construido.</p>
      ${verse(M.POEM.lines, M.POEM.who)}
      <p>(“Por una mirada, un mundo; por una sonrisa, un cielo; por un beso… ¡yo no sé qué te diera por un beso!”)</p>
      ${say(M.POEM.lines.map(l => ['A', l]), "Escucha el poema", 'lecture')}
      <p>La estructura es una <b>gradación</b>, dibujada en la figura como escalones: cada verso ofrece más por un regalo mayor (una mirada, un mundo; una sonrisa, un cielo). Los dos primeros versos son perfectamente paralelos (azul). El tercero empieza igual y luego se rompe (rojo): no hay precio lo bastante grande para un beso, y el poema lo dice abandonando su propio patrón.</p>
      <p>Preguntas sobre un poema como este:</p>
      <ul>
        <li>${es("¿Qué recurso usa el poeta en los dos primeros versos?")} Paralelismo (${es('paralelismo')}).</li>
        <li>${es("¿Qué efecto tiene la ruptura del tercer verso?")} Muestra un sentimiento demasiado grande para el patrón.</li>
        <li>Vocabulario de literatura: ${es("el verso")} (verso), ${es("la estrofa")} (estrofa), ${es("el tono")}, ${es("la metáfora")}, ${es("la exclamación")}.</li>
      </ul>`,
    cam: { target: [ST.poem + 1, 2.3, 0], az: -6, el: 8, dist: 30 }, lit: 'climb', look: {}, scene: 'poem',
    fig: "Cada regalo mayor que el anterior",
  },
  {
    kicker: '3.6 · promotional material', title: "Un cartel", sub: "titular, detalles y llamado a la acción",
    body: `
      <p class="lede">El material promocional se construye para que hagas algo. Su estructura es casi siempre la misma: un titular que atrae, detalles que informan, una llamada a actuar.</p>
      <p>Un cartel escrito para Atlas (el festival es hipotético):</p>
      ${passage(M.POSTER.lines)}
      <p>El titular (azul) nombra el evento; las líneas 3 a 5 son los datos que necesita un lector (cuándo, dónde, cuánto cuesta, qué hay para los niños); la línea ${M.POSTER.call + 1} (rojo) es la llamada a actuar: ${es(M.POSTER.lines[M.POSTER.call])} Fíjate en el ${es('tú')} informal (${es("¿Tocas…? ¡Inscríbete!")}): el cartel habla a sus vecinos como a amigos.</p>
      <p>Las preguntas sobre carteles van al público (${es("¿A quién se dirige?")}: músicos y familias del barrio), la finalidad, los detalles y la inferencia: ${es("hasta completar el aforo")} (hasta que se llene) sugiere que conviene llegar temprano.</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "Lo que te pide el cartel",
  },
  {
    kicker: '3.7 · relative pronouns', title: "Unir ideas con que", sub: "los pronombres relativos como cohesión",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${es(M.REL.a)} ${es(M.REL.b)} In the figure the repeated ${es("Frida Kahlo")} (red) gives way to ${es('que')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${es(M.REL.joined.join(' '))}</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="es">${r}</td><td>${e}</td><td lang="es">${x}</td></tr>`).join('')}</table>
      <ul>
        <li>${es("Que")} covers most cases, people and things alike. After a preposition, people take ${es('quien')}: ${es("la artista de quien te hablé")}.</li>
        <li>${es("Lo que")} refers to an idea, not a noun: ${es("Lo que me sorprendió fue el color.")}</li>
        <li>${es("Cuyo")} agrees with what is owned, not with the owner: ${es("un pintor cuyas obras")}.</li>
      </ul>
      <p>The rubric’s organization row names relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 50 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "Dos oraciones se vuelven una",
  },
  {
    kicker: '3.8 · transitions', title: "Transiciones", sub: "palabras que le dicen al oyente adónde vas",
    body: `
      <p class="lede">Las transiciones son señales: cada una le dice al oyente cómo se relaciona la idea siguiente con la anterior. El tablero las agrupa por función, una fila a la vez.</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="es">${t.es.join(', ')}</td></tr>`).join('')}</table>
      <p>Dos advertencias:</p>
      <ul>
        <li>${es("Aunque")} une oraciones dentro de una frase (${es("Aunque es caro, vale la pena.")}); ${es("sin embargo")} inicia una nueva después de un punto o un punto y coma.</li>
        <li>${es("Ya que")} da una razón antes o después; ${es("por eso")} da un resultado después.</li>
      </ul>
      <p>Para una presentación, añade las transiciones que estructuran una charla: ${es("En primer lugar…")}, ${es("Otro factor importante es…")}, ${es("Por último…")}, ${es("Para concluir…")}. Dichas en voz alta, hacen lo que los párrafos en el papel.</p>
      ${one("En primer lugar, la música refleja la historia de la comunidad. Además, une a varias generaciones. Sin embargo, hoy compite con otros géneros.", "Escucha: transiciones en una exposición")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "Transiciones, una función a la vez",
  },
  {
    kicker: '3.9 · comparisons', title: "Comparar", sub: "más, menos y tan … como",
    body: `
      <p class="lede">La comparación es la gramática de describir el arte: este edificio, aquel estilo, antes y ahora.</p>
      <p>En la figura la catedral (azul) cambia de altura junto al museo, y la línea roja marca la altura del museo:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="es">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Desigualdad: ${es("más / menos + adjetivo + que")}. Igualdad: ${es("tan + adjetivo + como")}; con sustantivos, ${es("tanto, tanta, tantos, tantas + sustantivo + como")} (${es("tantos cuadros como")}).</li>
        <li>El superlativo: ${es("el / la / los / las + más + adjetivo + de")}: ${es("la obra más famosa del museo")}.</li>
        <li>Cuatro formas irregulares: ${M.IRREG.map(([a, b, c]) => `${es(a)} → ${es(b)}, ${es(c)}`).join('; ')}. (${es("Mayor")} y ${es('menor')} son para la edad; para el tamaño, ${es("más grande")}.)</li>
        <li>Con números, ${es("más de")}: ${es("más de cien cuadros")}.</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "Más alto, igual de alto, menos alto",
  },
  {
    kicker: '3.10 · register', title: "Registro", sub: "un amigo, o un jurado",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="es">${r.es}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.es, `Escucha: ${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the vocabulary all move together. To a group in Latin America, ${es('ustedes')} serves for friends and strangers alike; in Spain, friends are ${es('vosotros')} (${es("¿Venís a mi presentación?")}).</p>
      <p>Your Project Presentation is a formal talk to an audience: open with ${es("Buenos días")} or ${es("Hoy les voy a presentar…")}, not ${es("¡Hola, chicos!")}. Avoid slang and fillers (${es("o sea, tipo, ¿sabes?")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "La distancia es el registro",
  },
  {
    kicker: '3.11 · research strategies', title: "Investigar el proyecto", sub: "de las fuentes a los factores",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project gives you a packet of 6–8 sources in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${es(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="es">${s}</td><td lang="es">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Latin America’, but the Afro-Peruvian coast, or Andalusian flamenco.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in Spanish and note them</b> (${es("Según un artículo de…")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not from general knowledge.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit by April 30, is the only thing you may look at while you present.</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 22, dist: 42 }, lit: 'sources', look: {}, scene: 'research',
    fig: "Cada fuente ligada a un factor",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "La Presentación del proyecto", sub: `${M.PRES.prep} minutos para preparar, ${M.PRES.talk} para hablar`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="es">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${es("el patrimonio")}, ${es("la tradición oral")}, ${es("se me pone la piel de gallina")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Buenos días. Hoy les voy a presentar cómo la música afroperuana expresa la identidad de una comunidad de la costa del Perú. Voy a hablar de tres factores: los instrumentos, las letras y las fiestas.", "Escucha: una apertura")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "Cinco partes, en el orden en que se dicen",
  },
  {
    kicker: '3.13 · rate and intonation', title: "Ritmo y entonación", sub: "cómo una afirmación se vuelve pregunta",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>In Spanish a yes/no question can have exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${es(M.TONE.forms[0])} falls at the end; ${es(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "Escucha: la pregunta" : "Escucha: la afirmación")).join(' ')}
      <ul>
        <li>Questions with a question word (${es("¿Dónde…? ¿Por qué…?")}) usually fall, like statements.</li>
        <li>In a list, the voice rises on each item and falls on the last: ${es("los instrumentos, las letras y las fiestas")}.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Linking</b>: Spanish runs words together (${es('vienes‿al‿concierto')}). Practice your opening and transitions aloud until they flow.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "El tono, sílaba por sílaba",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "El mundo hispanohablante a ambos lados del Atlántico.", facts: () => [["sites pinned", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `El ${p.name.toLowerCase()} (${p.es}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one genre could be chosen, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Flamenco: la segunda barra más baja, que el informe explica por la memoria familiar.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "La fuente de audio: una reportera y un oyente joven, escrita para Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "El año en que se rompe la tendencia: el punto más bajo, después del cual cada año sube.", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["de nuevo por encima de " + T.years[0], String(T.years[up])]] },
  article: { text: "Un artículo escrito para Atlas, oración por oración: qué hace cada una.", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Bécquer, Rima XXIII: cuatro versos, una gradación y una ruptura.", facts: () => [['lines', `${M.POEM.lines.length}`], ['device', "paralelismo, gradación"]] },
  climb: { text: "La gradación: cada verso ofrece más. El tercero y el cuarto (rojo) rompen el patrón: ningún precio basta.", facts: s => [["lines shown", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.lines.length}`]] },
  poster: { text: "Un cartel escrito para Atlas: titular, detalles, llamado a la acción.", facts: () => [["llamado a la acción", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "Una oración con una oración de relativo: que sustituye al sujeto repetido.", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "La segunda oración. Su sujeto repite el de la primera, así que puede volverse una cláusula relativa.", facts: () => [['', M.REL.b]] },
  transitions: { text: "Transiciones agrupadas por función.", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.es.join(', ')]]; } },
  towers: { text: "Un museo hipotético (izquierda) y una catedral (derecha).", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "La altura del museo, trasladada: por encima, más alto; a la par, tan alto como; por debajo, menos alto.", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "El registro como distancia: tú para un amigo, ustedes (o usted) para un panel.", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.es]]; } },
  sources: { text: `Investigación para un tema de práctica: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `La presentación en cinco partes: ${M.PRES.talk} minutos, al menos ${M.PRES.factors} factores.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "Las mismas palabras como afirmación y como pregunta: solo difiere el tono de la última sílaba.", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
