// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Bécquer's poems, quoted verbatim (source in model.js), all set inside lang="es" so translation
// leaves it alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Nghe") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (lines, who) => `<blockquote lang="es">${lines.join('<br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed();

export const PAGES = [
  {
    kicker: "Chương 3", title: "Nghệ thuật và sáng tạo", sub: "một cộng đồng làm ra gì, và nói lên điều gì",
    body: `
      <p class="lede">Đơn vị 3 hỏi nghệ thuật định hình đời sống hằng ngày như thế nào, phản ánh và thách thức các quan điểm của một nền văn hóa ra sao, và ghi lại lịch sử thế nào.</p>
      <p>Hình vẽ ghim năm nơi di sản nghệ thuật trên khắp thế giới nói tiếng Tây Ban Nha:</p>
      <ul>${M.SITES.map(s => `<li>${es(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>Các bối cảnh của đơn vị là kiến trúc, di sản nghệ thuật, cái đẹp và mỹ học, thời trang và thiết kế, văn học, và nghệ thuật thị giác và biểu diễn. Các câu hỏi cốt lõi của nó, bằng tiếng Tây Ban Nha của CED: ${es("¿Qué impacto tienen el arte y la creatividad en la vida diaria?")} và ${es("¿De qué manera el arte desafía y refleja las perspectivas culturales?")}</p>
      <p>Đơn vị này quan trọng hai lần. Các kỹ năng đọc của nó (số liệu, xu hướng, cách một văn bản được xây dựng) xuyên suốt phần trắc nghiệm. Và dự án khóa học 2026–27 của College Board dựa vào nó, với âm nhạc làm lăng kính: Project Presentation bạn trình bày vào ngày thi được xây dựng trong chương này.</p>
    `,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'alhambra', look: {}, scene: 'map',
    fig: "Năm nơi di sản nghệ thuật",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "Một nhạc cụ như một sản phẩm", sub: "cajón, peña, và vì sao chúng quan trọng",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has, and music the one this year’s project asks about.</p>
      <p>The figure builds one example from Peru:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${es(p.es)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The cajón was developed by Afro-Peruvian musicians on Peru’s coast. In ${M.CAJON.year} Peru’s Instituto Nacional de Cultura declared it ${es("Patrimonio Cultural de la Nación")}. That declaration is evidence of a perspective: a state saying that this music, long associated with one community, belongs to the whole country’s heritage.</p>
      <p>This is the move the presentation rubric rewards. ‘The cajón is a wooden box’ describes a product. ‘Peruvians play it at a peña, where music, food and dance are shared’ adds a practice. ‘It was declared national heritage, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("El cajón nació en la costa del Perú, y hoy se toca en peñas de todo el país.", "Nghe: một câu về cajón")}`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Một nhạc cụ đứng trên một quan điểm",
  },
  {
    kicker: '3.2 · data points', title: "Đọc dữ liệu", sub: "một biểu đồ và bản báo cáo nói về nó",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="es">${M.SURVEY.title}</th><th>%</th></tr>${M.SURVEY.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; voices from Spain):</p>
      ${say(M.REPORT, "Nghe bản tin", 'report')}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${es("¿Qué porcentaje de jóvenes escucha rock?")} (${M.SURVEY.rows[2][1]}%).</li>
        <li><b>A comparison</b>: the report says pop and reggaeton are ${es("casi empatados")}, and the chart shows why: ${M.SURVEY.rows[0][1]}% against ${M.SURVEY.rows[1][1]}%, a gap of ${M.SURVEY.rows[0][1] - M.SURVEY.rows[1][1]} points.</li>
        <li><b>What the numbers don’t say</b>: the chart puts flamenco (red) at ${M.SURVEY.rows[M.CHART_KEY][1]}%; only the voice tells you young people know it through their families. A question that asks about both sources wants both halves.</li>
      </ul>
      <p>Respondents could choose more than one genre, so the bars add to more than 100%: read each as a share of all those asked.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Cột mà bản tin nói đến",
  },
  {
    kicker: '3.3 · patterns and trends', title: "Quy luật và xu hướng", sub: "điều gì thay đổi, và khi nào nó đảo chiều",
    body: `
      <p class="lede">Một xu hướng là hướng đi của nhiều điểm dữ liệu cùng nhau. Các câu hỏi về xu hướng hỏi theo hướng nào, khi nào nó đổi chiều, và bằng bao nhiêu.</p>
      <p>Hình vẽ cho thấy sáu năm lượng khách của một bảo tàng thành phố, tính bằng nghìn (giả định):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>Hãy đọc nó như một câu chuyện có bước ngoặt. Lượng khách giảm từ ${T.v[0]} nghìn xuống ${T.v[lo]} nghìn vào ${T.years[lo]} (màu đỏ), rồi tăng mỗi năm sau đó, vượt mức ${T.years[0]} vào ${T.years[up]}.</p>
      <p>Tiếng Tây Ban Nha của xu hướng đáng học thành một bộ:</p>
      <ul>
        <li>${es("aumentar, subir, crecer")} (tăng); ${es("disminuir, bajar, caer")} (giảm); ${es("mantenerse estable")} (giữ ổn định).</li>
        <li>${es("alcanzar su punto más alto / más bajo")} (đạt đỉnh / chạm đáy); ${es('superar')} (vượt qua); ${es('recuperarse')} (phục hồi).</li>
        <li>${es("el doble, la mitad, un tercio")}; ${es("en un 20 %")} (20%); ${es("de cada diez, siete")}.</li>
      </ul>
      <p>Một lựa chọn điển hình: ${es("El número de visitantes se recuperó y superó el nivel anterior.")} Đúng ở đây. Các cái bẫy của nó: ${es("disminuyó de forma constante")} (nó chỉ giảm một lần) và ${es("se mantuvo estable")} (nó không bao giờ làm vậy).</p>
    `,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "Một đợt giảm, rồi phục hồi",
  },
  {
    kicker: '3.4 · how an article is organized', title: "Một bài báo được xây dựng thế nào", sub: "mở đầu, bối cảnh, triển khai, giọng nói, kết luận",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${es("¿Cómo está organizado el artículo?")} or ${es("¿Qué función tiene el tercer párrafo?")}</p>
      <p>An article written for Atlas (the neighborhood and Marta are hypothetical; the muralists are real):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="es">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back in time to Mexican muralism of the 1920s, when Rivera, Orozco and Siqueiros painted public walls so that ‘todo el pueblo pudiera ver su propia historia’. Its function is not to tell you about Rivera; it gives the San Juan mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${es("primero… después… finalmente")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "Mỗi câu và nhiệm vụ của nó",
  },
  {
    kicker: '3.5 · literary text', title: "Một văn bản văn học", sub: "Bécquer, và hình dạng của một bài thơ",
    body: `
      <p class="lede">Literary Text là một dạng bài đọc: một bài thơ, một câu chuyện, một cảnh. Các câu hỏi hỏi nó có nghĩa gì và được xây dựng ra sao.</p>
      ${verse(M.POEM.lines, M.POEM.who)}
      <p>(“Vì một ánh nhìn, một thế giới; vì một nụ cười, một thiên đường; vì một nụ hôn… anh không biết anh sẽ đánh đổi gì cho một nụ hôn!”)</p>
      ${say(M.POEM.lines.map(l => ['A', l]), "Nghe bài thơ", 'lecture')}
      <p>Cấu trúc là một <b>sự tăng tiến</b> (gradation), được vẽ trong hình như các bậc thang: mỗi dòng đề nghị nhiều hơn cho một món quà lớn hơn (một ánh nhìn, một thế giới; một nụ cười, một thiên đường). Hai dòng đầu hoàn toàn song song (màu xanh). Dòng thứ ba bắt đầu giống vậy rồi đứt gãy (màu đỏ): không có cái giá nào đủ lớn cho một nụ hôn, và bài thơ nói điều đó bằng cách từ bỏ chính khuôn mẫu của mình.</p>
      <p>Các câu hỏi về một bài thơ như thế này:</p>
      <ul>
        <li>${es("¿Qué recurso usa el poeta en los dos primeros versos?")} Phép song song (${es('paralelismo')}).</li>
        <li>${es("¿Qué efecto tiene la ruptura del tercer verso?")} Nó cho thấy một cảm xúc quá lớn so với khuôn mẫu.</li>
        <li>Từ vựng văn học: ${es("el verso")} (dòng thơ), ${es("la estrofa")} (khổ thơ), ${es("el tono")}, ${es("la metáfora")}, ${es("la exclamación")}.</li>
      </ul>
    `,
    cam: { target: [ST.poem + 1, 2.3, 0], az: -6, el: 8, dist: 30 }, lit: 'climb', look: {}, scene: 'poem',
    fig: "Mỗi món quà lớn hơn món trước",
  },
  {
    kicker: '3.6 · promotional material', title: "Một tấm áp phích", sub: "tiêu đề, chi tiết, và lời kêu gọi hành động",
    body: `
      <p class="lede">Tài liệu quảng bá được xây dựng để khiến bạn làm điều gì đó. Cấu trúc của nó hầu như luôn giống nhau: một tiêu đề gây chú ý, các chi tiết cung cấp thông tin, một lời kêu gọi hành động.</p>
      <p>Một tấm áp phích viết cho Atlas (lễ hội là giả định):</p>
      ${passage(M.POSTER.lines)}
      <p>Tiêu đề (màu xanh) nêu tên sự kiện; các dòng 3 đến 5 là những thông tin người đọc cần (khi nào, ở đâu, giá bao nhiêu, gì cho trẻ em); dòng ${M.POSTER.call + 1} (màu đỏ) là lời kêu gọi hành động: ${es(M.POSTER.lines[M.POSTER.call])} Hãy để ý ${es('tú')} thân mật (${es("¿Tocas…? ¡Inscríbete!")}): tấm áp phích nói với hàng xóm như với bạn bè.</p>
      <p>Các câu hỏi về áp phích hỏi về đối tượng (${es("¿A quién se dirige?")}: các nhạc công và gia đình trong khu phố), mục đích, chi tiết và suy luận: ${es("hasta completar el aforo")} (cho đến khi đầy) gợi ý rằng đến sớm là khôn ngoan.</p>
    `,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "Tấm áp phích yêu cầu bạn làm gì",
  },
  {
    kicker: '3.7 · relative pronouns', title: "Nối ý bằng que", sub: "đại từ quan hệ như sự liên kết",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${es(M.REL.a)} ${es(M.REL.b)} In the figure the repeated ${es("Frida Kahlo")} (red) gives way to ${es('que')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${es(M.REL.joined.join(' '))}</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="es">${r}</td><td>${e}</td><td lang="es">${x}</td></tr>`).join('')}</table>
      <ul>
        <li>${es("Que")} covers most cases, people and things alike. After a preposition, people take ${es('quien')}: ${es("la artista de quien te hablé")}.</li>
        <li>${es("Lo que")} refers to an idea, not a noun: ${es("Lo que me sorprendió fue el color.")}</li>
        <li>${es("Cuyo")} agrees with what is owned, not with the owner: ${es("un pintor cuyas obras")}.</li>
      </ul>
      <p>The rubric’s organization row names relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 50 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "Hai câu thành một",
  },
  {
    kicker: '3.8 · transitions', title: "Từ chuyển ý", sub: "những từ cho người nghe biết bạn đang đi đâu",
    body: `
      <p class="lede">Từ chuyển ý là biển chỉ đường: mỗi từ cho người nghe biết ý tiếp theo liên hệ với ý trước thế nào. Tấm bảng nhóm chúng theo chức năng, mỗi lần một hàng.</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="es">${t.es.join(', ')}</td></tr>`).join('')}</table>
      <p>Hai lưu ý:</p>
      <ul>
        <li>${es("Aunque")} nối các mệnh đề trong một câu (${es("Aunque es caro, vale la pena.")}); ${es("sin embargo")} mở đầu một câu mới sau dấu chấm hoặc dấu chấm phẩy.</li>
        <li>${es("Ya que")} nêu lý do đứng trước hoặc sau; ${es("por eso")} nêu kết quả đứng sau.</li>
      </ul>
      <p>Với một bài thuyết trình, hãy thêm các từ chuyển ý cấu trúc một bài nói: ${es("En primer lugar…")}, ${es("Otro factor importante es…")}, ${es("Por último…")}, ${es("Para concluir…")}. Khi nói thành tiếng, chúng làm việc mà các đoạn văn làm trên giấy.</p>
      ${one("En primer lugar, la música refleja la historia de la comunidad. Además, une a varias generaciones. Sin embargo, hoy compite con otros géneros.", "Nghe: các từ chuyển ý trong một bài nói")}
    `,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "Các từ chuyển ý, từng chức năng một",
  },
  {
    kicker: '3.9 · comparisons', title: "So sánh", sub: "más, menos và tan … como",
    body: `
      <p class="lede">So sánh là ngữ pháp của việc mô tả nghệ thuật: tòa nhà này, phong cách kia, xưa và nay.</p>
      <p>Trong hình, nhà thờ lớn (màu xanh) thay đổi chiều cao bên cạnh bảo tàng, và đường đỏ đánh dấu chiều cao của bảo tàng:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="es">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Bất đẳng: ${es("más / menos + tính từ + que")}. Ngang bằng: ${es("tan + tính từ + como")}; với danh từ, ${es("tanto, tanta, tantos, tantas + danh từ + como")} (${es("tantos cuadros como")}).</li>
        <li>So sánh nhất: ${es("el / la / los / las + más + tính từ + de")}: ${es("la obra más famosa del museo")}.</li>
        <li>Bốn dạng bất quy tắc: ${M.IRREG.map(([a, b, c]) => `${es(a)} → ${es(b)}, ${es(c)}`).join('; ')}. (${es("Mayor")} và ${es('menor')} dùng cho tuổi tác; cho kích thước, ${es("más grande")}.)</li>
        <li>Với số, ${es("más de")}: ${es("más de cien cuadros")}.</li>
      </ul>
    `,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "Cao hơn, cao bằng, ít cao hơn",
  },
  {
    kicker: '3.10 · register', title: "Thanh ghi", sub: "một người bạn, hay một hội đồng giám khảo",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="es">${r.es}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.es, `Nghe: ${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the vocabulary all move together. To a group in Latin America, ${es('ustedes')} serves for friends and strangers alike; in Spain, friends are ${es('vosotros')} (${es("¿Venís a mi presentación?")}).</p>
      <p>Your Project Presentation is a formal talk to an audience: open with ${es("Buenos días")} or ${es("Hoy les voy a presentar…")}, not ${es("¡Hola, chicos!")}. Avoid slang and fillers (${es("o sea, tipo, ¿sabes?")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "Khoảng cách chính là sắc thái ngôn ngữ",
  },
  {
    kicker: '3.11 · research strategies', title: "Nghiên cứu dự án", sub: "từ các nguồn đến các yếu tố",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project gives you a packet of 6–8 sources in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${es(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="es">${s}</td><td lang="es">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Latin America’, but the Afro-Peruvian coast, or Andalusian flamenco.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in Spanish and note them</b> (${es("Según un artículo de…")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not from general knowledge.</li>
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
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="es">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${es("el patrimonio")}, ${es("la tradición oral")}, ${es("se me pone la piel de gallina")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Buenos días. Hoy les voy a presentar cómo la música afroperuana expresa la identidad de una comunidad de la costa del Perú. Voy a hablar de tres factores: los instrumentos, las letras y las fiestas.", "Nghe: một phần mở đầu")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "Năm phần, theo thứ tự được nói",
  },
  {
    kicker: '3.13 · rate and intonation', title: "Nhịp độ và ngữ điệu", sub: "một câu trần thuật trở thành câu hỏi thế nào",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>In Spanish a yes/no question can have exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${es(M.TONE.forms[0])} falls at the end; ${es(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "Nghe: câu hỏi" : "Nghe: câu trần thuật")).join(' ')}
      <ul>
        <li>Questions with a question word (${es("¿Dónde…? ¿Por qué…?")}) usually fall, like statements.</li>
        <li>In a list, the voice rises on each item and falls on the last: ${es("los instrumentos, las letras y las fiestas")}.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Linking</b>: Spanish runs words together (${es('vienes‿al‿concierto')}). Practice your opening and transitions aloud until they flow.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "Cao độ, từng âm tiết một",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Thế giới nói tiếng Tây Ban Nha ở cả hai bên Đại Tây Dương.", facts: () => [["địa điểm đã ghim", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.es}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one genre could be chosen, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Flamenco: thanh thấp thứ hai, mà bản báo cáo giải thích bằng ký ức gia đình.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "Nguồn âm thanh: một phóng viên và một thính giả trẻ, viết riêng cho Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "Năm xu hướng gãy: điểm thấp nhất, sau đó mỗi năm đều tăng.", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["lại trên " + T.years[0], String(T.years[up])]] },
  article: { text: "Một bài báo viết cho Atlas, từng câu một: mỗi câu làm gì.", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Bécquer, Rima XXIII: bốn dòng, một sự tăng tiến và một chỗ đứt gãy.", facts: () => [['lines', `${M.POEM.lines.length}`], ['device', "paralelismo, gradación"]] },
  climb: { text: "Sự tăng tiến: mỗi dòng đề nghị nhiều hơn. Dòng thứ ba và thứ tư (màu đỏ) phá khuôn mẫu: không có giá nào là đủ.", facts: s => [["số dòng hiển thị", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.lines.length}`]] },
  poster: { text: "Một tấm áp phích viết cho Atlas: tiêu đề, chi tiết, lời kêu gọi hành động.", facts: () => [["lời kêu gọi hành động", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "Một câu có mệnh đề quan hệ: que thay cho chủ ngữ lặp lại.", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "Câu thứ hai. Chủ ngữ của nó lặp lại chủ ngữ của câu đầu, nên nó có thể trở thành một mệnh đề quan hệ.", facts: () => [['', M.REL.b]] },
  transitions: { text: "Các từ chuyển ý được nhóm theo chức năng.", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.es.join(', ')]]; } },
  towers: { text: "Một bảo tàng (trái) và một nhà thờ lớn (phải) giả định.", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "Chiều cao của bảo tàng được chuyển sang: ở trên nó, más alto; ngang bằng, tan alto como; ở dưới, menos alto.", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "Văn phong như khoảng cách: tú cho một người bạn, ustedes (hoặc usted) cho một hội đồng.", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.es]]; } },
  sources: { text: `Nghiên cứu cho một chủ đề luyện tập: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `Bài thuyết trình gồm năm phần: ${M.PRES.talk} phút, ít nhất ${M.PRES.factors} yếu tố.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "Cùng những từ ấy như một câu trần thuật và một câu hỏi: chỉ cao độ của âm tiết cuối khác nhau.", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
