// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the email, the announcement, the audio scripts) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana (<ruby>) on harder kanji, and
// voiced through listen() (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026)
// is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Escuchar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Familias y comunidades", sub: "Japón, la lengua japonesa y cómo funciona el curso",
    body: `
      <p class="lede">AP Japanese es un curso de comunicación: entender el japonés que lees y oyes, y hacerte entender, sobre vidas reales en lugares reales.</p>
      <p>El japonés lo hablan unos ${M.PEOPLE} millones de personas en Japón y comunidades de ascendencia japonesa desde Hawái hasta São Paulo. La figura ilumina por turnos las principales regiones de Japón: ${M.REGIONS.map(r => `${ja(rb(r.ja, r.read))} (${r.name})`).join(', ')}.</p>
      <p>El College Board construye el curso sobre tres <b>modos de comunicación</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>Las seis unidades son temas, no capítulos de gramática: ${M.UNITS.join(', ')}. La gramática aparece donde una tarea la necesita. Cada capítulo de aquí toma un tema, sus objetivos de aprendizaje, las lecturas y el audio de sus tipos de tarea, y la gramática y el vocabulario que esas tareas necesitan.</p>
      <p>La unidad 1 pregunta: ${ja('日本語を話す社会で、「家族」はどのように出来ていますか。')} (¿Qué hace una familia en las sociedades de habla japonesa?) y cómo viven las familias y las comunidades el mundo de hoy.</p>
      <p>Una nota sobre la página: el japonés aquí se ciñe a los kanji de la lista del curso AP, con las lecturas en kana pequeño (furigana) sobre los más difíciles, como los imprime un libro de texto japonés.</p>`,
    cam: { target: [ST.map, 0, -1], az: 0, el: 66, dist: 92 }, lit: 'r1', look: {}, scene: 'map',
    fig: "Dónde se habla japonés",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Productos, prácticas, perspectivas", sub: "lo que la gente hace, lo que practica y por qué",
    body: `
      <p class="lede">Todo punto cultural que puntúa el examen se reduce a tres palabras que el CED usa con exactitud.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.def}.</li>`).join('')}</ul>
      <p>La figura construye un ejemplo, el Año Nuevo (${ja(rb('お正月', 'おしょうがつ'))}). El <b>producto</b> es ${ja('おせち料理')}, platillos empacados en cajas apiladas (azul), cada uno con un deseo asociado:</p>
      <table class="data">${M.OSECHI.map(([w, r, en, wish]) => row([ja(rb(w, r)), en, wish])).join('')}</table>
      <p>La <b>práctica</b>: la familia se reúne el día de Año Nuevo, come el osechi en conjunto y hace la primera visita al santuario del año, ${ja(rb('初詣', 'はつもうで'))}. Debajo de ambos está la <b>perspectiva</b> (rojo): ${M.PPP[2].eg}.</p>
      <p>La perspectiva se dibuja como el suelo sobre el que se apoyan las demás, porque así la usan las pautas de calificación: la fila de comprensión cultural de la presentación pide ejemplos que muestren ‘la relación entre las perspectivas culturales y los productos y prácticas culturales’. Nombrar los platillos describe; decir por qué se come cada uno explica.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Una práctica apoyada en una perspectiva",
  },
  {
    kicker: '1.2 · reading kana and kanji', title: "Tres escrituras en una oración", sub: "kanji para el significado, hiragana para la gramática, katakana para los préstamos",
    body: `
      <p class="lede">Toda pregunta de detalle empieza por leer la oración, y una oración japonesa mezcla tres escrituras.</p>
      <p>${ja(`${rb('私', 'わたし')}はアメリカの${rb('高校生', 'こうこうせい')}です。`)} (Soy un estudiante estadounidense de secundaria.) La figura ilumina cada escritura por turnos:</p>
      <table class="data"><tr><th>escritura</th><th>hace</th><th>cuántos</th></tr>${M.SCRIPTS.map(s => row([`${ja(s.ja)} ${s.name}`, s.does, s.n])).join('')}</table>
      <p>El patrón es una herramienta de lectura. Una tira de kanji suele ser el contenido (un sustantivo, una raíz verbal); el hiragana que sigue es la gramática (una partícula, una terminación): ${ja('食べます')} es el kanji 食 ‘comer’ + ${ja('べます')}. El katakana señala una palabra prestada: ${ja('アメリカ')} (América), ${ja('ホームステイ')} (homestay), ${ja('パーティー')} (fiesta). Dilo en voz alta y a menudo resulta ser inglés.</p>
      <p>No hay espacios entre las palabras, así que el cambio de kanji a hiragana es donde el ojo encuentra los límites de las palabras. Cuando un kanji es nuevo, el contexto y el hiragana que lo rodea te dicen igualmente qué tipo de palabra es.</p>`,
    cam: { target: [ST.scripts, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'scripts', look: {}, scene: 'scripts',
    fig: "Kanji, hiragana, katakana",
  },
  {
    kicker: '1.3 · correspondence', title: "Una carta: propósito y detalles", sub: "por qué se escribió y qué te dice",
    body: `
      <p class="lede">Correspondence is one of the reading task types: a letter or an email, and questions on why it was written and what it says.</p>
      <p>An email from a host mother, written for Atlas (the family is hypothetical). ${ja(`${rb('件名', 'けんめい')}：${M.LETTER.subject}`)}</p>
      ${passage(M.LETTER.lines)}
      <p>The <b>purpose</b> (red) is sentence ${M.LETTER.main + 1}: the family is looking forward to Kate’s homestay next month. Sentence 1 is only a greeting (${ja('はじめまして')}: nice to meet you, for a first contact). Everything after sentence 2 is <b>detail</b> (blue) that a question can ask about:</p>
      <ul>
        <li>How many people are in the family? ${ja('五人家族')}: ${M.LETTER.people}, counting the writer.</li>
        <li>Who grows vegetables? ${ja('夫の母')}, her husband’s mother.</li>
        <li>What does she invite Kate to? A festival at the neighborhood shrine (${ja('神社のお祭り')}).</li>
        <li>What does she ask Kate to tell her? Anything she can’t eat (${ja('食べられない物')}).</li>
      </ul>
      <p>Expect paraphrase: a choice will say ‘grandmother’ where the letter says ${ja('夫の母')}, or ‘food allergies or dislikes’ for ${ja('食べられない物')}. And notice how she names her family: ${ja('夫')}, ${ja('娘')}, ${ja('息子')}, the plain words for one’s own people. Page 9 explains why.</p>`,
    cam: { target: [ST.read, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'letter', look: {}, scene: 'read',
    fig: "La oración para la que sirve la carta",
  },
  {
    kicker: '1.4 · instructional guidance', title: "Indicaciones", sub: "un barrio explica cómo sacar la basura",
    body: `
      <p class="lede">Las instrucciones guiadas son un tipo de tarea de comprensión auditiva: indicaciones, reglas o un horario, dichos en voz alta. Las preguntas piden los detalles exactos.</p>
      <p>Una asociación vecinal da la bienvenida a los nuevos residentes (escrito para Atlas; el pueblo es hipotético):</p>
      ${say(M.NOTICE, "Escucha el anuncio", 'announcement')}
      <p>Separar la basura doméstica por tipo, cada una en su propio día, es una práctica real en todo Japón; cada ciudad fija sus propios días y reglas. En la figura la semana va de lunes a domingo (${ja(M.DAYS.join('・'))}), con la basura combustible en rojo y los reciclables en azul:</p>
      <table class="data">${M.GOMI.map(g => row([ja(M.DAYS[g.day] + '曜日'), g.read ? ja(rb(g.ja, g.read)) : ja(g.ja), g.en])).join('')}</table>
      <p>Las preguntas sobre una fuente así piden qué, cuándo y dónde: afuera a las ${M.BY} de la mañana (${ja('朝八時までに')}), en el lugar acordado frente al centro comunitario (${ja('公民館の前')}), nunca la noche anterior. Escucha también la razón: ${ja('カラスがごみを散らかしてしまいますから')}, los cuervos la esparcen. Una razón dada con ${ja('から')} es un blanco favorito de las preguntas de ‘por qué’.</p>
      <p>Días de la semana: ${ja('月・火・水・木・金・土・日')} (luna, fuego, agua, madera, metal, tierra, sol), cada uno + ${ja('曜日')}.</p>`,
    cam: { target: [ST.gomi, 1.2, 0], az: 0, el: 30, dist: 26 }, lit: 'week', look: {}, scene: 'gomi',
    fig: "Los días de basura de una semana",
  },
  {
    kicker: '1.5 · audio and chart', title: "Audio y gráfico", sub: "un reportaje de radio con una encuesta al lado",
    body: `
      <p class="lede">Audio y gráfico es un tipo de tarea de comprensión auditiva: lees un gráfico, luego oyes un audio sobre el mismo tema, y las preguntas son sobre cada uno y sobre ambos.</p>
      <p>El gráfico (una encuesta hipotética a ${M.SURVEY.n.toLocaleString('en-US')} estudiantes de secundaria):</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      <p>Ahora el reportaje, con un locutor y una estudiante (escrito para Atlas):</p>
      ${say(M.REPORT, "Escucha el informe", 'report')}
      <p>El audio convierte las cifras del gráfico en palabras. ${M.SURVEY.rows[0][2]}% se convierte en ${ja(rb('約四割', 'やくよんわり'))}, unos cuatro de cada diez (${ja('割')} es una décima parte); ${M.SURVEY.rows[M.CHART_KEY][2]}% se convierte en ${ja('十人に一人ぐらい')}, aproximadamente uno de cada diez (rojo en la figura). Luego la estudiante da las razones que el gráfico no puede dar: los padres que trabajan hasta tarde y la olla caliente familiar de los domingos por la noche.</p>
      <p>Palabras de gráficos que debes conocer: ${ja('約')} (alrededor de), ${ja('割')} (una décima parte), ${ja('半分')} (la mitad), ${ja('増える')} (aumentar), ${ja('減る')} (disminuir), ${ja('一方')} (en cambio).</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 30 }, lit: 'key', look: {}, scene: 'chart',
    fig: "La barra de la que habla el reportaje",
  },
  {
    kicker: '1.6 · particles and word order', title: "Las partículas llevan los papeles", sub: "el verbo va al final; el resto puede moverse",
    body: `
      <p class="lede">El español muestra quién hizo qué por el orden de las palabras. El japonés lo muestra con partículas, pequeñas palabras en hiragana tras cada sustantivo, y pone el verbo al final.</p>
      <p>${ja(`${rb('母', 'はは')}は${rb('毎朝', 'まいあさ')}${rb('台所', 'だいどころ')}でお${rb('弁当', 'べんとう')}を${rb('作', 'つく')}ります。`)} Mi madre prepara loncheras en la cocina todas las mañanas.</p>
      <p>En la figura cada sustantivo viaja con su partícula (rojo) y los bloques cambian de lugar; el verbo (azul) nunca se mueve del final. Los tres órdenes significan lo mismo, porque las partículas, no las posiciones, dicen quién hace qué:</p>
      <table class="data">${M.PARTICLES.map(p => row([ja(p.p), p.does, ja(p.eg), p.en])).join('')}</table>
      <p>El orden por defecto es tema, tiempo, lugar, objeto, verbo, y es el orden más seguro para escribir. Pero cuando escuchas, no esperes a que el orden de las palabras te diga los papeles: escucha ${ja('は')}, ${ja('を')}, ${ja('に')}, ${ja('で')}. Y una oración no termina hasta el verbo: ${ja('作ります')} y ${ja('作りません')} (no prepara) solo difieren en las últimas sílabas.</p>
      <p>Fíjate en la ortografía: la partícula del tema se escribe ${ja('は')} pero se dice <i>wa</i>; la partícula del objeto se escribe ${ja('を')} y se dice <i>o</i>.</p>`,
    cam: { target: [ST.order, 0.6, 0.4], az: 0, el: 42, dist: 44 }, lit: 'order', look: {}, scene: 'order',
    fig: "Los bloques se mueven; el verbo queda al final",
  },
  {
    kicker: '1.7 · wa and ga', title: "は and が", sub: "el tema y la información nueva",
    body: `
      <p class="lede">Ambas pueden ir después del sujeto, y la diferencia es lo que el oyente ya sabe.</p>
      <table class="data"><tr><th>pregunta</th><th>respuesta</th><th></th></tr>${M.WAGA.map(w => row([ja(w.q) + `<br>${w.qen}`, ja(w.a.join('')), w.en])).join('')}</table>
      <ul>
        <li><b>${ja('が')}</b> marca el sujeto como la noticia: la respuesta a <i>¿quién?</i> o <i>¿qué?</i> Las palabras interrogativas llevan ${ja('が')} (${ja('だれが')}, ${ja('何が')}), y sus respuestas también.</li>
        <li><b>${ja('は')}</b> marca el tema, algo que ya está sobre la mesa: ‘en cuanto a mi abuela, …’. También prepara un contraste: ${ja('祖母は来ませんでした')} insinúa que alguien más sí vino.</li>
        <li>Después de gustos, deseos y capacidades, el objeto lleva ${ja('が')}: ${ja('すしが好きです')}, ${ja('日本語が分かります')}. La página 10 lo usa.</li>
      </ul>
      <p>Una regla práctica para escribir: presenta algo nuevo con ${ja('が')} y luego sigue hablando de ello con ${ja('は')}. ${ja('昔、ある村におじいさんがいました。おじいさんは、毎日山へ行きました。')} (Hace mucho tiempo había un anciano en un pueblo. El anciano iba a la montaña todos los días.) Así empiezan los cuentos japoneses, y la Narración de una historia lo premia.</p>`,
    cam: { target: [ST.waga - 1.2, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'wg0', look: {}, scene: 'waga',
    fig: "Quién vino, y qué pasa con ella",
  },
  {
    kicker: '1.8 · family vocabulary', title: "Mi familia y la tuya", sub: "uchi y soto: una familia, dos juegos de palabras",
    body: `
      <p class="lede">El japonés tiene dos palabras para la mayoría de los parientes: una sencilla para tu propia familia cuando hablas con alguien ajeno, y una cortés para la de otra persona.</p>
      <p>La figura nombra una misma familia de las dos maneras: primero como la del propio hablante (dentro de la línea azul: ${ja(rb('内', 'うち'))}, <i>uchi</i>) y luego como la de otra persona (rojo: ${ja(rb('外', 'そと'))}, <i>soto</i>).</p>
      <table class="data"><tr><th></th><th>mi …</th><th>tu …</th></tr>${M.TREE.filter(t => t.key !== 'me').map(t => row([t.en, ja(rb(t.mine, t.mr)), ja(t.yours)])).join('')}${M.MORE.map(([w, r, y, en]) => row([en, ja(rb(w, r)), ja(y)])).join('')}</table>
      <ul>
        <li>${ja('私の母は先生です。')} Mi madre es profesora. ${ja('田中さんのお母さんは先生ですか。')} ¿La madre de Tanaka es profesora?</li>
        <li>Dentro de la familia, la gente usa el juego cortés para dirigirse unos a otros: un niño llama ${ja('お母さん！')}, nunca ${ja('はは')}.</li>
      </ul>
      <p>Esta es una práctica que muestra una perspectiva: los hablantes rebajan a su propio grupo y elevan al del oyente. La misma línea entre el adentro y el afuera atraviesa las empresas y las escuelas, y es la raíz de los niveles de cortesía del capítulo 2. En la Respuesta a un correo, usar ${ja('母')} para tu madre y ${ja('お母さん')} para la de tu amigo forma parte del registro que puntúa la rúbrica.</p>`,
    cam: { target: [ST.family, 1, 0.4], az: 0, el: 42, dist: 30 }, lit: 'family', look: {}, scene: 'family',
    fig: "Una familia, nombrada de dos maneras",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "Decir lo que te gusta y lo que piensas", sub: "〜が好きです and 〜と思います",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first pattern for it puts ${ja('が')} where English puts the object.</p>
      <p>${ja(`${rb('好', 'す')}き`)} is an adjective (‘liked’), not a verb, so the thing liked is marked with ${ja('が')}, not ${ja('を')}. In the figure the thing liked (blue) changes and the particle (red) stays: ${M.SUKI.map(s => `${ja(s.words.join(''))} (${s.en})`).join('; ')}.</p>
      <table class="data">${M.OPINION.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <ul>
        <li>An opinion is ${ja('〜と思います')} after the plain form: ${ja('家族と食べるのは大切だと思います。')} I think eating with your family is important.</li>
        <li>A reason follows with ${ja('から')} or ${ja('ので')}: ${ja('にぎやかだから、夏祭りが好きです。')}</li>
      </ul>
      <p>On the speaking tasks an opinion with a reason and an example is worth far more than the opinion alone.</p>
      ${one('私は夏祭りが大好きです。友だちと浴衣を着て、花火を見るのが楽しいからです。', "Escucha: una opinión con una razón")}`,
    cam: { target: [ST.suki, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'suki', look: {}, scene: 'suki',
    fig: "が marca lo que gusta",
  },
  {
    kicker: '1.10 · circumlocution', title: "Cuando no tienes la palabra", sub: "descríbelo con una cláusula antes del sustantivo",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary; this is how you keep talking.</p>
      <p>In the figure a speaker doesn’t know the Japanese for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${ja(`${M.GAP.before}${M.GAP.fill.join('')}${M.GAP.after}`)} (On Saturday we’re having a party where everyone brings food.)</p>
      <p>The tool is the Japanese relative clause: the whole description goes <b>before</b> the noun, with the verb in the plain form, and no word for <i>that</i> or <i>where</i>. ${ja('みんなが料理を持ってくる')} + ${ja('パーティー')} = a party everyone brings food to.</p>
      <table class="data">${M.FRAMES.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>The rubric rewards this. A Japanese description, even a long one, keeps you in the language; an English word drops you out of it. Paraphrase is the same move for whole sentences: if a structure goes wrong, restart a simpler one with ${ja('つまり')} (in other words).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 44 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "Una descripción donde estaba la palabra",
  },
  {
    kicker: '1.11 · pronunciation', title: "Pulsos: la mora", sub: "las vocales largas y la っ pequeña ocupan un pulso cada una",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In Japanese that starts with timing.</p>
      <p>Japanese is counted in <b>morae</b>, beats of about equal length: each kana is one beat, and so is ${ja('ん')}, the second half of a long vowel, and the small ${ja('っ')} (a held stop). The figure lays words out as beat tiles of one width. In each pair the longer word has one beat more (red), and that beat changes the meaning:</p>
      <table class="data">${M.MORA.map(m => row([ja(m.a.join('')), m.en[0], ja(m.b.join('')), m.en[1], m.why, one(m.b.join(''), "Escuchar")])).join('')}</table>
      <p>English speakers tend to shorten long vowels and skip ${ja('っ')}, which is how ${ja('おばあさん')} (grandmother) comes out as ${ja('おばさん')} (aunt). Clap the beats while you practice: ${ja('と・う・きょ・う')} is four.</p>
      <p>Japanese also has pitch: ${ja('はし')} can be <i>chopsticks</i> or <i>bridge</i> by which beat is high. Context nearly always settles it, so beats come first.</p>`,
    cam: { target: [ST.mora - 1.5, 0.5, 0], az: 0, el: 52, dist: 36 }, lit: 'm01', look: {}, scene: 'mora',
    fig: "Un pulso más, una palabra distinta",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "Las preguntas y respuestas del proyecto", sub: "cuatro preguntas, cada una oída dos veces, 40 segundos cada una",
    body: `
      <p class="lede">The exam’s spoken interpersonal task: after your Project Presentation, a recorded interlocutor asks four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth ${M.QA.weight}% of the exam (${M.QA.points} points).</p>
      <p>A practice set, on a presentation about New Year customs:</p>
      ${say(M.QA.intro, "Escucha: la introducción", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Pregunta ${i + 1}`, kind: 'prompt', plays: M.QA.plays })} <i>${M.QA.en[i]}</i></li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer in your first sentence, then support it: a reason (${ja('〜からです')}) and an example (${ja('たとえば')}).</li>
        <li>Question 3 asks for the comparison outright: ${ja('私のコミュニティーでは、〜。でも、日本では〜。')}</li>
        <li>Stay polite: the interlocutor uses ${ja('です・ます')}, and so should you.</li>
        <li>Correct yourself out loud when you hear a slip (${ja('あ、すみません、〜です')}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Preguntas que cruzan el vacío",
  },
  {
    kicker: "Examen · opción múltiple", title: "Cómo funciona la opción múltiple", sub: "once series de cinco, preguntadas en inglés",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two Japanese sources and five questions about them. The questions and choices are in English; the sources are in Japanese.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb a ladder: details, the main idea or purpose, who it is for, the writer’s feelings, a word or a kanji in context (the course description’s own sample asks what ${ja('寮')} means in a letter), and what you can infer.</p>
      <p>Habits that pay:</p>
      <ul>
        <li>Read the questions before the audio plays, so you listen for something.</li>
        <li>An unknown kanji: use the kana around it and the context, as the questions expect.</li>
        <li>Answers follow the order of the source; the last question is often about the whole.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "Una fuente, cinco preguntas",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Japón y sus vecinos: un archipiélago de cuatro islas principales y muchas pequeñas, desde Hokkaido en el norte hasta Okinawa en el sur.", facts: () => [['people', `unos ${M.PEOPLE} millones`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.ja}, ${r.read}).`, facts: () => [['region', `${i + 1} of ${M.REGIONS.length}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `El ${p.name.toLowerCase()} (${p.ja}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  scripts: { text: "Una oración, tres escrituras: kanji para el significado, hiragana para la gramática, katakana para las palabras prestadas.", facts: s => { const k = M.turn(s, 'scripts', M.SCRIPTS.length).k; return [['lit', `${M.SCRIPTS[k].name} (${M.SCRIPTS[k].ja})`]]; } },
  letter: { text: "Un correo escrito para Atlas: correspondencia. Su propósito es la oración 2; el resto son detalles.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "el propósito y sus detalles" : p.main > 0.5 && p.back < 0.5 ? "el propósito" : "aún nada"]]; } },
  week: { text: "Una semana de días de basura en un pueblo hipotético. Basura combustible en rojo, reciclables en azul.", facts: () => [["afuera a las", `${M.BY}:00 de la mañana`]] },
  ...Object.fromEntries(M.GOMI.map((g, i) => [`g${i}`, { text: `${M.DAYS_EN[g.day]}: ${g.en} (${g.ja}).`, facts: () => [['day', `${M.DAYS[g.day]}曜日`]] }])),
  chart: { text: `Una encuesta a ${M.SURVEY.n.toLocaleString('en-US')} estudiantes (hipotética): con qué frecuencia cenan en familia.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "La fila que destaca el reportaje: aproximadamente uno de cada diez estudiantes casi nunca cena con la familia.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "La fuente de audio: un locutor y una estudiante, escrito para Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  order: { text: "Una oración en bloques: cada sustantivo con su partícula (rojo), el verbo (azul) al final. Los bloques pueden cambiar de orden; el significado se mantiene.", facts: s => { const k = M.turn(s, 'order', M.ORDERS.length).k; return [['now', M.ORDERS[k].map(c => M.SENT[c].w + (M.SENT[c].p || '')).join('')]]; } },
  ...Object.fromEntries(M.WAGA.map((w, i) => [`wg${i}`, { text: `${w.q} (${w.qen}) → ${w.a.join('')}`, facts: () => [['means', w.en]] }])),
  family: { text: "Una familia de tres generaciones: los abuelos al fondo, los padres y luego los hijos.", facts: s => [["nombrado como", M.familyU(M.U(s, 'family')).soto > 0.5 ? "la familia de otra persona (soto)" : "la mía (uchi)"]] },
  uchi: { text: "Uchi, el grupo de adentro: al hablar con alguien ajeno sobre tu propia familia, usas las palabras sencillas (母, 父), no las corteses.", facts: () => [["mi madre", "母 (はは)"], ["tu madre", 'お母さん']] },
  suki: { text: "Una opinión con 好き. 好き es un adjetivo, así que lo que gusta lleva が, no を.", facts: s => { const p = M.sukiU(M.U(s, 'suki')); return [['now', M.SUKI[p.swap > 0.5 && p.back < 0.5 ? 1 : 0].words.join('')]]; } },
  circ: { text: "Circunlocución: la oración continúa, con una descripción (una cláusula antes del sustantivo) donde estaría la palabra.", facts: () => [['description', M.GAP.fill.join('')]] },
  missing: { text: `La palabra que el hablante no tiene (“${M.GAP.missing}”). Pasarse al inglés pierde el punto; describirla lo conserva.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.MORA.flatMap((m, i) => [0, 1].map(j => [`m${i}${j}`, { text: `${(j ? m.b : m.a).join('')}: ${m.en[j]}.`, facts: () => [['beats', `${(j ? m.b : m.a).length}`], ["la diferencia", m.why]] }]))),
  people: { text: "El interlocutor (grabado) y tú. Oyes cada pregunta dos veces; respondes en 40 segundos.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Las cuatro preguntas, nunca vistas de antemano. Al menos una invita a una comparación cultural.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "La fuente de un conjunto: en la parte de lectura, un texto (una carta, un artículo, un gráfico, un volante, un texto literario); en la parte de comprensión auditiva, una grabación.", facts: () => [["series en el examen", `${M.EXAM.sets}`]] },
  five: { text: "Cinco preguntas por serie, en inglés, en el orden de la fuente.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
