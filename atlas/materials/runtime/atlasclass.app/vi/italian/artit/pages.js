// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Collodi's opening of Pinocchio, quoted verbatim (source in model.js), all set inside lang="it" so
// translation leaves it alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Nghe") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (lines, who) => `<blockquote lang="it">${lines.join('<br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed();

export const PAGES = [
  {
    kicker: "Chương 3", title: "Nghệ thuật và sáng tạo", sub: "một cộng đồng làm ra gì, và nói lên điều gì",
    body: `
      <p class="lede">Đơn vị 3 hỏi nghệ thuật định hình đời sống hằng ngày ra sao, phản ánh và thử thách các góc nhìn của một nền văn hóa như thế nào, cộng đồng đánh giá nó ra sao và nó ghi lại lịch sử thế nào.</p>
      <p>Hình vẽ ghim sáu địa điểm di sản nghệ thuật ở Ý và vùng Thụy Sĩ nói tiếng Ý:</p>
      <ul>${M.SITES.map(s => `<li>${it(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>Các bối cảnh của đơn vị là kiến trúc, di sản nghệ thuật, cái đẹp và thẩm mỹ, thời trang và thiết kế, văn học, và nghệ thuật thị giác và biểu diễn. Các câu hỏi cốt lõi, bằng tiếng Ý của CED: ${it("In che modo l’arte e la creatività influiscono sulla vita quotidiana?")} và ${it("In che modo l’arte sfida e rispecchia le prospettive di una cultura?")}</p>
      <p>Đơn vị này quan trọng gấp đôi. Các kỹ năng đọc của nó (số liệu, xu hướng, cách một văn bản được xây dựng) xuất hiện xuyên suốt phần trắc nghiệm. Còn các kỹ năng nói (văn phong, nghiên cứu, nhịp độ) chính là những kỹ năng được chấm điểm trong Bài thuyết trình dự án: chương kết thúc bằng việc xây dựng một bài.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 64, dist: 62 }, lit: 'colosseo', look: {}, scene: 'map',
    fig: "Sáu địa điểm di sản nghệ thuật",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "Một nhạc cụ như một sản phẩm", sub: "cây vi-ô-lông, xưởng chế tác và vì sao chúng quan trọng",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has; a musical instrument is art you can hold.</p>
      <p>The figure builds one example from Cremona, in Lombardy:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${it(p.it)}): ${p.eg}.</li>`).join('')}</ul>
      <p>Cremona’s workshops gave the world the violins of the Amati family and of Antonio Stradivari, and the city still has dozens of makers (${it('liutai')}) working by hand. In ${M.VIOLIN.year} UNESCO added ${it("il saper fare liutario di Cremona")}, the traditional violin craftsmanship of Cremona, to its list of the intangible cultural heritage of humanity. That listing is evidence of a perspective: the knowledge in the makers’ hands is treated as something to protect, not only the instruments they make.</p>
      <p>This is the move the presentation rubric rewards. ‘The violin is made of wood’ describes a product. ‘Makers train apprentices in the workshop for years’ adds a practice. ‘The craft was listed as heritage, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("A Cremona i liutai costruiscono ancora i violini a mano, come nelle botteghe di Stradivari.", "Nghe: một câu về Cremona")}`,
    cam: { target: [ST.ppp, 1.4, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Một nhạc cụ đứng trên một quan điểm",
  },
  {
    kicker: '3.2 · data points', title: "Đọc dữ liệu", sub: "một biểu đồ và bản báo cáo nói về nó",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="it">${M.SURVEY.title}</th><th>%</th></tr>${M.SURVEY.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas):</p>
      ${say(M.REPORT, "Nghe bản tin", 'report')}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${it("Quale percentuale di giovani ascolta il rock?")} (${M.SURVEY.rows[2][1]}%).</li>
        <li><b>A comparison</b>: the report says pop and rap are ${it("quasi alla pari")}, and the chart shows why: ${M.SURVEY.rows[0][1]}% against ${M.SURVEY.rows[1][1]}%, a gap of ${M.SURVEY.rows[0][1] - M.SURVEY.rows[1][1]} points.</li>
        <li><b>What the numbers don’t say</b>: the chart puts opera (red) at ${M.SURVEY.rows[M.CHART_KEY][1]}%; only the voice tells you young people know it through their families. A question that asks about both sources wants both halves.</li>
      </ul>
      <p>Respondents could choose more than one genre, so the bars add to more than 100%: read each as a share of all those asked. (Opera is no small thing in Italy: in 2023 UNESCO listed the practice of opera singing in Italy as intangible heritage.)</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Cột mà bản tin nói đến",
  },
  {
    kicker: '3.3 · patterns and trends', title: "Quy luật và xu hướng", sub: "điều gì thay đổi, và khi nào nó đảo chiều",
    body: `
      <p class="lede">Xu hướng là hướng đi chung của nhiều điểm dữ liệu. Câu hỏi về xu hướng hỏi theo hướng nào, đổi chiều khi nào và bằng bao nhiêu.</p>
      <p>Hình vẽ cho thấy sáu năm lượng khách của một bảo tàng thành phố, tính bằng nghìn (giả định):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>Hãy đọc nó như một câu chuyện có bước ngoặt. Lượng khách giảm từ ${T.v[0]} nghìn xuống ${T.v[lo]} nghìn vào ${T.years[lo]} (màu đỏ), rồi tăng mỗi năm sau đó, vượt mức ${T.years[0]} vào ${T.years[up]}.</p>
      <p>Cách nói về xu hướng trong tiếng Ý đáng học thành một bộ:</p>
      <ul>
        <li>${it("aumentare, salire, crescere")} (tăng); ${it("diminuire, scendere, calare")} (giảm); ${it("rimanere stabile")} (giữ ổn định).</li>
        <li>${it("raggiungere il punto più alto / più basso")} (đạt đỉnh / chạm đáy); ${it('superare')} (vượt qua); ${it('riprendersi')} (hồi phục).</li>
        <li>${it("il doppio, la metà, un terzo")}; ${it("del 20%")} (20%); ${it("sette su dieci")} (bảy trên mười).</li>
      </ul>
      <p>Một lựa chọn điển hình: ${it("Il numero dei visitatori si è ripreso e ha superato il livello precedente.")} Ở đây là đúng. Các bẫy của nó: ${it("è diminuito costantemente")} (nó chỉ giảm một lần) và ${it("è rimasto stabile")} (nó chưa bao giờ như vậy).</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "Một đợt giảm, rồi phục hồi",
  },
  {
    kicker: '3.4 · how an article is organized', title: "Một bài báo được xây dựng thế nào", sub: "mở đầu, bối cảnh, triển khai, giọng nói, kết luận",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${it("Come è organizzato l’articolo?")} or ${it("Qual è la funzione della terza frase?")}</p>
      <p>An article written for Atlas (the mural and Marta are hypothetical; Orgosolo is real):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="it">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps sideways to Orgosolo, a town in the mountains of Sardinia whose house walls have carried murals since the late 1960s, telling the town’s history and its struggles. Its function is not to teach you about Sardinia; it gives the new mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${it("prima… poi… infine")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 32 }, lit: 'article', look: {}, scene: 'article',
    fig: "Mỗi câu và nhiệm vụ của nó",
  },
  {
    kicker: '3.5 · literary text', title: "Một văn bản văn học", sub: "Collodi, và hình dạng của một phần mở đầu",
    body: `
      <p class="lede">Literary Text là một dạng bài đọc: một bài thơ, một câu chuyện, một cảnh kịch. Các câu hỏi hỏi nó có nghĩa gì và được xây dựng ra sao.</p>
      ${verse(M.POEM.lines, M.POEM.who)}
      <p>(“Ngày xửa ngày xưa có… ‘Một vị vua!’ những độc giả nhỏ của tôi sẽ nói ngay. Không, các em ạ, các em nhầm rồi. Ngày xửa ngày xưa có một khúc gỗ. Nó không phải gỗ quý, chỉ là một khúc củi thường trong đống củi, loại người ta bỏ vào bếp lò và lò sưởi mùa đông để nhóm lửa và sưởi ấm các căn phòng.”)</p>
      ${say(M.POEM.lines.slice(0, 3).map(l => ['A', l.replace(/^— /, '')]), "Nghe phần mở đầu", 'lecture')}
      <p>Carlo Collodi (bút danh của Carlo Lorenzini, người Florence) xuất bản <i>Pinocchio</i> thành sách năm 1883. Những dòng đầu của nó được xây dựng như một <b>cú đảo ngược</b>, được vẽ trong hình thành các bước: công thức cổ tích ${it("C’era una volta")} dựng nên một kỳ vọng (màu xanh), những độc giả tưởng tượng hoàn thành nó bằng một vị vua, và người kể chuyện lật ngược nó (màu đỏ): không phải vua, mà là một khúc gỗ, lại còn là khúc gỗ tầm thường.</p>
      <p>Các câu hỏi về một đoạn như thế này:</p>
      <ul>
        <li>${it("Che cosa si aspettano i lettori all’inizio?")} Phần mở đầu của một truyện cổ tích, với một vị vua.</li>
        <li>${it("Qual è l’effetto della frase «No, ragazzi, avete sbagliato»?")} Nó làm người đọc bất ngờ và biến người kể chuyện thành một giọng vui đùa nói thẳng với trẻ em.</li>
        <li>Từ vựng văn học: ${it("il narratore")}, ${it("il racconto")}, ${it("il tono")}, ${it("la metafora")}, ${it("il verso")} (một dòng thơ), ${it("la strofa")} (khổ thơ).</li>
      </ul>`,
    cam: { target: [ST.poem + 1, 2.3, 0], az: -6, el: 8, dist: 30 }, lit: 'climb', look: {}, scene: 'poem',
    fig: "Một kỳ vọng, rồi một cú đảo ngược",
  },
  {
    kicker: '3.6 · promotional material', title: "Một tấm áp phích", sub: "tiêu đề, chi tiết, và lời kêu gọi hành động",
    body: `
      <p class="lede">Tài liệu quảng bá được tạo ra để khiến bạn làm một việc gì đó. Cấu trúc của nó hầu như luôn giống nhau: một tiêu đề thu hút, các chi tiết cung cấp thông tin, một lời kêu gọi hành động.</p>
      <p>Một tấm áp phích viết riêng cho Atlas (lễ hội là giả định):</p>
      ${passage(M.POSTER.lines)}
      <p>Tiêu đề (màu xanh) nêu tên sự kiện; các dòng 3 đến 5 là những thông tin người đọc cần (khi nào, ở đâu, giá bao nhiêu, dành gì cho trẻ em); dòng ${M.POSTER.call + 1} (màu đỏ) là lời kêu gọi hành động: ${it(M.POSTER.lines[M.POSTER.call])} Hãy để ý ${it('tu')} thân mật (${it("Suoni…? Iscriviti!")}): tấm áp phích nói với hàng xóm như với bạn bè.</p>
      <p>Các câu hỏi về áp phích xoay quanh đối tượng (${it("A chi si rivolge?")}: các nhạc công và các gia đình trong khu phố), mục đích, chi tiết và suy luận: ${it("fino a esaurimento posti")} (cho đến khi hết chỗ) gợi ý rằng đến sớm là khôn ngoan.</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "Tấm áp phích yêu cầu bạn làm gì",
  },
  {
    kicker: '3.7 · relative pronouns', title: "Nối các ý bằng che", sub: "đại từ quan hệ như sự liên kết",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${it(M.REL.a)} ${it(M.REL.b)} In the figure the repeated ${it("Artemisia Gentileschi")} (red) gives way to ${it('che')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${it(M.REL.joined.join(' '))}</p>
      <p>(The verbs are in the ${it("passato remoto")}, the tense of history and biography: ${it('nacque')}, was born; ${it('dipinse')}, painted.)</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="it">${r}</td><td>${e}</td><td lang="it">${x}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Che")} covers most cases, people and things alike, but never after a preposition: there Italian uses ${it('cui')} (${it("la città in cui vivo")}, ${it("l’amico a cui scrivo")}).</li>
        <li>${it("Quello che")} or ${it("ciò che")} refers to an idea, not a noun: ${it("Quello che mi ha sorpreso è il colore.")}</li>
        <li>In ${it("il cui")} the article agrees with what is owned, not with the owner: ${it("un artista le cui opere")}.</li>
      </ul>
      <p>The rubric’s organization row names relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 66 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "Hai câu thành một",
  },
  {
    kicker: '3.8 · transitions', title: "Từ chuyển ý", sub: "những từ cho người nghe biết bạn đang đi đâu",
    body: `
      <p class="lede">Từ chuyển ý là biển chỉ đường: mỗi từ cho người nghe biết ý tiếp theo liên hệ với ý trước ra sao. Bảng xếp chúng theo chức năng, mỗi hàng một nhóm.</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="it">${t.it.join(', ')}</td></tr>`).join('')}</table>
      <p>Hai điều cần lưu ý:</p>
      <ul>
        <li>${it("Anche se")} nối các mệnh đề trong một câu (${it("Anche se è caro, ne vale la pena.")}); ${it('tuttavia')} thường mở đầu một câu mới sau dấu chấm hoặc dấu chấm phẩy.</li>
        <li>${it("Poiché")} nêu lý do; ${it('perciò')} và ${it('quindi')} nêu kết quả theo sau.</li>
      </ul>
      <p>Với một bài thuyết trình, hãy thêm các từ chuyển ý tạo cấu trúc cho bài nói: ${it("Prima di tutto…")}, ${it("Un altro fattore importante è…")}, ${it('Infine…')}, ${it("Per concludere…")}. Khi nói, chúng làm việc của các đoạn văn trên giấy.</p>
      ${one("Prima di tutto, la musica riflette la storia della comunità. Inoltre, unisce diverse generazioni. Tuttavia, oggi deve competere con altri generi.", "Nghe: các từ chuyển ý trong một bài nói")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "Các từ chuyển ý, từng chức năng một",
  },
  {
    kicker: '3.9 · comparisons', title: "So sánh", sub: "più, meno và come",
    body: `
      <p class="lede">So sánh là ngữ pháp của việc mô tả nghệ thuật: tòa nhà này, phong cách kia, xưa và nay.</p>
      <p>Trong hình, nhà thờ lớn (màu xanh) đổi chiều cao bên cạnh bảo tàng, và đường đỏ đánh dấu chiều cao của bảo tàng:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="it">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>So sánh hơn kém: ${it("più / meno + tính từ + di")} trước một danh từ hoặc đại từ, đi kèm mạo từ của nó (${it("del duomo, della chiesa")}); ${it('che')} khi bạn so sánh hai tính từ, động từ hoặc cụm từ (${it("più bello che utile")}, ${it("più a Roma che a Milano")}).</li>
        <li>So sánh bằng: ${it('come')} hoặc ${it("tanto … quanto")}: ${it("alto come il duomo")}, ${it("tanto alto quanto il duomo")}.</li>
        <li>So sánh nhất: ${it("il / la / i / le + più + tính từ + di")}: ${it("l’opera più famosa del museo")}.</li>
        <li>Bốn dạng bất quy tắc bên cạnh các dạng thường: ${M.IRREG.map(([a, b, c]) => `${it(a)} → ${it(b)}, ${it(c)}`).join('; ')}. Với trạng từ, ${it("bene → meglio")}, ${it("male → peggio")}.</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "Cao hơn, cao bằng, ít cao hơn",
  },
  {
    kicker: '3.10 · register', title: "Thanh ghi", sub: "một người bạn, hay một hội đồng giám khảo",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="it">${r.it}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.it, `Nghe: ${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the vocabulary all move together. To one listener you would choose between ${it('tu')} and ${it("Lei")}; to a group, ${it('voi')} serves friends and a formal audience alike, and the formality is carried by the greeting and the words around it.</p>
      <p>Your Project Presentation is a formal talk to an audience: open with ${it("Buongiorno")} or ${it("Oggi vi presento…")}, not ${it("Ciao ragazzi!")} Avoid slang and fillers (${it("tipo, cioè, boh")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "Khoảng cách chính là sắc thái ngôn ngữ",
  },
  {
    kicker: '3.11 · research strategies', title: "Nghiên cứu dự án", sub: "từ các nguồn đến các yếu tố",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project gives you a packet of 6–8 source materials in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${it(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="it">${s}</td><td lang="it">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Italy’, but Naples and its song, Sardinia and its choirs, or Ticino, or Italian Americans in one city.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in Italian and note them</b> (${it("Secondo un articolo di…")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not from general knowledge.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit by April 30, is the only thing you may look at while you present.</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 22, dist: 42 }, lit: 'sources', look: {}, scene: 'research',
    fig: "Mỗi nguồn gắn với một yếu tố",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "Bài thuyết trình dự án", sub: `${M.PRES.prep} phút chuẩn bị, ${M.PRES.talk} phút nói`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="it">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${it("il patrimonio")}, ${it("la tradizione orale")}, ${it("mi viene la pelle d’oca")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Buongiorno. Oggi vi presento come la canzone napoletana esprime l’identità di una comunità. Parlerò di tre fattori: gli strumenti, i testi delle canzoni e le feste.", "Nghe: một phần mở đầu")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "Năm phần, theo thứ tự được nói",
  },
  {
    kicker: '3.13 · rate and intonation', title: "Nhịp độ và ngữ điệu", sub: "một câu trần thuật trở thành câu hỏi thế nào",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>In Italian a yes/no question has exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${it(M.TONE.forms[0])} falls at the end; ${it(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "Nghe: câu hỏi" : "Nghe: câu trần thuật")).join(' ')}
      <ul>
        <li>Questions with a question word (${it("Dove…? Perché…?")}) usually fall, like statements.</li>
        <li>The tune is regional. In much of the South, in Naples or Bari, a yes/no question often climbs to a peak and then falls at the end: listen to the whole contour, not only the last syllable.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Double consonants</b> are held a little longer (${it('anno')}, not ${it('ano')}); in a calm pace you have time to say them.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "Cao độ, từng âm tiết một",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Nước Ý và vùng Thụy Sĩ nói tiếng Ý bằng phù điêu giấy.", facts: () => [["địa điểm đã ghim", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.it}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one genre could be chosen, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Opera: cột thấp thứ hai, điều mà bản tường thuật giải thích bằng ký ức gia đình.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "Nguồn âm thanh: một phóng viên và một thính giả trẻ, viết riêng cho Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "Năm xu hướng gãy: điểm thấp nhất, sau đó mỗi năm đều tăng.", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["lại trên " + T.years[0], String(T.years[up])]] },
  article: { text: "Một bài báo viết cho Atlas, từng câu một: mỗi câu làm gì.", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Collodi, phần mở đầu của Pinocchio: một công thức cổ tích, một phỏng đoán và một cú đảo ngược.", facts: () => [['lines', `${M.POEM.lines.length}`], ['device', "kỳ vọng và đảo ngược"]] },
  climb: { text: "Cú đảo ngược: hai dòng dựng nên kỳ vọng về một vị vua (màu xanh); hai dòng tiếp theo đưa ra một khúc gỗ (màu đỏ).", facts: s => [["số dòng hiển thị", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.lines.length}`]] },
  poster: { text: "Một tấm áp phích viết cho Atlas: tiêu đề, chi tiết, lời kêu gọi hành động.", facts: () => [["lời kêu gọi hành động", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "Một câu có mệnh đề quan hệ: che thay cho chủ ngữ lặp lại.", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "Câu thứ hai. Chủ ngữ của nó lặp lại chủ ngữ của câu đầu, nên nó có thể trở thành một mệnh đề quan hệ.", facts: () => [['', M.REL.b]] },
  transitions: { text: "Các từ chuyển ý được nhóm theo chức năng.", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.it.join(', ')]]; } },
  towers: { text: "Một bảo tàng (trái) và một nhà thờ lớn (phải) giả định.", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "Chiều cao của bảo tàng, kéo ngang qua: phía trên nó, più alto; ngang bằng, alto come; phía dưới, meno alto.", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "Văn phong như khoảng cách: tu cho một người bạn, voi trang trọng cho một hội đồng.", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.it]]; } },
  sources: { text: `Nghiên cứu cho một chủ đề luyện tập: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `Bài thuyết trình gồm năm phần: ${M.PRES.talk} phút, ít nhất ${M.PRES.factors} yếu tố.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "Cùng những từ ấy như một câu trần thuật và một câu hỏi: chỉ cao độ của âm tiết cuối khác nhau.", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
