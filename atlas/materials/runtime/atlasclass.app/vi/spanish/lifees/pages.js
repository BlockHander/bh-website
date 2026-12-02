// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Nghe") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Cuộc sống đương đại", sub: "đời sống hằng ngày, và so sánh nó giữa các cộng đồng",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${es(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${M.MEALS.es.es} (red) and ${M.MEALS.us.es} (blue). The meals land at different hours. In Spain the main meal, ${es("la comida")}, comes at about ${M.clock(M.MEALS.es.meals[1][1])} and dinner around ${M.clock(M.MEALS.es.meals[3][1])}, with a ${es('merienda')} (an afternoon snack) between; in many US towns lunch is at noon and dinner by ${M.clock(M.MEALS.us.meals[2][1])}. These are typical times, not rules, and they vary by family and region.</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a long midday meal says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'madrid', look: {}, scene: 'day',
    fig: "Một ngày, hai cộng đồng",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "Đọc giữa các dòng", sub: "một văn bản văn học: điều nó cho thấy nhưng không bao giờ nói",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "Nghe câu chuyện", 'lecture')}
      <p>The story never says that Lucía is emigrating, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>câu ${r.line + 1}: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>Inference questions look like ${es("¿Qué se puede inferir de…?")}, ${es("¿Qué sugiere la frase…?")} or ${es("¿Por qué nadie habló en el coche?")} The right answer is never stated in the text, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${es("Solo ida")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "Điều truyện ngụ ý",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "Rút ra kết luận từ hai nguồn", sub: "một biểu đồ, một bản tin, và điều suy ra từ cả hai",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${M.SPORT.place}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="es">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : '%'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas; Argentine voices):</p>
      ${say(M.REPORT, "Nghe bản tin", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]}% to ${M.SPORT.rows.at(-1)[1]}%. The report gives a cause: university and weekend jobs (${es("ya no me daban los tiempos")}, I didn’t have the time any more). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose evening clubs.</p>
      <p>A logical conclusion stays inside the evidence. ${es("Los jóvenes argentinos odian el deporte")} goes far beyond it; ${es("los horarios de estudio y trabajo influyen en el abandono del deporte")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "Xu hướng xuyên qua các thanh",
  },
  {
    kicker: '5.3 · instructional guidance', title: "Hướng dẫn", sub: "một bộ chỉ dẫn, được nghe: làm gì, và vì sao",
    body: `
      <p class="lede">Hướng dẫn là một dạng bài nghe: một bản ghi âm chỉ bạn cách làm một việc. Các câu hỏi hỏi phải làm gì, theo thứ tự nào, và lý do đằng sau một bước.</p>
      <p>Một thông điệp của người tổ chức cuộc đua (viết cho Atlas; giọng đọc từ Tây Ban Nha):</p>
      ${say(M.STEPS.map(st => ['A', st.es]), "Nghe bản hướng dẫn", 'announcement')}
      ${rows(M.STEPS, st => `<tr><td lang="es">${st.es}</td><td>${st.en}</td></tr>`)}
      <p>Các bước là <b>câu mệnh lệnh</b> (${es("inscríbete, recoge, bebe, para, avisa")}); câu mệnh lệnh phủ định dùng dạng giả định (${es("no estrenes")}). Hãy nghe các từ chỉ trình tự sắp xếp chúng: ${es("primero, antes de, después, por último, si…")}.</p>
      <p>Bước màu đỏ cần một suy luận. ${es(M.STEPS[M.STEP_INFER].es)} không đưa lý do; bạn tự bổ sung: giày mới có thể gây phồng rộp, nên hãy mang giày đã quen chân. Một câu hỏi như ${es("¿Por qué se recomienda no estrenar zapatillas?")} mong đợi đúng bước đó, từ chỉ dẫn đến mục đích của nó.</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Năm bước, một bước phải đọc ngầm",
  },
  {
    kicker: '5.4 · the subjunctive after doubt', title: "Nghi ngờ và chắc chắn", sub: "từ khởi phát quyết định thức",
    body: `
      <p class="lede">Cùng một mệnh đề đổi thức theo động từ đứng trước nó. Sự chắc chắn giữ thức chỉ định; nghi ngờ và phủ nhận dùng thức giả định.</p>
      <p>Mỗi cần gạt trong hình là một từ kích hoạt; khi nó được gạt, động từ của mệnh đề đổi:</p>
      ${rows(M.DOUBT, d => `<tr><td lang="es">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} lịch trình ấy lành mạnh</td><td>${d.mood === 'subj' ? 'subjunctive' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Thức giả định</b>: ${M.MORE_DOUBT.subj.map(es).join(', ')}.</li>
        <li><b>Thức chỉ định</b>: ${M.MORE_DOUBT.ind.map(es).join(', ')}.</li>
      </ul>
      <p>Cái bẫy là phủ định: ${es("creo que es")} nhưng ${es("no creo que sea")}; ${es("dudo que sea")} nhưng ${es("no dudo que es")}. Hãy hỏi người nói có trình bày mệnh đề là đúng hay không. Nếu có, thức chỉ định; nếu nó bị nghi ngờ, phủ nhận hoặc chỉ là có thể, thức giả định.</p>
      <p>Các bài về ý kiến cần điều này liên tục: ${es("No creo que el móvil sea el problema; creo que el problema es…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0], az: 0, el: 40, dist: 34 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "Một cần gạt đổi thức của mệnh đề",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "Cảm xúc về người khác", sub: "que + thức giả định, hoặc động từ nguyên mẫu",
    body: `
      <p class="lede">Khi bạn phản ứng với điều người khác làm, mệnh đề dùng thức giả định. Khi bạn phản ứng với điều chính mình làm, dùng động từ nguyên mẫu.</p>
      <ul>
        <li>${es(M.EMOTION.two.words.join(' ') + '.')} (${M.EMOTION.two.en}) Hai chủ ngữ, ${es('yo')} cảm thấy và ${es('tú')} đến: ${es('que')} + thức giả định (màu đỏ).</li>
        <li>${es(M.EMOTION.one.words.join(' ') + '.')} (${M.EMOTION.one.en}) Một chủ ngữ: động từ nguyên mẫu (màu xanh).</li>
      </ul>
      <p>Các từ kích hoạt cảm xúc và phán đoán:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="es">${a}…</td><td>${b}…</td></tr>`)}
      <p>Các dạng giả định hiện tại đổi nguyên âm: động từ <i>-ar</i> dùng <i>e</i> (${es("hablar → hable, hables")}), động từ <i>-er/-ir</i> dùng <i>a</i> (${es("comer → coma; vivir → viva")}), xây dựng trên dạng yo (${es("tener → tengo → tenga; venir → vengo → venga")}).</p>
      <p>Trong phần Hỏi đáp về dự án, phản ứng bằng ${es("Me sorprendió que…")} hoặc ${es("Es una pena que…")} cho thấy sự đa dạng cấu trúc mà hàng kiểm soát ngôn ngữ thưởng điểm.</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "Hai chủ ngữ hay một",
  },
  {
    kicker: '5.6 · future and conditional', title: "Kế hoạch và giả thuyết", sub: "điều sẽ xảy ra, và điều sẽ xảy ra nếu",
    body: `
      <p class="lede">Thì tương lai đặt một kế hoạch lên trục thời gian; thức điều kiện thả một khả năng lơ lửng phía trên nó.</p>
      <p>Trong hình, hai kế hoạch đáp xuống dải (màu xanh) và một giả thuyết lơ lửng phía trên (màu đỏ):</p>
      ${rows(M.PLANS, q => `<tr><td lang="es">${q.es}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>Cả hai đều xây dựng trên toàn bộ động từ nguyên mẫu, mỗi thì một bộ đuôi:</p>
      ${rows([['', 'future', 'conditional'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="es">${c}</td>`).join('')}</tr>`)}
      <p>Một vài động từ rút ngắn gốc từ ở cả hai: ${M.STEMS.map(([a, b]) => es(`${a} → ${b}`)).join(', ')} (${es("tendré, tendría")}).</p>
      <p>Với một giả thuyết về hiện tại hoặc tương lai, khuôn mẫu là ${es('si')} + imperfecto del subjuntivo, rồi thức điều kiện: ${es(M.PLANS[2].es)} Hãy dùng thì tương lai cho điều bạn chắc chắn (${es("En veinte años, la música seguirá…")}), thức điều kiện cho điều bạn tưởng tượng, và bạn trả lời các câu hỏi “nếu như” của phần Hỏi đáp đúng thức.</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "Kế hoạch trên trục, một ước muốn phía trên",
  },
  {
    kicker: '5.7 · por and para', title: "Por và para", sub: "con đường đi qua, và mục tiêu",
    body: `
      <p class="lede">Cả hai đều dịch là <i>for</i>, nhưng chúng nhìn về những hướng khác nhau: ${es('para')} chỉ về phía trước đến một mục tiêu; ${es('por')} nhìn vào con đường, nguyên nhân hoặc sự trao đổi.</p>
      <p>Trong hình, một lữ khách đi ${es("por el centro")} (màu xanh, đoạn đường đã đi) trên đường ${es("para Lima")} (màu đỏ, điểm đến):</p>
      ${rows(M.PORPARA, ([w, use, a, b]) => `<tr><td lang="es">${w}</td><td>${use}</td><td lang="es">${a}</td><td>${b}</td></tr>`)}
      <p>Một bài kiểm tra nhanh: nếu bạn có thể nói <i>để</i>, <i>hướng về</i> hoặc <i>trước (một thời hạn)</i>, thì là ${es('para')}; nếu bạn có thể nói <i>xuyên qua</i>, <i>vì</i>, <i>để đổi lấy</i> hoặc <i>bằng cách</i>, thì là ${es('por')}.</p>
      <p>Các cách diễn đạt cố định với ${es('por')} đáng học nguyên cụm: ${es("por eso")} (vì thế), ${es("por ejemplo")}, ${es("por fin")}, ${es("por lo tanto")} (do đó), ${es("por un lado… por otro…")}. Ba cụm cuối là các phương tiện liên kết mà thang chấm tìm kiếm.</p>`,
    cam: { target: [ST.porpara, 1, 0.6], az: -8, el: 30, dist: 54 }, lit: 'goal', look: {}, scene: 'porpara',
    fig: "Xuyên qua thị trấn, hướng về mục tiêu",
  },
  {
    kicker: '5.8 · register', title: "Thanh ghi", sub: "bạn đứng gần người mình nói chuyện đến đâu",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="es">${s.es}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${es('tú')} or ${es('usted')}. It is also vocabulary (${es("¿Me podría decir…?")} against ${es("¿Me dices…?")}), greetings (${es("Buenos días")} against ${es("¿Qué tal?")}), and how much slang you use.</p>
      <p>Which form to use depends on the place and the relationship: in Spain many students say ${es('tú')} to their teachers; in much of Latin America ${es('usted')} is usual with teachers and older people, and some families use it with grandparents. When you are unsure, ${es('usted')} is the safe choice with an adult you don’t know.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${es('tú')} and ${es('usted')} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "Gần với bạn bè, xa với người phỏng vấn",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "Sửa một lỗi nói thành tiếng", sub: "theo dõi, sửa, và những từ đệm tự nhiên",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${es('fue')} (red) where ${es('fui')} was needed, hears it, says ${es('perdón')} and repairs it (blue):</p>
      <p>${es(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "Nghe: một lỗi nói và cách sửa")}
      <p>The repair is worth making when it changes meaning (${es('fue')} means <i>he or she went</i>; ${es('fui')} means <i>I went</i>). A tiny slip that doesn’t, let it go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, a Spanish filler sounds natural where <i>umm</i> does not:</p>
      <p>${M.FILLERS.map(es).join(' · ')}</p>
      <p>The rubric’s lowest fluency level names “frequent repetition, filler words (e.g., umm, uh)”; one ${es('pues')} before a thought is not that.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "Một lỗi nói, được nhận ra và sửa lại",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "Trích dẫn nguồn khi bạn nói", sub: "nêu tên nơi mỗi ý tưởng đến từ",
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`)}
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${es("¿Cómo encontraste la información?")} or ${es("¿Qué fuente te ayudó más?")} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for (“relevant details that are drawn from” research).</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${es("una entrevista con un músico de la comunidad, así que es una opinión de primera mano")}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "Mỗi nguồn được nối với người nói",
  },
  {
    kicker: '5.11 · cultural comparison', title: "Thực hiện một sự so sánh văn hóa", sub: "hai cộng đồng, từng hàng một",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "Tây Ban Nha", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two midday meals, not a meal and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${es("mientras que, en cambio, a diferencia de, al igual que, tanto… como…")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${es("En España la comida es una pausa compartida, mientras que en mi instituto el almuerzo es un descanso rápido entre clases; esto muestra que…")}</li>
      </ul>
      <p>Compare, don’t rank. ${es("Su costumbre es mejor")} is an opinion; ${es("su costumbre refleja otra forma de valorar el tiempo")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "Hai cột, nối từng hàng một",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "Phần hỏi đáp về dự án, chi tiết", sub: "bốn câu hỏi, mỗi câu 40 giây, 9 điểm",
    body: `
      <p class="lede">Sau bài thuyết trình của bạn, một người đối thoại được ghi âm hỏi ${M.QA.qs.length} câu hỏi bạn chưa thấy. Bạn nghe mỗi câu ${M.QA.plays} lần, rồi trả lời trong ${M.QA.seconds} giây. Phần này chiếm 15% bài thi và ${M.QA.points} điểm.</p>
      ${say(M.QA.intro, "Nghe: phần giới thiệu", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `Câu hỏi ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>Bốn hàng của hướng dẫn chấm điểm:</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>Một khuôn cho mọi câu trả lời, khoảng bốn câu trong ${M.QA.seconds} giây: ${M.QA.shape.join(' → ')}. Trả lời câu hỏi ngay trong câu đầu; đưa một lý do; một ví dụ từ nghiên cứu của bạn (hãy trích dẫn nó); nối lại, tốt nhất là với một quan điểm hoặc với cộng đồng của chính bạn.</p>
      <p>Câu hỏi 3 ở trên yêu cầu so sánh thẳng thừng; thang chấm cần nó trong ít nhất một câu trả lời, nên nếu không câu hỏi nào yêu cầu, hãy tự đưa nó vào. Câu hỏi 4 (${es('¿seguirá…?')}) mời dùng thì tương lai; một câu “nếu như” mời dùng thức điều kiện.</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "Một câu hỏi, rồi 40 giây",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  madrid: { text: "Một ngày điển hình ở Madrid: bữa sáng, bữa chính vào giữa chiều, một bữa ăn nhẹ buổi chiều, một bữa tối muộn. Giờ giấc thay đổi theo gia đình.", facts: () => M.MEALS.es.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "Một ngày điển hình ở một thị trấn Mỹ, để so sánh.", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Một câu chuyện viết cho Atlas. Nó không bao giờ nói Lucía đang di cư, hay ai đó buồn: nó cho thấy cả hai.", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "suy luận và các manh mối của nó" : p.clue > 0.5 && p.back < 0.5 ? "dòng ngụ ý nó" : "chưa có gì"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "Kết luận mà biểu đồ hỗ trợ: tỷ lệ giảm theo tuổi. Bản tin cho nguyên nhân.", facts: () => [['from', `${M.SPORT.rows[0][1]}%`], ['to', `${M.SPORT.rows.at(-1)[1]}%`]] },
  radio: { text: "Bản tin âm thanh: một phóng viên và một sinh viên từ Córdoba, Argentina (viết cho Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "Một hướng dẫn cuộc đua gồm năm bước, mỗi bước là một mệnh lệnh. Bước màu đỏ để bạn tự suy ra lý do.", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["bước ra", `${n} of ${M.STEPS.length}`], ['inferred', "hãy đi giày mới cho quen trước"]]; } },
  levers: { text: "Các từ khởi phát. Gạt về chắc chắn, mệnh đề giữ thức chỉ định; gạt về nghi ngờ hoặc phủ nhận, nó dùng thức giả định.", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "Mệnh đề: mỗi lần là cùng các từ, chỉ có động từ đổi thức.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.sub]] },
  two: { text: "Hai chủ ngữ: một người cảm nhận, một người khác hành động. Que + thức giả định.", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "Một chủ ngữ: cùng một người cảm thấy và hành động. Động từ nguyên mẫu.", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "Thời gian, từ ngay trước hiện tại đến sau này.", facts: () => [['future', "kế hoạch: sẽ"], ['conditional', "giả thuyết: sẽ (nếu)"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "Một kế hoạch, ở thì tương lai" : "Một giả thuyết, ở thức điều kiện, phía trên đường vì nó có thể không xảy ra"}.`, facts: () => [[q.es, q.en]] }])),
  road: { text: "Por: con đường đi qua, nguyên nhân, sự trao đổi, phương tiện.", facts: () => M.PORPARA.filter(r => r[0] === 'por').map(r => [r[1], r[2]]) },
  goal: { text: "Para: điểm đến, mục đích, thời hạn, người nhận.", facts: () => M.PORPARA.filter(r => r[0] === 'para').map(r => [r[1], r[2]]) },
  pair: { text: "Bạn và người bạn xưng hô. Khoảng cách là sắc thái trang trọng: gần với tú, xa hơn với usted.", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "Một câu nói: lỗi nói vẫn còn (vì đã được nói ra), và phần sửa theo sau nó.", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "Các nguồn của bạn: một bài báo, một cuộc phỏng vấn, một biểu đồ.", facts: () => [['sources', '3']] },
  speaker: { text: "Bạn, đang trình bày: mỗi ý tưởng đến cùng với tên nguồn của nó.", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "Một lời trích dẫn nói thành tiếng.", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `Một sự so sánh văn hóa: ${M.COMPARE.left} so với ${M.COMPARE.right}, nối từng hàng một.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "Người đối thoại (được ghi âm) và bạn.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "Bốn câu hỏi, mỗi câu nghe hai lần, không bao giờ được xem trước.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "Bốn mươi giây cho mỗi câu trả lời: khoảng bốn câu.", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
