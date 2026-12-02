// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the story, the email, the scripts) is written for
// Atlas, set inside lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves
// it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's
// wording (effective Fall 2026) is quoted where it is quoted.
// Facts: the gaokao starts on June 7 each year and has had more than ten million registered candidates a year recently
// (13.42 million in 2024, Ministry of Education figures as reported by Xinhua); the opener's dates are public record.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/es/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Escuchar") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const pct = M.SURVEY.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('');
const A = Object.fromEntries(M.ASPECT.map(a => [a.key, a]));
const aspectRows = a => `<table class="data">${a.eg.map((e, i) => row(zh(e), a.en[i], one(e))).join('')}</table>`;
const strip = z => ({ target: [ST.aspect, 0.6, z], az: 0, el: 48, dist: 22 });

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Vida contemporánea", sub: "cómo ha cambiado la vida diaria, y qué ha permanecido",
    body: `
      <p class="lede">Unit 5 is about life now: school and work, food and health, sport, media, travel. Its interpretive skills are the hardest on the exam: drawing conclusions and inferring what a source only implies.</p>
      <p>The CED asks three questions of the unit:</p>
      <ul>${M.EQ.map(q => `<li>${zh(q)}</li>`).join('')}</ul>
      <p>(How has contemporary life changed in the last twenty years? What impact do cultural values and traditions have on it? What influences how people see what matters?)</p>
      <p>The figure lays the last twenty years on a strip and raises a few markers from them: ${M.EVENTS.map(e => `${zh(e.zh)}, ${e.en}`).join('; ')}. Each one changed daily life: how people pay, talk, travel and watch.</p>
      <p>This is also the unit where the Project Presentation and the Project Q&A come together, and where the grammar of telling what happened (了, 过, 着) and of comparing (比) does most of its work.</p>`,
    cam: { target: [ST.years, 1.6, 0.5], az: -6, el: 26, dist: 58 }, lit: 'e0', look: {}, scene: 'years',
    fig: "Veinte años en una línea",
  },
  {
    kicker: '5.1 · cultural products, practices, perspectives', title: "El gaokao", sub: "un examen para el que se prepara todo un país",
    body: `
      <p class="lede">${zh('高考', 'gao1kao3')}, el examen nacional de ingreso a la universidad, empieza el ${M.GAOKAO.day} de cada año, y en los últimos años ha tenido más de diez millones de candidatos.</p>
      <p>La figura lo construye a la manera del CED:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>: ${zh(p.zh, p.py)}, ${p.eg}.</li>`).join('')}</ul>
      <p>El examen (azul) es el producto. La práctica es lo que crece a su alrededor: el último año de los candidatos (${zh('高三')}) dedicado al repaso, ciudades que silencian las calles cerca de los sitios de examen, conductores que ofrecen viajes. Debajo (rojo) está la perspectiva que explica ambos: ${zh('重视教育')}, la educación como el camino a una vida mejor, tanto para la familia como para el estudiante.</p>
      <p>Una buena respuesta en la presentación o en las preguntas y respuestas hace ese vínculo de forma explícita. “Los estudiantes estudian mucho” describe; “los estudiantes le dedican un año entero porque una familia ve en la educación el futuro de sus hijos” explica, y eso es lo que premian las filas de comprensión cultural.</p>
      <p>Palabras para este contexto: ${zh('考试', 'kao3shi4')} (examen), ${zh('成绩', 'cheng2ji4')} (resultados), ${zh('压力', 'ya1li4')} (presión), ${zh('复习', 'fu4xi2')} (repaso), ${zh('考上大学', "kao3shang4 da4xue2")} (entrar a la universidad).</p>
