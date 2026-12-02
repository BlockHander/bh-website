// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the ad, the column, the scripts) is written for Atlas,
// set inside lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it
// alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's wording
// (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage } from '../hant.js';
import { listen } from '/es/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Escuchar") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const T = t => `<span lang="zh-Hant">${t}</span>`;
const H = t => `<span lang="zh-Hans">${t}</span>`;   // simplified alone, where the page sets the traditional beside it itself

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Lengua y cultura", sub: "una lengua, dos sistemas de escritura y la cultura dentro de las palabras",
    body: `
      <p class="lede">Unit 2 asks how a language and the culture that speaks it shape each other, and how both change.</p>
      <p>The CED’s essential questions:</p>
      <ul>${M.ESSENTIAL.map(([z, en]) => `<li>${zh(z)} ${en}</li>`).join('')}</ul>
      <p>The figure starts with the most visible change of all. Mainland China simplified hundreds of characters in the 1950s and 1960s, and Malaysia’s Chinese schools and Singapore (too small for this map’s tiles) write the simplified forms (red): ${H('汉字')}. Taiwan and Hong Kong (blue), and Macau, kept the traditional ones: ${T('漢字')}. It is one language either way, read aloud the same: hànzì, Chinese characters.</p>
      <p>The unit’s reading and listening practice four task types: Audio Report, Conversation, Article and Promotional Material, with two learning objectives, the <b>audience</b> a text is for and its <b>point of view, tone or attitude</b>. Its writing builds toward the Email Response and the Story Narration: register, idioms, organization and the written conventions of Chinese, its characters and punctuation.</p>
      <p>Characters come first, because they are the convention every written answer is read in.</p>`,
    cam: { target: [ST.map, 0, 0], az: 0, el: 64, dist: 72 }, lit: 'p0', look: {}, scene: 'map',
    fig: "Dónde se escribe cada sistema",
  },
  {
    kicker: '2.1 · how characters are built', title: "Dos significados hacen un tercero", sub: "ideogramas compuestos",
    body: `
      <p class="lede">Use standard conventions of written language. In Chinese the first convention is the character itself, and characters are built from parts.</p>
      <p>A few characters put two meanings side by side to make a third. In the figure, two part tiles (red) slide together and the whole character (blue) rises:</p>
      <table class="data">${M.IDEO.map(c => row(zh(c.parts.join(' + ')), c.glosses.join(' + '), `= ${zh(c.ch)}`, pinyin(c.py), c.en)).join('')}</table>
      <p>A woman with a child is good; the sun and the moon together are bright; a person leaning on a tree is resting. These are the explanations the characters have been taught with for centuries, and they make good memory hooks, though they are not how most characters work (the next page).</p>
      <p>Parts change shape to fit: 人 (person) becomes ${zh('亻')} on the left of a character, 水 (water) becomes ${zh('氵')}, 心 (heart) becomes ${zh('忄')}. Knowing these left-hand forms lets you see the parts in a character you have never met.</p>`,
    cam: { target: [ST.build, 0.6, 0.6], az: 0, el: 48, dist: 18 }, lit: 'whole', look: {}, scene: 'build',
    fig: "Dos partes, un carácter",
  },
  {
    kicker: '2.2 · meaning and sound', title: "Una parte de significado y una parte de sonido", sub: "compuestos semántico-fonéticos",
    body: `
      <p class="lede">La mayoría de los caracteres (más del 80%, según las estimaciones habituales) unen una parte que insinúa el significado, el radical, con una parte que insinúa el sonido.</p>
      <ul>${M.PHONO.map(c => `<li>${zh(c.ch)} ${pinyin(c.py)} (${c.en}) = ${H(c.rad)} (${c.radEn}) + ${H(c.snd)} (${pinyin(c.sndPy)}).</li>`).join('')}</ul>
      <p>En ${zh('妈')} la parte fonética suena casi igual (mǎ, mā). En ${zh('河')} se ha desviado (kě, hé): la pista es antigua y los sonidos han cambiado en los siglos transcurridos.</p>
      <p>La figura alinea cuatro caracteres que comparten una parte fonética, ${zh('青')} ${pinyin(M.QING.py)} (azul), e ilumina cada radical (rojo) uno tras otro:</p>
      <table class="data">${M.QING.rows.map(r => row(`${H(r.rad)} + ${H('青')}`, r.radEn, `= ${zh(r.ch)}`, pinyin(r.py), r.en)).join('')}</table>
      <p>Los cuatro se leen qing, con distintos tonos, y el radical te dice el campo: agua para claro, sol para soleado, habla para invitar, corazón para sentimiento. Los diccionarios se ordenan por radicales (el Diccionario Kangxi de 1716 usaba ${M.COMMON.radicals}). Una lista de 1988 de los caracteres de uso común nombra ${M.COMMON.common.toLocaleString('en-US')} comunes y ${M.COMMON.less.toLocaleString('en-US')} menos comunes.</p>
      <p>En el examen escribes con teclado, así que eliges caracteres en lugar de dibujarlos, pero las partes son lo que te permite distinguir ${zh('请')} de ${zh('情')} en la lista de la que eliges.</p>
`,
    cam: { target: [ST.sound + 0.6, 0.6, 0], az: 0, el: 56, dist: 34 }, lit: 'q2', look: {}, scene: 'sound',
    fig: "Una parte fonética, cuatro radicales",
  },
  {
    kicker: '2.3 · simplified and traditional', title: "Simplificado y tradicional", sub: "cambia una parte una vez y cambian con ella todos los caracteres",
    body: `
      <p class="lede">La simplificación no redibujó los caracteres uno por uno. Gran parte simplificó un componente, y cada carácter construido con ese componente cambió con él.</p>
      <p>En la figura, cada componente tradicional (azul) está junto a la forma simplificada en que se convirtió (rojo):</p>
      <table class="data">${M.SIMP.map(r => row(`${T(r.trad)} → ${H(r.simp)}`, r.en, r.eg.map(e => `${T(e[0])} → ${H(e[1])} ${pinyin(e[2])}, ${e[3]}`).join('<br>'))).join('')}</table>
      <p>Así que, una vez que conoces ${T('言')} → ${H('讠')}, puedes leer ${T('說話')} como ${H('说话')} y ${T('請')} como ${H('请')}. Muchos caracteres comunes no cambiaron en absoluto: ${zh('人')}, ${zh('大')}, ${zh('中')}, ${zh('好')}, ${zh('家')}.</p>
      <p>Lo que pide el examen:</p>
      <ul>
        <li>Cada lectura y cada guion de audio se da en ambas formas; lee la que aprendiste.</li>
        <li>Escribe en cualquiera, pero quédate en una: una respuesta que mezcla ${H('说')} y ${T('話')} parece un control descuidado de las convenciones escritas.</li>
        <li>En este libro, abre la forma tradicional bajo cualquier lectura para compararla.</li>
      </ul>
`,
    cam: { target: [ST.simp + 1.4, 0.6, 0], az: 0, el: 56, dist: 28 }, lit: 's0', look: {}, scene: 'simp',
    fig: "Un componente, antes y después",
  },
  {
    kicker: '2.4 · intended audience', title: "¿Para quién es?", sub: "el material promocional y su público",
    body: `
      <p class="lede">Determine the intended audience. Promotional Material (an ad, a flyer, a web page that invites or sells) usually says who it wants, if you read the small lines.</p>
      <p>This ad was written for Atlas (the camp is hypothetical):</p>
      ${passage(M.AD.lines)}
      <p>The audience lines are lit red: line 2, ${zh('你是在海外长大的华裔青少年吗？')} (Are you a teenager of Chinese descent who grew up abroad?), and line 4: students aged ${M.AD.ages[0]} to ${M.AD.ages[1]} who speak a little Chinese. ${zh('寻根', 'xun2gen1')}, ‘seeking roots’, in the title says the same thing in two characters.</p>
      <p>Audience questions on the exam read like this: ‘For whom is the advertisement intended?’ The wrong choices are people the ad mentions without addressing (the parents whose hometown it is) or people near the audience (any student of Chinese; adult travellers). Read the details as a reader would act on them: ${M.AD.fee.toLocaleString('en-US')} yuan, airfare not included, sign up by May 1.</p>
      <p>A cultural reference to explain, as the CED asks: ${zh('粽子', 'zong4zi5')} are sticky-rice parcels wrapped in leaves, made for the Dragon Boat Festival, ${zh('端午节')}. ${zh('欲报从速')} is a set phrase of ads: if you want to sign up, hurry.</p>`,
    cam: { target: [ST.read - 5, 2.6, 0], az: -6, el: 8, dist: 20 }, lit: 'ad', look: {}, scene: 'read',
    fig: "Las líneas que nombran al lector",
  },
  {
    kicker: '2.5 · point of view and tone', title: "¿Qué piensa el autor?", sub: "un artículo: un punto de vista expuesto, otro respondido",
    body: `
      <p class="lede">Determine the point of view, perspective, tone or attitude. Opinion pieces often state someone else’s view first, then turn.</p>
      <p>This column was written for Atlas:</p>
      ${passage(M.COLUMN.lines, M.COLUMN.title)}
      <p>Sentence ${M.COLUMN.other[0] + 1} (blue) is the parents’ worry: that online language makes children’s essays careless. Sentence ${M.COLUMN.own[0] + 1}, ${zh('我却不这么看')} (but I don’t see it that way), is the turn, and everything after it (red) is the writer’s own view: language is alive, and online words can make Chinese livelier, as long as students know which words suit which occasion.</p>
      <p>Words that signal the turn: ${zh('却', 'que4')}, ${zh('但是', 'dan4shi4')}, ${zh('不过', 'bu2guo4')}, ${zh('其实', 'qi2shi2')} (actually). Words that set the tone: ${zh('担心')} (worried), ${zh('支持')} (support), ${zh('反对')} (oppose), ${zh('怀疑')} (doubtful), ${zh('乐观')} (optimistic).</p>
      <p>On the exam the question is in English (‘What is the writer’s attitude toward online language?’) and the choices are words like supportive, critical, worried, indifferent. The key is the writer’s view, not a view the writer reports.</p>`,
    cam: { target: [ST.read + 5, 2.6, 0], az: 6, el: 8, dist: 20 }, lit: 'column', look: {}, scene: 'read',
    fig: "El giro y la opinión que lo sigue",
  },
  {
    kicker: '2.6 · conversation', title: "Una conversación", sub: "escuchar la actitud: los pareados y el 福 al revés",
    body: `
      <p class="lede">La Conversación es un tipo de tarea de comprensión auditiva: dos personas hablan y las preguntas piden de qué hablan, qué dice cada una y cómo se sienten.</p>
      <p>Escucha a dos estudiantes una semana antes de la Fiesta de la Primavera (escrita para Atlas):</p>
      ${say(M.TALK, "Escucha la conversación")}
      <p>La figura muestra de qué están hablando. ${zh('春联', 'chun1lian2')} son pareados: dos líneas simétricas de buenos deseos escritas en papel rojo y pegadas a cada lado de la puerta, con una banda, ${zh('横批', 'heng2pi1')}, arriba. Luego el carácter solo ${zh('福', 'fu2')} (buena fortuna), pegado al revés, por un juego de palabras que explica la chica: ${zh('倒', 'dao4')} (al revés) suena como ${zh('到', 'dao4')} (llegar), así que “福 está al revés” suena como “la buena fortuna ha llegado”.</p>
      <p>La actitud está en las palabras pequeñas: Mark es modesto sobre su caligrafía (${zh('写得不好看')}), aliviado y entusiasta (${zh('太好了！')}) y contento de aprender (${zh('原来是这样！')}: ¡así que por eso!). El consejo del CED para las conversaciones: antes de escuchar, sabe qué pide cada pregunta, para captar el detalle cuando pasa.</p>
`,
    cam: { target: [ST.door, 3.2, 0], az: -10, el: 10, dist: 22 }, lit: 'fu', look: {}, scene: 'door',
    fig: "Los pareados y el 福 al revés",
  },
  {
    kicker: '2.7 · audio report', title: "Un informe de audio", sub: "escribir pinyin y olvidar cómo se escribe",
    body: `
      <p class="lede">Audio Report is the other listening task type of this unit: a news-style report, often with a voice or two besides the reporter.</p>
      <p>Listen (written for Atlas; the survey is hypothetical):</p>
      ${say(M.REPORT, "Escucha el informe", 'report')}
      <p>The figure shows how most people now write Chinese: they type the pinyin (blue), without tones, and pick the character from a list of everything with that sound. Typing ${M.INPUT.py} offers ${M.INPUT.cands.map(c => zh(c)).join(' ')}; to write ${zh(M.INPUT.word)} you pick ${zh(M.INPUT.cands[M.INPUT.want])} (red).</p>
      <p>The report’s topic is a side effect: ${zh('提笔忘字', "ti2 bi3 wang4 zi4")}, picking up a pen and forgetting a character. The question ‘What does 提笔忘字 most likely mean?’ is answered from the report’s own explanation (working out words from context), which follows it at once: ${zh('拿起笔来，却想不起一个常用字怎么写')}.</p>
      <p>Points of view: the student admits it happens to him; the teacher is not too worried (${zh('不必太担心')}). For the exam, the same skill: you type your Story Narration and Email Response this way, so read the candidate list with care, and reread for the right character with the right sound.</p>`,
    cam: { target: [ST.input, 0.6, 0], az: 0, el: 50, dist: 18 }, lit: 'cands', look: {}, scene: 'input',
    fig: "qing escrito, 请 elegido",
  },
  {
    kicker: '2.8 · register', title: "Tú y usted", sub: "你, 您 y los títulos con que se llama a la gente",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. Chinese marks respect in the pronoun and, even more, in how you name someone.</p>
      <p>The figure sets a distance for each person you speak to: close for an equal, wide (red) for someone older or in authority:</p>
      <table class="data">${M.REG.map(r => row(r.to, zh(r.zh), r.formal ? "您: respetuoso" : "你: sencillo")).join('')}</table>
      <ul>
        <li>${zh('您', 'nin2')} is the respectful you: for teachers, a friend’s parents, older people, customers. ${zh('你', 'ni3')} is for friends, classmates and anyone younger.</li>
        <li>Address people by title, not by given name. A teacher is surname + ${zh('老师')}; a man you don’t know well, surname + ${zh('先生')}.</li>
        <li>Children call their parents’ friends ${zh('叔叔')} and ${zh('阿姨')}, as if family (Chapter 1).</li>
      </ul>
      <table class="data">${M.TITLES.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>On the Email Response, the writer sets the register: a reply to a principal takes ${zh('您')} and a formal closing; a reply to a friend takes ${zh('你')}. The rubric’s language-control row checks that you keep it the whole way through. ${one('王老师，您好！谢谢您的帮助。', "Escucha: a un maestro")}</p>`,
    cam: { target: [ST.register, 1.6, 0], az: 0, el: 20, dist: 22 }, lit: 'register', look: {}, scene: 'register',
    fig: "La distancia en un saludo",
  },
  {
    kicker: '2.9 · idioms', title: "Modismos de cuatro caracteres", sub: "成语: una historia en cuatro caracteres",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Chinese has thousands of ${zh('成语', 'cheng2yu3')}, set phrases, mostly of four characters, many from classical stories.</p>
      <p>The figure glosses each character in turn (red), then gives the meaning of the whole (blue). The whole is rarely the sum:</p>
      <table class="data">${M.IDIOMS.map(i => row(zh(i.zh), pinyin(i.py), i.gl.join(' · '), i.en)).join('')}</table>
      <ul>${M.IDIOMS.filter(i => i.src).map(i => `<li>${zh(i.zh)}: de ${i.src}.</li>`).join('')}</ul>
      <p>The rubrics for the Story Narration and the Email Response list ‘culturally relevant expressions’ under language control: one well-placed idiom shows range. Use one you are sure of, in the right place: ${zh('我们去中国的时候要入乡随俗。')} (When we go to China we should follow local customs.) ${zh('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')} (Cycling to school is exercise and good for the environment: two gains in one.)</p>`,
    cam: { target: [ST.idiom, 0.4, 0.8], az: 0, el: 48, dist: 20 }, lit: 'idiom', look: {}, scene: 'idiom',
    fig: "Carácter por carácter, y luego el conjunto",
  },
  {
    kicker: '2.10 · punctuation', title: "Puntuación china", sub: "signos de ancho completo, y dos que la página en inglés no tiene",
    body: `
      <p class="lede">Punctuation counts among the written conventions. Chinese marks each take a full character’s space, and two have no English equal.</p>
      <p>${zh(M.PUNCT.tokens.join(''))} I like <i>Journey to the West</i>, <i>Dream of the Red Chamber</i> and <i>Water Margin</i> best. The figure raises its marks (red) one kind at a time:</p>
      <table class="data">${M.LIST.map(([m, z, en]) => row(zh(m), zh(z), en)).join('')}</table>
      <ul>
        <li>The <b>enumeration comma</b> ${zh('、')} separates items in a list; the ordinary comma ${zh('，')} separates clauses.</li>
        <li><b>Title marks</b> ${zh('《》')} go round the name of a book, film, song or newspaper, where English uses italics.</li>
        <li>The full stop is a small circle, ${zh('。')}, not a dot.</li>
      </ul>
      <p>When you type, the Chinese input method gives you these marks; switching to English mid-sentence gives you a narrow comma and a dot. Graders read a response with no punctuation, or with English marks throughout, as weaker control of written conventions.</p>`,
    cam: { target: [ST.punct, 0.4, 0.8], az: 0, el: 48, dist: 46 }, lit: 'punct', look: {}, scene: 'punct',
    fig: "Los signos, de un tipo en un tipo",
  },
  {
    kicker: '2.11 · the email', title: "Las partes de un correo electrónico", sub: "saludo, apertura, cuerpo, cierre, firma",
    body: `
      <p class="lede">The Email Response asks you to reply to an email from a friend or a member of the community. The parts of a Chinese email are fixed, and the rubric’s organization row looks for them: a top score includes ‘a greeting and closing’.</p>
      <p>The figure deals them out in order (red is the part being set):</p>
      <table class="data">${M.EMAIL.map(e => row(e.part, zh(e.zh), e.en)).join('')}</table>
      <p>Two registers, the same frame:</p>
      <ul>
        <li>To a teacher: ${zh('王老师：')} / ${zh('您好！')} … ${zh('此致')} on one line, ${zh('敬礼')} on the next, then ${zh("学生 马克")}. 此致敬礼 is the formal ‘respectfully yours’.</li>
        <li>To a friend: ${zh('小美：')} / ${zh('你好！')} … ${zh('祝好！')} or ${zh('祝你快乐！')}, then your name.</li>
      </ul>
      <p>Organization inside the body counts too: open by responding to the email (${zh('谢谢你的邮件')}, ${zh('收到你的邮件很高兴')}), answer each question in its own paragraph, and link them (${zh('另外')}, besides; ${zh('首先')}, first). Chapter 4 practises the whole task.</p>`,
    cam: { target: [ST.email, 0.6, 0], az: -10, el: 56, dist: 24 }, lit: 'email', look: {}, scene: 'email',
    fig: "Un correo, parte por parte",
  },
  {
    kicker: "Examen · la sección de escritura", title: "Las dos tareas de escritura", sub: "Narración de una historia y Respuesta por correo electrónico, 30 minutos",
    body: `
      <p class="lede">La Parte B de la respuesta libre te da ${M.WRITING.minutes} minutos para dos tareas escritas a computadora, cada una con un valor del ${M.WRITING.story.weight}% del examen y calificada sobre ${M.WRITING.story.points} puntos.</p>
      <table class="data"><tr><th>tarea</th><th>qué haces</th><th>filas de la rúbrica</th></tr>
        ${row("Narración de una historia", "cuenta la historia que muestran cuatro imágenes, en su orden, como una tarea de clase", M.WRITING.story.rows.map(([n, p]) => `${n} ${p}`).join(' · '))}
        ${row("Respuesta por correo electrónico", "responde a un correo, atendiendo sus dos peticiones", M.WRITING.email.rows.map(([n, p]) => `${n} ${p}`).join(' · '))}</table>
      <p>Lo que añaden las destrezas de esta unidad a cada fila:</p>
      <ul>
        <li><b>Dominio del lenguaje</b> (3 puntos): variedad de vocabulario y estructuras, “expresiones culturalmente relevantes” (un modismo, una frase hecha), caracteres correctos, puntuación china y, en el correo, un registro que se ajuste a quien escribe.</li>
        <li><b>Organización</b> (2 puntos): el inicio, el desarrollo y el final de la historia, unidos (${zh('先')}, ${zh('然后')}, ${zh('后来')}, ${zh('最后')}); el saludo y el cierre del correo, sus respuestas en orden.</li>
        <li><b>Desarrollo</b> (3 puntos): se usa cada imagen, con detalles o diálogo; se responden ambas peticiones, con detalles o ejemplos.</li>
      </ul>
      <p>Reparte el tiempo más o menos por igual y deja dos minutos para releer en busca de caracteres equivocados elegidos de la lista de entrada.</p>
`,
    cam: { target: [ST.write, 0.6, 0.4], az: -8, el: 46, dist: 34 }, lit: 'reply', look: {}, scene: 'write',
    fig: "Cuatro imágenes y un correo",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Asia oriental y sudoriental. La misma lengua se escribe con caracteres simplificados en China continental, Singapur y Malasia, y con tradicionales en Taiwán, Hong Kong y Macao.", facts: () => [['simplified', "China continental, Singapur, Malasia"], ['traditional', "Taiwán, Hong Kong, Macao"]] },
  ...Object.fromEntries(M.SCRIPTS.map((p, i) => [`p${i}`, { text: `${p.name} (${p.zh}) escribe caracteres ${p.script}.`, facts: () => [['characters', p.script === 'simplified' ? '汉字' : '漢字']] }])),
  parts: { text: "Las dos partes: cada una es un carácter, o una forma de uno, con un significado propio.", facts: s => { const c = M.IDEO[M.turn(s, 'build', M.IDEO.length).k]; return [[c.parts.join(' + '), c.glosses.join(' + ')]]; } },
  whole: { text: "El carácter que forman juntos los dos significados.", facts: s => { const c = M.IDEO[M.turn(s, 'build', M.IDEO.length).k]; return [[c.ch, `${pinyin(c.py)}: ${c.en}`]]; } },
  ...Object.fromEntries(M.QING.rows.map((r, i) => [`q${i}`, { text: `${r.ch} = ${r.rad} (${r.radEn}) + 青: el radical da el campo, 青 el sonido.`, facts: () => [['reading', pinyin(r.py)], ['meaning', r.en]] }])),
  ...Object.fromEntries(M.SIMP.map((r, i) => [`s${i}`, { text: `El componente ${r.trad} (${r.en}) se simplificó a ${r.simp}, y todos los caracteres construidos con él cambiaron también.`, facts: () => r.eg.map(e => [`${e[0]} → ${e[1]}`, e[3]]) }])),
  ad: { text: "Un anuncio escrito para Atlas: material promocional. Su público se nombra en las líneas 2 y 4.", facts: () => [['ages', `${M.AD.ages[0]}–${M.AD.ages[1]}`], ['fee', `${M.AD.fee.toLocaleString('en-US')} yuan`]] },
  column: { text: "Una columna de opinión escrita para Atlas: primero otro punto de vista (azul), luego el giro y el propio del autor (rojo).", facts: () => [["el giro", M.COLUMN.lines[M.COLUMN.own[0]]]] },
  door: { text: "Una puerta de entrada en la Fiesta de la Primavera.", facts: () => [["líneas de la conversación", `${M.TALK.length}`]] },
  couplets: { text: "Pareados de la Fiesta de la Primavera (春联): dos líneas simétricas de deseos en papel rojo a cada lado de la puerta, y una banda (横批) arriba.", facts: () => [['pieces', '3']] },
  fu: { text: "福 (buena fortuna), pegado al revés: 倒 (al revés) y 到 (llegar) son ambos dào, así que 福倒了 suena como 福到了.", facts: s => [['now', M.doorU(M.U(s, 'door')).fu > 0.5 ? "invertida" : 'upright']] },
  typed: { text: "Pinyin escrito sin tonos: el método de entrada ofrece todos los caracteres con ese sonido.", facts: () => [['typed', M.INPUT.py]] },
  cands: { text: "Los candidatos para qing. El autor elige según el significado.", facts: () => [['wanted', `${M.INPUT.cands[M.INPUT.want]} in ${M.INPUT.word}`]] },
  register: { text: "El registro como distancia: cerca para 你, lejos para 您.", facts: s => { const r = M.REG[M.turn(s, 'register', M.REG.length).k]; return [['to', r.to], ['greeting', r.zh]]; } },
  idiom: { text: "Un modismo de cuatro caracteres, glosado carácter por carácter; el significado del conjunto rara vez es la suma.", facts: s => { const i = M.IDIOMS[M.turn(s, 'idiom', M.IDIOMS.length).k]; return [[i.zh, i.en]]; } },
  punct: { text: "Una oración con sus signos de ancho completo.", facts: s => { const m = M.PUNCT.marks[M.PUNCT.order[M.turn(s, 'punct', M.PUNCT.order.length).k]]; return [[m[0], m[2]]]; } },
  email: { text: "Las partes de un correo chino, en orden.", facts: s => { const g = M.emailU(M.U(s, 'email')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['part', k < 0 ? "ninguna aún" : `${M.EMAIL[k].part}: ${M.EMAIL[k].zh}`]]; } },
  story: { text: "La Narración de una historia: cuatro imágenes, contadas como una sola historia en su orden.", facts: () => [['points', `${M.WRITING.story.points}`], ['weight', `${M.WRITING.story.weight}%`]] },
  reply: { text: "La Respuesta por correo electrónico: una respuesta que atiende ambas peticiones, en un registro que se ajusta a quien escribe.", facts: () => [['points', `${M.WRITING.email.points}`], ['weight', `${M.WRITING.email.weight}%`]] },
};
