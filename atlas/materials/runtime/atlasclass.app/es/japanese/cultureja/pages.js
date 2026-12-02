// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the flyer, the conversation, the email, the story) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced
// through listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where
// it is quoted.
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
    kicker: "Capítulo 2", title: "Lengua y cultura", sub: "cómo una lengua lleva a las personas que la hablan",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: who you are talking to changes the words you choose, and the words a language borrows tell its history.</p>
      <p>Japanese travelled with the people who left Japan. The figure lights Japan (red), then two of the places where organized emigration began (blue): ${M.ABROAD.map(a => `${a.name} (${ja(a.ja)}), ${a.year}`).join('; ')}. The first, in ${M.HAWAII.year}, went to ${M.HAWAII.name} (${ja(M.HAWAII.ja)}), off this map in the mid-Pacific. Brazil now has the largest community of Japanese descent outside Japan, and in São Paulo and Honolulu Japanese is still a heritage language passed between generations.</p>
      <p>The unit’s learning objectives are about reading people as well as words: who a text is for and what its speaker thinks and feels. Its grammar is the grammar of relationships and of storytelling: the levels of politeness, and the te-form that strings actions into a story. Its free-response tasks are the two writing questions, the <b>Story Narration</b> and the <b>Email Response</b>.</p>
      <p>The essential question: ${ja('言語と文化はどのように影響し合っていますか。')} (How do language and culture influence each other?)</p>`,
    cam: { target: [ST.map + 5.1, 0, 0.7], az: 0, el: 70, dist: 136 }, lit: 'japan', look: {}, scene: 'map',
    fig: "El japonés en el mundo",
  },
  {
    kicker: '2.1 · register', title: "La cortesía como distancia", sub: "simple, です・ます y keigo",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. In Japanese the register is in the verb itself.</p>
      <p>The figure stands the same question at three distances, one lit at a time:</p>
      <table class="data"><tr><th>level</th><th>to</th><th>says</th></tr>${M.LEVELS.map(l => row([`${ja(rb(l.ja, l.read))} ${l.name}`, l.to, `${ja(l.say)}<br>${l.en}`])).join('')}</table>
      <p>Keigo works two ways: <b>honorific</b> verbs raise the other person (their actions), <b>humble</b> verbs lower you (your actions toward them). A few common verbs have their own words:</p>
      <table class="data"><tr><th></th><th>polite</th><th>honorific (them)</th><th>humble (me)</th></tr>${M.KEIGO.map(k => row([k.en, ja(k.polite), ja(k.hon), ja(k.hum)])).join('')}</table>
      <p>For the exam, です・ます is the safe default: the Email Response to a teacher or community member and every spoken task. Mixing levels (${ja('行く')} in one sentence, ${ja('行きます')} in the next) is the register slip the rubric’s language-control row names: ‘shifts between registers.’</p>
      ${one('先生も、明日の発表会にいらっしゃいますか。', "Escucha: keigo con un profesor")}`,
    cam: { target: [ST.reg, 1, 0], az: 0, el: 40, dist: 40 }, lit: 'lv1', look: {}, scene: 'reg',
    fig: "La misma pregunta a tres distancias",
  },
  {
    kicker: '2.2 · the intended audience', title: "¿Para quién es?", sub: "material promocional y sus lectores",
    body: `
      <p class="lede">Determine the intended audience. A text names its readers, or shows them in its words.</p>
      <p>A flyer, written for Atlas (the library is hypothetical):</p>
      ${passage(M.FLYER.lines)}
      <p>The audience is in line ${M.FLYER.audience + 1} (red): ${ja('小学生のみなさん')}, elementary-school children. The clues pile up: the easy invitation ${ja('〜してみませんか')} (why not try …?), the reassurance that beginners are welcome, and the kana-heavy spelling. Line ${M.FLYER.also + 1} (blue) adds a second group: ${ja(`${rb('保護者', 'ほごしゃ')}の方`)}, parents or guardians, addressed more formally with ${ja('ご参加いただけます')}.</p>
      <p>Audience questions ask ‘For whom is this flyer intended?’ The wrong choices are usually people the text mentions but does not address: here, the teacher (${ja('先生')}) or the library staff.</p>
      <p>Words to know: ${ja('書道')} (calligraphy), ${ja('筆')} (brush), ${ja('持ち物')} (what to bring), ${ja('もうしこみ')} (sign-up).</p>`,
    cam: { target: [ST.promo, 2.6, 0], az: -6, el: 8, dist: 22 }, lit: 'flyer', look: {}, scene: 'promo',
    fig: "La línea que nombra a sus lectores",
  },
  {
    kicker: '2.3 · point of view', title: "Dos puntos de vista", sub: "una conversación sobre el keigo en el trabajo",
    body: `
      <p class="lede">Determine the points of view, perspectives, tone, or attitude. Conversation is a listening task type: two speakers, and questions on what each one thinks.</p>
      <p>Two students talk about a part-time job (written for Atlas):</p>
      ${say(M.CONVO, "Escucha la conversación")}
      <p>The figure sorts their points into two columns. Aya (A) worries that bad keigo is rude to customers and thinks working will teach it. Ken (B) thinks memorizing the manual is enough and that daily practice is a burden. One tie (red) joins them: both say keigo is hard (${ja('難しい')}).</p>
      <p>How speakers signal a view:</p>
      <ul>
        <li>${ja('〜と思う')} (I think …), ${ja('〜んじゃない？')} (isn’t it …?: a soft suggestion), ${ja('そうかなあ')} (I wonder: polite doubt).</li>
        <li>${ja('でも')} (but) turns from agreement to disagreement: listen for what comes after it.</li>
        <li>Casual speech between friends drops です・ます: ${ja('始めるんだ')}, ${ja('大変だよ')}. That too tells you who they are to each other.</li>
      </ul>`,
    cam: { target: [ST.views, 1.6, 0], az: 0, el: 22, dist: 34 }, lit: 'views', look: {}, scene: 'views',
    fig: "Donde dos hablantes coinciden",
  },
  {
    kicker: '2.4 · loanwords', title: "Palabras de otras tierras", sub: "palabras en katakana y sus historias",
    body: `
      <p class="lede">Las palabras prestadas de una lengua son un registro de sus contactos. El japonés las escribe en katakana.</p>
      <table class="data"><tr><th></th><th>significa</th><th>de</th></tr>${M.LOANS.map(l => row([ja(l.w), l.en, `${l.from}: <i>${l.src}</i>`])).join('')}</table>
      <ul>
        <li>Las más antiguas vienen de los comerciantes y misioneros portugueses del siglo 16 (${ja('パン')}) y de los neerlandeses, la única nación europea autorizada a comerciar en Nagasaki durante el periodo Edo (${ja('コーヒー')}).</li>
        <li>Muchas palabras inglesas se abrevian: ${ja('テレビ')}, ${ja('スマホ')} (teléfono inteligente), ${ja('コンビニ')} (tienda de conveniencia).</li>
        <li>Algunas se crean en Japón con partes inglesas y significan algo que en inglés no significan: ${ja('サラリーマン')} (un oficinista con sueldo).</li>
      </ul>
      <p>Cuando encuentres un katakana que no conoces, dilo en voz alta: el sonido suele llevar al inglés. Pero comprueba el significado en contexto: ${ja('アルバイト')} es un trabajo de medio tiempo, no el trabajo en general.</p>`,
    cam: { target: [ST.loan, 0.6, 0.6], az: 0, el: 42, dist: 38 }, lit: 'loans', look: {}, scene: 'loan',
    fig: "De dónde vinieron cinco palabras",
  },
  {
    kicker: '2.5 · the te-form', title: "La forma en te", sub: "una regla para cada terminación",
    body: `
      <p class="lede">La forma en te une verbos, hace peticiones (${ja('〜てください')}) y construye ${ja('〜ている')}. Es la forma verbal que más necesita un relato.</p>
      <p>En los verbos en る, quita ${ja('る')} y añade ${ja('て')}. En los demás verbos (los verbos en う) la regla depende del último kana. El tablero ilumina una fila a la vez:</p>
      <table class="data"><tr><th>terminación</th><th>diccionario</th><th>forma en te</th><th></th></tr>${M.TE.map(t => row([ja(t.rule), ja(t.dict), ja(t.te), t.en])).join('')}</table>
      <p>Dos trampas: ${ja('行く')} termina en ${ja('く')} pero toma ${ja('行って')}, no ${ja('行いて')}; y algunos verbos que terminan en ${ja('る')} son verbos en う: ${ja("帰る → 帰って")}, ${ja("入る → 入って")}, ${ja("走る → 走って")}.</p>
      <p>La forma del pasado (${ja('た')}) sigue exactamente las mismas reglas: ${ja("買って / 買った")}, ${ja("読んで / 読んだ")}. Aprende una y tendrás las dos.</p>`,
    cam: { target: [ST.te, 0, 0.4], az: 0, el: 60, dist: 30 }, lit: 'teboard', look: {}, scene: 'te',
    fig: "De la forma del diccionario a la forma en te",
  },
  {
    kicker: '2.6 · verb chains', title: "Encadenar acciones", sub: "te, te, te, y el tiempo al final",
    body: `
      <p class="lede">Una oración japonesa puede llevar toda una secuencia de acciones: cada verbo menos el último va en forma en te, y solo el último lleva el tiempo y la cortesía.</p>
      <p>${ja(`${rb('朝', 'あさ')}${rb('起', 'お')}きて、${rb('顔', 'かお')}を${rb('洗', 'あら')}って、ご${rb('飯', 'はん')}を${rb('食', 'た')}べて、${rb('学校', 'がっこう')}に${rb('行', 'い')}きました。`)}</p>
      <p>En la figura las formas en te (rojo) llegan en orden y el último verbo (azul) cierra la cadena: ${M.CHAIN.map(c => c.en).join(' ')} Como ${ja('行きました')} está en pasado y cortés, toda la cadena está en pasado y cortés.</p>
      <ul>
        <li>La forma en te significa ‘y luego’: las acciones ocurren en ese orden.</li>
        <li>Para dos acciones sin un orden particular, usa ${ja('〜たり〜たりします')}: ${ja('週末は本を読んだり、映画を見たりします')}.</li>
        <li>No encadenes sin fin: tres o cuatro acciones por oración se leen bien; diez parecen una lista.</li>
      </ul>
      <p>La Narración de una historia premia justo esto: acciones en orden, unidas, con el tiempo correcto al final de cada oración.</p>`,
    cam: { target: [ST.chain, 0.6, 0.6], az: 0, el: 40, dist: 40 }, lit: 'chain', look: {}, scene: 'chain',
    fig: "Cuatro acciones, un solo tiempo",
  },
  {
    kicker: '2.7 · culturally relevant expressions', title: "Las frases de un día", sub: "expresiones hechas y sus respuestas",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Japanese daily life runs on set phrases, each with its moment and often its fixed reply.</p>
      <table class="data"><tr><th>when</th><th>you say</th><th>the reply</th></tr>${M.DAY.map(d => row([d.en, ja(d.say), d.reply ? ja(d.reply) : '—'])).join('')}</table>
      <p>The figure runs one day from ${6}:00 to ${22}:00; each phrase rises at its hour (red), its reply beside it (blue).</p>
      <p>These are practices that carry perspectives. ${ja('いただきます')} uses the humble verb for <i>receive</i>: thanks to everyone (and everything) that made the meal. ${ja('いってきます')} means ‘I’ll go and come back’: leaving is spoken as a promise to return. ${ja('お疲れさまでした')} acknowledges shared effort.</p>
      <p>Using one where it fits (${ja('よろしくお願いします')} to end a self-introduction, ${ja('お返事を楽しみにしています')} to close an email) is what the rubrics mean by ‘culturally relevant expressions.’</p>`,
    cam: { target: [ST.day, 1.6, 0.4], az: 0, el: 28, dist: 44 }, lit: 'day', look: {}, scene: 'day',
    fig: "Un día de frases hechas",
  },
  {
    kicker: '2.8 · written conventions', title: "Escribirlo bien", sub: "kana, kanji y los cuadros del genkō yōshi",
    body: `
      <p class="lede">Use standard conventions of written language. On a typed exam the conventions are punctuation, the right kana, and the right kanji.</p>
      <p>Japanese students learn them on <b>genkō yōshi</b>, squared paper with one character per square. The figure writes a short diary entry, written for Atlas, and lights each rule’s square in turn:</p>
      <ol>${M.RULES.map(r => `<li>${r.rule}</li>`).join('')}</ol>
      <p>Typed on the exam, the same habits show up as:</p>
      <ul>
        <li>${ja('、')} and ${ja('。')}, never a comma or a full stop; ${ja('「」')} for quotations, never “ ”.</li>
        <li>Small kana where they belong: ${ja('きって')} (stamp), not ${ja('きつて')}; ${ja('きょう')} (today), not ${ja('きよう')}.</li>
        <li>Long vowels spelled out: ${ja('おとうさん')}, ${ja('せんせい')}; ${ja('ー')} only in katakana: ${ja('コーヒー')}.</li>
        <li>The right kanji from the IME’s choices: ${ja('会う')} (meet) and ${ja('合う')} (fit) are both <i>au</i>.</li>
      </ul>`,
    cam: { target: [ST.genko, 0, 0.6], az: 0, el: 62, dist: 25 }, lit: 'genko', look: {}, scene: 'genko',
    fig: "Un carácter por cuadro",
  },
  {
    kicker: '2.9 · tone and attitude', title: "ね y よ", sub: "la última sílaba marca el tono",
    body: `
      <p class="lede">A Japanese sentence often ends with a small particle that tells you how the speaker stands toward the listener. Tone questions live there.</p>
      <table class="data">${M.NE.map(n => row([ja(n.words.join('')), n.does, n.en])).join('')}</table>
      <p>The figure turns the last tile from ${ja('ね')} to ${ja('よ')}; nothing else changes, and the sentence goes from shared to informative.</p>
      <ul>
        <li>${ja('ね')}: agreement and warmth. ${ja('いい天気ですね')} is small talk; it expects ${ja('そうですね')}.</li>
        <li>${ja('よ')}: news or emphasis. Pushed hard, it can sound insistent.</li>
        <li>${ja('か')}: a question. ${ja('かなあ')}: wondering aloud, often a polite doubt.</li>
      </ul>
      ${say([['A', 'この絵、きれいですね。'], ['B', 'そうですね。あ、この画家、来月も展示会をしますよ。']], "Escucha: ね y luego よ")}`,
    cam: { target: [ST.ne, 0.6, 0.6], az: 0, el: 42, dist: 26 }, lit: 'ne', look: {}, scene: 'ne',
    fig: "La última ficha cambia",
  },
  {
    kicker: '2.10 · the Email Response', title: "El Email Response", sub: "responde las dos preguntas, en orden, en el registro adecuado",
    body: `
      <p class="lede">Pregunta 4 del examen: lee un correo de un amigo o de un miembro de la comunidad y escribe a máquina una respuesta que atienda sus dos peticiones. Vale ${M.WRITING.weight}% del examen (${M.EMAIL.points} puntos); tienes ${M.WRITING.minutes} minutos para esta y la Narración de una historia juntas.</p>
      <p>El correo de muestra del CED, de ${ja(M.EMAIL.from)} (asunto ${ja(M.EMAIL.subject)}), pregunta qué fiestas de temporada hay en tu país y cuál te gusta más, y por qué. Una respuesta, escrita para Atlas, en cinco partes (la figura desliza cada una por turno):</p>
      <table class="data">${M.EMAIL.parts.map(p => row([p.name, ja(p.ja)])).join('')}</table>
      <p>Las tres filas de la rúbrica y lo que da la puntuación máxima en cada una:</p>
      <ul>${M.EMAIL.rows.map(([n, p]) => `<li><b>${n}</b> (${p} puntos)${n === 'Message development' ? ": las dos peticiones atendidas, con detalles y ejemplos" : n === 'Organization' ? ": un saludo y una despedida, y elementos de cohesión que unan las ideas" : ": variedad de vocabulario y de estructuras, pocos errores, un solo registro de principio a fin"}.</li>`).join('')}</ul>
      <p>Un modelo que pierde puntos: responder solo la primera pregunta, o responder las dos en una línea cada una sin razón ni ejemplo. Responde la petición 1 y luego la petición 2, cada una con ${ja('たとえば')} o ${ja('〜からです')}.</p>`,
    cam: { target: [ST.email + 0.6, 1, 0], az: -10, el: 32, dist: 26 }, lit: 'email', look: {}, scene: 'email',
    fig: "Cinco partes de una respuesta",
  },
  {
    kicker: '2.11 · the Story Narration', title: "La Narración de una historia", sub: "cuatro imágenes, una historia, unida",
    body: `
      <p class="lede">Pregunta 3 del examen: cuatro imágenes y una historia que escribes y que ‘sigue el orden de las imágenes’. ${M.POINTS[0]} puntos, ${M.WRITING.weight}% del examen.</p>
      <p>La figura dispone cuatro imágenes y las une, en orden, con las palabras que hacen avanzar una historia (rojo). Una historia para ellas, escrita para Atlas:</p>
      ${passage(M.STORY.map(s => s.ja))}
      <table class="data">${M.STORY.map((s, i) => row([`${i + 1}`, ja(rb(s.join, s.read)), s.en, s.pic])).join('')}</table>
      <p>La rúbrica califica el desarrollo narrativo (las cuatro imágenes, una historia completa, detalles y diálogo), la organización (un principio, un desarrollo y un final, unidos por elementos de cohesión) y el control del idioma. Así que:</p>
      <ul>
        <li>Una o dos oraciones por imagen, en pasado, です・ます o forma simple pero nunca ambas.</li>
        <li>Un detalle que ninguna imagen muestra (por qué olvidó el paraguas) y una línea de diálogo en ${ja('「」')} elevan la historia por encima de la descripción.</li>
        <li>Presenta a un personaje con ${ja('が')} y luego continúa con ${ja('は')} (capítulo 1).</li>
      </ul>`,
    cam: { target: [ST.story, 0.8, 0.6], az: 0, el: 40, dist: 50 }, lit: 'joins', look: {}, scene: 'story',
    fig: "Cuatro imágenes, unidas en orden",
  },
  {
    kicker: "Examen · las tareas de escritura", title: "Cómo se califica la escritura", sub: "dos tareas, tres filas cada una",
    body: `
      <p class="lede">Sección I, parte B: dos tareas de escritura en ${M.WRITING.minutes} minutos, ${M.POINTS[0]} puntos cada una, ${M.WRITING.weight}% del examen cada una.</p>
      <table class="data"><tr><th>fila</th>${M.WRITING.tasks.map(t => `<th>${t.name}</th>`).join('')}</tr>${[0, 1, 2].map(i => row([M.WRITING.tasks[0].rows[i][0].replace('Narrative', 'Narrative / message'), ...M.WRITING.tasks.map(t => `${t.rows[i][1]} points`)])).join('')}</table>
      <p>La figura dibuja las filas de cada tarea como barras de puntos. Las dos rúbricas tienen la misma forma: contenido 3, organización 2, idioma 3. Eso significa que una respuesta corta y segura no puede puntuar bien: contenido y organización juntos suman 5 de los 8 puntos, y ambos exigen que escribas lo suficiente para desarrollar y conectar.</p>
      <ul>
        <li>Dedica cerca de un minuto a planificar cada una: qué ocurre en cada imagen; qué dirás a cada petición.</li>
        <li>Escríbelo de corrido y usa los últimos minutos para revisar las partículas, las terminaciones verbales y el registro.</li>
        <li>Al teclear: el IME convierte el kana en kanji. El kana nunca es un error; un kanji equivocado sí puede serlo. Si dudas, déjalo en kana.</li>
      </ul>`,
    cam: { target: [ST.rubric, 1.4, 0.6], az: 0, el: 24, dist: 30 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Contenido, organización, idioma",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "El mundo en relieve de papel, recortado al Pacífico y las Américas.", facts: () => [['lit', "Japón y tres comunidades de ascendencia japonesa"]] },
  japan: { text: "Japón, donde el japonés es la lengua nacional.", facts: () => [['language', '日本語']] },
  ...Object.fromEntries(M.ABROAD.map((a, i) => [`a${i}`, { text: `${a.name} (${a.ja}): la emigración organizada desde Japón empezó en ${a.year}.`, facts: () => [['began', `${a.year}`]] }])),
  ...Object.fromEntries(M.LEVELS.map((l, i) => [`lv${i}`, { text: `${l.name} (${l.ja}), para ${l.to}.`, facts: () => [['says', l.say], ['means', l.en]] }])),
  flyer: { text: "Un volante escrito para Atlas: material promocional. Su línea de destinatarios va en rojo; la línea que invita a un segundo grupo, en azul.", facts: () => [['audience', '小学生'], ['also', '保護者']] },
  views: { text: "Los puntos de dos hablantes en dos columnas. El lazo une el único punto que ambos expresan.", facts: () => [["coinciden", M.VIEWS[0].points[M.AGREE]]] },
  loans: { text: "Préstamos en katakana, cada uno de un contacto distinto.", facts: s => { const l = M.LOANS[M.turn(s, 'loan', M.LOANS.length).k]; return [[l.w, `${l.en}, desde ${l.from}`]]; } },
  teboard: { text: "La forma en te: la terminación de la forma del diccionario decide la regla.", facts: s => { const t = M.TE[M.turn(s, 'te', M.TE.length).k]; return [[t.dict, t.te], ['rule', t.rule]]; } },
  chain: { text: "Una cadena de formas en te; solo el último verbo lleva el tiempo.", facts: () => [["el tiempo viene de", M.CHAIN.at(-1).w]] },
  day: { text: "Un día de frases hechas, de las 6:00 a las 22:00.", facts: s => { const d = M.dayU(M.U(s, 'day')); return [['hour', `${Math.floor(d.now)}:00`]]; } },
  ...Object.fromEntries(M.DAY.map((d, i) => [`d${i}`, { text: `${d.say}: ${d.en}.`, facts: () => [['at', `${d.h}:00`], ['reply', d.reply || 'none']] }])),
  genko: { text: "Genkō yōshi: un carácter por cuadro, con la puntuación y los kana pequeños incluidos.", facts: s => { const k = M.turn(s, 'genko', M.RULES.length).k; return [[`rule ${k + 1}`, M.RULES[k].rule]]; } },
  ne: { text: "Una oración cuya última partícula marca su tono.", facts: s => { const n = M.NE[M.neU(M.U(s, 'ne')).k]; return [[n.end, n.does]]; } },
  email: { text: "Una respuesta a un correo en cinco partes: saludo, las dos respuestas, una pregunta de vuelta, despedida.", facts: s => { const k = M.emailU(M.U(s, 'email')).k; return [['part', M.EMAIL.parts[k].name]]; } },
  ...Object.fromEntries(M.STORY.map((st, i) => [`f${i}`, { text: `Imagen ${i + 1}: ${st.pic}.`, facts: () => [["unida por", `${st.join} (${st.en})`]] }])),
  joins: { text: "Las palabras de enlace que llevan la historia de una imagen a la siguiente.", facts: () => M.STORY.map(s => [s.join, s.en]) },
  ...Object.fromEntries(M.WRITING.tasks.map((t, i) => [`t${i}`, { text: `${t.name}: ${M.POINTS[i]} puntos.`, facts: () => t.rows.map(([n, p]) => [n, `${p}`]) }])),
  rubric: { text: `Las dos tareas de escritura comparten ${M.WRITING.minutes} minutos.`, facts: () => [['each', `${M.WRITING.weight}% del examen`]] },
};
