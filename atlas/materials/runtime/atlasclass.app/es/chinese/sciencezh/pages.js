// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the ad, the emails, the scripts) is written
// for Atlas, set inside lang="zh-Hans" (its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves
// it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's
// wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/es/js/speech.js';

const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Escuchar") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Ciencia y tecnología", sub: "cómo los inventos cambian las palabras, los hábitos y las vidas",
    body: `
      <p class="lede">Unit 4 asks what drives discovery, how technology connects people, and what it does to a society: ${zh('科学或科技的进步对社会有什么影响？')} (What is the societal impact of scientific or technological advancements?)</p>
      <p>Chinese schoolbooks open the subject with ${zh('四大发明', "si4 da4 fa1ming2")}, the four great inventions, lit one at a time in the figure: ${M.FOUR.map(f => `${zh(f.zh, f.py)} (${f.en})`).join(', ')}. They are taught as a source of pride and as a lesson in how ideas travel: each spread from China to the rest of the world.</p>
      <p>The unit’s skills are about the words technology brings and the sources that report on it:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues. New technology makes new words, and Chinese builds them from parts you already know.</li>
        <li>Connect information within or across sources: an article and its chart, a report and its interview.</li>
        <li>In writing, register, examples and advice, and cohesive devices, all of which the <b>Email Response</b> scores.</li>
      </ul>
      <p>The task types: Audio Report, Conversation, Article, Article and Chart, and Promotional Material.</p>`,
    cam: { target: [ST.four, 1, 0], az: 0, el: 36, dist: 40 }, lit: 'f0', look: {}, scene: 'four',
    fig: "Los cuatro grandes inventos",
  },
  {
    kicker: '4.1 · cultural products, practices, perspectives', title: "Pagar con un escaneo", sub: "un producto, una práctica y el valor que hay debajo",
    body: `
      <p class="lede">Describe cultural products, practices and perspectives. Technology is culture too: what people adopt, and how fast, says what they value.</p>
      <p>In Chinese cities a market stall, a taxi or a noodle shop shows a printed card with a ${zh(M.PPP[0].zh, M.PPP[0].py)}, a QR code: the <b>product</b> (blue). The <b>practice</b> is ${zh(M.PPP[1].zh, M.PPP[1].py)}: the customer scans it with a phone and pays, for almost anything, often without carrying cash at all. Under both is a <b>perspective</b> (red): ${M.PPP[2].eg}.</p>
      <p>Be careful how you state a perspective. ‘Chinese people love technology’ is a generalization the rubric does not reward; ‘paying by phone spread quickly because it was faster and easier than cash, so people now expect convenience’ links the practice to a value with a reason.</p>
      <p>Useful words: ${zh('付钱', "fu4 qian2")} (pay), ${zh('现金', 'xian4jin1')} (cash), ${zh('方便', 'fang1bian4')} (convenient), ${zh('普遍', 'pu3bian4')} (widespread), ${zh('习惯', 'xi2guan4')} (habit; be used to).</p>`,
    cam: { target: [ST.qr, 1.4, 0], az: -20, el: 38, dist: 36 }, lit: 'perspective', look: {}, scene: 'qr',
    fig: "Una práctica apoyada en una perspectiva",
  },
  {
    kicker: '4.2 · words from their parts', title: "Palabras construidas con partes", sub: "cerebro eléctrico, máquina de mano",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. In Chinese the first cue is inside the word: most words are two characters, and each character keeps a meaning.</p>
      <p>In the figure two parts (blue) slide together into a word (red):</p>
      <table class="data">${M.WORDS.map(w => row(zh(w.word), pinyin(w.py), w.parts.map(([z, en]) => `${zh(z)} ${en}`).join(' + '), w.en)).join('')}</table>
      <p>So an unknown word on the exam is rarely unknown all the way through. ${zh('网')} (net) appears in ${zh('网站', 'wang3zhan4')} (website), ${zh('网友', 'wang3you3')} (online friend), ${zh('上网', "shang4 wang3")} (go online); ${zh('机')} (machine) in ${zh('飞机', 'fei1ji1')} (airplane, ‘flying machine’), ${zh('机器人', 'ji1qi4ren2')} (robot, ‘machine person’).</p>
      <p>Long names shrink to two characters, as ${zh('高速铁路')} becomes ${zh('高铁')}: ${zh('北京大学')} is ${zh('北大')}. When you meet a two-character word you don’t know, ask what each part means, then check the guess against the sentence around it.</p>`,
    cam: { target: [ST.words, 0.8, 0.6], az: 0, el: 40, dist: 26 }, lit: 'word', look: {}, scene: 'words',
    fig: "Dos partes forman una palabra",
  },
  {
    kicker: '4.3 · words in context', title: "Una palabra en contexto", sub: "las oraciones que la rodean la explican",
    body: `
      <p class="lede">La segunda pista está fuera de la palabra. Una pregunta como «¿Qué significa más probablemente 网购达人?» se responde con las oraciones anteriores.</p>
      <p>Lee este artículo, escrito para Atlas (las personas son hipotéticas):</p>
      ${passage(M.ARTICLE.lines, M.ARTICLE.title)}
      <p>La figura ilumina la palabra nueva (rojo) en la última oración: ${zh(M.ARTICLE.target)}. Las líneas anteriores (azul) son la pista: la abuela Liu aprendió a comprar el mercado por internet y ahora se lo enseña a sus vecinas. Sus partes coinciden: ${zh('网购')} (compras en línea) + ${zh('达人')} (un experto, un maestro). Entonces: ${M.ARTICLE.guess}.</p>
      <p>Tres tipos de pista que debes buscar:</p>
      <ul>
        <li><b>Explicación</b>: la oración siguiente dice qué significa (${zh('就是')}, ${zh('也就是说')}: es decir).</li>
        <li><b>Contraste</b>: ${zh('以前……现在……')} o ${zh('可是')} te dice que la palabra es lo opuesto de algo que conoces.</li>
        <li><b>Ejemplo</b>: ${zh('比如')} (por ejemplo) enumera casos.</li>
      </ul>
      <p>Las comillas alrededor de ${zh('“网购达人”')} también son una pista: los escritores chinos ponen entre comillas un término nuevo o jocoso.</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'article', look: {}, scene: 'context',
    fig: "La palabra y las líneas que la explican",
  },
  {
    kicker: '4.4 · connecting sources', title: "Artículo y gráfica", sub: "qué fila respalda qué afirmación",
    body: `
      <p class="lede">Connect information within or across sources. In an Article and Chart set, at least one question asks which statement the chart supports, or what one source adds to the other.</p>
      <p>The chart (a hypothetical survey of ${M.LINK.n} adults in one city):</p>
      <table class="data">${M.LINK.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('')}</table>
      <p>The article makes three claims. In the figure each claim (right) is tied in red to the row that supports it (left):</p>
      <ul>${M.LINK.claims.map(([z, en, r]) => `<li>${zh(z)}: ${en}. Respaldado por ${zh(M.LINK.rows[r][0])}, ${M.LINK.rows[r][2]}%.</li>`).join('')}</ul>
      <p>Two traps. A claim can be true and still have no row behind it (the article’s reasons, quotations and predictions are not in a chart). And watch the size words: ${zh('大部分', 'da4bu4fen5')} (most) needs more than half; ${zh('还不太普遍')} (not yet common) fits ${M.LINK.rows[2][2]}%, not ${M.LINK.rows[1][2]}%. Learn the comparisons the article uses: ${zh('A比B多得多')} (A is far more than B).</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 22, dist: 36 }, lit: 'link', look: {}, scene: 'link',
    fig: "Cada afirmación unida a su fila",
  },
  {
    kicker: '4.5 · audio report', title: "Un informe de audio", sub: "un tren nuevo y los dos lados del cambio",
    body: `
      <p class="lede">Audio Report is a listening task type: a news-style report, often with a voice from someone it affects. Connecting what the reporter says with what the speaker adds is connecting sources again.</p>
      ${say(M.REPORT, "Escucha el informe", 'report')}
      <p>The report (written for Atlas) is about a small city and the high-speed train, ${zh('高铁')}. The figure lays out the trip on a time strip: ${M.TRIP.before} hours by bus before (blue), ${M.TRIP.after} hour by train now (red).</p>
      <ul>
        <li>The reporter gives the facts: ${zh(`以前要坐${['零', '一', '两', '三', '四', '五'][M.TRIP.before]}个小时的汽车`)}, now ${zh('只要一个小时')}.</li>
        <li>The commuter gives the effect on one life: ${zh('现在每个周五晚上坐高铁回家')}.</li>
        <li>The last line turns: ${zh('不过')} (however) introduces a downside, a shopkeeper whose business is worse. The word ${zh('反而', "fan3'er2")} (on the contrary) signals the unexpected result.</li>
      </ul>
      <p>Questions on reports like this ask for the main idea, a detail, the speaker’s attitude, and what the last part adds. Listen for the turn words: ${zh('不过')}, ${zh('但是')}, ${zh('反而')}, ${zh('另外')}.</p>`,
    cam: { target: [ST.report - 2, 0.8, 0.4], az: 0, el: 40, dist: 34 }, lit: 'train', look: {}, scene: 'report',
    fig: "Cinco horas, luego una",
  },
  {
    kicker: '4.6 · conversation', title: "Una conversación", sub: "dos voces y en qué coinciden",
    body: `
      <p class="lede">Conversation es uno de los cinco tipos de tarea de escucha: dos personas hablando, a menudo estudiantes. Debes seguir quién dice qué.</p>
      ${say(M.TALK, "Escucha la conversación")}
      <p>Dos compañeras de clase (escrito para Atlas) hablan de una aplicación de IA que hace la tarea. La figura ilumina a cada hablante por turno, y la línea que dice (rojo).</p>
      <ul>
        <li>La experiencia de Xiaomei: ${zh('它写得很快，可是有好几个地方是错的')}: rápida, pero equivocada en varios puntos.</li>
        <li>Lo que hace ella en cambio: ${zh('我只是用它帮我检查语法，作文还是自己写的')}: solo para revisar la gramática; escribe sus propios ensayos.</li>
        <li>El veredicto de la otra estudiante: ${zh('既能学习，又不会被老师批评')}: puede aprender y no la criticarán. ${zh('既……又……')} (tanto … como …) une dos ventajas.</li>
      </ul>
      <p>Las preguntas de Conversation suelen terminar con cómo se siente alguien o qué hará después. Aquí la actitud es de aprobación, mostrada por ${zh('这个办法不错')} (esta manera es buena).</p>`,
    cam: { target: [ST.talk, 1.2, 1.2], az: -10, el: 30, dist: 22 }, lit: 'turns', look: {}, scene: 'talk',
    fig: "Turno por turno",
  },
  {
    kicker: '4.7 · promotional material', title: "¿Para quién es el anuncio?", sub: "quien lee no siempre es quien usa",
    body: `
      <p class="lede">Promotional Material asks for the audience and the purpose. In this ad, written for Atlas, the person who reads it and the person who uses the product are not the same.</p>
      ${passage(M.AD.lines)}
      <p>Line ${M.AD.audience + 1} (red) speaks to ${zh('您')}: ${zh(M.AD.lines[M.AD.audience])} (Your parents are getting older and you are not with them: can you be at ease?). The reader is the <b>buyer</b>, ${M.AD.buyer}; the watch is for the <b>user</b> (blue), ${M.AD.user}. The details prove it: ${zh('字大、声音大，老人一学就会')} (big characters, loud sound, older people learn it at once).</p>
      <p>Then the offer: a Spring Festival price of ${M.AD.price} yuan and ${zh('送给父母最好的礼物')}, the best gift for your parents. The ad sells on a perspective: grown children should look after their parents, even from far away.</p>
      <p>Note ${zh('一……就……')}: as soon as … (then) …: ${zh('一学就会')}, learn it and you can do it.</p>`,
    cam: { target: [ST.ad + 1.4, 1.8, 0.4], az: -8, el: 14, dist: 32 }, lit: 'people', look: {}, scene: 'ad',
    fig: "El comprador y el usuario",
  },
  {
    kicker: '4.8 · cohesive devices', title: "Conectores que vienen en pares", sub: "uno en cada cláusula",
    body: `
      <p class="lede">Use a variety of cohesive devices. Both writing rubrics give a point for ‘a variety of cohesive devices’, and Chinese connectors often come in pairs, one in each clause.</p>
      <p>In the figure the two connectors (red) drop into place around the clauses (blue):</p>
      <table class="data">${M.GLUE.map(g => row(zh(g.s.join('，')), pinyin(g.py), g.en)).join('')}</table>
      <ul>
        <li>${zh('虽然')} needs its ${zh('但是')} (or ${zh('可是')}); English drops the ‘but’, Chinese keeps it.</li>
        <li>${zh('如果')} pairs with ${zh('就')}, which goes after the subject of the second clause: ${zh('如果明天下雨，我们就不去了')}.</li>
        <li>For the order of an email or a story: ${zh('首先', 'shou3xian1')} (first), ${zh('另外', 'ling4wai4')} (besides), ${zh('然后', 'ran2hou4')} (then), ${zh('总之', 'zong3zhi1')} (in short).</li>
      </ul>
      <p>The rubric counts variety. An email that joins every sentence with ${zh('然后')} has a cohesive device; one that uses ${zh('虽然……但是')}, ${zh('不但……而且')} and ${zh('另外')} has a variety.</p>`,
    cam: { target: [ST.glue, 0.8, 0.6], az: 0, el: 42, dist: 36 }, lit: 'glue', look: {}, scene: 'glue',
    fig: "Dos conectores, dos cláusulas",
  },
  {
    kicker: '4.9 · advice and idioms', title: "Consejos y algunas frases hechas", sub: "lo que pide el correo, dicho con naturalidad",
    body: `
      <p class="lede">Use examples to provide advice or information and to explain opinions. Many Email Response prompts ask for advice; the rubric rewards idiomatic and culturally relevant expressions.</p>
      <p>Ways to give advice, from friendly to careful:</p>
      <table class="data">${M.ADVICE.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>Advice earns its point with an example or a reason: ${zh('我建议你先试用一个星期，因为很多应用第一个星期是免费的。')} (I suggest you try it for a week first, because many apps are free the first week.)</p>
      <p>A few set phrases, shown character by character in the figure:</p>
      <table class="data">${M.IDIOMS.map(i => row(zh(i.zh), pinyin(i.py), i.lit, i.en)).join('')}</table>
      <p>Use them where they fit, not to decorate: ${zh('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')} (Cycling to school is exercise and protects the environment: two gains from one action.) ${one('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')}</p>`,
    cam: { target: [ST.advice, 0.8, 0.6], az: 0, el: 40, dist: 26 }, lit: 'idiom', look: {}, scene: 'advice',
    fig: "Un modismo, carácter por carácter",
  },
  {
    kicker: '4.10 · register', title: "Escribir a un amigo, escribir a un director", sub: "la misma petición a dos distancias",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The Email Response is written to ‘a friend or member of the community’, and the rubric’s language-control row checks that the register fits.</p>
      <p>In the figure the distance is the register: close for a friend, far (red) for a principal.</p>
      <table class="data"><tr><th></th><th>to a friend</th><th>to a principal</th></tr>
        ${row('greeting', zh(M.REG.friend.to + M.REG.friend.hi), zh(M.REG.formal.to + M.REG.formal.hi))}
        ${row('asking', zh(M.REG.friend.ask), zh(M.REG.formal.ask))}
        ${row('closing', zh(M.REG.friend.bye), zh(M.REG.formal.bye))}</table>
      <ul>
        <li>${zh('您')} for the principal, ${zh('你')} for the friend, and keep it: switching between them in one email is a register slip.</li>
        <li>A title, not a name: ${zh('王校长')}, ${zh('李老师')}, ${zh('张阿姨')}. ${zh('尊敬的')} (respected) begins a formal letter.</li>
        <li>${zh('请问')} (may I ask) and ${zh('能否')} (whether it is possible) are the formal ways to ask; ${zh('能不能')} is the everyday one.</li>
        <li>${zh("此致　敬礼")} closes a formal letter (此致 on one line, 敬礼 on the next); ${zh('祝好')} or ${zh('祝你学习进步')} closes a friendly one.</li>
      </ul>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: 0, el: 28, dist: 26 }, lit: 'register', look: {}, scene: 'reg',
    fig: "Cerca para un amigo, lejos para un director",
  },
  {
    kicker: "Examen · el Email Response", title: "El Email Response", sub: "dos peticiones, dos respuestas, 8 puntos",
    body: `
      <p class="lede">Pregunta 4 del examen: lee un correo de un amigo o de un miembro de la comunidad y escribe una respuesta que atienda <b>las dos</b> peticiones. Vale el 7.5% de la calificación, ${M.EMAIL.points} puntos, y comparte 30 minutos con la Story Narration.</p>
      <p>Un correo de práctica (escrito para Atlas):</p>
      ${both([`发件人：${M.EMAIL.from}`, `邮件主题：${M.EMAIL.subject}`])}
      ${passage(M.EMAIL.lines)}
      <p>Primero encuentra las dos peticiones: ${zh('应该有哪些活动？')} (¿qué actividades debería haber?) y ${zh('你愿意帮什么忙？')} (¿cómo estás dispuesto a ayudar?). La figura reparte las cuatro partes de la respuesta; las dos respuestas van en rojo:</p>
      <ol>${M.EMAIL.parts.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>Las filas de calificación: ${M.EMAIL.rows.map(([r, n]) => `${r.toLowerCase()} ${n}`).join(', ')}. El desarrollo del mensaje da 3 solo si se responden las dos peticiones con detalles pertinentes; una petición bien respondida da 2. La organización necesita un saludo y una despedida. El control del idioma incluye el registro: aquí es un profesor, así que ${zh('赵老师，您好！')}.</p>
      <p>Planea durante dos minutos, escribe unos veinte y usa el resto para revisar los caracteres elegidos mal en la lista de pinyin (${zh('在')} por ${zh('再')}, ${zh('的')} por ${zh('得')}).</p>`,
    cam: { target: [ST.email, 0.6, -0.4], az: -6, el: 50, dist: 24 }, lit: 'email', look: {}, scene: 'email',
    fig: "Saludo, dos respuestas, despedida",
  },
  {
    kicker: "Examen · respuesta libre", title: "La sección de respuesta libre", sub: "cuatro tareas, la mitad de la nota",
    body: `
      <p class="lede">La Sección I son cuatro preguntas, 50% de la calificación, de 40 a 45 minutos. La figura representa cada una como una barra de su peso; las dos que puedes practicar con más precisión aquí son las tareas de escritura.</p>
      <table class="data"><tr><th>pregunta</th><th>parte</th><th>peso</th><th>tiempo</th></tr>${M.FRQ.map(f => row(f.q, f.part, `${f.share}%`, f.time)).join('')}</table>
      <ul>
        <li>La <b>Project Presentation</b> y el <b>Project Q&A</b> salen de tu proyecto del curso: un tema publicado en enero, investigado y esbozado en tu Personalized Project Reference, que tienes el día del examen.</li>
        <li>La <b>Story Narration</b> cuenta la historia de cuatro imágenes (se enseñó en el capítulo anterior); el <b>Email Response</b> responde dos peticiones (la página anterior).</li>
        <li>Las tareas de escritura se teclean, en caracteres simplificados o tradicionales. Practica escribir pinyin y elegir el carácter correcto: el CED recuerda a los estudiantes que sigan «practicando cómo teclear e identificar los caracteres deseados».</li>
      </ul>`,
    cam: { target: [ST.exam, 2, 0], az: -8, el: 18, dist: 30 }, lit: 'frq', look: {}, scene: 'exam',
    fig: "Las cuatro tareas de respuesta libre",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  ...Object.fromEntries(M.FOUR.map((f, i) => [`f${i}`, { text: `${f.en}: ${f.zh}, uno de los cuatro grandes inventos (四大发明) que se enseñan en las escuelas chinas.`, facts: () => [['pinyin', pinyin(f.py)]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `El ${p.name.toLowerCase()}: ${p.zh} (${pinyin(p.py)}).`, facts: () => [['here', p.eg]] }])),
  word: { text: "Dos caracteres, cada uno con su significado, forman una palabra.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.word, `${pinyin(w.py)}: ${w.en}`], ['parts', w.parts.map(p => `${p[0]} ${p[1]}`).join(' + ')]]; } },
  article: { text: "Un artículo escrito para Atlas. La palabra nueva está en la última oración; las oraciones anteriores la explican.", facts: () => [[M.ARTICLE.target, M.ARTICLE.guess]] },
  link: { text: `Una gráfica (una encuesta hipotética a ${M.LINK.n} adultos) y las afirmaciones de un artículo, cada una unida a la fila que la respalda.`, facts: () => M.LINK.rows.map(([z, en, v]) => [en, `${v}%`]) },
  trip: { text: "El viaje de una ciudad pequeña a su capital provincial, antes y después del tren de alta velocidad (escrito para Atlas).", facts: () => [["en autobús", `${M.TRIP.before} h`], ["en tren", `${M.TRIP.after} h`]] },
  train: { text: "El mismo viaje en tren de alta velocidad.", facts: () => [['saved', `${M.TRIP.before - M.TRIP.after} h`]] },
  radio: { text: "La fuente de audio: una reportera y una persona que viaja a diario, escrita para Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  speakers: { text: "Dos compañeros en una conversación escrita para Atlas. El que habla está iluminado.", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [['speaking', M.TALK[k][0] === 'A' ? "la compañera" : "Xiaomei"]]; } },
  turns: { text: "Las líneas de la conversación, en orden; la que se dice va en rojo.", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [[`line ${k + 1}`, M.TALK[k][1]]]; } },
  ad: { text: "Un anuncio escrito para Atlas: un reloj inteligente para padres mayores, dirigido a sus hijos adultos.", facts: () => [['price', `${M.AD.price} yuan`]] },
  people: { text: "El comprador lee el anuncio; el usuario lleva el reloj.", facts: () => [['buyer', M.AD.buyer], ['user', M.AD.user]] },
  glue: { text: "Conectores en pares: uno en cada cláusula.", facts: s => { const g = M.GLUE[M.glueU(M.U(s, 'glue')).k]; return [[`${g.a} … ${g.b}`, g.en]]; } },
  idiom: { text: "Una frase hecha, aprendida entera.", facts: s => { const i = M.IDIOMS[M.adviceU(M.U(s, 'advice')).k]; return [[i.zh, `${pinyin(i.py)}: ${i.en}`]]; } },
  register: { text: "El registro como distancia: cerca de un amigo, lejos de un director.", facts: () => [['friend', `${M.REG.friend.hi} … ${M.REG.friend.bye}`], ['principal', `${M.REG.formal.hi} … ${M.REG.formal.bye}`]] },
  email: { text: "Las cuatro partes de un Email Response: saludo, las dos respuestas, despedida.", facts: () => M.EMAIL.rows.map(([r, n]) => [r, `${n} points`]) },
  frq: { text: "Sección I, respuesta libre: dos tareas orales del proyecto del curso y dos tareas de escritura.", facts: () => M.FRQ.map(f => [f.q, `${f.share}%`]) },
};
