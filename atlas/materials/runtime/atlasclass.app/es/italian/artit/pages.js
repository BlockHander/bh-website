// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Collodi's opening of Pinocchio, quoted verbatim (source in model.js), all set inside lang="it" so
// translation leaves it alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Escuchar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (lines, who) => `<blockquote lang="it">${lines.join('<br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed();

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Arte y creatividad", sub: "lo que hace una comunidad y lo que dice",
    body: `
      <p class="lede">La unidad 3 pregunta cómo da forma el arte a la vida diaria, cómo refleja y cuestiona las perspectivas de una cultura, cómo lo valoran las comunidades y cómo registra la historia.</p>
      <p>La figura señala seis lugares del patrimonio artístico en Italia y en la Suiza italiana:</p>
      <ul>${M.SITES.map(s => `<li>${it(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>Los contextos de la unidad son la arquitectura, el patrimonio artístico, la belleza y la estética, la moda y el diseño, la literatura y las artes visuales y escénicas. Sus preguntas esenciales, en el italiano del CED: ${it("In che modo l’arte e la creatività influiscono sulla vita quotidiana?")} y ${it("In che modo l’arte sfida e rispecchia le prospettive di una cultura?")}</p>
      <p>Esta unidad importa dos veces. Sus destrezas de lectura (datos, tendencias, cómo se construye un texto) recorren toda la sección de opción múltiple. Y sus destrezas de expresión oral (registro, investigación, ritmo) son las que se evalúan en la Presentación del proyecto: el capítulo termina construyendo una.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 64, dist: 62 }, lit: 'colosseo', look: {}, scene: 'map',
    fig: "Six places of artistic heritage",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "Un instrumento como producto", sub: "el violín, el taller y por qué importan",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has; a musical instrument is art you can hold.</p>
      <p>The figure builds one example from Cremona, in Lombardy:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${it(p.it)}): ${p.eg}.</li>`).join('')}</ul>
      <p>Cremona’s workshops gave the world the violins of the Amati family and of Antonio Stradivari, and the city still has dozens of makers (${it('liutai')}) working by hand. In ${M.VIOLIN.year} UNESCO added ${it("il saper fare liutario di Cremona")}, the traditional violin craftsmanship of Cremona, to its list of the intangible cultural heritage of humanity. That listing is evidence of a perspective: the knowledge in the makers’ hands is treated as something to protect, not only the instruments they make.</p>
      <p>This is the move the presentation rubric rewards. ‘The violin is made of wood’ describes a product. ‘Makers train apprentices in the workshop for years’ adds a practice. ‘The craft was listed as heritage, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("A Cremona i liutai costruiscono ancora i violini a mano, come nelle botteghe di Stradivari.", "Escucha: una oración sobre Cremona")}`,
    cam: { target: [ST.ppp, 1.4, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Un instrumento sobre una perspectiva",
  },
  {
    kicker: '3.2 · data points', title: "Leer los datos", sub: "una gráfica y el informe que habla de ella",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="it">${M.SURVEY.title}</th><th>%</th></tr>${M.SURVEY.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas):</p>
      ${say(M.REPORT, "Escucha el informe", 'report')}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${it("Quale percentuale di giovani ascolta il rock?")} (${M.SURVEY.rows[2][1]}%).</li>
        <li><b>A comparison</b>: the report says pop and rap are ${it("quasi alla pari")}, and the chart shows why: ${M.SURVEY.rows[0][1]}% against ${M.SURVEY.rows[1][1]}%, a gap of ${M.SURVEY.rows[0][1] - M.SURVEY.rows[1][1]} points.</li>
        <li><b>What the numbers don’t say</b>: the chart puts opera (red) at ${M.SURVEY.rows[M.CHART_KEY][1]}%; only the voice tells you young people know it through their families. A question that asks about both sources wants both halves.</li>
      </ul>
      <p>Respondents could choose more than one genre, so the bars add to more than 100%: read each as a share of all those asked. (Opera is no small thing in Italy: in 2023 UNESCO listed the practice of opera singing in Italy as intangible heritage.)</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "La barra de la que habla el reportaje",
  },
  {
    kicker: '3.3 · patterns and trends', title: "Patrones y tendencias", sub: "qué cambia y cuándo da un giro",
    body: `
      <p class="lede">Una tendencia es la dirección que siguen muchos datos juntos. Las preguntas de tendencia piden saber hacia dónde, cuándo giró y cuánto.</p>
      <p>La figura muestra seis años de visitantes de un museo municipal, en miles (hipotético):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>Léela como una historia con un giro. Los visitantes bajaron de ${T.v[0]} mil a ${T.v[lo]} mil en ${T.years[lo]} (rojo), luego subieron cada año y superaron el nivel de ${T.years[0]} en ${T.years[up]}.</p>
      <p>Conviene aprender el italiano de las tendencias como un conjunto:</p>
      <ul>
        <li>${it("aumentare, salire, crescere")} (subir); ${it("diminuire, scendere, calare")} (bajar); ${it("rimanere stabile")} (mantenerse estable).</li>
        <li>${it("raggiungere il punto più alto / più basso")} (alcanzar el máximo / tocar fondo); ${it('superare')} (superar); ${it('riprendersi')} (recuperarse).</li>
        <li>${it("il doppio, la metà, un terzo")}; ${it("del 20%")} (en un 20%); ${it("sette su dieci")} (siete de cada diez).</li>
      </ul>
      <p>Una opción típica: ${it("Il numero dei visitatori si è ripreso e ha superato il livello precedente.")} Verdadero aquí. Sus trampas: ${it("è diminuito costantemente")} (bajó solo una vez) y ${it("è rimasto stabile")} (nunca lo hizo).</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "Una caída, luego una recuperación",
  },
  {
    kicker: '3.4 · how an article is organized', title: "Cómo se construye un artículo", sub: "gancho, contexto, desarrollo, voz, conclusión",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${it("Come è organizzato l’articolo?")} or ${it("Qual è la funzione della terza frase?")}</p>
      <p>An article written for Atlas (the mural and Marta are hypothetical; Orgosolo is real):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="it">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps sideways to Orgosolo, a town in the mountains of Sardinia whose house walls have carried murals since the late 1960s, telling the town’s history and its struggles. Its function is not to teach you about Sardinia; it gives the new mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${it("prima… poi… infine")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 32 }, lit: 'article', look: {}, scene: 'article',
    fig: "Cada oración y su función",
  },
  {
    kicker: '3.5 · literary text', title: "Un texto literario", sub: "Collodi y la forma de un comienzo",
    body: `
      <p class="lede">El texto literario es un tipo de tarea de lectura: un poema, un cuento, una escena. Las preguntas piden qué significa y cómo está construido.</p>
      ${verse(M.POEM.lines, M.POEM.who)}
      <p>(“Había una vez… ‘¡Un rey!’, dirán enseguida mis pequeños lectores. No, niños, se equivocan. Había una vez un pedazo de madera. No era una madera fina, sino un simple leño del montón de leña, de esos que en invierno se ponen en las estufas y en las chimeneas para encender el fuego y calentar las habitaciones.”)</p>
      ${say(M.POEM.lines.slice(0, 3).map(l => ['A', l.replace(/^— /, '')]), "Escucha el comienzo", 'lecture')}
      <p>Carlo Collodi (seudónimo de Carlo Lorenzini, de Florencia) publicó <i>Pinocchio</i> como libro en 1883. Sus primeras líneas están construidas como una <b>inversión</b>, dibujada en la figura como pasos: la fórmula del cuento de hadas ${it("C’era una volta")} crea una expectativa (azul), los lectores imaginados la completan con un rey y el narrador la derriba (rojo): no un rey, un pedazo de madera, y además uno corriente.</p>
      <p>Preguntas sobre un pasaje como este:</p>
      <ul>
        <li>${it("Che cosa si aspettano i lettori all’inizio?")} El comienzo de un cuento de hadas, con un rey.</li>
        <li>${it("Qual è l’effetto della frase «No, ragazzi, avete sbagliato»?")} Sorprende al lector y hace del narrador una voz juguetona que habla directamente a los niños.</li>
        <li>Vocabulario de literatura: ${it("il narratore")}, ${it("il racconto")}, ${it("il tono")}, ${it("la metafora")}, ${it("il verso")} (un verso), ${it("la strofa")} (estrofa).</li>
      </ul>`,
    cam: { target: [ST.poem + 1, 2.3, 0], az: -6, el: 8, dist: 30 }, lit: 'climb', look: {}, scene: 'poem',
    fig: "Una expectativa y luego una inversión",
  },
  {
    kicker: '3.6 · promotional material', title: "Un cartel", sub: "titular, detalles y llamado a la acción",
    body: `
      <p class="lede">El material promocional está hecho para que hagas algo. Su estructura casi siempre es la misma: un titular que atrae, detalles que informan, una llamada a actuar.</p>
      <p>Un cartel escrito para Atlas (el festival es hipotético):</p>
      ${passage(M.POSTER.lines)}
      <p>El titular (azul) nombra el evento; las líneas 3 a 5 son los datos que necesita el lector (cuándo, dónde, cuánto cuesta, qué hay para los niños); la línea ${M.POSTER.call + 1} (roja) es la llamada a actuar: ${it(M.POSTER.lines[M.POSTER.call])} Fíjate en el ${it('tu')} informal (${it("Suoni…? Iscriviti!")}): el cartel habla a sus vecinos como a amigos.</p>
      <p>Las preguntas sobre carteles se centran en el público (${it("A chi si rivolge?")}: músicos y familias del barrio), el propósito, los detalles y la inferencia: ${it("fino a esaurimento posti")} (hasta agotar los lugares) sugiere que conviene llegar temprano.</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "Lo que te pide el cartel",
  },
  {
    kicker: '3.7 · relative pronouns', title: "Unir ideas con che", sub: "los pronombres relativos como cohesión",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${it(M.REL.a)} ${it(M.REL.b)} In the figure the repeated ${it("Artemisia Gentileschi")} (red) gives way to ${it('che')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${it(M.REL.joined.join(' '))}</p>
      <p>(The verbs are in the ${it("passato remoto")}, the tense of history and biography: ${it('nacque')}, was born; ${it('dipinse')}, painted.)</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="it">${r}</td><td>${e}</td><td lang="it">${x}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Che")} covers most cases, people and things alike, but never after a preposition: there Italian uses ${it('cui')} (${it("la città in cui vivo")}, ${it("l’amico a cui scrivo")}).</li>
        <li>${it("Quello che")} or ${it("ciò che")} refers to an idea, not a noun: ${it("Quello che mi ha sorpreso è il colore.")}</li>
        <li>In ${it("il cui")} the article agrees with what is owned, not with the owner: ${it("un artista le cui opere")}.</li>
      </ul>
      <p>The rubric’s organization row names relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 66 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "Dos oraciones se vuelven una",
  },
  {
    kicker: '3.8 · transitions', title: "Transiciones", sub: "palabras que le dicen al oyente adónde vas",
    body: `
      <p class="lede">Las transiciones son señales: cada una le dice al oyente cómo se relaciona la idea siguiente con la anterior. El tablero las agrupa por función, una fila a la vez.</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="it">${t.it.join(', ')}</td></tr>`).join('')}</table>
      <p>Dos advertencias:</p>
      <ul>
        <li>${it("Anche se")} une cláusulas dentro de una oración (${it("Anche se è caro, ne vale la pena.")}); ${it('tuttavia')} suele iniciar una nueva después de un punto o un punto y coma.</li>
        <li>${it("Poiché")} da una razón; ${it('perciò')} y ${it('quindi')} dan un resultado después de ella.</li>
      </ul>
      <p>Para una presentación, añade las transiciones que estructuran una charla: ${it("Prima di tutto…")}, ${it("Un altro fattore importante è…")}, ${it('Infine…')}, ${it("Per concludere…")}. Dichas en voz alta, hacen lo que hacen los párrafos en el papel.</p>
      ${one("Prima di tutto, la musica riflette la storia della comunità. Inoltre, unisce diverse generazioni. Tuttavia, oggi deve competere con altri generi.", "Escucha: transiciones en una exposición")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "Transiciones, una función a la vez",
  },
  {
    kicker: '3.9 · comparisons', title: "Comparar", sub: "più, meno y come",
    body: `
      <p class="lede">La comparación es la gramática de describir el arte: este edificio, aquel estilo, antes y ahora.</p>
      <p>En la figura la catedral (azul) cambia de altura junto al museo, y la línea roja marca la altura del museo:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="it">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Desigualdad: ${it("più / meno + adjetivo + di")} ante un sustantivo o pronombre, que une su artículo (${it("del duomo, della chiesa")}); ${it('che')} cuando comparas dos adjetivos, verbos o frases (${it("più bello che utile")}, ${it("più a Roma che a Milano")}).</li>
        <li>Igualdad: ${it('come')} o ${it("tanto … quanto")}: ${it("alto come il duomo")}, ${it("tanto alto quanto il duomo")}.</li>
        <li>El superlativo: ${it("il / la / i / le + più + adjetivo + di")}: ${it("l’opera più famosa del museo")}.</li>
        <li>Cuatro formas irregulares junto a las regulares: ${M.IRREG.map(([a, b, c]) => `${it(a)} → ${it(b)}, ${it(c)}`).join('; ')}. Para los adverbios, ${it("bene → meglio")}, ${it("male → peggio")}.</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "Más alto, igual de alto, menos alto",
  },
  {
    kicker: '3.10 · register', title: "Registro", sub: "un amigo, o un jurado",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="it">${r.it}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.it, `Escucha: ${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the vocabulary all move together. To one listener you would choose between ${it('tu')} and ${it("Lei")}; to a group, ${it('voi')} serves friends and a formal audience alike, and the formality is carried by the greeting and the words around it.</p>
      <p>Your Project Presentation is a formal talk to an audience: open with ${it("Buongiorno")} or ${it("Oggi vi presento…")}, not ${it("Ciao ragazzi!")} Avoid slang and fillers (${it("tipo, cioè, boh")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "La distancia es el registro",
  },
  {
    kicker: '3.11 · research strategies', title: "Investigar el proyecto", sub: "de las fuentes a los factores",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project gives you a packet of 6–8 source materials in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${it(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="it">${s}</td><td lang="it">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Italy’, but Naples and its song, Sardinia and its choirs, or Ticino, or Italian Americans in one city.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in Italian and note them</b> (${it("Secondo un articolo di…")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not from general knowledge.</li>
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
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="it">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${it("il patrimonio")}, ${it("la tradizione orale")}, ${it("mi viene la pelle d’oca")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Buongiorno. Oggi vi presento come la canzone napoletana esprime l’identità di una comunità. Parlerò di tre fattori: gli strumenti, i testi delle canzoni e le feste.", "Escucha: una apertura")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "Cinco partes, en el orden en que se dicen",
  },
  {
    kicker: '3.13 · rate and intonation', title: "Ritmo y entonación", sub: "cómo una afirmación se vuelve pregunta",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>In Italian a yes/no question has exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${it(M.TONE.forms[0])} falls at the end; ${it(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "Escucha: la pregunta" : "Escucha: la afirmación")).join(' ')}
      <ul>
        <li>Questions with a question word (${it("Dove…? Perché…?")}) usually fall, like statements.</li>
        <li>The tune is regional. In much of the South, in Naples or Bari, a yes/no question often climbs to a peak and then falls at the end: listen to the whole contour, not only the last syllable.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Double consonants</b> are held a little longer (${it('anno')}, not ${it('ano')}); in a calm pace you have time to say them.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "El tono, sílaba por sílaba",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Italia y la Suiza italiana en relieve de papel.", facts: () => [["sites pinned", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `El ${p.name.toLowerCase()} (${p.it}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one genre could be chosen, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Ópera: la penúltima barra más baja, que el reportaje explica por la memoria familiar.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "La fuente de audio: una reportera y un oyente joven, escrita para Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "El año en que se rompe la tendencia: el punto más bajo, después del cual cada año sube.", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["de nuevo por encima de " + T.years[0], String(T.years[up])]] },
  article: { text: "Un artículo escrito para Atlas, oración por oración: qué hace cada una.", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Collodi, el comienzo de Pinocchio: una fórmula de cuento de hadas, una suposición y una inversión.", facts: () => [['lines', `${M.POEM.lines.length}`], ['device', "expectativa e inversión"]] },
  climb: { text: "La inversión: dos líneas construyen la expectativa de un rey (azul); las dos siguientes entregan un pedazo de madera (rojo).", facts: s => [["lines shown", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.lines.length}`]] },
  poster: { text: "Un cartel escrito para Atlas: titular, detalles, llamado a la acción.", facts: () => [["llamado a la acción", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "Una oración con una cláusula de relativo: che reemplaza al sujeto repetido.", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "La segunda oración. Su sujeto repite el de la primera, así que puede volverse una cláusula relativa.", facts: () => [['', M.REL.b]] },
  transitions: { text: "Transiciones agrupadas por función.", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.it.join(', ')]]; } },
  towers: { text: "Un museo hipotético (izquierda) y una catedral (derecha).", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "La altura del museo, trasladada: por encima, più alto; al mismo nivel, alto come; por debajo, meno alto.", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "El registro como distancia: tu para un amigo, un voi formal para un jurado.", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.it]]; } },
  sources: { text: `Investigación para un tema de práctica: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `La presentación en cinco partes: ${M.PRES.talk} minutos, al menos ${M.PRES.factors} factores.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "Las mismas palabras como afirmación y como pregunta: solo difiere el tono de la última sílaba.", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
