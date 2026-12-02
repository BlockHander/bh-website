// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the poem, the scripts) is set inside
// lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it alone, and
// voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; sources are in model.js's
// header. The CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage } from '../hant.js';
import { listen } from '/es/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Escuchar") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const R = M.VISITS.rows;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Arte y creatividad", sub: "lo que una comunidad crea, conserva y muestra",
    body: `
      <p class="lede">Unit 3 asks how art shapes daily life, and what a community’s art says about what it values.</p>
      <p>The CED frames the unit with four questions:</p>
      <ul>${M.QUESTIONS.map(([z, en]) => `<li>${zh(z)} ${en}</li>`).join('')}</ul>
      <p>The figure pins four places on UNESCO’s World Heritage List for their art and architecture:</p>
      <table class="data">${M.SITES.map(s => row(zh(s.zh), pinyin(s.py), `${s.en}, ${s.where}: ${s.what}`, `${s.year}`)).join('')}</table>
      <p>Living arts are on UNESCO’s list of intangible heritage too: ${M.ICH.map(([z, en, y]) => `${zh(z)} (${en}, ${y})`).join(', ')}. The unit’s contexts run from these to fashion and design, literature, and the performing arts.</p>
      <p>The skills it practises: reading data and trends, seeing how a text or talk is built, and, for the Project Presentation, organizing a talk with cohesive devices, using culturally relevant expressions, and researching real examples.</p>`,
    cam: { target: [ST.map + 2, 0, 2], az: 0, el: 64, dist: 92 }, lit: 's0', look: {}, scene: 'map',
    fig: "Cuatro lugares del patrimonio artístico",
  },
  {
    kicker: '3.1 · products, practices, perspectives', title: "El 福 al revés", sub: "una puerta de Año Nuevo, leída de tres maneras",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art in daily life is full of them.</p>
      <p>Before the Spring Festival, families decorate their doors and windows. The <b>products</b> (blue) are the decorations: a red paper diamond with ${zh('福', 'fu2')} (good fortune) brushed on it, and paper-cuts for the windows, ${zh('窗花', 'chuang1hua1')}. Chinese paper-cut was inscribed on UNESCO’s intangible heritage list in ${M.ICH[0][2]}.</p>
      <p>The <b>practice</b>: many families paste the ${zh('福')} <i>upside down</i>, as the figure turns it. Why? The <b>perspective</b> (red) is in a pun. Upside down is ${zh('倒', 'dao4')}; arrived is ${zh('到', 'dao4')}: the same sound. ${zh('福倒了', "fu2 dao4 le5")} (fortune is upside down) sounds like ${zh('福到了', "fu2 dao4 le5")} (fortune has arrived). The door is a wish that the new year brings good fortune to the household.</p>
      <p>On the Project Presentation this is the move that earns cultural understanding: not ‘they put 福 on the door’ (a description), but why it is upside down, and what that says the family hopes for.</p>`,
    cam: { target: [ST.ppp - 0.8, 2.4, 0], az: -14, el: 16, dist: 32 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "La fortuna llega al revés",
  },
  {
    kicker: '3.2 · data points', title: "Leer una gráfica", sub: "artículo y gráfico: el número que pide la pregunta",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Article and Chart is a reading task type: a text and a chart on one topic.</p>
      <p>The chart (a city museum, hypothetical): ${zh(M.VISITS.title)}. ${zh('万', 'wan4')} is ten thousand, and ${zh('人次', 'ren2ci4')} counts visits, not people (one person visiting twice is two).</p>
      <table class="data"><tr>${R.map(([y]) => `<th>${y}</th>`).join('')}</tr><tr>${R.map(([, v]) => `<td>${v}</td>`).join('')}</tr></table>
      <p>The article beside it (written for Atlas):</p>
      ${passage(M.ARTICLE, '博物馆的新观众')}
      <p>The figure lights the two bars the article compares. ${R[M.LOW][0]} is the lowest, ${R[M.LOW][1]}; ${R[M.HIGH][0]} the highest, ${R[M.HIGH][1]}: ${zh('四倍', "si4 bei4")}, ${M.TIMES} times as many. Careful with ${zh('倍')}: ${zh('是……的四倍')} means four times as many; ${zh('增加了三倍')} usually means it grew by three times, to four times as many.</p>
      <p>Questions mix the sources: the chart gives the number, the article gives the reason (${zh('夜游博物馆')}: the museum opened in the evenings). And ${zh('一下子', 'yi2xia4zi5')}, all at once, is the article’s word for the jump in ${R[4][0]}.</p>`,
    cam: { target: [ST.bars, 2.6, 0], az: -10, el: 16, dist: 44 }, lit: 'low', look: {}, scene: 'bars',
    fig: "Los menos visitantes, y cuatro veces más",
  },
  {
    kicker: '3.3 · trends', title: "Describir una tendencia", sub: "un informe de audio con números",
    body: `
      <p class="lede">Los informes de audio suelen traer números, y las preguntas piden qué cambió y cuánto. La figura traza la tendencia (rojo) que describe el informe.</p>
      <p>Escucha el informe (escrito para Atlas; los números son hipotéticos):</p>
      ${say(M.REPORT, "Escucha el informe", 'report')}
      <table class="data"><tr>${M.TREND.rows.map(([y]) => `<th>${y}</th>`).join('')}</tr><tr>${M.TREND.rows.map(([, v]) => `<td>${v}%</td>`).join('')}</tr></table>
      <p>De ${M.TREND.rows[0][1]}% a ${M.TREND.rows.at(-1)[1]}%: ${zh('翻了一番', "fan1 le5 yi4 fan1")}, se duplicó. La única caída (${zh('下降', 'xia4jiang4')}) es ${M.TREND.rows[2][0]}, y el informe da su causa: se suspendieron las clases (${zh('停课', 'ting2ke4')}).</p>
      <p>Las palabras para el cambio:</p>
      <table class="data">${M.WORDS.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>Los porcentajes se dicen “de cien partes”: ${zh('百分之三十')} es 30%. El CED señala que los gráficos son difíciles al principio del curso “porque no conocen el vocabulario”: aprende estas palabras antes que los números.</p>
`,
    cam: { target: [ST.trend, 2.8, 0], az: 0, el: 6, dist: 28 }, lit: 'traced', look: {}, scene: 'trend',
    fig: "Se duplicó, con una sola caída",
  },
  {
    kicker: '3.4 · organizing structures', title: "Cómo se construye una charla", sub: "una presentación: primero, segundo, por último, en resumen",
    body: `
      <p class="lede">Identify organizing and/or rhetorical structures. Presentation is a listening task type: a talk, often by a student, and questions on how it is organized.</p>
      <p>Listen to a student’s talk on Peking opera masks, ${zh('京剧脸谱', "Jing1ju4 lian3pu3")} (written for Atlas):</p>
      ${say(M.TALK, "Escucha la presentación", 'lecture')}
      <p>The figure deals out its five parts as the talk reaches each one:</p>
      <table class="data">${M.PARTS.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>The middle point is the masks themselves. The colours tell the audience who a character is:</p>
      <table class="data">${M.MASKS.map(([z, en, means, who]) => row(zh(z), en, means, zh(who))).join('')}</table>
      <p>Structure questions ask what the speaker does first, how the points are ordered, or what an example is for (${zh('比如', 'bi3ru2')}: for example, introduces evidence). The words that open each part are the map: listen for them, and use them yourself.</p>`,
    cam: { target: [ST.talk, 1, 0], az: -8, el: 46, dist: 30 }, lit: 'parts', look: {}, scene: 'talk',
    fig: "Cinco partes, en orden",
  },
  {
    kicker: '3.5 · cohesive devices', title: "Unir ideas", sub: "conectores que vienen en pareja",
    body: `
      <p class="lede">Use a variety of cohesive devices. The CED warns that students lean on ‘and, but, and because’; Chinese connectors often come in pairs, one in each clause, and using them well is what the organization rows reward.</p>
      <p>The figure lifts the pair (red) around its two clauses:</p>
      <table class="data">${M.LINKS.map(l => row(zh(`${l.a}……${l.b}`), pinyin(l.py), l.en, zh(l.s))).join('')}</table>
      <ul>
        <li>The second word cannot be dropped as English drops it: ${zh('虽然……但是')} keeps both, where English says only although.</li>
        <li>With one subject, the first connector follows it: ${zh('她不但会画画……')}. With two subjects, it goes first: ${zh('不但她会画画，而且她的哥哥也会。')}</li>
        <li>For a sequence of points: ${zh('首先', 'shou3xian1')}, ${zh('其次', 'qi2ci4')}, ${zh('另外', 'ling4wai4')} (in addition), ${zh('最后', 'zui4hou4')}, ${zh('总之', 'zong3zhi1')}.</li>
      </ul>
      ${one('虽然京剧很难懂，但是我很喜欢看。', "Escucha: 虽然……但是")}`,
    cam: { target: [ST.link, 0.6, 0.6], az: 0, el: 42, dist: 46 }, lit: 'link', look: {}, scene: 'link',
    fig: "Una pareja de conectores",
  },
  {
    kicker: '3.6 · measure words for art', title: "Una pintura, un poema, una pagoda", sub: "los clasificadores que necesita el arte",
    body: `
      <p class="lede">El capítulo 1 presentó los clasificadores para personas, libros y animales. Describir el arte necesita los suyos: número, clasificador (rojo), sustantivo (azul).</p>
      <table class="data">${M.MEASURE.map(m => row(zh(m.n + m.m + m.noun), pinyin(m.py), m.en, m.why)).join('')}</table>
      <p>${zh('这幅画')} (esta pintura), ${zh('那首诗')} (ese poema): un clasificador también sigue a ${zh('这')} y ${zh('那')}. El genérico ${zh('个')} se entendería, pero el clasificador específico correcto forma parte de la variedad de vocabulario y estructuras que describe la fila de dominio del lenguaje de la presentación.</p>
      <p>Fíjate en el tono de ${zh('一')} en el pinyin: ${pinyin('yi4')} ante ${zh('幅')} y ${zh('首')}, ${pinyin('yi2')} ante los cuartos tonos de ${zh('座')}, ${zh('件')} y ${zh('部')} (los cambios de tono del capítulo 1).</p>
`,
    cam: { target: [ST.measure, 0.6, 0.6], az: 0, el: 42, dist: 26 }, lit: 'measure', look: {}, scene: 'measure',
    fig: "Clasificadores para el arte",
  },
  {
    kicker: '3.7 · 是……的', title: "Cuándo, dónde, cómo se hizo", sub: "是……的 para un detalle del pasado",
    body: `
      <p class="lede">Hablar de una obra de arte suele significar decir cuándo, dónde o cómo se hizo. Cuando el hecho ya se conoce y el detalle es lo importante, el chino enmarca el detalle con ${zh('是……的', "shi4 … de5")}.</p>
      <p>En la figura, ${zh('是')} y ${zh('的')} (azul) sostienen el detalle (rojo) en su lugar:</p>
      <table class="data">${M.SHIDE.map(e => row(zh(e.w.join('')), e.focus, e.en)).join('')}</table>
      <p>La pagoda es real: la pagoda de madera de Yingxian, en Shanxi, se construyó en ${M.PAGODA} y es la pagoda toda de madera más antigua que sigue en pie en China.</p>
      <ul>
        <li>El detalle va entre ${zh('是')} y el verbo: ${zh('你是什么时候来的？')} ¿Cuándo viniste?</li>
        <li>${zh('是')} se puede omitir al hablar; ${zh('的')} no: ${zh('我昨天来的。')}</li>
        <li>Para un hecho nuevo, usa ${zh('了')}: ${zh('我昨天买了一幅画。')} Compré una pintura ayer. Si se pregunta por el futuro, pasa a ${zh('这幅画是在哪儿买的？')}</li>
      </ul>
`,
    cam: { target: [ST.shide, 0.6, 0.8], az: 0, el: 44, dist: 44 }, lit: 'shide', look: {}, scene: 'shide',
    fig: "El detalle entre 是 y 的",
  },
  {
    kicker: '3.8 · literary text', title: "La estructura de un poema", sub: "Li Bai, Pensamientos en una noche tranquila",
    body: `
      <p class="lede">Texto literario es un tipo de tarea de lectura. Aquí hay uno de los poemas más conocidos de la lengua, de ${zh('李白', "Li3 Bai2")} (701–762), tal como lo imprime la antología ${zh('唐诗三百首')}:</p>
      ${passage(M.POEM.lines.map((l, i) => `${l}${i % 2 ? '。' : '，'}`), `${M.POEM.title} · ${M.POEM.author}`)}
      <table class="data">${M.POEM.lines.map((l, i) => row(pinyin(M.POEM.py[i]), M.POEM.en[i])).join('')}</table>
      ${one(M.POEM.lines.map((l, i) => `${l}${i % 2 ? '。' : '，'}`).join(''), "Escucha el poema")}
      <p>Su estructura se ve en la figura, cuatro versos de cinco caracteres:</p>
      <ul>
        <li><b>Rima</b> (rojo): los versos 1, 2 y 4 terminan en la misma final, ${pinyin('guang1')}, ${pinyin('shuang1')}, ${pinyin('xiang1')}.</li>
        <li><b>Paralelismo</b> (azul): los versos 3 y 4 abren con la misma forma, ${zh('举头')} (levantar la cabeza) y ${zh('低头')} (bajar la cabeza), y la luna de arriba se convierte en el hogar lejano.</li>
        <li><b>El giro</b>: la luz de la luna confundida con escarcha (versos 1–2) se vuelve nostalgia del hogar (3–4).</li>
      </ul>
      <p>Las ediciones antiguas leen ${zh('看月光')} y ${zh('望山月')}; la versión de arriba es la que aprenden los escolares. En el examen, las preguntas de un texto literario piden el ánimo y la actitud además de los hechos: aquí, la añoranza del viajero por su hogar (${zh('思故乡')}).</p>
`,
    cam: { target: [ST.poem, 0.4, 0.2], az: 0, el: 60, dist: 30 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "Rima y versos paralelos",
  },
  {
    kicker: '3.9 · rate and intonation', title: "Leer en voz alta", sub: "los tonos y la pausa en un verso",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation patterns. The presentation’s delivery row asks for pacing and intonation the audience can follow.</p>
      <p>The graph paper plots the first line of the poem as it is read: each syllable’s tone (Chapter 1’s pitch scale), traced in red, and a pause (blue) after the second syllable.</p>
      <p>${zh(M.LINE.zh.join(''))}: ${pinyin(M.POEM.py[0])}, tones ${M.LINE.tones.join(' ')}. Five-character lines are read in two beats, two syllables and then three: ${zh('床前')} / ${zh('明月光')}.</p>
      <ul>
        <li>Keep each tone whole even when you speed up; it is the tones that let a listener follow a fast speaker.</li>
        <li>Pause at the joints of meaning, not mid-phrase: after ${zh('首先')}, after a topic, before ${zh('但是')}.</li>
        <li>A steady rate beats a fast one: the delivery row asks that the audience can follow you without effort.</li>
      </ul>
      ${one('床前明月光', "Escucha: verso 1")}`,
    cam: { target: [ST.voice, 2.7, 0], az: 0, el: 6, dist: 30 }, lit: 'reading', look: {}, scene: 'voice',
    fig: "Dos tiempos, luego tres",
  },
  {
    kicker: '3.10 · idiomatic expressions', title: "Pintar los ojos del dragón", sub: "modismos de cuatro caracteres sobre el arte",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Chinese has thousands of four-character idioms, ${zh('成语', 'cheng2yu3')}, many with a story behind them.</p>
      <p>${zh('画龙点睛', "hua4 long2 dian3 jing1")}: paint a dragon, dot its eyes. A ninth-century history of painting tells of the painter ${zh('张僧繇', "Zhang1 Seng1yao2")}, who painted dragons on a temple wall without eyes, saying that if he dotted them they would fly away. People thought it nonsense and insisted; he dotted two, and those two flew off in thunder, while the eyeless ones stayed on the wall. The idiom now means ${M.IDIOM.means}.</p>
      <p>The figure lights the four characters in turn; the last, the eye ${zh('睛')}, is the point.</p>
      <table class="data">${M.MORE.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>Used well, one idiom lifts a presentation: ${zh('这幅画的颜色很简单，可是那一点红色真是画龙点睛。')} (The painting’s colours are simple, but that one touch of red really brings it to life.) Used wrongly, it stands out; choose one or two you are sure of.</p>`,
    cam: { target: [ST.idiom, 0.8, 0.6], az: 0, el: 40, dist: 28 }, lit: 'eye', look: {}, scene: 'idiom',
    fig: "El ojo da vida al dragón",
  },
  {
    kicker: '3.11 · research', title: "Investigar un tema", sub: "cada afirmación ligada a una fuente",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The Project Presentation rewards what you found, not what you assumed.</p>
      <p>The CED names the habit to avoid: students ‘often use generalizations, personal anecdotes, and even stereotypes rather than researched examples’, and it suggests credible sources: reputable news outlets, cultural institutions, government, and authentic media from the target culture.</p>
      <p>The figure ties each claim about the qipao (${zh('旗袍', 'qi2pao2')}) to its source (notes written for Atlas):</p>
      <table class="data">${M.RESEARCH.claims.map(([z, en], i) => row(zh(z), en, `${zh(M.RESEARCH.sources[i][0])} · ${M.RESEARCH.sources[i][1]}`)).join('')}</table>
      <p>A claim with no tie, like ${zh(M.RESEARCH.weak)} (${M.RESEARCH.weakEn}), is a generalization, and a wrong one: it costs the cultural-understanding row.</p>
      <p>Cite as you speak: ${zh('根据……', 'gen1ju4')} (according to), ${zh('……的文章说', "de5 wen2zhang1 shuo1")} (…’s article says), ${zh('我在……上看到', "wo3 zai4 … shang4 kan4dao4")} (I saw on…).</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 20, dist: 38 }, lit: 'sources', look: {}, scene: 'research',
    fig: "Afirmaciones ligadas a fuentes",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "La Presentación del proyecto", sub: `${M.PREP} minutos para preparar, ${M.SPEAK} para hablar, ${M.POINTS} puntos`,
    body: `
      <p class="lede">La primera pregunta del examen, el 20% de la nota. Investigas el tema publicado en el Paquete del proyecto del curso en enero, entregas un esquema (tu Referencia personalizada del proyecto) y el día del examen tienes ${M.PREP} minutos para preparar y ${M.SPEAK} para presentar, con el esquema delante.</p>
      <p>Los ${M.POINTS} puntos, fila por fila (la figura ilumina cada una):</p>
      <table class="data">${M.ROWS.map(([n, p, w]) => row(n, `${p}`, w)).join('')}</table>
      <p>Escucha el comienzo de una charla modelo sobre el bordado de Suzhou, ${zh('苏绣', 'Su1xiu4')} (escrita para Atlas):</p>
      ${say(M.MODEL, "Escucha el modelo", 'lecture')}
      <p>Lo que hace: nombra el tema, da tres factores en orden (${zh('首先')}, ${zh('其次')}, ${zh('另外')}), los apoya con ejemplos (una obra tarda meses en bordarse; hoy hay escuelas para ello) y vincula la práctica con una perspectiva (${zh('慢慢做、做到最好的精神')}: el valor de hacer algo despacio y tan bien como se pueda). Luego cierra con ${zh('总之')}.</p>
      <p>Tres minutos es poco. Planea tres factores con un ejemplo cada uno, una frase de perspectiva para cada uno y una frase de apertura y otra de cierre que te sepas de memoria.</p>
`,
    cam: { target: [ST.rubric, 0.6, 0.6], az: 0, el: 40, dist: 44 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Once puntos en cinco filas",
  },
  {
    kicker: "Examen · respuesta libre", title: "La respuesta libre", sub: "cuatro tareas, la mitad de la nota",
    body: `
      <p class="lede">La Sección I son cuatro tareas, el 50% del examen: dos orales y dos escritas.</p>
      <table class="data"><tr><th>tarea</th><th></th><th>peso</th><th>tiempo</th></tr>${M.FRQ.map(f => row(f.name, zh(f.zh), `${f.weight}%`, f.time)).join('')}</table>
      <ul>
        <li>La <b>Presentación del proyecto</b> y las <b>preguntas y respuestas</b> (rojo en la figura) se basan en tu proyecto del curso; son orales y se graban.</li>
        <li>La <b>Narración de una historia</b> (una historia a partir de cuatro imágenes) y la <b>Respuesta por correo electrónico</b> (una respuesta a un amigo o a un miembro de la comunidad) se escriben a computadora, en cualquiera de los dos sistemas de escritura, y no tienen nada que ver con el proyecto. Tienes 30 minutos para ambas.</li>
      </ul>
      <p>Lo que las cuatro comparten, en palabras del CED para cada tarea: una organización lógica con “palabras y frases que mejoran la fluidez” y “una variedad de vocabulario y estructuras gramaticales”. Los conectores y las estructuras de este capítulo sirven para las cuatro.</p>
`,
    cam: { target: [ST.frq, 1.8, 0.6], az: -8, el: 20, dist: 40 }, lit: 'section', look: {}, scene: 'frq',
    fig: "La Sección I según su peso",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "China y sus vecinos. Los marcadores señalan cuatro lugares de la Lista del Patrimonio Mundial de la UNESCO por su arte y su arquitectura.", facts: () => [['places', `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map((s, i) => [`s${i}`, { text: `${s.zh}, ${s.en} (${s.where}): ${s.what}.`, facts: () => [["Lista del Patrimonio Mundial", `${s.year}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `El ${p.name.toLowerCase()} (${p.zh}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `Visitas al año de un museo de la ciudad, en ${M.VISITS.unit} (decenas de miles; hipotético).`, facts: () => R.map(([y, v]) => [`${y}`, `${v}`]) },
  low: { text: "Las menos visitas del gráfico.", facts: () => [[`${R[M.LOW][0]}`, `${R[M.LOW][1]} ${M.VISITS.unit}`]] },
  high: { text: `Las más visitas: ${M.TIMES} veces las menos, 四倍.`, facts: () => [[`${R[M.HIGH][0]}`, `${R[M.HIGH][1]} ${M.VISITS.unit}`]] },
  trend: { text: "El porcentaje de alumnos de primaria de una ciudad en una clase de artes tradicionales (caligrafía, pintura, música folclórica), año por año (hipotético).", facts: () => M.TREND.rows.map(([y, v]) => [`${y}`, `${v}%`]) },
  traced: { text: "La tendencia trazada desde el primer año: una caída y luego un aumento hasta el doble.", facts: () => [['from', `${M.TREND.rows[0][1]}%`], ['to', `${M.TREND.rows.at(-1)[1]}% (×${M.DOUBLE})`]] },
  parts: { text: "Las cinco partes de una charla, repartidas a medida que se llega a ellas: una introducción, tres puntos, una conclusión.", facts: s => { const g = M.talkU(M.U(s, 'talk')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['now', k < 0 ? "ninguna aún" : `${M.PARTS[k][0]} · ${M.PARTS[k][1]}`]]; } },
  link: { text: "Un conector en pareja: una palabra ante cada cláusula, las dos necesarias.", facts: s => { const l = M.LINKS[M.turn(s, 'link', M.LINKS.length).k]; return [['now', l.s], ['means', l.en]]; } },
  measure: { text: "Número, clasificador, sustantivo. El clasificador (rojo) ordena el sustantivo (azul) por tipo.", facts: s => { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return [['now', `${m.n}${m.m}${m.noun}: ${m.en}`], ['why', m.why]]; } },
  shide: { text: "是……的 enmarca el detalle (cuándo, dónde, cómo) de algo ya hecho.", facts: s => { const e = M.SHIDE[M.turn(s, 'shide', M.SHIDE.length).k]; return [['now', e.w.join('')], ['detail', e.focus]]; } },
  poem: { text: `${M.POEM.title}, de ${M.POEM.author} (Tang): cuatro versos de cinco caracteres. Los versos 1, 2 y 4 riman; los versos 3 y 4 son paralelos.`, facts: () => [['rhymes', "光 霜 乡"], ['parallel', "举头 · 低头"]] },
  voice: { text: "El primer verso del poema como altura sobre el tiempo: tonos 2 2 2 4 1, con una pausa tras la segunda sílaba.", facts: () => [['beats', '2 + 3']] },
  reading: { text: "La sílaba que se lee, con su altura trazada.", facts: s => { const u = M.voiceU(M.U(s, 'voice')), k = Math.min(Math.floor(u * 5), 4); return [['now', `${M.LINE.zh[k]}: tono ${M.LINE.tones[k]}`]]; } },
  idiom: { text: `画龙点睛: ${M.IDIOM.means}.`, facts: () => M.IDIOM.zh.map((c, i) => [c, `${pinyin(M.IDIOM.py[i])}: ${M.IDIOM.en[i]}`]) },
  eye: { text: "El ojo: en la historia, el punto que hizo volar al dragón pintado.", facts: () => [['story', "历代名画记, siglo 9"]] },
  sources: { text: "Notas de investigación sobre el qipao (escritas para Atlas): fuentes a la izquierda, afirmaciones a la derecha, cada una ligada.", facts: () => M.RESEARCH.sources.map(([z, en]) => [z, en]) },
  rubric: { text: `Los ${M.POINTS} puntos de la Presentación del proyecto en cinco filas.`, facts: s => { const r = M.ROWS[M.rubricU(M.U(s, 'rubric')).k]; return [[r[0], `${r[1]} points`], ["pregunta por", r[2]]]; } },
  section: { text: "Sección I: cuatro tareas de respuesta libre, el 50% de la nota.", facts: () => M.FRQ.map(f => [f.name, `${f.weight}%`]) },
};
