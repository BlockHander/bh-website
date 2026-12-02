// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the email, the scripts) is written for Atlas, set inside
// lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it alone, and
// voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's wording (effective
// Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/es/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Escuchar") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const pct = M.SURVEY.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('');
const letter = [`发件人：${M.LETTER.from}`, `收件人：${M.LETTER.to}`, `邮件主题：${M.LETTER.subject}`];

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Familias y comunidades", sub: "dónde se habla chino y cómo funciona el curso",
    body: `
      <p class="lede">AP Chinese es un curso de mandarín: entenderlo al leerlo y oírlo, y hacerte entender, sobre vidas reales en lugares reales.</p>
      <p>El mandarín tiene tres nombres, y la figura ilumina dónde se usa cada uno. En China continental es ${zh('普通话', 'Pu3tong1hua4')}, “la lengua común”; en Taiwán, ${zh('国语', 'Guo2yu3')}, “la lengua nacional”; en Singapur, donde es una de cuatro lenguas oficiales, ${zh('华语', 'Hua2yu3')}. En Malasia (azul) es la lengua de una gran comunidad china y de sus escuelas, aunque no es lengua oficial.</p>
      <p><b>Dos sistemas de escritura.</b> China continental simplificó muchos caracteres a partir de ${M.SCRIPTS.simplified}, y Singapur y Malasia usan las formas simplificadas; Taiwán, Hong Kong y Macao escriben los tradicionales. El examen presenta cada texto en ambas formas y puedes escribir en cualquiera. En este libro todo texto chino está escrito en caracteres simplificados con la forma tradicional al lado (ábrela bajo una lectura), y con pinyin, la romanización adoptada en ${M.SCRIPTS.pinyin}, donde ayuda: ${zh('汉字', 'han4zi4')} (caracteres).</p>
      <p>El College Board construye el curso sobre tres <b>modos de comunicación</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>Las seis unidades son temas, no capítulos de gramática: ${M.UNITS.join(', ')}. El CED dice que el curso “procura no enfatizar en exceso la corrección gramatical a costa de la comunicación”, así que la gramática entra aquí donde una tarea la necesita.</p>
      <p>La Unidad 1 pregunta: ${zh('在讲中文的社会里，家庭是由什么构成的？')} (¿Qué constituye una familia en las sociedades de habla china?) y cómo viven las familias y las comunidades el mundo de hoy.</p>
`,
    cam: { target: [ST.map + 2, 0, 2], az: 0, el: 64, dist: 92 }, lit: 'p0', look: {}, scene: 'map',
    fig: "Dónde se habla mandarín",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Productos, prácticas, perspectivas", sub: "lo que la gente hace, lo que practica y por qué",
    body: `
      <p class="lede">Toda pregunta cultural del examen se reduce a tres palabras que el CED define con exactitud.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${zh(p.zh)}): ${p.def}.</li>`).join('')}</ul>
      <p>La figura construye un ejemplo, la cena de la víspera de la Fiesta de la Primavera, ${zh('年夜饭', 'nian2ye4fan4')}. Los <b>productos</b> son sus platos (azul): dumplings, ${zh('饺子', 'jiao3zi5')}, y un pescado entero, ${zh('鱼', 'yu2')}, porque ${zh('鱼', 'yu2')} suena como ${zh('余', 'yu2')} (excedente), y el deseo de Año Nuevo es ${zh('年年有余', "nian2nian2 you3 yu2")}: que cada año sobre algo. La <b>práctica</b> es volver a casa para ella: la gente cruza todo el país para sentarse a una mesa redonda, y las semanas de viajes antes de la fiesta tienen su propio nombre, ${zh('春运', 'chun1yun4')}. Debajo de ambos está la <b>perspectiva</b> (rojo): ${zh('团圆', 'tuan2yuan2')}, la creencia de que una familia debe estar junta, completa, al cambiar el año. Hasta la mesa redonda lo dice: ${zh('圆', 'yuan2')} significa redondo y completo.</p>
      <p>La perspectiva se dibuja como el suelo sobre el que se apoyan las otras dos, porque así la usan las pautas de calificación. En la Presentación del proyecto, una nota máxima en comprensión cultural requiere ejemplos que muestren “la relación entre las perspectivas culturales y los productos y prácticas culturales”. Nombrar los dumplings vale poco; explicar que las familias viajan durante días porque estar ${zh('团圆')} importa vale el punto.</p>
