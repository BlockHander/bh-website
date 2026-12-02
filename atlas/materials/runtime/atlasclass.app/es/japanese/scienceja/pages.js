// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the email, the guidance, the audio scripts) is written
// for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced through
// listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where quoted.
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
    kicker: "Capítulo 4", title: "Ciencia y tecnología", sub: "cómo una sociedad construye, conecta y se prepara",
    body: `
      <p class="lede">Unit 4 asks what drives innovation, how technology changes the ways people connect, and what it does to a society.</p>
      <p>The figure draws one answer across the map. On October 1, ${M.OPENED}, the Tokaido Shinkansen opened between ${M.STATIONS.map(s => ja(rb(s.ja, s.read))).filter((_, i) => i === 0 || i === 3).join(' and ')}, ${M.KM} km of new line through ${M.STATIONS.slice(1, 3).map(s => ja(s.ja)).join(' and ')}, nine days before the Tokyo Olympics. It was the world’s first high-speed railway, and the fastest trains now cover it in under two and a half hours.</p>
      <p>Unit 4’s learning objectives are the ones for reading and listening to technical material: the meaning of words from context (a kanji you know inside a word you don’t), and connecting information across sources (a chart and a report). For speaking and writing: culturally relevant expressions, register, explaining with examples and cohesive devices. Its free-response tasks are the Project Presentation and the Project Q&A.</p>
      <p>The CED’s recommended contexts for the unit: innovations and emerging technologies, personal technology and communication, science in everyday life, and the societal impacts of science and technology.</p>`,
    cam: { target: [ST.map + 1, 0, -2], az: 0, el: 60, dist: 46 }, lit: 'line', look: {}, scene: 'map',
    fig: "De Tokio a Shin-Osaka",
  },
  {
    kicker: '4.1 · cultural products, practices, perspectives', title: "Listos antes de que ocurra", sub: "la alerta temprana y el simulacro",
    body: `
      <p class="lede">Japón está donde se encuentran cuatro placas tectónicas, y su tecnología y sus hábitos frente a los terremotos son un caso claro de productos y prácticas apoyados en una perspectiva.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p>El <b>producto</b> (azul): desde ${M.EEW}, la Agencia Meteorológica de Japón transmite ${ja(rb('緊急地震速報', 'きんきゅうじしんそくほう'))}, una alerta que llega a teléfonos, televisión y radio unos segundos antes del temblor fuerte. La <b>práctica</b>: ${ja(rb('防災訓練', 'ぼうさいくんれん'))}, simulacros en escuelas y vecindarios, muchos el ${ja('9月1日')}, ${ja(rb('防災の日', 'ぼうさいのひ'))} (Día de la Prevención de Desastres), aniversario del Gran Terremoto de Kantō de ${M.BOUSAI.year}.</p>
      <p>La <b>perspectiva</b> (roja) es lo que da sentido a ambos: prepararse con anticipación y hacerse responsables unos de otros. Una presentación que nombra la alerta ha descrito un producto; una que explica por qué todo un vecindario practica junto ha mostrado una perspectiva.</p>
      ${one('地震です。机の下に入ってください。', "Escucha: lo primero que dice un simulacro")}
      `,
    cam: { target: [ST.ppp, 1.2, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Un simulacro apoyado en una perspectiva",
  },
  {
    kicker: '4.2 · counters', title: "Contar cosas", sub: "el contador depende de la forma",
    body: `
      <p class="lede">El japonés cuenta con contadores: un número más una palabra para el tipo de cosa. Las gráficas y los textos técnicos están llenos de ellos.</p>
      <table class="data"><tr><th>contador</th><th>para</th><th>1 · 2 · 3 · 4 · 5</th></tr>${M.COUNTERS.map(c => row([ja(rb(c.c, c.read)), c.for, ja(c.reads.join('・'))])).join('')}</table>
      <p>En la figura cada fila suma sus cosas una a una y la lectura las sigue; las lecturas que cambian de sonido se ponen en rojo. Los cambios siguen a los sonidos, no al significado del contador: 1, 6, 8 y 10 tienden a acortarse en una ${ja('っ')} pequeña antes de <i>h</i>, <i>k</i>, <i>s</i> y <i>t</i> (${ja('いっぽん')}, ${ja('いっこ')}), y después de 3 una <i>h</i> suele sonorizarse (${ja('さんぼん')}).</p>
      <ul>
        <li>${ja('パソコンが三台あります。')} Hay tres computadoras.</li>
        <li>${ja('チケットを二枚ください。')} Dos boletos, por favor.</li>
        <li>Sin un contador especial, usa la serie nativa ${ja('ひとつ、ふたつ、みっつ、よっつ、いつつ')} (hasta diez), que sirve para casi todo.</li>
      </ul>
      <p>El orden es sustantivo, partícula, número+contador, verbo: ${ja('ペンを二本買いました')}, no «dos plumas» al frente.</p>
      `,
    cam: { target: [ST.count, 0.6, 0], az: 0, el: 50, dist: 30 }, lit: 'c0', look: {}, scene: 'count',
    fig: "Cosas contadas, contador por contador",
  },
  {
    kicker: '4.3 · numbers in charts', title: "Números grandes", sub: "agrupados de cuatro en cuatro: 万 y 億",
    body: `
      <p class="lede">Identify data points, patterns and trends. In Japanese the first trap is the size of the number.</p>
      <p>English groups digits in threes (thousand, million); Japanese in fours: ${ja(rb('万', 'まん'))} is ten thousand and ${ja(rb('億', 'おく'))} is a hundred million. The figure splits 123,456,789 at the Japanese breaks (red): ${ja(M.jaNum(123456789))}, said ${ja("いちおく にせんさんびゃくよんじゅうごまん ろくせんななひゃくはちじゅうきゅう")}.</p>
      <table class="data">${M.BIG.map(b => row([b.n.toLocaleString('en-US'), ja(rb(b.ja, b.read))])).join('')}</table>
      <p>So a million is ${ja('百万')} (a hundred ten-thousands), and Japan’s population, about ${M.POP.toLocaleString('en-US')}, is ${ja(M.jaNum(M.POP) + '人')}, said ${ja('一億二千四百万人')}.</p>
      <p>Two habits for charts: count the zeros in fours from the right before reading a large number aloud, and watch the unit in the chart’s heading, ${ja('（万人）')} or ${ja('（億円）')}, which multiplies every number below it.</p>`,
    cam: { target: [ST.num, 0.6, 0.4], az: 0, el: 40, dist: 26 }, lit: 'breaks', look: {}, scene: 'num',
    fig: "123,456,789 = 1億2345万6789",
  },
  {
    kicker: '4.4 · words in context', title: "Un kanji que conoces, en una palabra que no", sub: "el significado a partir de las partes de un compuesto",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. In Japanese the best cue is often inside the word.</p>
      <p>Most technical words are compounds of two kanji, and each kanji keeps its meaning. Know ${ja(rb(M.DEN.k, M.DEN.read))} (${M.DEN.en}), and a whole family of words opens. The figure lights them one at a time:</p>
      <table class="data">${M.COMPOUNDS.map(c => row([ja(rb(c.w, c.read)), `電 + ${ja(c.part)} (${c.pen})`, c.en])).join('')}</table>
      <p>The meaning of a compound is a guess you check against the sentence. ${ja('電池')} is “electricity pond”: a store of electricity, a battery. In ${ja('スマホの電池がなくなった')}, a phone’s battery running out is the only reading that fits.</p>
      <p>The exam asks exactly this. The CED’s sample set ends: ‘In paragraph 3, what does the kanji 寮 mean?’ (dormitory). Use the kanji’s parts, the kana around it and the sentence’s situation; you rarely need the dictionary meaning.</p>`,
    cam: { target: [ST.kanji, 0.6, 0.6], az: 0, el: 56, dist: 22 }, lit: 'den', look: {}, scene: 'kanji',
    fig: "Un kanji, cuatro palabras",
  },
  {
    kicker: '4.5 · connecting sources', title: "Audio y gráfico", sub: "una encuesta sobre el tiempo con el teléfono, y un reporte sobre ella",
    body: `
      <p class="lede">Connect information within or across sources. In an Audio and Chart set the last questions ask what the two sources say together.</p>
      <p>The chart, a hypothetical survey of ${M.SURVEY.n.toLocaleString('en-US')} high-school students:</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${say(M.REPORT, "Escucha el informe", 'report')}
      <p>Connect them. The report’s ${ja('二時間以上')} (two hours or more) is the sum of the last three rows, ${M.OVER2}%: ${ja('七割を超える')}, over seven in ten. Its ${ja('五人に一人近く')} (close to one in five) is the red bar, ${M.SURVEY.rows[M.CHART_KEY][2]}%. What only the audio gives: the expert’s worry about sleep, and the student who studies on her phone but puts it outside her room at eleven.</p>
      <p>Words for ranges: ${ja('未満')} (under, not including), ${ja('以上')} (or more), ${ja('以下')} (or less), ${ja('〜を対象にした')} (aimed at, taken among).</p>`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "La barra de la que habla el reportaje",
  },
  {
    kicker: '4.6 · instructional guidance', title: "Seguir instrucciones", sub: "una máquina de boletos, paso a paso",
    body: `
      <p class="lede">La Instructional Guidance de la parte de comprensión auditiva da pasos en orden; las preguntas piden un paso, el orden o una condición.</p>
      <p>Indicaciones en la estación para recargar una tarjeta IC de transporte (escritas para Atlas):</p>
      ${say(M.GUIDE, "Escucha las indicaciones", 'announcement')}
      <table class="data">${M.STEPS.map((s, i) => row([`${i + 1}`, ja(s.ja), s.en])).join('')}</table>
      <p>Las palabras que ordenan los pasos son las que hay que escuchar: ${ja('まず')} (primero), ${ja('次に')} (luego), ${ja('それから')} (después), ${ja('最後に')} (por último). La forma de petición ${ja('〜てください')} marca cada cosa que hacer, y ${ja('〜ないでください')} la única que no hay que hacer (${ja('忘れないでください')}, no olvides la tarjeta).</p>
      <p>Un dato extra al final es una pregunta favorita: ${ja('一万円札も使えます')}, también se aceptan billetes de diez mil yenes. ${ja('も')} (también) es la palabra que lo introduce.</p>
      `,
    cam: { target: [ST.steps, 1, 0], az: -10, el: 40, dist: 22 }, lit: 'guide', look: {}, scene: 'steps',
    fig: "Cinco pasos en orden",
  },
  {
    kicker: '4.7 · the potential form', title: "Lo que te permite hacer", sub: "poder: 〜える, 〜られる, できる",
    body: `
      <p class="lede">La tecnología se describe por lo que hace posible, y el japonés tiene una forma verbal para eso: la potencial.</p>
      <table class="data"><tr><th>grupo</th><th>cómo</th></tr>${Object.entries(M.GROUP).map(([k, v]) => row([k === 'irr' ? 'irregular' : `${k}-verbs`, ja(v)])).join('')}</table>
      <p>El tablero convierte cada verbo (azul) en su potencial (rojo), un verbo a la vez:</p>
      <table class="data">${M.POT.map(p => row([ja(p.v), ja(p.p), p.en])).join('')}</table>
      <ul>
        <li>Lo que puedes hacer suele llevar ${ja('が')}: ${ja('このアプリで日本語の新聞が読めます')}. Con esta app puedes leer periódicos japoneses.</li>
        <li>El potencial es en sí un verbo en ru: ${ja('読めない')} (no puedo leer), ${ja('読めました')} (podía leer).</li>
        <li>En el habla, ${ja('見られる')} suele acortarse a ${ja('見れる')}; en el examen escribe la forma completa.</li>
      </ul>
      `,
    cam: { target: [ST.pot, 0, 0.4], az: 0, el: 56, dist: 26 }, lit: 'board', look: {}, scene: 'pot',
    fig: "Cada verbo y lo que puede hacer",
  },
  {
    kicker: '4.8 · giving advice', title: "Más te vale…", sub: "〜たほうがいい y 〜ないほうがいい",
    body: `
      <p class="lede">Use examples to provide advice or information. The everyday pattern for advice is ${ja('ほうがいい')}, “it is the better side.”</p>
      <table class="data">${M.ADVICE.map(a => row([ja(a.words.join('')), a.en, a.form])).join('')}</table>
      <p>In the figure the form before ${ja('ほうがいい')} (blue) lights red. The trap is the tense: advice to do something takes the past ${ja('た')} form, though it is about the future (${ja('寝たほうがいい')}); advice not to takes the plain negative (${ja('見ないほうがいい')}).</p>
      <ul>
        <li>Soften it with ${ja('〜と思います')} or ${ja('〜ですよ')}: ${ja('早く寝たほうがいいと思いますよ')}.</li>
        <li>Give the example the objective asks for: ${ja('たとえば、私は夜十時からスマホを使わないようにしています。')}</li>
        <li>Stronger: ${ja('〜てはいけません')} (must not); suggestion: ${ja('〜たらどうですか')} (why not …?).</li>
      </ul>`,
    cam: { target: [ST.advice, 0.6, 0], az: 0, el: 46, dist: 30 }, lit: 'ad0', look: {}, scene: 'advice',
    fig: "Hacer y no hacer, antes de ほうがいい",
  },
  {
    kicker: '4.9 · cohesive devices', title: "Unir oraciones", sub: "まず, それに, しかし, だから",
    body: `
      <p class="lede">Use a variety of cohesive devices. The organization rows of every free-response rubric look for them.</p>
      <p>In the figure five sentences of a short talk lie as bars, and a connector (red) drops in front of each of the last four:</p>
      <table class="data">${M.CONNECT.map(c => row([ja(c.c), c.en, c.does])).join('')}</table>
      <p>${ja('まず、スマホは便利です。それに、勉強にも使えます。しかし、使いすぎると、よく眠れません。だから、夜は使わないほうがいいと思います。')}</p>
      <p>Other devices count too: ${ja('たとえば')} (for example), ${ja('一方')} (on the other hand), ${ja('つまり')} (in short), ${ja('その結果')} (as a result), and the conjunctions inside a sentence, ${ja('〜が')} (but), ${ja('〜ので')} (because). The rubric’s top score asks for ‘a variety’: the same ${ja('そして')} five times earns one point, not two.</p>`,
    cam: { target: [ST.connect + 1, 0.6, 0], az: 0, el: 58, dist: 26 }, lit: 'connectors', look: {}, scene: 'connect',
    fig: "Conectores entre las oraciones",
  },
  {
    kicker: '4.10 · culturally relevant expressions', title: "Préstamos al estilo japonés", sub: "recortados, combinados y hechos en Japón",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. In technology most of them are loanwords that Japanese has made its own.</p>
      <p>Long loanwords are clipped, often to four kana: the figure keeps the red pieces and drops the rest. ${M.LOAN.map(l => `${ja(l.parts.join(''))} → ${ja(l.to)} (${l.from})`).join('; ')}.</p>
      <table class="data">${M.MORELOAN.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>Some are made in Japan from English parts and mean nothing in English (${ja('コンセント')}), so say them in Japanese, not as English. In a presentation the natural word is the clipped one: ${ja('パソコン')}, not ${ja('パーソナルコンピューター')}; ${ja('スマホ')} in speech, ${ja('スマートフォン')} in a formal article.</p>`,
    cam: { target: [ST.loan, 0.6, 0], az: 0, el: 46, dist: 26 }, lit: 'l0', look: {}, scene: 'loan',
    fig: "Palabras largas, recortadas",
  },
  {
    kicker: '4.11 · correspondence', title: "Un correo de un amigo", sub: "kanji en contexto, en escritura informal",
    body: `
      <p class="lede">Correspondence on the reading part can be casual, between friends, and a question will ask what a word means in it.</p>
      <p>An email written for Atlas (the people are hypothetical). ${ja(`件名：${M.MAIL.subject}`)}</p>
      ${passage(M.MAIL.lines)}
      <p>Line ${M.MAIL.target + 1} (red): ${ja(M.MAIL.word)} sits after ${ja('競技で')} (in the event) and before an exclamation mark, and the next line says the hard work paid off. So it is a result, and a good one: ${M.MAIL.en} (${ja(rb(M.MAIL.word, M.MAIL.read))}). Line ${M.MAIL.other + 1} (blue): ${ja(M.MAIL.word2)} is where they worked every evening; ${ja('部')} is the club of ${ja('部活')}, ${ja('室')} a room: ${M.MAIL.en2}.</p>
      <p>Notice the register: plain forms and ${ja('よ')}, ${ja('ね')}, ${ja('な')} at the ends of sentences. That is how friends write; a question on tone or relationship can turn on it.</p>`,
    cam: { target: [ST.mail, 2.4, 0], az: -6, el: 8, dist: 20 }, lit: 'mail', look: {}, scene: 'mail',
    fig: "Dos palabras, leídas por el contexto",
  },
  {
    kicker: '4.12 · the Project Presentation', title: "La Presentación del proyecto", sub: "tres factores, y la perspectiva debajo de ellos",
    body: `
      <p class="lede">El día del examen presentas el proyecto del curso que investigaste: ${M.PRES.prep} minutos para prepararte con tu Personalized Project Reference y luego ${M.PRES.talk} minutos grabados. Vale el ${M.PRES.weight}% del examen (${M.PRES.points} puntos).</p>
      <p>El CED te pide explicar «al menos tres factores con detalles relevantes» y mostrar «la relación entre las perspectivas culturales y los productos/prácticas culturales». Una estructura que hace ambas cosas, desplegada parte por parte en la figura:</p>
      <table class="data">${M.PRES.parts.map(p => row([ja(p.ja), p.en])).join('')}</table>
      <p>Cita sobre la marcha: ${ja('〜によると')} (según …), ${ja('資料1によると、…')}. Usa ${ja('です・ます')} en todo momento; es una charla ante un público. Las filas de la rúbrica, como puntos:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => row([r, `${n}`])).join('')}</table>
      `,
    cam: { target: [ST.pres + 0.6, 1, 0], az: -10, el: 40, dist: 24 }, lit: 'parts', look: {}, scene: 'pres',
    fig: "Introducción, tres factores, conclusión",
  },
  {
    kicker: '4.13 · delivery', title: "Seis minutos", sub: "cómo repartir la preparación y la charla",
    body: `
      <p class="lede">The task runs on a clock: the figure fills ${M.PRES.prep} minutes of preparation (blue), then ${M.PRES.talk} of talking (red).</p>
      <ul>
        <li><b>Preparing:</b> number your three factors on the reference, with one example and one source for each; write the opening sentence out.</li>
        <li><b>Talking:</b> about a minute for the introduction and the first factor, a minute for the other two, the last half minute for the perspective. Running short costs task-execution points; running out of time costs the conclusion.</li>
        <li><b>Delivery</b>: an even pace and natural intonation. Pausing between parts is fine; filling gaps with ${ja('えーと')} once or twice is natural, every sentence is not.</li>
      </ul>
      <p>Then the Project Q&A follows: four questions, 40 seconds each. Chapter 1 has a practice set.</p>
      ${one('私の発表のテーマは、日本の防災です。三つの点からお話しします。', "Escucha: una apertura")}`,
    cam: { target: [ST.clock, 0.6, 0.4], az: 0, el: 34, dist: 24 }, lit: 'talk', look: {}, scene: 'clock',
    fig: "Tres minutos para prepararte, tres para hablar",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "El centro de Honshu, de Tokio a Osaka: el corredor al que sirve el Shinkansen Tokaido.", facts: () => [['opened', `1 de octubre de ${M.OPENED}`]] },
  line: { text: "El Shinkansen Tokaido, el primer ferrocarril de alta velocidad del mundo.", facts: s => [['line', `${M.KM} km`], ['drawn', `${Math.round(100 * M.mapU(M.U(s, 'map')).grow)}%`]] },
  stations: { text: "Cuatro de sus estaciones.", facts: () => M.STATIONS.map(s => [s.name, s.ja]) },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `El ${p.name.toLowerCase()} (${p.ja}).`, facts: () => [['here', p.eg]] }])),
  ...Object.fromEntries(M.COUNTERS.map((c, i) => [`c${i}`, { text: `${c.c} (${c.read}): ${c.for}.`, facts: s => { const n = M.countU(M.U(s, 'count')).n; return [['counted', n ? c.reads[n - 1] : "ninguna aún"]]; } }])),
  number: { text: "123,456,789, agrupado de cuatro en cuatro desde la derecha como lo lee el japonés.", facts: () => [["Japonés", M.jaNum(123456789)]] },
  breaks: { text: "万 (diez mil) y 億 (cien millones): los cortes cada cuatro dígitos.", facts: () => [['10,000', '一万'], ['100,000,000', '一億']] },
  den: { text: `${M.DEN.k} (${M.DEN.read}): ${M.DEN.en}. Conserva ese significado dentro de cada palabra que empieza.`, facts: () => [['words', M.COMPOUNDS.map(c => c.w).join(' · ')]] },
  ...Object.fromEntries(M.COMPOUNDS.map((c, i) => [`k${i}`, { text: `${c.w} (${c.read}): ${c.en}.`, facts: () => [['parts', `電 + ${c.part} (${c.pen})`]] }])),
  chart: { text: `Una encuesta de ${M.SURVEY.n.toLocaleString('en-US')} estudiantes (hipotética): tiempo diario con el smartphone.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "La fila que destaca el reporte: cerca de uno de cada cinco estudiantes usa el teléfono cuatro horas al día o más.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`], ["2 horas o más", `${M.OVER2}%`]] },
  radio: { text: "La fuente de audio: una reportera y un estudiante, escrita para Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  guide: { text: "Recargar una tarjeta IC de transporte: cinco pasos, en orden.", facts: s => { const k = M.stepsU(M.U(s, 'steps')).findIndex(v => v > 0.5); return [['step', k < 0 ? "entre pasos" : `${k + 1}: ${M.STEPS[k].en}`]]; } },
  board: { text: "La forma potencial: los verbos en u cambian u por e y añaden る; los verbos en ru añaden られる; する y 来る son irregulares.", facts: s => { const v = M.POT[M.turn(s, 'pot', M.POT.length).k]; return [[v.v, v.p]]; } },
  ...Object.fromEntries(M.ADVICE.map((a, i) => [`ad${i}`, { text: `${a.words.join('')}: ${a.en}`, facts: () => [['form', a.form]] }])),
  sentences: { text: "Una charla corta de cinco oraciones, dibujada como barras según su longitud.", facts: () => [['sentences', `${M.SENTS.length}`]] },
  connectors: { text: "Los conectores que unen las oraciones: cada uno dice cómo se relaciona la siguiente con la anterior.", facts: () => M.CONNECT.map(c => [c.c, c.en]) },
  ...Object.fromEntries(M.LOAN.map((l, i) => [`l${i}`, { text: `${l.to}, recortado de ${l.parts.join('')} (${l.from}).`, facts: () => [['kept', l.keep.map(k => l.parts[k]).join(' + ')]] }])),
  mail: { text: "Un correo entre amigos, escrito para Atlas: formas llanas informales.", facts: () => [[M.MAIL.word, M.MAIL.en], [M.MAIL.word2, M.MAIL.en2]] },
  parts: { text: "La presentación en cinco partes: una introducción, tres factores, una conclusión que nombra la perspectiva.", facts: s => { const k = M.presU(M.U(s, 'pres')).findIndex(v => v > 0.5); return [['part', k < 0 ? '—' : M.PRES.parts[k].ja]]; } },
  clock: { text: "Los seis minutos de la tarea.", facts: s => [['minute', M.clockU(M.U(s, 'clock')).toFixed(1)]] },
  prep: { text: "Preparación: tres minutos, con tu Personalized Project Reference.", facts: () => [['minutes', `${M.PRES.prep}`]] },
  talk: { text: "La presentación: tres minutos, grabada.", facts: () => [['minutes', `${M.PRES.talk}`], ['points', `${M.PRES.points}`]] },
};
