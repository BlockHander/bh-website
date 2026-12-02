// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish is set inside lang="es" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Bécquer's (public domain; source in model.js); every other Spanish
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const one = (t, label = "Escuchar", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="es">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Lengua y cultura", sub: "cómo una lengua lleva a las personas que la hablan",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${es("¿Cómo se influyen la lengua y la cultura entre sí?")}</p>
      <p>Start with one word: <i>you</i>. Spanish has several, and which one a speaker uses says where they are from and how close they feel to you. The figure maps two of them:</p>
      <ul>
        <li><b>${es("Vos")}</b> (red) is the everyday informal <i>you</i> in Argentina, Uruguay, Paraguay and most of Central America, and is heard beside ${es('tú')} in parts of Colombia, Chile, Bolivia, Ecuador and Venezuela (the small red tiles: by region or by register, not everywhere), and in pockets elsewhere, such as Chiapas in Mexico.</li>
        <li><b>${es("Vosotros")}</b> (blue) is the informal plural <i>you</i> of Spain. In the Americas, ${es('ustedes')} serves for every group, friends or strangers.</li>
      </ul>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write Spanish’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'general', look: {}, scene: 'map',
    fig: "Dónde se dicen vos y vosotros",
  },
  {
    kicker: '2.1 · tú and usted', title: "El registro como distancia", sub: "la misma pregunta a tres oyentes",
    body: `
      <p class="lede">El registro es qué tan formal eres con alguien, y en español está incorporado en el verbo. La figura lo dibuja como distancia.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="es">${x.form}</td><td lang="es">${x.es}</td></tr>`).join('')}</table>
      <p>La misma pregunta, tres distancias. A un amigo, la brecha es pequeña: ${es('tú')}, ${es('vienes')}. A una vecina mayor se amplía: ${es('usted')}, que lleva el verbo en tercera persona (${es('viene')}). Para la directora se amplía otra vez, con un título (${es("señora directora")}) además de ${es('usted')}.</p>
      <p>El registro también es una pista cuando lees. Un texto que se dirige a su lector con ${es('tú')} (${es("¿Vienes a estudiar…?")}) apunta a jóvenes o a pares; uno que usa ${es('usted')} (${es("Estimado cliente, le informamos…")}) es formal, a menudo de una empresa o una institución. Las preguntas sobre el público al que se dirige (${es("¿A quién va dirigido el texto?")}) suelen responderse por la forma de <i>tú</i>.</p>
      <p>Y varía según el lugar. En partes de Colombia y Costa Rica muchas familias usan ${es('usted')} entre sí, como señal de cariño y no de distancia. La regla no es «usted es frío»; es «escucha primero, luego iguala».</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "La distancia es el registro",
  },
  {
    kicker: '2.2 · vos and vosotros', title: "Cinco maneras de decir tú", sub: "tú, vos, usted, vosotros, ustedes",
    body: `
      <p class="lede">Oirás las cinco en el examen, cuyas fuentes vienen de todo el mundo hispanohablante. Necesitas reconocerlas todas y usar un solo sistema de forma coherente tú mismo.</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="es">${v}</th>`).join('')}<th>uso</th></tr>${M.YOU.map((y, r) => `<tr><td lang="es">${y}</td>${M.FORMS[r].map(f => `<td lang="es">${f}</td>`).join('')}<td>${M.WHERE[r]}</td></tr>`).join('')}</table>
      <ul>
        <li>Las formas de ${es('vos')} en el presente llevan el acento en la terminación: ${es('hablás')}, ${es('comés')}, ${es('vivís')}; y ${es("vos sos")} para <i>tú eres</i>.</li>
        <li>${es("Usted")} y ${es('ustedes')} toman las formas de tercera persona, porque históricamente eran títulos: ${es("vuestra merced")}, <i>su merced</i>.</li>
        <li>La fila de ${es('vosotros')} (azul en la figura) es solo de España: ${es("¿Vosotros sois de Madrid?")}</li>
      </ul>
      <p>Para tu propia expresión oral y escrita, cualquier variedad es correcta; mezclarlas en una misma oración no lo es. Elige ${es('tú')} (o ${es('vos')}) para los amigos y ${es('usted')} para lo formal, y conserva los verbos y pronombres que van con tu elección (${es('te')} con ${es('tú')}, ${es('le/lo/la')} con ${es('usted')}).</p>
      ${one("¿Vos sos de Buenos Aires? ¡Qué bueno! ¿Y qué querés hacer este fin de semana?", "Escucha: vos, desde Argentina", 'es-AR')}`,
    cam: { target: [ST.vos, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'you', look: {}, scene: 'vos',
    fig: "Cinco formas, una fila a la vez",
  },
  {
    kicker: '2.3 · the intended audience', title: "¿Para quién es?", sub: "un artículo y una gráfica",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="es">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${es("¿Vienes a estudiar a Medellín?")} It speaks to a student arriving from elsewhere, as ${es('tú')}, and gives advice (${es("Nuestro consejo…")}). Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Almost everyone (${M.CHART.rows[0][1]}%) uses ${es('usted')} with strangers, but ${M.CHART.rows[3][1]}% also use it with their parents: the article’s ${es('usted')} of affection, measured.</p>`,
    cam: { target: [ST.article + 3.5, 2.2, 0], az: -6, el: 12, dist: 60 }, lit: 'article', look: {}, scene: 'article',
    fig: "La línea que nombra a su lector",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "Dos puntos de vista", sub: "un informe de audio",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "Escucha el informe", kind: 'report' })}
      <p>A radio report written for Atlas, voiced from Spain: should Spanish say ${es("correo electrónico")} or ${es('email')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${es(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${es("No me preocupa nada")} and ${es("más vivo que nunca")}; the writer says ${es("A mí sí me preocupa")} and ${es("Es pura pereza")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${es("lo importante es que todos nos entiendan")}).</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${es("optimista, preocupado, crítico, entusiasta, indiferente, nostálgico, irónico, objetivo")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "Dos opiniones, un lazo",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "El tono en un poema", sub: "Bécquer, Rima LIII",
    body: `
      <p class="lede">El Texto literario es un tipo de tarea de lectura: un poema, un cuento, una escena. Las preguntas de tono piden qué siente la voz, y la evidencia está tanto en la forma como en las palabras.</p>
      ${verse(M.POEM.lines)}
      <p>Gustavo Adolfo Bécquer (1836–1870) escribió los poemas de amor más citados en español; las Rimas salieron un año después de su muerte. Verso a verso: las oscuras golondrinas volverán a colgar sus nidos en tu balcón (azul en la figura), pero las que detuvieron su vuelo a contemplar tu hermosura y mi dicha, las que aprendieron nuestros nombres, ${es("ésas… ¡no volverán!")} (rojo).</p>
      <p>El tono es nostálgico y resignado, y la estructura lo logra. Cada estrofa promete un regreso (${es('volverán')}) y la siguiente lo quita (${es("no volverán")}). Los puntos suspensivos (${es('Ésas…')}) son una pausa antes del golpe. Fíjate en la ortografía antigua: las ediciones de Bécquer escribían el pronombre ${es('a')} con tilde, ${es('á')}; hoy no la lleva.</p>`,
    cam: { target: [ST.poem, 3.2, 0], az: -6, el: 8, dist: 32 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "Lo que vuelve y lo que no",
  },
  {
    kicker: '2.6 · preterite and imperfect', title: "Contar una historia", sub: "la escena en imperfecto, los hechos en pretérito",
    body: `
      <p class="lede">Todo relato en español usa dos tiempos del pasado a la vez. El imperfecto pinta la escena; el pretérito hace avanzar la trama.</p>
      ${passage(M.STORY.map(x => x.es))}
      ${one(M.STORY.map(x => x.es).join(' '), "Escucha la historia")}
      <p>En la línea de tiempo de la figura, los imperfectos son tramos (azul): ${M.STORY.filter(x => x.span).map(x => es(x.verb)).join(', ')} estaban ocurriendo, sin principio ni fin a la vista. Los pretéritos son postes (rojo): ${M.STORY.filter(x => x.at !== undefined).map(x => es(x.verb)).join(', ')} ocurrieron, uno tras otro, dentro de la escena.</p>
      <ul>
        <li><b>Imperfecto</b>: fondo, descripción, hora y clima (${es("era, hacía frío")}), lo que estaba en curso (${es('preparaba')}), lo que solía ocurrir.</li>
        <li><b>Pretérito</b>: hechos terminados en secuencia, sobre todo después de ${es("de repente")}.</li>
      </ul>
      <p>La última línea tiene ambos: ${es("entró mi prima, que llegaba de Madrid")}. Ella entró (un hecho); venía de Madrid (el fondo de ese hecho). Al leer, el cambio te dice cuándo empieza la acción; al escribir, usarlo bien muestra la variedad de estructuras que premia la fila de dominio del idioma.</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "Tramos y postes",
  },
  {
    kicker: '2.7 · the two past tenses', title: "Formar el pasado", sub: "celebrar, en pretérito y en imperfecto",
    body: `
      <p class="lede">La tabla conjuga un verbo regular en ambos tiempos del pasado, una persona a la vez.</p>
      <table class="data"><tr><th></th><th lang="es">pretérito</th><th lang="es">imperfecto</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="es">${p}</td><td lang="es">${M.PRET[i]}</td><td lang="es">${M.IMPF[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>El pretérito lleva tilde en ${es('yo')} y ${es('él')}: ${es("celebré, celebró")}. Sin ella, ${es('celebro')} es presente.</li>
        <li>El pretérito de ${es('nosotros')} es igual al presente (${es('celebramos')}); el contexto decide.</li>
        <li>En los verbos ${es('-er')} y ${es('-ir')} el imperfecto termina en ${es('-ía')}: ${es("comía, vivíamos")}. Solo tres verbos son irregulares en el imperfecto: ${es("ser (era), ir (iba), ver (veía)")}.</li>
      </ul>
      <p>Palabras que señalan cada tiempo:</p>
      <table class="data"><tr><td>pretérito</td><td lang="es">${M.CUES.preterite.join(', ')}</td></tr><tr><td>imperfecto</td><td lang="es">${M.CUES.imperfect.join(', ')}</td></tr></table>
      <p>Las señales ayudan, pero decide el significado: ${es("Cada año celebrábamos la Nochebuena en casa de los abuelos, pero ese año la celebramos en Madrid.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'pastboard', look: {}, scene: 'past',
    fig: "Celebré, celebraba",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "Modismos", sub: "expresiones que significan más que sus palabras",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="es">${d.es.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${es("Me tomó el pelo")}: he took my hair?), look for the figurative one.</p>
      <p>Some expressions change with the country. One exclamation, <i>how cool!</i>, five ways:</p>
      <table class="data">${M.COOL.map(([e, w]) => `<tr><td lang="es">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${es("¡Qué guay!")} is fine in a conversation and out of place in an argumentative essay, where ${es("sin lugar a dudas")} or ${es("cabe destacar que")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "Cinco modismos, uno por uno",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "Una cosa, tres palabras", sub: "El español en el mundo",
    body: `
      <p class="lede">El español es una sola lengua con vocabularios regionales. Las fuentes del examen vienen de muchos países, así que lo mismo puede tener nombres distintos en dos fuentes de un mismo conjunto.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="es">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>Dos advertencias. Una palabra puede significar cosas distintas en lugares distintos: ${es('camión')} es un camión en todas partes, y en México también un autobús urbano. Y las palabras regionales no son errores: el CED te pide entender ‘a variety of speakers of the target language’, no un solo estándar.</p>
      <p>Para tu propia escritura, elige una variedad y mantente en ella, y cuando no conozcas una palabra regional, descríbela (circunlocución, Capítulo 1).</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "Una fila a la vez",
  },
  {
    kicker: '2.10 · written conventions', title: "Escribirlo bien", sub: "signos de interrogación, tildes, minúsculas",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${es(M.MARKS.wrong.join(' '))} → ${es(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${es(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>¿ and ¡</b> open every question and exclamation, where it begins, even mid-sentence: ${es("Si llueve, ¿vamos al cine?")}</li>
        <li><b>Question words take an accent</b> when they ask, directly or indirectly: ${es('¿Qué?')}, ${es("No sé dónde está")}; not when they don’t: ${es("El libro que leí")}.</li>
        <li><b>Small letters</b> for days, months, languages and nationalities: ${es("el lunes, en mayo, el español, los mexicanos")}. Countries and cities stay capitalized: ${es("México")}.</li>
        <li><b>Accents that tell words apart</b>: ${es("tú/tu, él/el, sí/si, más/mas")}.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for ¿, ¡ and accents takes a minute.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "Una marca a la vez",
  },
  {
    kicker: '2.11 · organization', title: "Un ensayo, organizado", sub: "párrafos y las palabras que los unen",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="es">${e.es}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="es">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${es('además')} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "Cinco párrafos, repartidos",
  },
  {
    kicker: '2.12 · integrating sources', title: "Tejer las fuentes", sub: "cada fuente unida a una afirmación",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td>${x.name} (${x.kind})</td><td lang="es">${x.claim}</td><td lang="es">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or author, as the prompt allows.</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${es("Esto demuestra que…")}, ${es("Por lo tanto,…")}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${es("Aunque la Fuente 2 afirma que…, …")}).</li>
      </ul>
      <p>The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 2, 1.6, 0], az: -4, el: 14, dist: 50 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Fuentes unidas a afirmaciones",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "Una comparación cultural", sub: "costumbres y celebraciones",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row:</p>
      <table class="data"><tr><th></th><th lang="es">${M.COMPARE.left}</th><th lang="es">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="es">${r.l}</td><td lang="es">${r.r}</td></tr>`).join('')}</table>
      <p>A comparison earns credit when it goes past the list to a perspective. Both traditions give children gifts from visitors who come in the night; in Spain the gifts arrive on Epiphany, so the season of celebration runs on to January 6. A comparison sentence: ${es("En España, los niños reciben los regalos el 6 de enero, mientras que en Estados Unidos los abren el 25 de diciembre; en los dos países, sin embargo, la noche anterior es la más esperada.")}</p>
      <p>Useful structures: ${es("mientras que, en cambio, al igual que, a diferencia de, tanto … como, más … que")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 54 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Dos celebraciones, unidas fila por fila",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "El mundo atlántico. El español dice «tú» de manera distinta a cada lado, y dentro de cada país.", facts: () => [["formas de «tú»", `${M.YOU.length}`]] },
  general: { text: "El voseo es general: vos es el «tú» informal de todos los días, al hablar y a menudo al escribir.", facts: () => [['countries', M.VOSEO.general.join(', ')]] },
  partial: { text: "Voseo solo en algunas regiones o registros, junto a tú (dibujado con fichas más pequeñas: no todo el país).", facts: () => [['countries', M.VOSEO.partial.join(', ')]] },
  spain: { text: "Vosotros: el plural informal de «tú» en España. Latinoamérica usa ustedes para todo grupo.", facts: () => [['example', "¿Vosotros sois de Madrid?"]] },
  pair: { text: "Un hablante y un oyente: la distancia entre ellos es el registro, que depende de quién es el oyente.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  you: { text: "Las cinco formas de «tú» en el presente de hablar, comer y ser.", facts: s => { const k = M.turn(s, 'vos', M.YOU.length).k; return [[M.YOU[k], M.FORMS[k].join(', ')], ['used', M.WHERE[k]]]; } },
  article: { text: "Un artículo escrito para Atlas, para estudiantes que llegan a Medellín: su primera línea nombra a su lector.", facts: () => [['audience', "estudiantes que vienen a estudiar, tratados de tú"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Dos puntos de vista de un reportaje de audio escrito para Atlas, y el punto que comparten (el lazo rojo).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["coinciden", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}: las dos primeras estrofas. Azul: lo que volverá; rojo: lo que no.`, facts: () => [['tone', "nostálgico, resignado"], ['published', `${M.POEM.year}`]] },
  timeline: { text: "Una noche en una línea de tiempo, desde el primer momento de la Nochebuena hasta el último.", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "La escena, en imperfecto: lo que estaba ocurriendo, sin principio ni fin a la vista.", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.es]) },
  events: { text: "Los hechos, en pretérito: terminados, en orden.", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.es]) },
  pastboard: { text: "Celebrar en pretérito y en imperfecto.", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PRET[k]} · ${M.IMPF[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.es.join(' ')}: palabra por palabra, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "Una misma cosa, las palabras de tres países: España, México y Argentina.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "Una pregunta escrita con prisa, corregida una convención a la vez.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "Los párrafos de un ensayo, cada uno abierto por un conector.", facts: () => M.ESSAY.map(e => [e.part, e.es]) },
  srcs: { text: "Tres fuentes, cada una unida a la afirmación que respalda, y citada.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `Una comparación cultural: ${M.COMPARE.left} y ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