`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 34, dist: 36 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Una práctica apoyada en una perspectiva",
  },
  {
    kicker: '1.2 · the main idea', title: "Leer para hallar la idea principal", sub: "un correo: ¿para qué es?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose. Correspondence (emails, letters, notes) is one of the reading task types, and Unit 1 practices it.</p>
      <p>Read this email, written for Atlas (the people are hypothetical):</p>
      ${both(letter)}
      ${passage([`${M.LETTER.to}：`, '你好！', ...M.LETTER.lines, M.LETTER.from])}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (Grandma’s eightieth birthday); sentence ${M.LETTER.main + 1}, lit red in the figure, says what the email is for: ${zh(M.LETTER.lines[M.LETTER.main])} (I’d like to invite you to come too, because Grandma has long wanted to meet my American friend.) The rest is what David needs to accept.</p>
      <p>Habits for main-idea and purpose questions (on the exam they are in English: ‘Why did Xiaoyu send the email?’):</p>
      <ul>
        <li>Read the subject line (${zh('邮件主题')}) and the first and last lines first. The last line here (${zh('请在星期四以前告诉我')}: please tell me before Thursday) confirms it is an invitation.</li>
        <li>A choice that is true of one sentence is a detail, not the purpose.</li>
        <li>Know the purpose words: ${zh('邀请', 'yao1qing3')} (invite), ${zh('通知', 'tong1zhi1')} (notify), ${zh('感谢', 'gan3xie4')} (thank), ${zh('道歉', 'dao4qian4')} (apologize), ${zh('建议', 'jian4yi4')} (suggest).</li>
      </ul>`,
    cam: { target: [ST.read, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'letter', look: {}, scene: 'read',
    fig: "La oración para la que es el correo",
  },
  {
    kicker: '1.3 · supporting details', title: "Detalles de apoyo", sub: "hallar el dato que pide la pregunta",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: everything David needs. The questions are in English, so the work is finding the Chinese that answers them:</p>
      <ul>
        <li>Who is making the dumplings? ${zh('我妈妈和婶婶')}: her mother and her aunt (${zh('婶婶', 'shen3shen5')}, the wife of her father’s younger brother).</li>
        <li>What will Xiaoyu bring? ${zh('我负责去买蛋糕')}: she is in charge of buying the cake.</li>
        <li>Why noodles? ${zh('长寿面', 'chang2shou4mian4')}, ‘long-life noodles’, are eaten on birthdays, and the wish goes with them: ${zh('祝奶奶健康长寿')}, may Grandma have health and a long life.</li>
        <li>How does he get there? Line 2 of the subway, to People’s Park station: ${zh('坐二号线到人民公园站')}.</li>
      </ul>
      <p>Expect the paraphrase: a choice that says ‘her relatives will cook’ matches ${zh('妈妈和婶婶……包饺子')} without one shared word. And watch numbers: ${zh('十几个人')} is ‘a dozen or more’, not ten.</p>
      <p>Words worth knowing from this email: ${zh('过生日', "guo4 sheng1ri5")} (celebrate a birthday), ${zh('一共', 'yi2gong4')} (in all), ${zh('负责', 'fu4ze2')} (be in charge of), ${zh('离……不远', "li2 … bu4 yuan3")} (not far from).</p>`,
    cam: { target: [ST.read, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'letter', look: {}, scene: 'read',
    fig: "Los detalles que responden las preguntas",
  },
  {
    kicker: '1.4 · instructional guidance', title: "Indicaciones", sub: "un aviso grabado: qué hacer, y en qué orden",
    body: `
      <p class="lede">Las Indicaciones son un tipo de tarea de comprensión auditiva: un anuncio grabado o una serie de instrucciones, como la bienvenida a la biblioteca en el ejemplo del CED (horario, dónde sacar la tarjeta, qué hay en cada piso).</p>
      <p>Escucha este aviso de un centro comunitario de residentes (escrito para Atlas):</p>
      ${say(M.GUIDE.script, "Escucha el aviso", 'announcement')}
      <p>Su propósito va primero: una velada del Medio Otoño para cada familia de la comunidad (${zh('中秋晚会')}). Luego los pasos, en orden, que la figura reparte uno a uno (en rojo está el paso que se da):</p>
      <ol>${M.GUIDE.steps.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>Las preguntas sobre instrucciones piden el propósito, el público (${zh('各位居民')}: todos los residentes), un paso (cuándo pagar, cuánto: ${M.GUIDE.fee} yuanes por familia) y lo que se proporciona (${zh('月饼和水果由社区准备')}: el centro pone los pasteles de luna y la fruta). Las palabras de orden llevan la estructura: ${zh('先', 'xian1')} (primero), ${zh('然后', 'ran2hou4')} (luego), ${zh('以前', 'yi3qian2')} (antes de), ${zh('以后', 'yi3hou4')} (después de).</p>
      <p>El consejo del CED para este tipo de tarea: anticipa el vocabulario que esperas. Un aviso sobre un evento dará una hora, un lugar, un costo y algo que llevar.</p>
`,
    cam: { target: [ST.guide - 1.6, 1, 0.4], az: -8, el: 40, dist: 24 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Los pasos, en orden",
  },
  {
    kicker: '1.5 · audio and chart', title: "Audio y gráfico", sub: "un reportaje de radio con una encuesta al lado",
    body: `
      <p class="lede">Audio y gráfico es un tipo de tarea de comprensión auditiva: lees un gráfico, luego oyes una fuente de audio sobre el mismo tema, y las preguntas piden sobre cada uno y sobre ambos juntos.</p>
      <p>El gráfico (${M.SURVEY.place}):</p>
      <table class="data"><tr><th>${zh(M.SURVEY.title)}</th><th></th><th>%</th></tr>${pct}</table>
      <p>Ahora el reportaje, con un reportero y un padre (escrito para Atlas):</p>
      ${say(M.REPORT, "Escucha el informe", 'report')}
      <p>Fíjate en lo que hace el audio con el gráfico. Convierte el ${M.SURVEY.rows[0][2]}% en palabras, ${zh('三分之二以上', "san1 fen1 zhi1 er4 yi3shang4")} (más de dos tercios), y destaca la barra baja (roja en la figura): las actividades comunitarias, ${zh('不到五分之一')} (menos de un quinto: ${M.SURVEY.rows[M.CHART_KEY][2]}%). Luego el padre da la razón que el gráfico no puede dar: ${zh('平时上班太忙了')}.</p>
      <p>Las fracciones se dicen empezando por abajo: ${zh('三分之二')} es “de tres partes, dos”. Aprende las palabras de gráficos que el CED señala como difíciles: ${zh('百分之', "bai3 fen1 zhi1")} (por ciento), ${zh('增加', 'zeng1jia1')} (aumento), ${zh('减少', 'jian3shao3')} (disminución), ${zh('将近', 'jiang1jin4')} (casi), ${zh('以上', 'yi3shang4')} (más de).</p>
`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "La barra de la que habla el reportaje",
  },
  {
    kicker: '1.6 · tones', title: "Los cuatro tonos", sub: "la altura tonal es parte de cada palabra",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In Mandarin that starts with tone: the same syllable with a different pitch is a different word.</p>
      <p>The graph paper plots pitch (1 low, 5 high, the scale linguists use) against time, one syllable to a column. The figure traces each in red as it is said:</p>
      <table class="data">${M.MA.map(m => row(zh(m.zh), pinyin(m.py), m.en, m.tone ? `tono ${m.tone}: ${m.chao}` : "neutro: corto y suave", one(m.zh))).join('')}</table>
      <ul>
        <li><b>Tone 1</b> stays high and level, as if holding a note.</li>
        <li><b>Tone 2</b> rises, like a surprised ‘what?’.</li>
        <li><b>Tone 3</b> dips low and comes back up when said alone; inside a phrase it usually stays low.</li>
        <li><b>Tone 4</b> falls sharply from the top, like a firm ‘no!’.</li>
        <li>The <b>neutral tone</b> is short and unstressed, as in ${zh('吗')} and the second syllable of ${zh('妈妈', 'ma1ma5')}.</li>
      </ul>
      <p>Pinyin marks the tone over the vowel: ${pinyin("ma1 ma2 ma3 ma4 ma5")}. So ${zh('妈妈骂马吗？', "Ma1ma5 ma4 ma3 ma5")} is a whole question in one syllable: Is Mom scolding the horse? ${one('妈妈骂马吗？', "Escuchar")}</p>
      <p>On the speaking tasks, a wrong tone rarely stops a listener who has context, but many in a row do. The rubric’s delivery and fluency rows ask that you be understood without effort.</p>`,
    cam: { target: [ST.tones, 2.6, 0], az: 0, el: 6, dist: 30 }, lit: 'said', look: {}, scene: 'tones',
    fig: "La altura a lo largo del tiempo, una sílaba a la vez",
  },
  {
    kicker: '1.7 · tone changes', title: "Cuando cambian los tonos", sub: "terceros tonos seguidos, 不 y 一",
    body: `
      <p class="lede">Some syllables change tone because of the one after them. Dictionaries write the tone a syllable has alone; speakers say the changed one.</p>
      <p>In the figure the written tone of the first syllable is blue, and it bends into the tone that is said (red):</p>
      <table class="data">${M.SANDHI.map(e => row(zh(e.zh.join('')), `written ${pinyin(e.py.join(' '))}`, `said ${pinyin(e.said)}`, e.rule, one(e.zh.join('')))).join('')}</table>
      <ul>
        <li><b>Third tone + third tone</b>: the first becomes a second tone. ${zh('你好', "ni2 hao3")}, ${zh('很好', "hen2 hao3")}, ${zh('可以', 'ke2yi3')}.</li>
        <li><b>不</b> is ${pinyin('bu4')}, but before a fourth tone ${pinyin('bu2')}: ${zh('不对', "bu2 dui4")}, ${zh('不客气', "bu2 ke4qi5")}.</li>
        <li><b>一</b> is ${pinyin('yi1')} alone and in counting; before a fourth tone it is ${pinyin('yi2')} (${zh('一个', "yi2 ge4")}), before the others ${pinyin('yi4')} (${zh('一起', 'yi4qi3')}, ${zh('一天', "yi4 tian1")}).</li>
      </ul>
      <p>The changes are automatic for fluent speakers, so they are part of sounding natural (rate and intonation build on it). Practise them in the phrases you say most: ${zh('你好')}, ${zh('不是')}, ${zh('一起')}, ${zh('不客气')}.</p>`,
    cam: { target: [ST.sandhi, 2.7, 0], az: 0, el: 6, dist: 21 }, lit: 'spoken', look: {}, scene: 'sandhi',
    fig: "Escrito de una manera, dicho de otra",
  },
  {
    kicker: '1.8 · family vocabulary', title: "Nombrar a una familia", sub: "de qué lado, y quién es mayor",
    body: `
      <p class="lede">Use a variety of vocabulary. English has one word for grandmother, uncle or cousin; Chinese says which side of the family and, often, who is older.</p>
      <p>The figure walks a red line from ${zh('我')} (blue) to each relative in turn. Father’s side on the left, mother’s on the right:</p>
      <table class="data">${M.KIN.filter(t => t.key !== 'wo').map(t => row(zh(t.zh), pinyin(t.py), t.en)).join('')}${M.MORE.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <ul>
        <li>The mother’s side often carries ${zh('外', 'wai4')}, ‘outside’: ${zh('外公')}, ${zh('外婆')} (in the north also ${zh('姥爷')}, ${zh('姥姥')}). It is a trace of the old custom that a married woman joined her husband’s family.</li>
        <li>Cousins split the same way: ${zh('堂', 'tang2')} for a father’s brother’s children (who share the family name), ${zh('表', 'biao3')} for all other cousins.</li>
        <li>Order of birth is in the word: ${zh('哥哥')}, ${zh('弟弟')}, ${zh('姐姐')}, ${zh('妹妹')}.</li>
      </ul>
      <p>The precision is a perspective, not just vocabulary: who you are to someone (older, younger, which side) shapes how you address them. Children call adult friends of the family ${zh('叔叔')} and ${zh('阿姨')}, as if they were relatives.</p>`,
    cam: { target: [ST.kin, 1, 0.4], az: 0, el: 42, dist: 38 }, lit: 'walk', look: {}, scene: 'kin',
    fig: "De 我 a cada pariente",
  },
  {
    kicker: '1.9 · measure words', title: "Clasificadores", sub: "un número nunca va justo antes de un sustantivo",
    body: `
      <p class="lede">Use a variety of grammatical structures. In Chinese a number needs a measure word between it and the noun: number (plain), measure word (red), noun (blue).</p>
      <table class="data">${M.MEASURE.map(m => row(zh(m.n + m.m + m.noun), pinyin(m.py), m.en, m.why)).join('')}</table>
      <p>The measure word sorts the noun by kind. ${zh('个')} is the general one, and safe when you are unsure, but the right specific one shows control (the rubric’s language-control rows read it that way):</p>
      <ul>
        <li>${zh('口')} counts the members of a household: ${zh('我家有五口人', "Wo3 jia1 you3 wu3 kou3 ren2")}. Counting people anywhere else takes ${zh('个')} or the polite ${zh('位')}.</li>
        <li>${zh('两', 'liang3')}, not ${zh('二')}, comes before a measure word: ${zh('两个人')}, never ${zh('二个人')}.</li>
        <li>The measure word also follows ${zh('这')}, ${zh('那')} and ${zh('几')}: ${zh('这本书')} (this book), ${zh('几口人？')} (how many people?).</li>
      </ul>
      <p>The same words turn up on the reading part in things to count: ${zh('一张票', "yi4 zhang1 piao4")} (a ticket), ${zh('一件衣服', "yi2 jian4 yi1fu5")} (a piece of clothing), ${zh('一辆车', "yi2 liang4 che1")} (a car), ${zh('一杯茶', "yi4 bei1 cha2")} (a cup of tea).</p>`,
    cam: { target: [ST.measure, 0.6, 0.4], az: 0, el: 42, dist: 22 }, lit: 'measure', look: {}, scene: 'measure',
    fig: "Número, clasificador, sustantivo",
  },
  {
    kicker: '1.10 · word order', title: "El tiempo y el lugar van primero", sub: "todo antes del verbo, y el tema antes que todo",
    body: `
      <p class="lede">English puts when and where after the verb; Chinese puts them before it. In the figure the tiles start in English order, then the time (red), place and company move in front of the verb (blue).</p>
      <p>${zh('我每天晚上在家跟奶奶吃饭。')} I eat dinner with Grandma at home every evening.</p>
      <p>The order is: subject, time, place, with whom (or how), verb, object. Two rules carry most sentences:</p>
      <ul>
        <li><b>Time before place</b>, both before the verb: ${zh('我们星期六在奶奶家过生日。')} We are celebrating at Grandma’s on Saturday.</li>
        <li><b>The topic first</b>: Chinese often names what it is talking about, then comments on it. ${zh(M.ORDER.topic.join('，') + '。')} Dumplings: I love eating them most. ${zh('这本书我看过。')} This book, I have read.</li>
      </ul>
      <p>Opinions follow the same pattern (expressing preferences and opinions): ${zh('我觉得', "wo3 jue2de5")} (I feel), ${zh('我认为', "wo3 ren4wei2")} (I think, more formal), ${zh('对我来说', "dui4 wo3 lai2shuo1")} (for me), ${zh('我最喜欢', "wo3 zui4 xi3huan5")} (I like … most). ${one('对我来说，过年最重要的是跟家人在一起。', "Escucha: una opinión")}</p>`,
    cam: { target: [ST.order, 0.6, 0.6], az: 0, el: 46, dist: 38 }, lit: 'sentence', look: {}, scene: 'order',
    fig: "El verbo va al final",
  },
  {
    kicker: '1.11 · circumlocution', title: "Cuando no tienes la palabra", sub: "descríbela, en chino",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so describing is how you keep talking.</p>
      <p>In the figure a speaker telling a New Year story doesn’t know the word ${zh(M.GAP.missing, 'hong2bao1')}. A gap opens (red), and a description fills it (blue): ${zh(`${M.GAP.before.join('，')}${M.GAP.fill.join('')}。`)} (At New Year, Grandma gave me ${M.GAP.en}.)</p>
      <p>The pattern that works for almost anything is a description before ${zh('的')}, then a general noun:</p>
      <table class="data">${M.FRAMES.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>${zh('一种用来包饺子的薄皮', "yi4 zhong3 yong4lai2 bao1 jiao3zi5 de5 bao2 pi2")}: a kind of thin wrapper used for wrapping dumplings. ${zh('跟蛋糕差不多，可是是中秋节吃的')}: about the same as a cake, but eaten at Mid-Autumn (a mooncake).</p>
      <p>The rubric rewards this: the strongest responses keep going in Chinese when they hit a gap, and the weakest switch to English. A clumsy Chinese description keeps you in the language; an English word drops you out of it.</p>`,
    cam: { target: [ST.circ, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'circ', look: {}, scene: 'circ',
    fig: "Una descripción donde estaba la palabra",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "Las preguntas y respuestas del proyecto", sub: "cuatro preguntas, cada una oída dos veces, 40 segundos cada una",
    body: `
      <p class="lede">The exam’s spoken interpersonal task: after your Project Presentation, a recorded interlocutor asks four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>A practice set, after a presentation on New Year reunions:</p>
      ${say(M.QA.intro, "Escucha: la introducción", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Pregunta ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer in your first sentence, reusing the question’s words: ${zh('我选择这个话题，是因为……')} (I chose this topic because…).</li>
        <li>Plan the comparison. Question 3 asks for one: ${zh('在我们社区……，可是在中国……')} (In our community…, but in China…).</li>
        <li>Fill the 40 seconds: four or five sentences, with a reason and an example.</li>
        <li>Correct yourself out loud when you hear a slip: ${zh('不对，我是说……', "bu2 dui4, wo3 shi4 shuo1")} (no, I mean…). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Preguntas que cruzan el vacío",
  },
  {
    kicker: "Examen · opción múltiple", title: "Cómo funciona la opción múltiple", sub: "once series de cinco, preguntadas en inglés",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two Chinese sources and five questions about them. The questions and answer choices are in English; the sources come in both simplified and traditional characters.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, the audience, the speaker’s attitude, a word in context, and often an inference: ‘What is most likely true about…?’.</p>
      <p>Listening gets only a minute a question, so:</p>
      <ul>
        <li>Read the line that introduces each source: who is talking, where, and why.</li>
        <li>Preview the questions before the audio plays, so you listen for something.</li>
        <li>Answers follow the order of the source; the last question is usually about the whole, or how someone feels at the end.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "Una fuente, cinco preguntas",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Asia oriental y sudoriental. El mandarín es lengua oficial en China, Taiwán y Singapur, y la lengua de grandes comunidades chinas en todo el Sudeste Asiático y más allá.", facts: () => [["oficial en", M.PLACES.filter(p => p.official).map(p => p.name).join(', ')]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.name} (${p.zh}). El mandarín aquí se llama ${p.says}, ${p.en}${p.official ? '' : "; aquí no es lengua oficial"}.`, facts: () => [['characters', p.script], ['status', p.official ? 'official' : "lengua de la comunidad"]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `El ${p.name.toLowerCase()} (${p.zh}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  letter: { text: "Un correo escrito para Atlas: una invitación. El propósito es la oración 2, no la oración 1; las demás son los detalles que David necesita.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "el propósito y sus detalles" : p.main > 0.5 && p.back < 0.5 ? "el propósito" : "aún nada"]]; } },
  notice: { text: "Un aviso grabado de un centro comunitario (escrito para Atlas): indicaciones. Da su propósito y luego los pasos en orden.", facts: () => [['fee', `${M.GUIDE.fee} yuanes por familia`]] },
  steps: { text: "Los pasos que da el aviso, repartidos como los da.", facts: s => { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['step', k < 0 ? "ninguna aún" : `${k + 1}: ${M.GUIDE.steps[k][1]}`]]; } },
  chart: { text: `Una encuesta a ${M.SURVEY.n} familias (hipotética): qué hacen en familia los fines de semana. Se permitía más de una respuesta, así que las barras suman más del 100%.`, facts: () => M.SURVEY.rows.map(([z, en, v]) => [en, `${v}%`]) },
  key: { text: "La fila que destaca el reportaje: las actividades comunitarias, en las que participa menos de una familia de cada cinco.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "La fuente de audio: un reportero y un padre, escrito para Atlas, hablado en mandarín.", facts: () => [['lines', `${M.REPORT.length}`]] },
  tones: { text: "Los cuatro tonos y el tono neutro de la sílaba ma, como altura (1 baja, 5 alta) a lo largo del tiempo.", facts: () => M.MA.map(m => [`${m.zh} ${pinyin(m.py)}`, m.tone ? `tono ${m.tone} · ${m.chao}` : 'neutral']) },
  said: { text: "La sílaba que se dice, con su altura trazada mientras la voz se mueve.", facts: s => { const m = M.MA[M.turn(s, 'tones', M.MA.length).k]; return [['now', `${m.zh} ${pinyin(m.py)}: ${m.en}`]]; } },
  sandhi: { text: "Dos sílabas. El tono escrito de la primera (azul) no es el tono que se dice.", facts: s => { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return [['written', pinyin(e.py.join(' '))], ['said', pinyin(e.said)]]; } },
  spoken: { text: "El tono tal como realmente se dice.", facts: s => { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return [['rule', e.rule]]; } },
  family: { text: "Una familia en tres generaciones: los abuelos al fondo, luego los padres con un tío a cada lado, y después los niños. El lado del padre a la izquierda.", facts: () => [['people', `${M.KIN.length}`]] },
  walk: { text: "La relación desde 我 hasta un pariente, nombrado como lo haría el hablante.", facts: s => { const t = M.KIN.find(x => x.key === M.WALK[M.turn(s, 'kin', M.WALK.length).k]); return [[t.zh, `${pinyin(t.py)}: ${t.en}`]]; } },
  measure: { text: "Número, clasificador, sustantivo. El clasificador (rojo) ordena el sustantivo (azul) por tipo.", facts: s => { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return [['now', `${m.n}${m.m}${m.noun}: ${m.en}`], ['why', m.why]]; } },
  sentence: { text: "Una oración en orden chino: sujeto, tiempo, lugar, con quién y luego el verbo.", facts: () => [["English", "Ceno con la abuela en casa todas las noches."], ["Chinos", M.ORDER.chinese.map(i => M.ORDER.words[i][0]).join('')]] },
  circ: { text: "Circunlocución: la oración continúa, con una descripción donde estaría la palabra.", facts: () => [['description', M.GAP.fill.join('')]] },
  missing: { text: `La palabra que el hablante no tiene: ${M.GAP.missing}, ${M.GAP.en}. Cambiar al inglés pierde el sentido; describirla lo conserva.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  people: { text: "El interlocutor (grabado) y tú. Oyes cada pregunta dos veces; respondes en 40 segundos.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Las cuatro preguntas, nunca vistas de antemano. Al menos una invita a una comparación cultural.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "La fuente de una serie: en la parte de lectura, un texto (un artículo, un correo, un anuncio, un cuento, un gráfico); en la parte de comprensión auditiva, una grabación.", facts: () => [["series en el examen", `${M.EXAM.sets}`]] },
  five: { text: "Cinco preguntas por serie, en inglés, en el orden de la fuente.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
