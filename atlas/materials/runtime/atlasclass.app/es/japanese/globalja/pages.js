// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the article, the conversation, the audio scripts) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced
// through listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Escuchar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const kr = w => M.READ[w] ? rb(w, M.READ[w]) : w;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Contextos globales", sub: "el mundo natural, la historia y cómo se encuentran las comunidades",
    body: `
      <p class="lede">Unit 6 asks how global phenomena reach families and communities, what individuals can do about them, and how complex issues can be addressed.</p>
      <p>The figure pins Japan’s natural World Heritage sites in the order UNESCO inscribed them, from the far north to the subtropical south:</p>
      <table class="data">${M.SITES.map(s => row([`${s.year}`, ja(rb(s.ja, s.read)), s.name, s.what])).join('')}</table>
      <p>Unit 6 is the course’s last unit and draws on every interpretive objective, from details to inference; for speaking and writing it adds citing sources and the three cultural objectives: describing, comparing and reflecting on significance. Its contexts: global communication, the natural world, history, policy and planning, and transportation.</p>
      <p>Its free-response tasks are the Project Presentation and the Project Q&A, where a cultural comparison is part of the score.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 66, dist: 90 }, lit: 's2', look: {}, scene: 'map',
    fig: "Patrimonio Mundial natural en Japón",
  },
  {
    kicker: '6.1 · cultural products, practices, perspectives', title: "もったいない", sub: "el pesar por el desperdicio y lo que lleva a hacer a la gente",
    body: `
      <p class="lede">Los problemas globales llegan a una comunidad a través de sus propios valores. La conversación de Japón sobre el desperdicio gira en torno a una palabra.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p>El <b>producto</b> (azul) es ${ja(rb('風呂敷', 'ふろしき'))}: un cuadrado de tela envuelve un regalo, una lonchera o dos botellas, y se pliega para usarse de nuevo. La <b>práctica</b> es envolver y transportar en tela, y sus parientes modernos: llevar tu propia bolsa, llevar una botella de agua. Debajo de ambos (rojo) está la <b>perspectiva</b> que nombra ${ja('もったいない')}: es una lástima desperdiciar algo que todavía sirve.</p>
      <p>En una presentación vale la pena explicar la palabra, no solo nombrarla: ${ja('「もったいない」という言葉には、物を大切にする気持ちが表れています。')} (La palabra muestra un sentimiento de tratar las cosas con cuidado.) Esa oración vincula la práctica con la perspectiva, que es lo que puntúa la fila de comprensión cultural.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "La reutilización apoyada en もったいない",
  },
  {
    kicker: '6.2 · audio and chart', title: "Audio y gráfico", sub: "lo que hace la gente por el medio ambiente",
    body: `
      <p class="lede">Identify data points, patterns and trends, and connect them with what the audio adds.</p>
      <p>The chart, a hypothetical survey of ${M.SURVEY.n.toLocaleString('en-US')} adults (more than one answer allowed, so the bars add to more than 100%):</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${say(M.REPORT, "Escucha el informe", 'report')}
      <p>The report turns the bars into words: ${M.SURVEY.rows[0][2]}% is ${ja('八割を超えました')} (over eight in ten), ${M.SURVEY.rows[1][2]}% is ${ja('約八割')}, and ${M.SURVEY.rows[4][2]}% is ${ja('四人に一人ほど')} (about one in four). It also gives the cause the chart can’t: the bag row (red) grew after plastic shopping bags began to cost money in ${M.BAG}, a national policy since July 1 of that year.</p>
      <p>A trend question asks what changed and why: ${ja('〜てから、大きく増えました')} (has risen sharply since …).</p>`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "La barra que explica el reportaje",
  },
  {
    kicker: '6.3 · point of view', title: "Una conversación", sub: "dos amigos, dos puntos de vista",
    body: `
      <p class="lede">Determine point of view, perspective, tone or attitude. A Conversation set asks what each speaker thinks and how they feel.</p>
      <p>Two high-school friends, written for Atlas. Ken’s lines are red in the figure, Mai’s blue:</p>
      ${say(M.TALK.map(t => [t.who ? 'B' : 'A', t.ja]), "Escucha la conversación")}
      ${passage(M.TALK.map(t => `${M.SPEAKERS[t.who].ja}：${t.ja}`))}
      <ul>${M.SPEAKERS.map(s => `<li><b>${s.en}</b>: ${s.view}.</li>`).join('')}</ul>
      <p>Attitude lives in small words: ${ja('えっ、本当？')} is surprise; ${ja('ちょっと心配だな')}, gentle worry (${ja('ちょっと')} softens it); ${ja('確かに')} (that’s true) concedes a point before ${ja('でも')} turns back to his own view. The plain forms and ${ja('〜んだ')}, ${ja('〜よ')}, ${ja('〜な')} tell you they are friends.</p>`,
    cam: { target: [ST.talk, 1, -1], az: 0, el: 52, dist: 24 }, lit: 'lines', look: {}, scene: 'talk',
    fig: "Dos puntos de vista, línea por línea",
  },
  {
    kicker: '6.4 · organizing structures', title: "Cómo se construye un artículo", sub: "problema, causa, esfuerzos, la opinión del autor",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Most articles on global issues follow one shape.</p>
      <p>An article written for Atlas. ${ja(M.ARTICLE.title)}</p>
      ${passage(M.ARTICLE.lines)}
      <table class="data">${M.ARTICLE.parts.map(p => row([p.name, (p.lines.length > 1 ? `sentences ${p.lines.map(l => l + 1).join(', ')}` : `sentence ${p.lines[0] + 1}`)])).join('')}</table>
      <p>The figure lights the parts in order. The signals are worth knowing: ${ja('〜と言われている')} (it is said that) reports a cause from others; ${ja('しかし')} turns from what has been done to what the writer thinks; ${ja('〜だろう')} (probably) marks the writer’s own judgment.</p>
      <p>The question that follows is often ‘How is the article organized?’ or ‘What is the purpose of the last sentence?’ Here: it presents a problem, explains its cause, describes efforts, then argues they are not enough without individual action.</p>`,
    cam: { target: [ST.article, 2.6, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'article',
    fig: "Las partes del artículo, en orden",
  },
  {
    kicker: '6.5 · citing sources', title: "Según…", sub: "〜によると、〜そうです",
    body: `
      <p class="lede">Reference and cite sources appropriately. In Japanese one pattern does it, and it frames the whole sentence.</p>
      <p>Put the source first with ${ja('によると')} (according to) and end the claim with ${ja('そうです')} (I hear, it is reported), after the plain form. In the figure the source (blue) and the claim change; the frame (red) stays:</p>
      <table class="data">${M.CITE.map(c => row([ja(`${c.src}によると、${c.claim.join('')}そうです。`), `Según ${c.en}, ${c.cen}.`])).join('')}</table>
      <ul>
        <li>This ${ja('そうです')} (hearsay) follows the plain form: ${ja('降るそうです')}. Don’t confuse it with ${ja('降りそうです')} (it looks like rain), which follows the stem.</li>
        <li>For a source you are presenting from: ${ja('資料2によると')}, ${ja('この調査では')}, ${ja('〜の記事に書いてあったように')}.</li>
      </ul>
      <p>On the Project Presentation, citing your sources is part of task execution; the CED’s project asks you to draw on the source packet. One ${ja('によると')} per factor is a good habit.</p>`,
    cam: { target: [ST.cite, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'cite', look: {}, scene: 'cite',
    fig: "Una fuente, una afirmación, un marco",
  },
  {
    kicker: '6.6 · register', title: "Tres distancias", sub: "simple, cortés, honorífico",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. In Japanese the register is in the verb.</p>
      <p>The figure asks one question (“Are you going?”) at three distances; the gap between the two people (red) is the register:</p>
      <table class="data">${M.LEVELS.map(l => row([l.name, ja(l.ja), l.to])).join('')}</table>
      <p>${ja('です・ます')} is the safe default for the exam: the Project Presentation, the Project Q&A and a reply to a teacher or a stranger all take it. Plain forms are for friends and family (and for writing in an article’s neutral style). Keigo appears when you speak to or about someone you must show respect to: a host family’s guest, a customer, an interviewer.</p>
      <p>The rubric’s language-control row on the Email Response names register outright: a reply that shifts between plain and polite loses a point there.</p>`,
    cam: { target: [ST.reg, 1.4, 0], az: 0, el: 22, dist: 32 }, lit: 'register', look: {}, scene: 'reg',
    fig: "La misma pregunta a tres distancias",
  },
  {
    kicker: '6.7 · honorific and humble verbs', title: "Sonkeigo y kenjōgo", sub: "verbos especiales para ellos y para ti",
    body: `
      <p class="lede">El keigo tiene dos mitades. ${ja(rb('尊敬語', 'そんけいご'))} (honorífico) es para las acciones de la persona a quien respetas; ${ja(rb('謙譲語', 'けんじょうご'))} (humilde) es para tus propias acciones hacia ella.</p>
      <table class="data"><tr><th></th><th>simple</th><th>honorífico</th><th>humilde</th></tr>${M.KEIGO.map(k => row([k.en, ja(k.v), ja(kr(k.son)), ja(kr(k.ken))])).join('')}</table>
      <p>El tablero ilumina un verbo a la vez, el honorífico en rojo y el humilde en azul. La mayoría de los verbos sin una forma especial siguen dos patrones: honorífico ${ja('お＋stem＋になる')} (${ja('お待ちになる')}, esperar), humilde ${ja('お＋stem＋する')} (${ja('お持ちする')}, se lo llevo yo).</p>
      <ul>
        <li>${ja('先生は何を召し上がりますか。')} ¿Qué va a tomar, sensei? (su acción: honorífico)</li>
        <li>${ja('私はコーヒーをいただきます。')} Tomaré un café. (mi acción: humilde)</li>
      </ul>
      <p>El examen no te pedirá producir mucho keigo, pero sí se evalúa leerlo: los anuncios, las cartas de organizaciones y los textos promocionales lo usan, y ${ja('いらっしゃる')} o ${ja('申す')} pueden esconder un verbo conocido.</p>`,
    cam: { target: [ST.keigo, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'keigo', look: {}, scene: 'keigo',
    fig: "Seis verbos, de tres maneras",
  },
  {
    kicker: '6.8 · raising and lowering', title: "Arriba y abajo", sub: "¿de quién es la acción?",
    body: `
      <p class="lede">La elección entre honorífico y humilde depende de una pregunta: ¿de quién es la acción?</p>
      <p>En la figura el pedestal del profesor sube en una oración honorífica y luego el tuyo se hunde en una humilde. En ambos casos la distancia entre ustedes crece, y esa distancia es el respeto:</p>
      <table class="data">${M.UPDOWN.map(u => row([ja(u.ja), u.en, u.form])).join('')}</table>
      <ul>
        <li>Nunca uses verbos honoríficos para ti mismo: ${ja('私がいらっしゃいます')} es un error clásico.</li>
        <li>Tu propia familia cuenta como “tú” cuando hablas con personas ajenas (la línea uchi/soto del capítulo 1): ${ja('父が申しておりました')}, dijo mi padre.</li>
        <li>En un correo de negocios o en el anuncio de una tienda, las formas humildes están por todas partes: ${ja('お待ちしております')} (esperamos su visita), ${ja('ご案内いたします')} (le guiaremos).</li>
      </ul>`,
    cam: { target: [ST.updown, 1.6, 0], az: 0, el: 16, dist: 18 }, lit: 'updown', look: {}, scene: 'updown',
    fig: "Eleva al otro, o rebájate tú",
  },
  {
    kicker: '6.9 · comparison', title: "Comparar", sub: "より, のほうが, 一番",
    body: `
      <p class="lede">Las comparaciones sostienen la mayor parte de la conversación cultural y global: qué es más grande, más antiguo, mejor, más común.</p>
      <p>La figura eleva a escala las tres montañas más altas de Japón:</p>
      <table class="data">${M.PEAKS.map(p => row([ja(rb(p.ja, p.read)), p.en, `${p.m.toLocaleString('en-US')} m`])).join('')}</table>
      <ul>
        <li>Dos cosas: ${ja('富士山は北岳より高いです。')} El monte Fuji es más alto que el Kitadake. (${ja('より')} = que, después de aquello con lo que se compara.)</li>
        <li>Preguntar: ${ja('北岳と奥穂高岳と、どちらのほうが高いですか。')} — ${ja('北岳のほうが、少し高いです。')} (por ${M.PEAKS[1].m - M.PEAKS[2].m} m)</li>
        <li>Tres o más: ${ja('日本の山の中で、富士山が一番高いです。')} De las montañas de Japón, el Fuji es la más alta (rojo).</li>
        <li>Lo mismo: ${ja('〜と同じぐらい')} (casi tan … como); no tan: ${ja('〜ほど…ない')} (${ja('奥穂高岳は富士山ほど高くない')}).</li>
      </ul>
      <p>Estas son las herramientas de una comparación cultural (página siguiente) y de la pregunta de comparación de las Preguntas y respuestas.</p>`,
    cam: { target: [ST.compare, 2.8, 0], az: -8, el: 16, dist: 34 }, lit: 'peaks', look: {}, scene: 'compare',
    fig: "Más alta, y la más alta",
  },
  {
    kicker: '6.10 · cultural comparison', title: "Comparar comunidades", sub: "la escuela en Japón y en EE. UU.",
    body: `
      <p class="lede">Compare cultural products, practices and perspectives among distinct communities. The figure ties four points of school life across two columns.</p>
      <table class="data"><tr><th></th><th>Japan</th><th>US</th></tr>${M.COMPARE.map(c => row([c.topic, ja(c.jp), c.us])).join('')}</table>
      <p>A good comparison does three things: names the point, says how it is similar or different, and explains why. ${ja('日本の学校では、生徒が自分で教室を掃除します。アメリカでは、たいてい学校の職員が掃除します。日本では、自分たちが使う場所は自分たちできれいにするという考え方があるからだと思います。')}</p>
      <p>The words that build it: ${ja('〜では')} (in …), ${ja('一方')} (on the other hand), ${ja('〜と違って')} (unlike …), ${ja('〜と同じように')} (like …), ${ja('どちらも')} (both). A similarity counts as much as a difference: ${ja('どちらの国でも、放課後の部活動が人気です')}.</p>`,
    cam: { target: [ST.columns, 2, 0], az: 0, el: 22, dist: 40 }, lit: 'compare', look: {}, scene: 'columns',
    fig: "Dos escuelas, unidas punto por punto",
  },
  {
    kicker: '6.11 · organizing an opinion', title: "Una opinión con forma", sub: "postura, razón, ejemplo, conclusión",
    body: `
      <p class="lede">Apply an appropriate organizational structure. For an opinion, four parts in a fixed order do the job in speech and in writing.</p>
      <table class="data">${M.OPINION.map(o => row([ja(o.key), ja(o.ja), o.en])).join('')}</table>
      <p>The figure slides out each part in turn. ${ja('〜と思います')} states the position politely; ${ja('なぜなら〜からです')} gives the reason (or a simple ${ja('〜ので')}); ${ja('たとえば')} brings the example the rubrics ask for; ${ja('だから')} or ${ja('このように')} closes.</p>
      ${one(M.OPINION.map(o => o.ja).join(''), "Escucha: la opinión completa")}
      <p>On the Project Q&A, 40 seconds holds exactly this: one sentence each, and you have answered fully.</p>`,
    cam: { target: [ST.opinion, 1, 0], az: -10, el: 40, dist: 22 }, lit: 'opinion', look: {}, scene: 'opinion',
    fig: "Cuatro partes, en orden",
  },
  {
    kicker: '6.12 · reflecting on significance', title: "Lo que significó", sub: "cuatro momentos de Japón y el mundo",
    body: `
      <p class="lede">Reflect on the significance of cultural products, practices and perspectives. Not what happened, but what it meant to the people it happened to.</p>
      <table class="data">${M.EVENTS.map(e => row([`${e.year}`, ja(rb(e.ja, e.read)), e.en])).join('')}</table>
      <p>The figure raises the dates on a strip. A reflection takes one and says why it mattered: ${ja('一九六四年の東京オリンピックは、戦争の後の日本が世界に戻ったことを示す大会だったと言われています。新幹線もこの年に開業しました。')} (The 1964 Tokyo Olympics are said to have shown Japan’s return to the world after the war; the Shinkansen opened the same year.)</p>
      <p>Reflection language: ${ja('〜にとって大切な意味があった')} (had important meaning for …), ${ja('〜をきっかけに')} (with … as the turning point), ${ja('今でも〜')} (even now …). Hedge a judgment that isn’t yours: ${ja('〜と言われています')}.</p>`,
    cam: { target: [ST.history, 1.4, 0], az: 0, el: 28, dist: 40 }, lit: 'e2', look: {}, scene: 'history',
    fig: "Cuatro fechas y lo que significaron",
  },
  {
    kicker: '6.13 · the Project Q&A', title: "La pregunta de comparación", sub: "cuatro preguntas, una de ellas de comparación",
    body: `
      <p class="lede">En las Preguntas y respuestas del Proyecto, la fila de comprensión cultural pide ‘una comparación cultural o una reflexión sobre la relación entre las perspectivas culturales y los productos y prácticas culturales en al menos una respuesta’. Prepárate para ello.</p>
      <p>Un conjunto de práctica sobre una presentación acerca del medio ambiente, con cada pregunta oída ${M.QA.plays} veces y ${M.QA.seconds} segundos para responder (${M.QA.weight}% del examen, ${M.QA.points} puntos):</p>
      ${say(M.QA.intro, "Escucha: la introducción", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Pregunta ${i + 1}`, kind: 'prompt', plays: M.QA.plays })} <i>${M.QA.en[i]}</i></li>`).join('')}</ol>
      <p>La pregunta 3 pide la comparación de forma directa; la pregunta 4 invita a la reflexión. Una comparación de 40 segundos: ${ja('私の町でもごみを分別しますが、日本ほど細かくありません。日本では「もったいない」という考え方があるので、リサイクルを大切にしていると思います。')}</p>
      <ul>
        <li>Nombra ambas comunidades, da una similitud o una diferencia y explícala con una perspectiva.</li>
        <li>Mantén ${ja('です・ます')}; el interlocutor lo usa.</li>
        <li>Si pierdes el hilo, empieza de nuevo con la estructura: ${ja('私の意見は〜です。なぜなら〜')}.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Preguntas que cruzan el vacío",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Japón, desde Shiretoko en el norte hasta Iriomote en el sur.", facts: () => [["sitios naturales del Patrimonio Mundial", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map((s, i) => [`s${i}`, { text: `${s.name} (${s.ja}): ${s.what}.`, facts: () => [['inscribed', `${s.year}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `El ${p.name.toLowerCase()} (${p.ja}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `Una encuesta a ${M.SURVEY.n.toLocaleString('en-US')} adultos (hipotética): lo que hacen por el medio ambiente. Se permitía más de una respuesta.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: `La fila que explica el reportaje: las bolsas propias, en aumento desde que se cobraron las bolsas de las tiendas en ${M.BAG}.`, facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "La fuente de audio: un reportero y un comprador, escrito para Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  pair: { text: "Ken y Mai, dos amigos: muy cercanos, así que hablan de forma simple.", facts: () => M.SPEAKERS.map(s => [s.en, s.view]) },
  lines: { text: "La conversación, línea por línea: la de Ken en rojo, la de Mai en azul.", facts: s => { const k = M.turn(s, 'talk', M.TALK.length).k; return [[`line ${k + 1}`, M.TALK[k].ja]]; } },
  article: { text: "Un artículo escrito para Atlas: un problema, su causa, los esfuerzos hasta ahora y la opinión del autor.", facts: s => { const u = M.articleU(M.U(s, 'article')); return [['lit', M.ARTICLE.parts.filter((_, i) => u[i] > 0.5).map(p => p.name).join(', ') || "aún nada"]]; } },
  cite: { text: "Citar: la fuente con によると, la afirmación en forma simple y luego そうです.", facts: s => { const c = M.CITE[M.citeU(M.U(s, 'cite')).k]; return [['source', c.src], ['claim', c.claim.join('')]]; } },
  register: { text: "El registro como distancia: cuanto más lejos, más formal el verbo.", facts: s => { const l = M.LEVELS[M.regU(M.U(s, 'reg')).k]; return [[l.name, l.ja], ['to', l.to]]; } },
  keigo: { text: "Los verbos honoríficos elevan la acción de la otra persona; los verbos humildes rebajan la propia.", facts: s => { const k = M.KEIGO[M.turn(s, 'keigo', M.KEIGO.length).k]; return [[k.v, `${k.son} · ${k.ken}`]]; } },
  updown: { text: "¿De quién es la acción? De ellos: honorífico, que los eleva. Tuya: humilde, que te rebaja.", facts: s => { const d = M.UPDOWN[M.updownU(M.U(s, 'updown')).k]; return [['now', d.form]]; } },
  peaks: { text: "Las tres montañas más altas de Japón, dibujadas a escala.", facts: () => M.PEAKS.map(p => [p.en, `${p.m.toLocaleString('en-US')} m`]) },
  compare: { text: "La escuela en Japón (izquierda) y en EE. UU. (derecha), unidas punto por punto.", facts: () => M.COMPARE.map(c => [c.topic, c.same ? 'similar' : 'different']) },
  opinion: { text: "Una opinión en cuatro partes: postura, razón, ejemplo, conclusión.", facts: s => { const o = M.OPINION[M.opinionU(M.U(s, 'opinion')).k]; return [[o.key, o.en]]; } },
  years: { text: "Japón y el mundo, de 1840 a 2030.", facts: () => M.EVENTS.map(e => [`${e.year}`, e.ja]) },
  ...Object.fromEntries(M.EVENTS.map((e, i) => [`e${i}`, { text: `${e.year}: ${e.en}.`, facts: () => [["en japonés", e.ja]] }])),
  people: { text: "El interlocutor (grabado) y tú. Oyes cada pregunta dos veces; respondes en 40 segundos.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Las cuatro preguntas, nunca vistas de antemano. La pregunta 3 pide una comparación.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.en[k]]]; } },
};
