// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Nghe") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Cuộc sống đương đại", sub: "đời sống hằng ngày, và so sánh nó giữa các cộng đồng",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${it(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${M.MEALS.it.it} (red) and ${it(M.MEALS.us.it)} (blue). The meals land at different hours. In Italy ${it("il pranzo")} comes at about ${M.clock(M.MEALS.it.meals[1][1])} and ${it("la cena")} around ${M.clock(M.MEALS.it.meals[3][1])}, with a ${it('merenda')} (an afternoon snack, a fixture of children’s days) between; in many US towns lunch is at noon and dinner by ${M.clock(M.MEALS.us.meals[2][1])}. These are typical times, not rules: dinner tends to be later in the South than in the North, and families differ.</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a meal shared at the table says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'italy', look: {}, scene: 'day',
    fig: "Một ngày, hai cộng đồng",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "Đọc giữa các dòng", sub: "một văn bản văn học: điều nó cho thấy nhưng không bao giờ nói",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "Nghe câu chuyện", 'lecture')}
      <p>It is told in the ${it("passato remoto")} (${it("lasciò, guardò, parlò, disse")}), the usual tense of written stories; recognize it as a past event, as you would the passato prossimo.</p>
      <p>The story never says that Giulia is emigrating, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>câu ${r.line + 1}: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>Inference questions look like ${it("Che cosa si può dedurre da…?")}, ${it("Che cosa suggerisce la frase…?")} or ${it("Perché nessuno parlò in macchina?")} The right answer is never stated in the text, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${it("Solo andata")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "Điều truyện ngụ ý",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "Rút ra kết luận từ hai nguồn", sub: "một biểu đồ, một bản tin, và điều suy ra từ cả hai",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${M.SPORT.place}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="it">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : '%'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas):</p>
      ${say(M.REPORT, "Nghe bản tin", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]}% to ${M.SPORT.rows.at(-1)[1]}%. The report gives a cause: university and a weekend job (${it("non ce la facevo più con gli orari")}, I couldn’t manage the schedule any more). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose late-evening teams.</p>
      <p>A logical conclusion stays inside the evidence. ${it("I giovani bolognesi odiano lo sport")} goes far beyond it; ${it("gli orari di studio e di lavoro influiscono sull’abbandono dello sport")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "Xu hướng xuyên qua các thanh",
  },
  {
    kicker: '5.3 · instructional guidance', title: "Hướng dẫn", sub: "một bộ chỉ dẫn, được nghe: làm gì, và vì sao",
    body: `
      <p class="lede">Instructional Guidance là một dạng bài nghe: một bản ghi âm cho bạn biết cách làm một việc. Câu hỏi hỏi phải làm gì, theo thứ tự nào, và lý do đằng sau một bước.</p>
      <p>Tin nhắn của một người tổ chức cuộc đua (viết riêng cho Atlas):</p>
      ${say(M.STEPS.map(st => ['A', st.it]), "Nghe bản hướng dẫn", 'announcement')}
      ${rows(M.STEPS, st => `<tr><td lang="it">${st.it}</td><td>${st.en}</td></tr>`)}
      <p>Các bước là <b>mệnh lệnh</b> (${it("iscriviti, ritira, bevi, fermati, avvisa")}); mệnh lệnh phủ định ngôi tu là ${it('non')} + động từ nguyên mẫu (${it("non mettere")}). Hãy nghe các từ sắp xếp thứ tự của chúng: ${it("prima, entro, poi, infine, se…")}.</p>
      <p>Bước màu đỏ cần một suy luận. ${it(M.STEPS[M.STEP_INFER].it)} không cho lý do; bạn tự bổ sung: giày mới có thể gây phồng rộp, nên hãy mang đôi giày đã đi quen. Một câu hỏi như ${it("Perché si consiglia di non mettere scarpe nuove?")} mong đợi đúng bước đó, từ chỉ dẫn đến mục đích của nó.</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Năm bước, một bước phải đọc ngầm",
  },
  {
    kicker: '5.4 · the subjunctive after opinion and doubt', title: "Ý kiến, nghi ngờ và sự chắc chắn", sub: "từ khởi phát quyết định thức",
    body: `
      <p class="lede">Cùng một mệnh đề đổi thức theo động từ đứng trước nó. Trong tiếng Ý, sự chắc chắn giữ thức chỉ định, còn ý kiến và nghi ngờ đều dùng thức giả định (${it("il congiuntivo")}).</p>
      <p>Mỗi cần gạt trong hình là một từ kích hoạt; khi gạt, động từ của mệnh đề lật:</p>
      ${rows(M.DOUBT, d => `<tr><td lang="it">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} chế độ ăn này lành mạnh</td><td>${d.mood === 'subj' ? 'congiuntivo' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Congiuntivo</b>: ${M.MORE_DOUBT.subj.map(it).join(', ')}.</li>
        <li><b>Thức chỉ định</b>: ${M.MORE_DOUBT.ind.map(it).join(', ')}.</li>
      </ul>
      <p>Điều bất ngờ với người nói tiếng Anh và tiếng Tây Ban Nha là ${it("credo che")} và ${it("penso che")}: một ý kiến không được trình bày như sự thật, nên tiếng Ý chuẩn đặt nó ở thức giả định: ${it("Credo che sia vero")}. Bạn sẽ nghe thức chỉ định trong lời nói thân mật, nhưng trong bài thi congiuntivo cho thấy sự kiểm soát. ${it("Secondo me")} tránh hẳn vấn đề: ${it("Secondo me la dieta è sana")}.</p>
      <p>Các bài nêu ý kiến cần điều này liên tục: ${it("Non penso che il telefono sia il problema; credo che il problema sia…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0], az: 0, el: 40, dist: 34 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "Một cần gạt đổi thức của mệnh đề",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "Cảm xúc về người khác", sub: "che + thức giả định, hoặc di + động từ nguyên mẫu",
    body: `
      <p class="lede">Khi bạn phản ứng trước việc người khác làm, mệnh đề dùng thức giả định. Khi bạn phản ứng trước việc chính mình làm, hãy dùng ${it('di')} + động từ nguyên mẫu.</p>
      <ul>
        <li>${it(M.EMOTION.two.words.join(' ') + '.')} (${M.EMOTION.two.en}) Hai chủ ngữ, ${it('io')} cảm thấy và ${it('tu')} đến: ${it('che')} + congiuntivo (màu đỏ).</li>
        <li>${it(M.EMOTION.one.words.join(' ') + '.')} (${M.EMOTION.one.en}) Một chủ ngữ: ${it('di')} + động từ nguyên mẫu (màu xanh).</li>
      </ul>
      <p>Các từ kích hoạt của cảm xúc và đánh giá:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="it">${a}…</td><td>${b}…</td></tr>`)}
      <p>Các dạng giả định hiện tại đổi nguyên âm: động từ <i>-are</i> dùng <i>i</i> (${it("parlare → parli")}), động từ <i>-ere/-ire</i> dùng <i>a</i> (${it("prendere → prenda; dormire → dorma")}), xây trên dạng io (${it("venire → vengo → venga; fare → faccio → faccia")}). Ba dạng số ít giống nhau, đó là lý do ${it("che tu venga")} giữ ${it('tu')} của nó.</p>
      <p>Trong phần Hỏi đáp dự án, phản ứng bằng ${it("Mi ha sorpreso che…")} hoặc ${it("È un peccato che…")} cho thấy sự đa dạng cấu trúc mà hàng kiểm soát ngôn ngữ thưởng điểm.</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "Hai chủ ngữ hay một",
  },
  {
    kicker: '5.6 · future and conditional', title: "Kế hoạch và giả thuyết", sub: "điều sẽ xảy ra, và điều sẽ xảy ra nếu",
    body: `
      <p class="lede">Thì tương lai đặt một kế hoạch lên trục thời gian; điều kiện cách để một khả năng lơ lửng phía trên nó.</p>
      <p>Trong hình, hai kế hoạch đáp xuống dải (màu xanh) và một giả thuyết lơ lửng phía trên (màu đỏ):</p>
      ${rows(M.PLANS, q => `<tr><td lang="it">${q.it}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>Cả hai đều xây trên động từ nguyên mẫu (động từ -are đổi <i>a</i> thành <i>e</i>: ${it("parlare → parler-")}), mỗi thì một bộ đuôi:</p>
      ${rows([['', 'futuro', 'condizionale'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="it">${c}</td>`).join('')}</tr>`)}
      <p>Một vài động từ rút ngắn thân ở cả hai: ${M.STEMS.map(([a, b]) => it(`${a} → ${b}`)).join(', ')} (${it("avrò, avrei")}). Chính tả giữ nguyên âm: ${it("cercare → cercherò")}, ${it("mangiare → mangerò")}.</p>
      <p>Hai thói quen của tiếng Ý: lời nói hằng ngày thường dùng thì hiện tại cho tương lai gần (${it("Domani parto")}), và điều kiện cách làm một lời yêu cầu nhẹ đi (${it("Vorrei un caffè")}, ${it("Potrebbe ripetere?")}). Với một giả thuyết, ${it('se')} + congiuntivo imperfetto, rồi điều kiện cách: ${it(M.PLANS[2].it)}</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "Kế hoạch trên trục, một ước muốn phía trên",
  },
  {
    kicker: '5.7 · prepositions', title: "Giới từ chỉ nơi chốn", sub: "a, in, da, per, và mạo từ nối chúng",
    body: `
      <p class="lede">Các từ nhỏ chỉ nơi chốn của tiếng Ý tùy vào điều theo sau chúng, không chỉ vào nghĩa: ${it("a Roma")} nhưng ${it("in Italia")}.</p>
      <p>Trong hình, một du khách rời ${it("da Milano")}, đi qua ${it("per Firenze")} (màu xanh, con đường) và đến ${it("a Napoli")} (màu đỏ, điểm đến):</p>
      ${rows(M.PREP, ([w, use, a, b]) => `<tr><td lang="it">${w}</td><td>${use}</td><td lang="it">${a}</td><td>${b}</td></tr>`)}
      <p>Trước một mạo từ xác định, năm giới từ hợp với nó thành một từ (${it("le preposizioni articolate")}):</p>
      ${rows([['', ...M.ART], ...M.ARTIC], r => `<tr>${r.map(c => `<td lang="it">${c}</td>`).join('')}</tr>`)}
      <p>Vì vậy ${it("vado al cinema")}, ${it("torno dall’ufficio")}, ${it("il libro della professoressa")}, ${it("nel 2027")}. Một vùng hoặc quốc gia có tính từ hoặc từ bổ nghĩa cũng dùng mạo từ: ${it("in Italia")} nhưng ${it("nell’Italia del Sud")}.</p>
      <p>Các cụm cố định đáng học nguyên cả cụm: ${it("a casa")}, ${it("in centro")}, ${it("da solo")}, ${it("per esempio")}, ${it("di solito")}.</p>`,
    cam: { target: [ST.porpara, 1, 0.6], az: -8, el: 30, dist: 54 }, lit: 'goal', look: {}, scene: 'porpara',
    fig: "Từ, qua, đến",
  },
  {
    kicker: '5.8 · register', title: "Thanh ghi", sub: "bạn đứng gần người mình nói chuyện đến đâu",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="it">${s.it}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${it('tu')} or ${it("Lei")}. It is also vocabulary (${it("Mi potrebbe dire…?")} against ${it("Mi dici…?")}), greetings (${it("Buongiorno")} and ${it('ArrivederLa')} against ${it("Ciao")}), titles (${it("professore, dottoressa, avvocato")}) and how much slang you use.</p>
      <p>In Italian schools students use ${it("Lei")} with their teachers, and teachers usually use ${it('tu')} with students; at university both sides use ${it("Lei")}. When you are unsure with an adult you don’t know, ${it("Lei")} is the safe choice.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${it('tu')} and ${it("Lei")} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "Gần với bạn bè, xa với người phỏng vấn",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "Sửa một lỗi nói thành tiếng", sub: "theo dõi, sửa, và những từ đệm tự nhiên",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${it("ho andato")} (red), hears it, says ${it('scusa')} and repairs it with the right helper (blue): ${it('andare')} is a verb of motion, so it takes ${it('essere')}.</p>
      <p>${it(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "Nghe: một lỗi nói và cách sửa")}
      <p>The repair is worth making when it is an error a listener notices, like the wrong helper or a wrong person. A tiny slip that changes nothing, let it go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, an Italian filler sounds natural where <i>umm</i> does not:</p>
      <p>${M.FILLERS.map(it).join(' · ')}</p>
      <p>The rubric’s lowest fluency level names frequent repetition and filler words like <i>umm</i>; one ${it('allora')} before a thought is not that.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "Một lỗi nói, được nhận ra và sửa lại",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "Trích dẫn nguồn khi bạn nói", sub: "nêu tên nơi mỗi ý tưởng đến từ",
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`)}
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${it("Come hai trovato le informazioni?")} or ${it("Quale fonte ti è stata più utile?")} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for: details drawn from what you found.</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${it("un’intervista a un musicista della comunità, quindi un’opinione di prima mano")}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "Mỗi nguồn được nối với người nói",
  },
  {
    kicker: '5.11 · cultural comparison', title: "Thực hiện một sự so sánh văn hóa", sub: "hai cộng đồng, từng hàng một",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "Ý", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two lunches, not a lunch and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${it("mentre, invece, a differenza di, come, sia… sia…")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${it("In Italia molti ragazzi pranzano a casa con la famiglia, mentre nella mia scuola il pranzo è una pausa veloce tra una lezione e l’altra; questo mostra che…")}</li>
      </ul>
      <p>School days differ across Italy too: some schools run full days with a ${it('mensa')} (a school canteen), especially in primary school. Compare, don’t rank: ${it("la loro abitudine è migliore")} is an opinion; ${it("la loro abitudine riflette un altro modo di dare valore al tempo")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "Hai cột, nối từng hàng một",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "Phần hỏi đáp về dự án, chi tiết", sub: "bốn câu hỏi, mỗi câu 40 giây, 9 điểm",
    body: `
      <p class="lede">Sau bài thuyết trình của bạn, một người đối thoại được ghi âm hỏi ${M.QA.qs.length} câu hỏi bạn chưa thấy. Bạn nghe mỗi câu ${M.QA.plays} lần, rồi trả lời trong ${M.QA.seconds} giây. Nó chiếm 15% bài thi và ${M.QA.points} điểm.</p>
      ${say(M.QA.intro, "Nghe: phần giới thiệu", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `Câu hỏi ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>Bốn hàng của hướng dẫn chấm điểm:</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>Một khuôn cho mọi câu trả lời, khoảng bốn câu trong ${M.QA.seconds} giây: ${M.QA.shape.join(' → ')}. Trả lời câu hỏi ngay trong câu đầu; đưa một lý do; một ví dụ từ nghiên cứu của bạn (dẫn nguồn); rồi nối lại, tốt nhất là với một góc nhìn hoặc với cộng đồng của chính bạn.</p>
      <p>Câu hỏi 3 ở trên yêu cầu thẳng phép so sánh; thang chấm cần nó trong ít nhất một câu trả lời, nên nếu không câu hỏi nào yêu cầu, hãy tự đưa nó vào. Câu hỏi 4 (${it("sarà ancora…?")}) mời thì tương lai; một câu “nếu như” mời điều kiện cách; ${it("Penso che…")} mời congiuntivo.</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "Một câu hỏi, rồi 40 giây",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  italy: { text: "Một ngày điển hình ở Ý: bữa sáng, bữa trưa khoảng một giờ, bữa ăn nhẹ buổi chiều, bữa tối khoảng tám rưỡi. Giờ giấc khác nhau theo gia đình và vùng miền.", facts: () => M.MEALS.it.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "Một ngày điển hình ở một thị trấn Mỹ, để so sánh.", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Một câu chuyện viết riêng cho Atlas. Nó không bao giờ nói Giulia đang di cư, hay ai đó buồn: nó cho thấy cả hai.", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "suy luận và các manh mối của nó" : p.clue > 0.5 && p.back < 0.5 ? "dòng ngụ ý nó" : "chưa có gì"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "Kết luận mà biểu đồ hỗ trợ: tỷ lệ giảm theo tuổi. Bản tin cho nguyên nhân.", facts: () => [['from', `${M.SPORT.rows[0][1]}%`], ['to', `${M.SPORT.rows.at(-1)[1]}%`]] },
  radio: { text: "Bản tin âm thanh: một phóng viên và một sinh viên từ Bologna (viết riêng cho Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "Một hướng dẫn cuộc đua gồm năm bước, mỗi bước là một mệnh lệnh. Bước màu đỏ để bạn tự suy ra lý do.", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["bước ra", `${n} of ${M.STEPS.length}`], ['inferred', "hãy đi giày mới cho quen trước"]]; } },
  levers: { text: "Các từ kích hoạt. Khi gạt cho sự chắc chắn, mệnh đề giữ thức chỉ định; với một ý kiến hoặc một nghi ngờ, nó dùng congiuntivo.", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'congiuntivo' : 'indicative']]; } },
  clause: { text: "Mệnh đề: mỗi lần là cùng các từ, chỉ có động từ đổi thức.", facts: () => [['indicative', M.CLAUSE.ind], ['congiuntivo', M.CLAUSE.sub]] },
  two: { text: "Hai chủ ngữ: một người cảm thấy, một người khác hành động. Che + congiuntivo.", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "Một chủ ngữ: cùng một người cảm thấy và hành động. Di + động từ nguyên mẫu.", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "Thời gian, từ ngay trước hiện tại đến sau này.", facts: () => [['futuro', "kế hoạch: sẽ"], ['condizionale', "giả thuyết: sẽ (nếu)"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "Một kế hoạch, ở thì tương lai" : "Một giả thuyết, ở thức điều kiện, phía trên đường vì nó có thể không xảy ra"}.`, facts: () => [[q.it, q.en]] }])),
  road: { text: "Con đường đến đó: da (từ) nơi chuyến đi bắt đầu, per (qua) thành phố nó đi ngang.", facts: () => M.PREP.filter(r => r[0] === 'da' || r[0] === 'per').map(r => [r[1], r[2]]) },
  goal: { text: "Điểm đến: a trước một thành phố, in trước một quốc gia hoặc vùng.", facts: () => M.PREP.filter(r => r[0] === 'a' || r[0] === 'in').map(r => [r[1], r[2]]) },
  pair: { text: "Bạn và người bạn xưng hô. Khoảng cách là văn phong: gần với tu, xa hơn với Lei.", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "Một câu nói: lỗi nói vẫn còn (vì đã được nói ra), và phần sửa theo sau nó.", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "Các nguồn của bạn: một bài báo, một cuộc phỏng vấn, một biểu đồ.", facts: () => [['sources', '3']] },
  speaker: { text: "Bạn, đang trình bày: mỗi ý tưởng đến cùng với tên nguồn của nó.", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "Một lời trích dẫn nói thành tiếng.", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `Một sự so sánh văn hóa: ${M.COMPARE.left} so với ${M.COMPARE.right}, nối từng hàng một.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "Người đối thoại (được ghi âm) và bạn.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "Bốn câu hỏi, mỗi câu nghe hai lần, không bao giờ được xem trước.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "Bốn mươi giây cho mỗi câu trả lời: khoảng bốn câu.", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
