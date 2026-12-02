// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the interview, the instructions, the
// essay) is written for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="es"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]), [`<span lang="es">${M.SURVEY.title}</span>`, '%']);
// the essay's audio source (Fuente 1), in Spain's Spanish: written for Atlas, the teacher hypothetical
const FUENTE1 = [
  ['A', "En muchas escuelas se debate si los teléfonos móviles deben quedarse fuera del aula."],
  ['B', "Desde que guardamos los móviles al empezar la clase, los alumnos se concentran más. Pero cuando necesitamos buscar algo, los sacamos con permiso."],
  ['A', "Algunos padres, sin embargo, quieren que sus hijos puedan llamarlos en caso de emergencia."],
];

export const PAGES = [
  {
    kicker: "Chương 4", title: "Khoa học và công nghệ", sub: "từ trong ngữ cảnh, các nguồn liên kết và bài luận",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in Spanish-speaking communities, and it asks more of your Spanish: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>Its essential questions: ${es("¿Qué factores impulsan la innovación y los descubrimientos?")} (What drives innovation and discovery?), ${es("¿Cómo mejora la tecnología las comunicaciones globales?")}, and ${es("¿Qué impacto social tienen los avances científicos y tecnológicos?")}</p>
      <p>The unit’s reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills all build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position on a question, using all three.</p>
      <p>The figure is that task in miniature. Three sources (blue) stand on the left: ${M.SOURCES.map(s => `${s.name}, ${es(s.es)}`).join('; ')}. Each is tied in turn to a claim on the right, and the claims hold up one position (red): ${es(M.POSITION)}</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "Ba nguồn dưới một lập trường",
  },
  {
    kicker: '4.1 · words in context', title: "Từ suy ra từ ngữ cảnh", sub: "đọc một từ lạ nhờ các từ bên cạnh",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence has one word you may not know (red): ${es(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => es(M.CONTEXT.words[k])).join(', ')}. Farmers, moisture, soil: whatever farmers do less of because a sensor measures the soil’s moisture, it must be ${M.CONTEXT.gloss}. ${es("Regar")} is to water or irrigate.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A farm, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${es('riegan')} sits after a plural subject and ends in <i>-an</i>, so it is a verb in the present: something farmers do.</li>
        <li><b>Contrast and cause words</b>: ${es('porque')}, ${es('pero')}, ${es("en cambio")}, ${es("es decir")} (that is) often explain the word for you.</li>
        <li><b>The rest of the passage</b>: the word may come back in a form you know (${es("el riego")}, irrigation).</li>
      </ul>
      <p>Word-in-context questions look like ${es("¿Qué significa la palabra «riegan» en el contexto del artículo?")} or ${es("¿Qué quiere decir la expresión «…»?")} The right choice fits <i>this</i> sentence; a choice that is a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 56 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "Các từ bên cạnh cho bạn biết nghĩa của từ",
  },
  {
    kicker: '4.2 · word formation', title: "Tách từ ra từng phần", sub: "tiền tố, gốc từ và đuôi từ",
    body: `
      <p class="lede">Tiếng Tây Ban Nha kỹ thuật được xây từ những thành phần bạn học một lần và đọc ở mọi nơi.</p>
      <p>Hình tách ba từ, tiền tố màu đỏ và gốc từ màu xanh:</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>Những thành phần làm việc nhiều nhất trong các bài đọc của chủ đề này:</p>
      ${table(M.AFFIX, ['part', 'means', "ví dụ"])}
      <p>Một từ bạn chưa từng thấy, như ${es('reutilizable')}, tách ra thành ${es('re-')} (lại) + ${es('utiliz-')} (dùng) + ${es('-able')}: có thể dùng lại. Kết hợp điều này với các manh mối ngữ cảnh ở trang trước và hầu hết từ mới tự lộ nghĩa.</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "Tiền tố, gốc từ, đuôi từ",
  },
  {
    kicker: '4.3 · cognates', title: "Từ cùng gốc và từ giống mà khác nghĩa", sub: "khi từ tiếng Anh trông giống giúp ích, và khi nó nói dối",
    body: `
      <p class="lede">Khoa học và công nghệ đầy các từ đồng nguồn, những từ tiếng Tây Ban Nha trông giống từ tiếng Anh vì cả hai đến từ tiếng Latin hoặc Hy Lạp. Phần lớn giúp ích; một vài từ gây hiểu lầm.</p>
      <p>Trong hình, mỗi từ tiếng Tây Ban Nha được nối với từ tiếng Anh giống nó. Các từ đồng nguồn thật chuyển sang xanh; các từ giả chuyển sang đỏ, kèm nghĩa thật của chúng:</p>
      ${table(M.COGNATES.map(c => [c.es, c.looks, c.means]), ["tiếng Tây Ban Nha", "trông giống", 'means'])}
      <p>Những từ đồng nguồn giả xuất hiện hết lần này đến lần khác:</p>
      ${table(M.FALSE)}
      <p>Trong bài thi, một phương án gây nhiễu thường là “bạn giả”: một đáp án hiểu ${es('actual')} là “actual” trong khi văn bản có nghĩa là “hiện tại”. Khi một từ đồng nguồn làm câu trở nên kỳ lạ, hãy thử nghĩa còn lại.</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "Từ trông giống thật và giả",
  },
  {
    kicker: '4.4 · article and chart', title: "Kết nối một bài báo và một biểu đồ", sub: "cùng một sự kiện bằng lời và bằng số",
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the school is hypothetical):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${es("casi ocho de cada diez alumnos")} is the chart’s ${M.SURVEY.rows[M.CHART_KEY][1]}%. Questions on the pair work the same way:</p>
      <ul>
        <li>${es("Según el gráfico, …")} reads one number; ${es("Según el artículo y el gráfico, …")} needs both.</li>
        <li>The article rounds and paraphrases (${es("casi ocho de cada diez")}); the chart is exact. Match the claim to the bar.</li>
        <li>The chart can complicate the article. Sentence 4’s students who use the phone to look things up are the chart’s ${M.SURVEY.rows[2][1]}% (${es(M.SURVEY.rows[2][0])}), not a handful.</li>
      </ul>`,
    cam: { target: [ST.chart + 0.4, 2.2, 0], az: -8, el: 16, dist: 46 }, lit: 'link', look: {}, scene: 'chart',
    fig: "Một câu nối với thanh của nó",
  },
  {
    kicker: '4.5 · the interview', title: "Nghe một cuộc phỏng vấn", sub: "hỏi và đáp, kết nối với nhau",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Argentine voices (the engineer and her app are hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "Nghe cuộc phỏng vấn", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (her grandfather ${es("regaba a ojo")}, watered by eye, and lost water in dry years) explains the invention.</li>
        <li>The invention (${es("unos sensores miden la humedad del suelo")}) answers the problem.</li>
        <li>The cost question leads to the solution for small growers: ${es("las cooperativas")} share the sensors.</li>
      </ul>
      <p>Argentine Spanish you will hear: ${es('vos')} for <i>tú</i>, and <i>ll</i> and <i>y</i> pronounced “sh” (${es('lluvia')}, ${es('ya')}). The exam draws its audio from across the Spanish-speaking world.</p>
      <p>Questions to expect: ${es("¿Por qué decidió la ingeniera crear la aplicación?")} (cause), ${es("¿Cómo resuelve el problema del costo?")} (connection), and one that goes beyond: ${es("¿Qué pregunta sería apropiada para continuar la entrevista?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "Hỏi, đáp, hỏi, đáp",
  },
  {
    kicker: '4.6 · instructional guidance', title: "Chỉ dẫn và lời khuyên", sub: "nghe các bước, đưa ra các bước",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in a Mexican voice:</p>
      ${listen(M.STEPS.map(s => ['A', s.es]), { lang: M.STEPS_LANG, label: "Nghe các chỉ dẫn", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.es))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${es("¿Qué se debe hacer primero?")} or ${es("¿Qué recomienda la grabación que NO hagas?")} Listen for sequence words: ${es('primero')}, ${es('después')}, ${es('luego')}, ${es("por último")}, ${es("antes de")}, ${es("en cuanto")} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${es("Te recomiendo que…")}, ${es("Es mejor que…")}, ${es('Deberías…')} (you should), ${es("Si yo fuera tú, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "Năm bước, theo thứ tự",
  },
  {
    kicker: '4.7 · commands', title: "Câu mệnh lệnh", sub: "tú và usted, khẳng định và phủ định",
    body: `
      <p class="lede">Four command forms cover almost every instruction you will read or give. The board lights them a row at a time.</p>
      ${table(M.CMD_VERBS.map((v, c) => [v, ...M.CMDS.map(r => r[c])]), ['', ...M.CMD_ROWS])}
      <ul>
        <li><b>Tú, affirmative</b>: the él/ella form of the present: ${es('apaga')}, ${es('guarda')}. Eight short irregulars: ${M.IRREG.map(([a, b]) => `${es(a)} → ${es(b)}`).join(', ')}.</li>
        <li><b>Tú, negative</b>, and <b>both usted forms</b>: the present subjunctive (two pages on): ${es("no apagues")}, ${es('apague')}, ${es("no apague")}. Spelling keeps the sound: ${es('apagar')} → ${es('apague')}, ${es('buscar')} → ${es('busque')}.</li>
        <li><b>Pronouns</b> attach to the end of an affirmative command and go before a negative one: ${es("Apágalo")}, ${es("No lo apagues")}. The attached form needs a written accent to keep its stress.</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${es('tú')}; a teacher, an official or the reader of a formal text gets ${es('usted')}. Printed instructions often use ${es('usted')} or the infinitive (${es("No fumar")}).</p>`,
    cam: { target: [ST.commands, 0, 0.4], az: 0, el: 56, dist: 34 }, lit: 'cmd', look: {}, scene: 'commands',
    fig: "Bốn hàng câu mệnh lệnh",
  },
  {
    kicker: '4.8 · the subjunctive', title: "Thể giả định sau lời khuyên", sub: "một từ kích hoạt lật mệnh đề",
    body: `
      <p class="lede">Một số động từ và cách diễn đạt gạt một công tắc: động từ trong mệnh đề theo sau chúng chuyển sang thức giả định.</p>
      <p>Hình có bốn cần gạt. Ba cái được gạt, và động từ của mệnh đề đổi từ ${es(M.CLAUSE.ind)} sang ${es(M.CLAUSE.subj)} (màu đỏ); cái thứ tư vẫn tắt, và động từ vẫn ở thức chỉ định (màu xanh):</p>
      ${table(M.TRIG.map(t => [`${t.es} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li><b>Các từ kích hoạt</b> trong chủ đề này: lời khuyên và yêu cầu (${es("recomendar, aconsejar, pedir, sugerir que")}), mong ước (${es("querer, esperar, preferir que")}), và các phán đoán phi cá nhân (${es("es importante, es necesario, es mejor, es posible que")}).</li>
        <li><b>Hai chủ ngữ.</b> Công tắc chỉ hoạt động khi mệnh đề có chủ ngữ mới: ${es("Quiero que apagues el celular")} nhưng ${es("Quiero apagar el celular")}.</li>
        <li><b>Sự thật giữ thức chỉ định</b>: ${es("es verdad que")}, ${es("es cierto que")}, ${es("sé que")}.</li>
      </ul>
      <p>Cách tạo thành: lấy dạng yo của thì hiện tại, bỏ <i>-o</i>, và đổi nguyên âm (động từ -ar dùng <i>e</i>, động từ -er và -ir dùng <i>a</i>):</p>
      ${table(M.SUBJ_FORMS.map(([a, b, c]) => [a, b, c]), ['infinitive', "yo, hiện tại", 'subjunctive'])}
      <p>Sáu động từ bất quy tắc: ${M.SUBJ_IRREG.map(([a, b]) => `${es(a)} → ${es(b)}`).join(', ')}.</p>`,
    cam: { target: [ST.subj, 0.8, -0.4], az: 0, el: 34, dist: 36 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "Gạt công tắc, đổi lối",
  },
  {
    kicker: '4.9 · se', title: "Se: không ai cụ thể", sub: "se phi cá nhân và se bị động",
    body: `
      <p class="lede">Tiếng Tây Ban Nha khoa học và kỹ thuật thường bỏ qua ai thực hiện hành động. ${es("Se")} là cách làm điều đó.</p>
      <p>Với một danh từ, động từ hòa hợp với danh từ, như gustar. Trong hình, danh từ (màu xanh) thành số nhiều và động từ (màu đỏ) theo sau: ${M.SE.map(g => `${es(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>Se bị động</b>: ${es("se + verb + noun")}, động từ số ít hoặc số nhiều cho khớp: ${es("se necesitan voluntarios")}.</li>
        <li><b>Se phi cá nhân</b>: không có danh từ, động từ luôn ở số ít: ${es("se trabaja mucho")}, ${es("se dice que…")} (người ta nói rằng…).</li>
      </ul>
      <p>Mẹo đọc: trong một bài báo, ${es("se descubrió")}, ${es("se desarrolló")}, ${es("se espera")} tường thuật điều đã được khám phá, phát triển hoặc kỳ vọng mà không nêu tên ai. Một câu hỏi hỏi ai làm có thể không có đáp án trong văn bản, và đáp án đúng nói rõ điều đó.</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "Động từ theo sau danh từ",
  },
  {
    kicker: '4.10 · integrating sources', title: "Dùng cả ba nguồn", sub: "bằng chứng, có trích dẫn, cho lập trường của bạn",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B, and it is all or nothing past two: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, with the stable wording of the exam: ${es(`Vas a escribir un ensayo argumentativo para un curso universitario sobre el siguiente tema: ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources are this chapter’s: Fuente 1, an audio report (Spain’s Spanish; written for Atlas):</p>
      ${listen(FUENTE1, { lang: M.LANG, label: "Nghe Fuente 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Fuente 2, the article on the Valparaíso school, and Fuente 3, the survey chart (four pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${es("La directora afirma: «No queremos castigar la tecnología, sino aprender a usarla» (Fuente 2).")}</li>
        <li><b>Paraphrase</b>: ${es("Un profesor explica que los alumnos se concentran más cuando guardan el móvil (Fuente 1).")}</li>
        <li><b>Cite a number</b>: ${es(`Según la encuesta, el ${M.SURVEY.rows[2][1]} % usa el celular para buscar información (Fuente 3).`)}</li>
      </ul>
      <p>The CED allows citing by title, author or source number. Verbs that introduce a source: ${es("según, afirma, explica, señala, sostiene, muestra")}.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Mỗi nguồn được nối với một luận điểm",
  },
  {
    kicker: '4.11 · organization', title: "Tổ chức bài luận", sub: "năm đoạn, một lập trường",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name}: ${p.es}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="es">Hoy casi todos los estudiantes llevan un celular en el bolsillo. Aunque el teléfono puede distraer, creo que las escuelas deben limitar su uso, no prohibirlo, porque también sirve para aprender.</blockquote>
      <blockquote lang="es">Es cierto que el celular distrae: según la encuesta de Valparaíso (Fuente 3), el ${M.SURVEY.rows[0][1]} % de los estudiantes lo usa para enviar mensajes durante las clases. Sin embargo, el mismo gráfico muestra que el ${M.SURVEY.rows[2][1]} % lo usa para buscar información, y en el artículo (Fuente 2) algunos alumnos explican que lo necesitan para buscar palabras. Por lo tanto, una regla clara, como guardar el móvil y sacarlo con permiso (Fuente 1), es mejor que una prohibición total.</blockquote>
      <p>Notice the position in the introduction’s last sentence (Row A), all three sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${es("por lo tanto")} draws the conclusion from the evidence).</p>
      <p>Build the paragraphs around your claims, not around the sources. The CED’s scoring notes put an essay organized as ‘source-by-source summaries rather than claims’ at 1 point in Row D, not 2.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and deciding which side each supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "Bài luận, từng đoạn một",
  },
  {
    kicker: '4.12 · cohesive devices', title: "Nối các ý với nhau", sub: "các từ chuyển ý cho người đọc biết điều gì đến tiếp theo",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${es(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Two notes. ${es("Aunque")} takes the indicative for a fact and the subjunctive for a concession you don’t vouch for: ${es("aunque el celular distrae")} (it does), ${es("aunque el celular distraiga")} (even if it does). And variety counts: the rubric’s top organization score names a ‘variety of cohesive devices’, so an essay that says ${es('también')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 44 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "Một từ nối, bốn hướng",
  },
  {
    kicker: "Kỳ thi · Bài luận nghị luận", title: "Bài luận được chấm thế nào", sub: "năm hàng, mười điểm",
    body: `
      <p class="lede">Câu hỏi 3 của Phần I: ${M.ESSAY.minutes} phút, ${M.ESSAY.weight} bài thi, chấm theo năm hàng với ${M.ESSAY.points} điểm.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "điều điểm cao nhất cần có"])}
      <p>Hình lấp đầy bảng cho một bài luận mẫu: ${M.SCORED.reduce((a, b) => a + b, 0)} trên ${M.ESSAY.points}. Bài luận đã chọn lập trường rõ ràng, dùng cả ba nguồn và giải thích các luận điểm, nhưng phần tổ chức và kiểm soát ngôn ngữ làm mất điểm.</p>
      <p>Nhiệm vụ diễn ra thế nào vào ngày thi:</p>
      <ul>
        <li>Bạn đọc đề và hai nguồn in trong lúc đếm ngược ${M.ESSAY.countdown} phút trước khi âm thanh phát.</li>
        <li>Nguồn âm thanh phát ${M.ESSAY.plays} lần. Hãy ghi chú lần đầu về ý chính, lần hai về chi tiết và con số.</li>
        <li>Ghi chú của CED cho Hàng A: một lập trường có giới hạn (‘tùy …’) vẫn được điểm nếu nó trả lời đề; một bài luận bằng tiếng Anh không được điểm nào.</li>
        <li>Hàng B tính các nguồn dùng để hỗ trợ lập trường, nên một nguồn bạn chỉ tóm tắt có ích ít hơn một nguồn bạn lập luận với nó.</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Thang chấm, điền từng hàng",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "Ba nguồn của một Bài luận lập luận: một bản tin âm thanh nghe hai lần, một bài báo và một biểu đồ. Hàng B: hai nguồn được 1 điểm, cả ba nguồn được 2 điểm.", facts: s => [["được nối với một luận điểm", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} trên 3`]] },
  position: { text: "Lập trường: một câu trả lời rõ ràng cho đề bài, được các luận điểm đỡ (Hàng A, 1 điểm).", facts: () => [['here', M.POSITION]] },
  csentence: { text: "Một câu có một từ lạ. Các từ lân cận là manh mối: chủ đề, ngữ pháp, từ chỉ nguyên nhân.", facts: () => [["bằng tiếng Anh", M.CONTEXT.en]] },
  unknown: { text: `Từ lạ: riegan, từ regar, tưới nước.`, facts: () => [["đọc từ", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "Các từ tiếng Tây Ban Nha nối với từ tiếng Anh giống chúng. Từ đồng nguồn thật (màu xanh) có cùng nghĩa; từ đồng nguồn giả (màu đỏ) thì không.", facts: () => M.COGNATES.map(c => [c.es, c.means]) },
  article: { text: "Một bài báo viết cho Atlas; ngôi trường là giả định. Câu 2 là câu mà biểu đồ đo.", facts: () => [["câu được nối", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `Một khảo sát (giả định): ${M.SURVEY.place}. Được chọn nhiều hơn một đáp án.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: "Mối liên hệ: “casi ocho de cada diez” của bài báo là cột đầu tiên của biểu đồ.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  speakers: { text: "Một người dẫn chương trình radio và một kỹ sư, viết cho Atlas, với giọng người Argentina.", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "Các lượt nói của cuộc phỏng vấn, theo thứ tự: câu hỏi màu xanh lam, câu trả lời màu giấy.", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "Hướng dẫn thành các câu mệnh lệnh, theo thứ tự. Câu mệnh lệnh phủ định (màu đỏ) dùng thức giả định.", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "Câu mệnh lệnh: tú khẳng định là dạng él của thì hiện tại; tú phủ định và cả hai dạng usted là thức giả định hiện tại.", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "Các từ kích hoạt: lời khuyên, mong ước và phán đoán đưa mệnh đề tiếp theo vào thức giả định; các câu nêu sự thật thì không.", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.es, t.subj ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "Mệnh đề sau từ kích hoạt. Động từ của nó đổi lối; phần còn lại giữ nguyên.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  sesentence: { text: "Se bị động: động từ hòa hợp với danh từ theo sau.", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "Một bài luận gồm năm đoạn: mở bài với lập trường, ba đoạn thân bài với các nguồn, kết luận.", facts: () => M.PARAS.map(p => [p.name, p.es]) },
  connector: { text: "Một từ nối cho người đọc biết câu kế tiếp sẽ làm gì: bổ sung, đối lập, kết luận, minh họa.", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `Thang chấm Argumentative Essay: các hàng A đến E, ${M.ESSAY.points} điểm.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
