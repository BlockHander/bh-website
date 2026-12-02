// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Nghe") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Cuộc sống đương đại", sub: "đời sống hằng ngày, và so sánh nó giữa các cộng đồng",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${fr(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${fr(M.MEALS.fr.fr)} (red) and ${fr(M.MEALS.us.fr)} (blue). In France lunch, ${fr("le déjeuner")}, is usually around ${M.clock(M.MEALS.fr.meals[1][1])} and is often a sit-down meal; children have ${fr("le goûter")}, an afternoon snack, around ${M.clock(M.MEALS.fr.meals[2][1])} after school; and ${fr("le dîner")} comes late by US standards, around ${M.clock(M.MEALS.fr.meals[3][1])}. In many US towns dinner is over by ${M.clock(M.MEALS.us.meals[2][1] + 1)}. These are typical times, not rules; they vary by family, region and country (in Quebec and in Belgium, ${fr("le dîner")} is the midday meal and ${fr("le souper")} the evening one).</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a protected lunch hour says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'paris', look: {}, scene: 'day',
    fig: "Một ngày, hai cộng đồng",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "Đọc giữa các dòng", sub: "một văn bản văn học: điều nó cho thấy nhưng không bao giờ nói",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas and set in Dakar, Senegal:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "Nghe câu chuyện", 'lecture')}
      <p>The story never says that Awa is leaving for good, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>câu ${r.line + 1}: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>The verbs ${fr("posa, parla, serra")} are the <b>passé simple</b>, the literary past tense. You will not need to produce it, but literary texts on the exam use it, so recognize it as an ordinary past: ${fr("il parla")} means ${fr("il a parlé")}.</p>
      <p>Inference questions look like ${fr("Que peut-on déduire de… ?")}, ${fr("Que suggère la phrase… ?")} or ${fr("Pourquoi personne ne parle-t-il dans la voiture ?")} The right answer is never stated, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${fr("Un aller simple")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "Điều truyện ngụ ý",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "Rút ra kết luận từ hai nguồn", sub: "một biểu đồ, một bản tin, và điều suy ra từ cả hai",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${fr(M.SPORT.place)}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="fr">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : ' %'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas; Quebec voices):</p>
      ${say(M.REPORT, "Nghe bản tin", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]} % to ${M.SPORT.rows.at(-1)[1]} %. The report gives a cause: college and a weekend job (${fr("je n’avais plus le temps")}). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose evening leagues.</p>
      <p>Listen for Quebec words: ${fr("le cégep")} is the college most Quebec students attend after secondary school, ${fr("une job")} is a job (feminine in Quebec, ${fr("un job")} in France), ${fr("la fin de semaine")} is the weekend (${fr("le week-end")} in France), and ${fr("le soccer")} is football. Note also that French writes a space before %.</p>
      <p>A logical conclusion stays inside the evidence. ${fr("Les jeunes Québécois détestent le sport")} goes far beyond it; ${fr("les horaires d’études et de travail expliquent en partie l’abandon du sport")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "Xu hướng xuyên qua các thanh",
  },
  {
    kicker: '5.3 · instructional guidance', title: "Hướng dẫn", sub: "một bộ chỉ dẫn, được nghe: làm gì, và vì sao",
    body: `
      <p class="lede">Hướng dẫn là một dạng bài nghe: một bản ghi âm cho bạn biết cách làm một việc. Các câu hỏi hỏi phải làm gì, theo thứ tự nào, và lý do đằng sau một bước.</p>
      <p>Tin nhắn của một người tổ chức cuộc đua cho một cuộc chạy vui ở Dakar (viết riêng cho Atlas; giọng người Senegal):</p>
      ${say(M.STEPS.map(st => ['A', st.fr]), "Nghe bản hướng dẫn", 'announcement', M.GUIDE_LANG)}
      ${rows(M.STEPS, st => `<tr><td lang="fr">${st.fr}</td><td>${st.en}</td></tr>`)}
      <p>Các bước là <b>câu mệnh lệnh</b> ở dạng ${fr('vous')}, đơn giản là thì hiện tại bỏ chủ ngữ: ${fr("vous buvez → buvez")}, ${fr("vous récupérez → récupérez")}. Động từ phản thân giữ đại từ của nó sau động từ, nối bằng dấu gạch nối (${fr("inscrivez-vous, arrêtez-vous")}); ở thể phủ định nó lùi lại phía trước (${fr("ne vous arrêtez pas")}). Hãy nghe các từ sắp xếp thứ tự các bước: ${fr("d’abord, avant de, ensuite, enfin, si…")}.</p>
      <p>Bước màu đỏ cần một sự suy luận. ${fr(M.STEPS[M.STEP_INFER].fr)} không đưa lý do; bạn tự bổ sung: giày mới có thể gây phồng rộp, nên hãy chạy bằng giày đã đi quen. Một câu hỏi như ${fr("Pourquoi conseille-t-on de ne pas courir avec des chaussures neuves ?")} mong đợi đúng bước đó, từ chỉ dẫn đến mục đích của nó.</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Năm bước, một bước phải đọc ngầm",
  },
  {
    kicker: '5.4 · the subjunctive after doubt', title: "Nghi ngờ và chắc chắn", sub: "từ khởi phát quyết định thức",
    body: `
      <p class="lede">Cùng một mệnh đề đổi thức theo động từ đứng trước nó. Sự chắc chắn giữ thức chỉ định; nghi ngờ và phủ nhận dùng thức giả định.</p>
      <p>Mỗi cần gạt trong hình là một từ khởi phát; khi gạt, động từ của mệnh đề đổi thức:</p>
      ${rows(M.DOUBT, d => `<tr><td lang="fr">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} lịch trình này hợp lý</td><td>${d.mood === 'subj' ? 'subjunctive' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Thức giả định</b>: ${M.MORE_DOUBT.subj.map(fr).join(', ')}.</li>
        <li><b>Thức chỉ định</b>: ${M.MORE_DOUBT.ind.map(fr).join(', ')}.</li>
      </ul>
      <p>Cái bẫy là thể phủ định: ${fr("je crois qu’il est")} nhưng ${fr("je ne crois pas qu’il soit")}. Hãy hỏi người nói có trình bày mệnh đề là đúng hay không. Nếu có, thức chỉ định; nếu nó bị nghi ngờ, bị phủ nhận hoặc chỉ là có thể, thức giả định.</p>
      <p>Hai cặp làm vướng cả học sinh giỏi: ${fr("il est possible que")} đi với thức giả định nhưng ${fr("il est probable que")} đi với thức chỉ định; và ${fr("espérer que")}, dù nghe như một lời ước, lại đi với thức chỉ định (${fr("j’espère qu’il viendra")}).</p>
      <p>Các bài nêu ý kiến cần điều này liên tục: ${fr("Je ne pense pas que le portable soit le problème ; je pense que le problème, c’est…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0.6], az: 0, el: 40, dist: 44 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "Một cần gạt đổi thức của mệnh đề",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "Cảm xúc về người khác", sub: "que + thức giả định, hoặc de + động từ nguyên mẫu",
    body: `
      <p class="lede">Khi bạn phản ứng với việc người khác làm, mệnh đề dùng thức giả định. Khi bạn phản ứng với việc chính mình làm, hãy dùng ${fr('de')} + động từ nguyên mẫu.</p>
      <ul>
        <li>${fr(M.EMOTION.two.words.join(' ') + '.')} (${M.EMOTION.two.en}) Hai chủ ngữ, ${fr('je')} cảm nhận và ${fr('tu')} đến: ${fr('que')} + thức giả định (màu đỏ).</li>
        <li>${fr(M.EMOTION.one.words.join(' ') + '.')} (${M.EMOTION.one.en}) Một chủ ngữ: ${fr('de')} + động từ nguyên mẫu (màu xanh).</li>
      </ul>
      <p>Các từ khởi phát cho cảm xúc và đánh giá:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="fr">${a}…</td><td>${b}…</td></tr>`)}
      <p>Thức giả định hiện tại được tạo từ dạng ${fr('ils')} của thì hiện tại: bỏ ${fr('-ent')} và thêm ${M.SUBJ_END.map(fr).join(', ')}. ${fr("Ils finissent → que je finisse")}; ${fr("ils viennent → que tu viennes")} (nhưng ${fr("que nous venions")}, từ dạng ${fr('nous')}). Một vài động từ bất quy tắc: ${M.SUBJ_IRR.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join(', ')}.</p>
      <p>Sau ${fr("avoir peur que")}, tiếng Pháp trau chuốt thường thêm một ${fr('ne')} không mang nghĩa phủ định, gọi là <i>ne explétif</i>: ${fr("J’ai peur qu’il ne pleuve")} nghĩa là “tôi e trời sẽ mưa”. Bạn sẽ đọc thấy nó; bạn không phải dùng nó.</p>
      <p>Trong phần hỏi đáp về dự án, phản ứng bằng ${fr("J’ai été surpris que…")} hoặc ${fr("C’est dommage que…")} cho thấy sự đa dạng cấu trúc mà hàng kiểm soát ngôn ngữ đánh giá cao.</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "Hai chủ ngữ hay một",
  },
  {
    kicker: '5.6 · future and conditional', title: "Kế hoạch và giả thuyết", sub: "điều sẽ xảy ra, và điều sẽ xảy ra nếu",
    body: `
      <p class="lede">Thì tương lai đặt một kế hoạch lên trục thời gian; thức điều kiện thả một khả năng lơ lửng phía trên nó.</p>
      <p>Trong hình, hai kế hoạch đáp xuống dải (màu xanh) và một giả thuyết lơ lửng phía trên (màu đỏ):</p>
      ${rows(M.PLANS, q => `<tr><td lang="fr">${q.fr}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>Cả hai đều dựa trên động từ nguyên mẫu (động từ <i>-re</i> bỏ chữ <i>e</i>: ${fr("prendre → je prendrai")}). Thì tương lai dùng các đuôi của ${fr('avoir')}; thức điều kiện dùng các đuôi của thì quá khứ chưa hoàn thành:</p>
      ${rows([['', 'future', 'conditional'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="fr">${c}</td>`).join('')}</tr>`)}
      <p>Các gốc bất quy tắc dùng chung cho cả hai: ${M.STEMS.map(([a, b]) => fr(`${a} → ${b}`)).join(', ')} (${fr("j’aurai, j’aurais")}).</p>
      <p>Hai quy tắc tiếng Anh không có. Sau ${fr('si')}, không bao giờ dùng thì tương lai hoặc điều kiện: ${fr(M.PLANS[2].fr)} (${fr('si')} + thì quá khứ chưa hoàn thành, rồi thức điều kiện). Sau ${fr('quand')} với tương lai, tiếng Pháp dùng thì tương lai ở chỗ tiếng Anh dùng thì hiện tại: ${fr("Quand j’arriverai, je t’appellerai")} (Khi tôi đến, tôi sẽ gọi cho bạn).</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "Kế hoạch trên trục, một ước muốn phía trên",
  },
  {
    kicker: '5.7 · depuis, pendant, il y a', title: "Bao lâu, và cách đây bao lâu", sub: "ba cách đo thời gian",
    body: `
      <p class="lede">Tiếng Anh nói <i>for</i> trong hai tình huống khác nhau; tiếng Pháp tách chúng ra, và thêm một từ thứ ba cho <i>ago</i> (cách đây).</p>
      <p>Hình đặt một cuộc đời lên một dải năm, hiện tại ở bên phải:</p>
      ${rows(M.TIMES, t => `<tr><td lang="fr">${t.fr}</td><td>${t.en}</td><td>${t.tense}</td></tr>`)}
      <ul>
        <li>${fr("Pendant")} (màu xanh) đo một quãng đã kết thúc, với passé composé: những năm ở Dakar đã hết.</li>
        <li>${fr("Il y a")} (cột mốc màu xanh) đặt một thời điểm trong quá khứ: <i>cách đây</i>.</li>
        <li>${fr("Depuis")} (màu đỏ) đo một quãng vẫn đang tiếp diễn, và vì vậy dùng <b>thì hiện tại</b>: ${fr("J’habite à Lyon depuis trois ans")}, nơi tiếng Anh nói “I have lived”. Nói ${fr("j’ai habité… depuis")} là lỗi kinh điển.</li>
      </ul>
      <p>Cùng ý đó có hai dạng khác bạn sẽ nghe: ${fr("Ça fait trois ans que j’habite à Lyon")} và ${fr("Il y a trois ans que j’habite à Lyon")} (đều với thì hiện tại). ${fr("Depuis")} cũng trả lời ${fr("depuis quand ?")} với một điểm bắt đầu: ${fr("depuis 2023, depuis septembre")}.</p>
      ${one(M.TIMES.map(t => t.fr).join(' '), "Nghe: ba cách đo thời gian")}`,
    cam: { target: [ST.depuis - 1, 1.2, 0.4], az: -6, el: 30, dist: 40 }, lit: 'depuis', look: {}, scene: 'depuis',
    fig: "Đã xong, cách đây, vẫn đang tiếp diễn",
  },
  {
    kicker: '5.8 · register', title: "Thanh ghi", sub: "bạn đứng gần người mình nói chuyện đến đâu",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="fr">${s.fr}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${fr('tu')} or ${fr('vous')}. It is also how much of the sentence you keep. Casual speech drops and shortens; careful speech keeps every word:</p>
      ${rows([['casual', 'careful'], ...M.CASUAL], ([a, b]) => `<tr><td lang="fr">${a}</td><td lang="fr">${b}</td></tr>`)}
      <p>Where ${fr('tu')} begins depends on the community. In Quebec, ${fr("le tutoiement")} is common well beyond family and friends, including in many workplaces; in France, students say ${fr('vous')} to their teachers, and adults meeting at work start with ${fr('vous')} until one of them suggests ${fr("on se tutoie ?")}; in much of West Africa, ${fr('vous')} with an older person is a mark of respect. When you are unsure, ${fr('vous')} is the safe choice with an adult you don’t know.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${fr('tu')} and ${fr('vous')} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "Gần với bạn bè, xa với người phỏng vấn",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "Sửa một lỗi nói thành tiếng", sub: "theo dõi, sửa, và những từ đệm tự nhiên",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${fr("j’ai allé")} (red), hears the wrong auxiliary, says ${fr('pardon')} and repairs it (blue):</p>
      <p>${fr(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "Nghe: một lỗi nói và cách sửa")}
      <p>Repair what a listener will notice: the wrong auxiliary (${fr('aller')} takes ${fr('être')}), a wrong tense, a word that changes the meaning. A tiny slip that is barely heard, let go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, a French connector buys it naturally:</p>
      <p>${M.FILLERS.map(fr).join(' · ')}</p>
      <p>${fr("Euh")} is the French <i>umm</i>; the fluency row’s lowest level names “frequent repetition, filler words (e.g., umm, uh)”. One ${fr('bon…')} before a thought is not that; a ${fr('euh')} in every sentence is.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "Một lỗi nói, được nhận ra và sửa lại",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "Trích dẫn nguồn khi bạn nói", sub: "nêu tên nơi mỗi ý tưởng đến từ",
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`)}
      <p>(In Quebec an interview is ${fr("une entrevue")}; in France ${fr("une interview")} or ${fr("un entretien")}.)</p>
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${fr("Comment avez-vous trouvé les informations ?")} or ${fr("Quelle source vous a le plus aidé ?")} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for (details “drawn from” your research).</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${fr("une interview avec un musicien de la communauté, donc un témoignage de première main")}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "Mỗi nguồn được nối với người nói",
  },
  {
    kicker: '5.11 · cultural comparison', title: "Thực hiện một sự so sánh văn hóa", sub: "hai cộng đồng, từng hàng một",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "Pháp", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>French school canteens follow national nutrition rules (an order of 30 September 2011 sets the four or five courses and how often each kind of dish may be served), which is itself a product that shows the perspective.</p>
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two school lunches, not a lunch and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${fr("alors que, tandis que, par contre, contrairement à, comme, de même que")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${fr("En France, le déjeuner à la cantine fait partie de l’éducation, alors que dans mon lycée, c’est une pause rapide entre deux cours ; cela montre que…")}</li>
      </ul>
      <p>Compare, don’t rank. ${fr("Leur coutume est meilleure")} is an opinion; ${fr("leur coutume reflète une autre façon de valoriser le temps")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "Hai cột, nối từng hàng một",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "Phần hỏi đáp về dự án, chi tiết", sub: "bốn câu hỏi, mỗi câu 40 giây, 9 điểm",
    body: `
      <p class="lede">Sau bài trình bày của bạn, một người đối thoại được ghi âm hỏi ${M.QA.qs.length} câu hỏi bạn chưa thấy. Bạn nghe mỗi câu ${M.QA.plays} lần, rồi trả lời trong ${M.QA.seconds} giây. Phần này chiếm 15% bài thi và ${M.QA.points} điểm.</p>
      ${say(M.QA.intro, "Nghe: phần giới thiệu", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `Câu hỏi ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>Bốn hàng của hướng dẫn chấm điểm:</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>Một khuôn cho mọi câu trả lời, khoảng bốn câu trong ${M.QA.seconds} giây: ${M.QA.shape.join(' → ')}. Trả lời câu hỏi ngay trong câu đầu; đưa ra một lý do; một ví dụ từ nghiên cứu của bạn (hãy trích dẫn nó); rồi nối lại, tốt nhất là với một quan điểm hoặc với cộng đồng của chính bạn.</p>
      <p>Câu hỏi 3 ở trên yêu cầu hẳn một sự so sánh; thang chấm cần nó trong ít nhất một câu trả lời, nên nếu không câu hỏi nào yêu cầu, hãy tự đưa nó vào. Câu hỏi 4 (${fr("sera-t-elle toujours… ?")}) mời dùng thì tương lai; một câu “nếu như” mời dùng ${fr('si')} + thì quá khứ chưa hoàn thành và thức điều kiện.</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "Một câu hỏi, rồi 40 giây",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  paris: { text: "Một ngày điển hình ở Paris: bữa sáng, bữa trưa khoảng mười hai giờ rưỡi, bữa xế chiều cho trẻ em, bữa tối khoảng tám giờ. Giờ giấc khác nhau theo gia đình.", facts: () => M.MEALS.fr.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "Một ngày điển hình ở một thị trấn Mỹ, để so sánh.", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Một câu chuyện viết riêng cho Atlas, lấy bối cảnh ở Dakar. Nó không bao giờ nói Awa đi luôn, hay có ai buồn: nó cho thấy cả hai.", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "suy luận và các manh mối của nó" : p.clue > 0.5 && p.back < 0.5 ? "dòng ngụ ý nó" : "chưa có gì"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b} %`]) },
  trend: { text: "Kết luận mà biểu đồ hỗ trợ: tỷ lệ giảm theo tuổi. Bản tin cho nguyên nhân.", facts: () => [['from', `${M.SPORT.rows[0][1]} %`], ['to', `${M.SPORT.rows.at(-1)[1]} %`]] },
  radio: { text: "Bản tin âm thanh: một phóng viên và một học sinh từ thành phố Québec (viết riêng cho Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "Một hướng dẫn cuộc đua gồm năm bước, mỗi bước là một mệnh lệnh. Bước màu đỏ để bạn tự suy ra lý do.", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["bước ra", `${n} of ${M.STEPS.length}`], ['inferred', "hãy đi giày mới cho quen trước"]]; } },
  levers: { text: "Các từ khởi phát. Gạt về chắc chắn, mệnh đề giữ thức chỉ định; gạt về nghi ngờ hoặc phủ nhận, nó dùng thức giả định.", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "Mệnh đề: mỗi lần là cùng các từ, chỉ có động từ đổi thức.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.sub]] },
  two: { text: "Hai chủ ngữ: một người cảm nhận, một người khác hành động. Que + thức giả định.", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "Một chủ ngữ: cùng một người cảm nhận và hành động. De + động từ nguyên mẫu.", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "Thời gian, từ ngay trước hiện tại đến sau này.", facts: () => [['future', "kế hoạch: sẽ"], ['conditional', "giả thuyết: sẽ (nếu)"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "Một kế hoạch, ở thì tương lai" : "Một giả thuyết, ở thức điều kiện, phía trên đường vì nó có thể không xảy ra"}.`, facts: () => [[q.fr, q.en]] }])),
  life: { text: "Một cuộc đời trên một dải năm, hiện tại ở bên phải.", facts: () => [['from', `${-M.SPAN.from} năm trước`], ['to', 'now']] },
  pendant: { text: "Pendant: một quãng đã kết thúc, với passé composé.", facts: () => [[M.TIMES[0].fr, M.TIMES[0].en]] },
  ilya: { text: "Il y a: một thời điểm trong quá khứ, cách đây.", facts: () => [[M.TIMES[1].fr, M.TIMES[1].en]] },
  depuis: { text: "Depuis: một quãng vẫn đang chạy tới hiện tại, nên động từ ở thì hiện tại.", facts: () => [[M.TIMES[2].fr, M.TIMES[2].en]] },
  pair: { text: "Bạn và người bạn nói chuyện cùng. Khoảng cách là văn phong: gần với tu, xa hơn với vous.", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "Một câu nói: lỗi nói vẫn còn (vì đã được nói ra), và phần sửa theo sau nó.", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "Các nguồn của bạn: một bài báo, một cuộc phỏng vấn, một biểu đồ.", facts: () => [['sources', '3']] },
  speaker: { text: "Bạn, đang trình bày: mỗi ý tưởng đến cùng với tên nguồn của nó.", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "Một lời trích dẫn nói thành tiếng.", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `Một sự so sánh văn hóa: ${M.COMPARE.left} so với ${M.COMPARE.right}, nối từng hàng một.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "Người đối thoại (được ghi âm) và bạn.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "Bốn câu hỏi, mỗi câu nghe hai lần, không bao giờ được xem trước.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "Bốn mươi giây cho mỗi câu trả lời: khoảng bốn câu.", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