`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 34, dist: 36 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Un examen apoyado en una perspectiva",
  },
  {
    kicker: '5.2 · literary text', title: "Leer lo que no se dice", sub: "un cuento que nunca dice por qué",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam leave the important thing unsaid, and a question asks for it anyway.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines, M.STORY.title)}
      <p>The story never says why Grandma makes so many dumplings. The clues (blue in the figure) are in sentences ${M.STORY.clue.map(i => i + 1).join(' and ')}: she keeps watching the clock, as if waiting for someone, and when the doorbell rings she runs faster than anyone. The last sentence (red) is the answer, given as an action: she says nothing and goes back to make more dumplings. ${M.STORY.meaning}.</p>
      <p>How to answer ‘What can be inferred…?’:</p>
      <ul>
        <li>Find the details that do not explain themselves (why watch the clock?).</li>
        <li>Choose the answer that explains all of them, not one.</li>
        <li>Reject a choice that needs facts the text does not give: nothing says she is ill or that the uncle is unwelcome.</li>
      </ul>
      <p>Useful words: ${zh('好像', 'hao3xiang4')} (seem, as if), ${zh('一边……一边……', "yi4bian1 … yi4bian1")} (doing two things at once), ${zh('什么也没说', "shen2me5 ye3 mei2 shuo1")} (said nothing at all).</p>`,
    cam: { target: [ST.story, 2.4, 0], az: -6, el: 8, dist: 22 }, lit: 'story', look: {}, scene: 'story',
    fig: "Las pistas y lo que implican",
  },
  {
    kicker: '5.3 · correspondence', title: "Un no cortés", sub: "lo que un correo quiere decir pero no dice",
    body: `
      <p class="lede">La correspondencia a menudo dice que no con suavidad. El CED señala que a los estudiantes les cuesta seguir la correspondencia; leerla por partes ayuda, y también saber dónde viene el giro.</p>
      <p>Un correo escrito para Atlas, de un gerente de empresa a una estudiante que solicitó una pasantía de verano:</p>
      ${both([`发件人：${M.MAIL.from}`, `收件人：${M.MAIL.to}`, `邮件主题：${M.MAIL.subject}`])}
      ${passage([`${M.MAIL.to}同学：`, ...M.MAIL.lines, M.MAIL.from])}
      <p>La respuesta está en la oración ${M.MAIL.turn + 1} (rojo): ${zh(M.MAIL.lines[M.MAIL.turn])} Las plazas de este año están llenas. Todo lo que la rodea (azul) la suaviza: primero un elogio, después una promesa.</p>
      <ul>
        <li>${zh('不过', 'bu2guo4')}, ${zh('可是', 'ke3shi4')}, ${zh('但是', 'dan4shi4')}: el giro suele venir tras una de estas.</li>
        <li>${zh('有机会的话', "you3 ji1hui4 de5hua4")} (si hay una oportunidad) es cortés, no una promesa: la inferencia es que Li Ming no debe esperar una plaza este año.</li>
        <li>Una pregunta como “What is most likely true about Li Ming’s application?” quiere el significado, no la cortesía.</li>
      </ul>
`,
    cam: { target: [ST.mail, 2.2, 0], az: 8, el: 8, dist: 20 }, lit: 'mail', look: {}, scene: 'mail',
    fig: "El giro y la suavización que lo rodea",
  },
  {
    kicker: '5.4 · audio and chart', title: "Sacar una conclusión", sub: "una encuesta y un informe, leídos juntos",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set the last questions want something neither source says alone.</p>
      <p>The chart (${M.SURVEY.place}):</p>
      <table class="data"><tr><th>${zh(M.SURVEY.title)}</th><th></th><th>%</th></tr>${pct}</table>
      <p>The report (written for Atlas):</p>
      ${say(M.REPORT, "Escucha el informe", 'report')}
      <p>The chart gives the numbers: tutoring ${M.SURVEY.rows[0][2]}%, sports ${M.SURVEY.rows[M.CHART_KEY][2]}% (red). The report gives the reason (${zh('妈妈说高考最重要')}) and the expert’s advice (${zh('每天应该至少运动一个小时')}). Together they support a conclusion: exam pressure leaves students little time for exercise, though exercise could help their studies too.</p>
      <p>A conclusion is right when both sources back it and it claims no more than they do. ‘Students in Hangzhou do not like sports’ goes too far: the student wants to play basketball.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "La barra en la que giran las dos fuentes",
  },
  {
    kicker: '5.5 · instructional guidance', title: "Seguir instrucciones", sub: "una clase de cocina grabada",
    body: `
      <p class="lede">Indicaciones te pide seguir pasos que oyes solo una o dos veces. Escucha las palabras que marcan el orden.</p>
      <p>La clase grabada de un profesor de cocina (escrita para Atlas), sobre un plato que casi todas las familias preparan, ${zh('西红柿炒鸡蛋', "xi1hong2shi4 chao3 ji1dan4")} (tomate con huevo):</p>
      ${say(M.GUIDE.script, "Escucha la clase", 'announcement')}
      <ol>${M.GUIDE.steps.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>La estructura está en las palabras que marcan cada paso: ${zh('第一步', "di4yi1 bu4")}, ${zh('第二步', "di4er4 bu4")}, ${zh('先', 'xian1')}, ${zh('再', 'zai4')}, ${zh('最后', 'zui4hou4')}, y en ${zh('以后', 'yi3hou4')} (después) y ${zh('就', 'jiu4')} (luego, enseguida): ${zh('鸡蛋熟了就盛出来')}, saca los huevos en cuanto estén cocidos.</p>
      <p>Las preguntas piden qué va primero, qué se agrega (sal a los huevos, azúcar al final), cuántos (${M.GUIDE.eggs} huevos) y por qué se hace un paso (los huevos vuelven al final para que queden suaves).</p>`,
    cam: { target: [ST.guide - 1.6, 1, 0.4], az: -8, el: 40, dist: 24 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Los pasos, en orden",
  },
  {
    kicker: '5.6 · presentation', title: "Una presentación", sub: "el baile en la plaza y sus dos lados",
    body: `
      <p class="lede">La tarea de escucha de la Presentación es una charla breve con estructura: un tema, puntos, a menudo dos posturas, y la opinión del propio orador al final.</p>
      <p>La presentación de un estudiante, escrita para Atlas, sobre ${zh('广场舞', 'guang3chang3wu3')}, el baile en grupo con música en plazas y parques que es una imagen habitual de las tardes en las ciudades chinas:</p>
      ${say(M.DANCE.script, "Escucha la presentación", 'lecture')}
      <p>Escucha la estructura: qué es; por qué la gente lo hace (${zh('不但能锻炼身体，而且能交朋友')}); el problema (la música, en rojo en la figura, y los vecinos, en azul); las respuestas (horarios y volumen fijos, bailar con audífonos); la opinión del orador (${zh('我觉得')}…).</p>
      <p>La conclusión une una práctica con una perspectiva: las personas mayores valoran la salud y la vida en comunidad. Las preguntas del examen sobre una presentación piden la idea principal, un detalle, la postura contraria y la conclusión del orador.</p>`,
    cam: { target: [ST.dance + 1.5, 1.2, -0.5], az: -12, el: 34, dist: 40 }, lit: 'music', look: {}, scene: 'dance',
    fig: "Bailarines, música y vecinos",
  },
  {
    kicker: '5.7 · aspect 了', title: "了: hecho, o cambiado", sub: "lo que pasó y lo que es nuevo",
    body: `
      <p class="lede">Los verbos chinos no cambian según el tiempo. Las partículas dicen cómo se ubica una acción en el tiempo, y 了 es la primera: la acción está hecha (punto rojo) y su resultado se mantiene (azul).</p>
      ${aspectRows(A.le)}
      <ul>
        <li>Después del verbo, 了 marca una acción completada: ${zh('我吃了饺子')}. No es «tiempo pasado»: ${zh('明天我下了课就去')} (mañana, cuando termine la clase, iré) es futuro.</li>
        <li>Al final de una oración, 了 marca un cambio, una situación nueva: ${zh('下雨了')} (ha empezado a llover), ${zh('我十七岁了')} (ya tengo diecisiete años).</li>
        <li>La negación quita 了 y usa 没: ${zh('我没吃饺子')}.</li>
      </ul>
      <p>En una Narración de una historia, 了 hace avanzar los hechos: ${zh('他跑了过去，拿起了手机')}. Pero no todo verbo pasado la lleva: los hábitos y los estados no (${zh('小时候我常常去奶奶家')}).</p>`,
    cam: strip(-6), lit: 'le', look: {}, scene: 'aspect',
    fig: "Hecho, y todavía cierto ahora",
  },
  {
    kicker: '5.8 · aspect 过', title: "过: una vez, antes", sub: "una experiencia en algún momento del pasado",
    body: `
      <p class="lede">过 dice que algo ha ocurrido al menos una vez, en algún momento antes de ahora. No importa cuándo; importa que ocurrió. La figura pone el punto (rojo) en cualquier lugar de un tramo de pasado (azul).</p>
      ${aspectRows(A.guo)}
      <ul>
        <li>${zh('我去过北京')}: he estado en Pekín (lo conozco). ${zh('我去了北京')}: fui a Pekín (en un viaje que estás contando).</li>
        <li>La negación es ${zh('没（有）……过')}: ${zh('我没吃过臭豆腐', "wo3 mei2 chi1guo5 chou4dou4fu5")}, nunca he comido tofu apestoso.</li>
        <li>La pregunta: ${zh('你去过中国吗？')} o ${zh('你去过中国没有？')}</li>
      </ul>
      <p>过 es la partícula de las preguntas de comparación y de experiencia del Project Q&A: ${zh('你吃过……吗？')} (¿Alguna vez has comido…?) pide una respuesta con 过: ${zh('我吃过一次，可是……')}</p>`,
    cam: strip(0), lit: 'guo', look: {}, scene: 'aspect',
    fig: "Una vez, en algún momento antes de ahora",
  },
  {
    kicker: '5.9 · aspect 着', title: "着: en curso", sub: "un estado que se mantiene, alrededor de ahora",
    body: `
      <p class="lede">着 dice que un estado continúa: la puerta está abierta, ella lleva puesto un qipao. La figura lo dibuja como un tramo (rojo) sobre el ahora. Taiwán lo escribe ${zh('著')}, por eso el texto tradicional de este libro muestra ${zh('着')} como 著.</p>
      ${aspectRows(A.zhe)}
      <ul>
        <li>着 describe cómo están las cosas, a menudo en una escena: ${zh('墙上挂着一幅画')} (hay un cuadro colgado en la pared).</li>
        <li>También indica la manera de una segunda acción: ${zh('他笑着说')} (dijo sonriendo), ${zh('走着去')} (ir a pie).</li>
        <li>着 es un estado; 在 es una acción en curso. ${zh('她在穿衣服')}: ella se está poniendo la ropa. ${zh('她穿着旗袍')}: ella lleva puesto un qipao.</li>
      </ul>
      <p>En una historia, 着 pinta el fondo mientras 了 mueve los hechos: ${zh('外面下着雨，他打开了门。')} Afuera llovía; él abrió la puerta.</p>`,
    cam: strip(6), lit: 'zhe', look: {}, scene: 'aspect',
    fig: "Un estado, en curso alrededor de ahora",
  },
  {
    kicker: '5.10 · comparing', title: "Hacer comparaciones", sub: "比, 没有……那么, 跟……一样",
    body: `
      <p class="lede">Compare cultural products, practices and perspectives among distinct communities. The Q&A always invites a comparison, so the grammar for it has to be ready.</p>
      <p>The figure compares two students’ hours of sleep (hypothetical), the thing compared red, the other blue:</p>
      <table class="data">${M.COMPARE.map(c => row(zh(c.zh), c.en, c.form)).join('')}</table>
      <ul>
        <li>${zh('比')} takes the adjective bare, never with ${zh('很')}: ${zh('北京比上海冷')}, not ${zh('北京比上海很冷')}. To say how much, put it after: ${zh('冷得多')} (much colder), ${zh('冷一点儿')} (a little colder).</li>
        <li>The negative of 比 is usually ${zh('没有……（那么）')}: ${zh('我们社区没有那里那么热闹')}.</li>
        <li>Sameness: ${zh('跟……一样')}; difference: ${zh('跟……不一样')}, ${zh('跟……不同')}.</li>
      </ul>
      <p>A comparison earns the cultural-understanding point when it goes past the facts to why: ${zh('在我们社区，大家更重视……；在那里，人们更重视……')}</p>`,
    cam: { target: [ST.compare, 2, 0], az: 0, el: 18, dist: 22 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Una cosa comparada con otra",
  },
  {
    kicker: '5.11 · the complement of degree', title: "Qué tan bien, qué tan rápido", sub: "verbo + 得 + una descripción",
    body: `
      <p class="lede">Para decir qué tan bien o qué tan rápido hace algo una persona, el chino pone la descripción después del verbo, unida por ${zh('得', 'de5')} (rojo); la descripción (azul) es su complemento.</p>
      <table class="data">${M.DE.map(d => row(zh(d.w.join('')), pinyin(d.py), d.en)).join('')}</table>
      <ul>
        <li>Con un objeto, se repite el verbo o se adelanta el objeto: ${zh('他说中文说得很流利')}, o ${zh('他中文说得很流利')}.</li>
        <li>La negación va después de 得: ${zh('我跑得不快')}, no ${zh('我不跑得快')}.</li>
        <li>Así se elogia y así se describe un desempeño: ${zh('她唱得非常好')}; ${zh('你中文说得真好！')}</li>
      </ul>
      <p>Tres partículas suenan igual y se escriben distinto: ${zh('的')} antes de un sustantivo (${zh('我的书')}), ${zh('地')} antes de un verbo (${zh('慢慢地走')}), ${zh('得')} después de un verbo (${zh('走得慢')}). Las filas de control del idioma en las tareas de escritura cuentan la diferencia escrita (ortografía).</p>`,
    cam: { target: [ST.de, 0.6, 0.4], az: 0, el: 42, dist: 26 }, lit: 'de', look: {}, scene: 'de',
    fig: "Verbo, 得 y cómo",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "El Project Q&A, bien respondido", sub: "nueve puntos, cuatro respuestas, cuarenta segundos cada una",
    body: `
      <p class="lede">El Q&A se califica en cuatro filas: ${M.QA.rows.map(([r, p]) => `${r.toLowerCase()} (${p})`).join(', ')}, ${M.QA.points} puntos en total.</p>
      <p>Un conjunto de práctica, después de una presentación sobre alimentación y salud en una ciudad china:</p>
      ${say(M.QA.intro, "Escucha: la introducción", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Pregunta ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>Una respuesta de puntaje completo a la pregunta 3, la comparación:</p>
      ${say(M.QA.model, "Escucha: una respuesta modelo", 'prompt')}
      ${both([M.QA.model[0][1]])}
      <p>Responde desde las primeras palabras (${zh('跟我们社区比')}), da un ejemplo de la investigación (${zh('夏天喝绿豆汤')}), compara con ${zh('更')} y ${zh('很少')}, y termina con una perspectiva (${zh('把健康看成是日常生活的一部分')}).</p>
      <p>Las advertencias del CED para esta tarea: responde todas las partes de cada pregunta; no te apoyes en frases hechas («Qué buena pregunta», «Déjame pensar un minuto») en cada turno; mantén el registro con el que empezaste; y corrígete si te equivocas, pues a los estudiantes «no se les penaliza por hacerlo en el examen». Usa los 40 segundos completos.</p>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Preguntas que cruzan el vacío",
  },
  {
    kicker: "Examen · expresión oral", title: "La sección de expresión oral", sub: "prepara, presenta, responde",
    body: `
      <p class="lede">La Parte A de la Sección I es oral y se graba; dura unos quince minutos en total. La figura corre su reloj: ${M.SPEAK.prep} minutos para preparar (azul), ${M.SPEAK.talk} para presentar, y luego cuatro respuestas de ${M.SPEAK.answer * 60} segundos (rojo).</p>
      <table class="data">
        <tr><th>pregunta</th><th>peso</th><th>puntos</th><th>tiempo</th></tr>
        <tr><td>P1 Project Presentation</td><td>${M.SPEAK.share[0]}%</td><td>${M.SPEAK.points[0]}</td><td>${M.SPEAK.prep} min para preparar, ${M.SPEAK.talk} para presentar, con tu Personalized Project Reference</td></tr>
        <tr><td>P2 Project Q&A</td><td>${M.SPEAK.share[1]}%</td><td>${M.SPEAK.points[1]}</td><td>4 preguntas, cada una se oye dos veces, ${M.SPEAK.answer * 60} s por respuesta</td></tr>
      </table>
      <p>Las dos juntas valen más de un tercio del examen. Formas de aprovechar bien el tiempo:</p>
      <ul>
        <li>En los 3 minutos de preparación, numera tus tres factores en tu referencia y elige un ejemplo de perspectiva para cada uno.</li>
        <li>En la presentación, di la estructura en voz alta: ${zh('首先……其次……最后……总的来说……')}</li>
        <li>En el Q&A, la primera oración responde; el resto da una razón y un ejemplo. El silencio cuesta más que un error pequeño.</li>
      </ul>`,
    cam: { target: [ST.speak, 0.6, 0], az: 0, el: 40, dist: 36 }, lit: 'clock', look: {}, scene: 'speak',
    fig: "Preparar, presentar, responder",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  years: { text: "Veinte años de vida diaria en una franja, con unos pocos marcadores elevados.", facts: () => [['from', `${M.YEARS.from}`], ['to', `${M.YEARS.to}`]] },
  ...Object.fromEntries(M.EVENTS.map((e, i) => [`e${i}`, { text: `${e.zh}: ${e.en}.`, facts: () => [['year', `${Math.floor(e.y)}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `El ${p.name.toLowerCase()}: ${p.zh} (${pinyin(p.py)}).`, facts: () => [['here', p.eg]] }])),
  story: { text: "Un cuento escrito para Atlas. Las pistas van en azul; la última oración, en rojo, las responde sin decir por qué.", facts: () => [['clues', `sentences ${M.STORY.clue.map(i => i + 1).join(', ')}`], ['implied', M.STORY.meaning]] },
  mail: { text: "Un correo escrito para Atlas: una negativa cortés. El giro va en rojo; la suavización que lo rodea, en azul.", facts: () => [["la respuesta", `sentence ${M.MAIL.turn + 1}`]] },
  chart: { text: `Una encuesta a ${M.SURVEY.n} estudiantes (hipotética): lo que hacen con más frecuencia después de la escuela.`, facts: () => M.SURVEY.rows.map(([z, en, v]) => [en, `${v}%`]) },
  key: { text: "La fila en la que giran el informe y el experto: los deportes.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "La fuente de audio: una reportera y un estudiante, escrita para Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  cook: { text: "Una clase de cocina grabada (escrita para Atlas): indicaciones.", facts: () => [['eggs', `${M.GUIDE.eggs}`]] },
  steps: { text: "Los pasos que da el profesor, repartidos en orden.", facts: s => { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['step', k < 0 ? "ninguna aún" : `${k + 1}: ${M.GUIDE.steps[k][1]}`]]; } },
  square: { text: "Baile en la plaza: grupos que bailan con música en una plaza pública por la tarde.", facts: () => [['dancers', `${M.DANCE.rows * M.DANCE.cols}`]] },
  music: { text: "El altavoz: la música es el problema en el que gira la presentación.", facts: () => [['response', "horarios y volumen fijos; bailar con audífonos"]] },
  neighbors: { text: "Los vecinos que quieren tranquilidad por la tarde: el otro lado de la presentación.", facts: () => [['complaint', "la música está demasiado fuerte"]] },
  ...Object.fromEntries(M.ASPECT.map(a => [a.key, { text: `${a.p} (${pinyin(a.py)}): ${a.name}.`, facts: () => a.eg.map((e, i) => [e, a.en[i]]) }])),
  compare: { text: "Dos barras comparadas. Las formas: 比 para más, 没有……那么 para menos, 跟……一样 para igual.", facts: s => { const c = M.COMPARE[M.turn(s, 'compare', M.COMPARE.length).k]; return [['now', c.zh], ['form', c.form]]; } },
  de: { text: "Verbo + 得 + una descripción: qué tan bien, qué tan rápido, cuánto.", facts: s => { const d = M.DE[M.turn(s, 'de', M.DE.length).k]; return [['now', d.w.join('')], ['meaning', d.en]]; } },
  people: { text: "El interlocutor (grabado) y tú. Oyes cada pregunta dos veces; respondes en 40 segundos.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Las cuatro preguntas, nunca vistas de antemano. Una pide una comparación.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  clock: { text: "La sección de expresión oral en un reloj de minutos.", facts: () => [['prepare', `${M.SPEAK.prep} min`], ['present', `${M.SPEAK.talk} min`], ['answers', `4 × ${M.SPEAK.answer * 60} s`]] },
};
