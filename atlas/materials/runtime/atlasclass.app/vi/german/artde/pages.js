// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Rilke's poem, quoted verbatim (source in model.js), all set inside lang="de" so translation leaves it
// alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Nghe") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (stanzas, who) => `<blockquote lang="de">${stanzas.map(s => s.join('<br>')).join('<br><br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed(), S = M.SURVEY.rows;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Nghệ thuật và sáng tạo", sub: "một cộng đồng làm ra gì, và nói lên điều gì",
    body: `
      <p class="lede">Chủ đề 3 hỏi nghệ thuật định hình đời sống hằng ngày ra sao, phản ánh và thách thức các quan điểm của một nền văn hóa ra sao, và ghi lại lịch sử ra sao.</p>
      <p>Hình làm sáng nước Đức, Áo và Thụy Sĩ và ghim năm địa điểm nghệ thuật trên đó:</p>
      <ul>${M.SITES.map(s => `<li>${de(s.name)} (${de(s.where)}): ${s.what}.</li>`).join('')}</ul>
      <p>Phía trên cửa của Vienna Secession là phương châm của nó: ${de(M.MOTTO)} (Mỗi thời đại một nền nghệ thuật. Nghệ thuật có tự do của nó.) Đó là một quan điểm trong tám từ: nghệ thuật nên thuộc về thời đại của chính nó, và không ai được bảo nó phải là gì.</p>
      <p>Các bối cảnh của chủ đề là kiến trúc, di sản nghệ thuật, cái đẹp và mỹ học, thời trang và thiết kế, văn học, và nghệ thuật thị giác và biểu diễn. Một trong các câu hỏi cốt lõi, bằng tiếng Đức của CED: ${de("Welchen Einfluss haben Kunst und Kreativität auf das tägliche Leben?")}</p>
      <p>Chủ đề này quan trọng hai lần. Các kỹ năng đọc của nó (dữ liệu, xu hướng, cách một văn bản được dựng) đi suốt phần trắc nghiệm, và dự án của khóa học dựa vào nó: Project Presentation bạn trình bày vào ngày thi được dựng trong chương này.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 66 }, lit: 'bauhaus', look: {}, scene: 'map',
    fig: "Năm địa điểm nghệ thuật",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "Một chiếc ghế như một sản phẩm", sub: "Bauhaus, các xưởng của nó, và vì sao chúng quan trọng",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Design is art you can sit on, and the Bauhaus is its most famous German school.</p>
      <p>The figure builds one example:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${de(p.de)}): ${p.eg}.</li>`).join('')}</ul>
      <p>Walter Gropius founded the Bauhaus in Weimar in ${M.BAUHAUS.founded}; it moved to Dessau in ${M.BAUHAUS.dessau} and was closed in Berlin in ${M.BAUHAUS.closed}, under pressure from the Nazis. In ${M.BAUHAUS.unesco} its buildings in Weimar and Dessau became UNESCO World Heritage. Its students learned in workshops, at first each led by an artist (${de("der Formmeister")}) and a craftsman (${de("der Werkmeister")}).</p>
      <p>This is the move the presentation rubric rewards. ‘The chair is made of steel tubes’ describes a product. ‘Students made it in a workshop, taught by an artist and a craftsman together’ adds a practice. ‘Because the Bauhaus believed art and industry belong together, it designed things a factory could make for everyone’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("Am Bauhaus lernten Künstler und Handwerker zusammen, und ihre Möbel sollten für alle bezahlbar sein.", "Nghe: một câu về Bauhaus")}`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Một chiếc ghế đứng trên một quan điểm",
  },
  {
    kicker: '3.2 · data points', title: "Đọc dữ liệu", sub: "một biểu đồ và bản báo cáo nói về nó",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${de(M.SURVEY.place)}:</p>
      <table class="data"><tr><th lang="de">${M.SURVEY.title}</th><th>%</th></tr>${S.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; Austrian voices from Vienna):</p>
      ${say(M.REPORT, "Nghe bản tin", 'report', M.REPORT_LANG)}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${de("Wie viel Prozent der Jugendlichen waren im Theater?")} (${S[3][1]}%).</li>
        <li><b>A number in words</b>: the report says ${de("fast vier von fünf")} (almost four in five) for the cinema’s ${S[0][1]}%, and ${de("mehr als jeder dritte")} (more than one in three) for the museum’s ${S[2][1]}%. Expect the audio to round and the choices to paraphrase.</li>
        <li><b>What the numbers don’t say</b>: the chart puts the opera (red) at ${S[M.CHART_KEY][1]}%, and the reporter adds ${de("ausgerechnet in Wien")} (of all places, in Vienna). Only the voice tells you why one listener went: with her grandmother, on a cheap standing ticket (${de("der Stehplatz")}).</li>
      </ul>
      <p>Respondents could name more than one activity, so the bars add to more than 100%: read each as a share of everyone asked. Austrian German is worth hearing early: ${de("Jänner")} for January, ${de('heuer')} for this year, ${de("Servus")} for hello and goodbye.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Cột mà bản tin nói đến",
  },
  {
    kicker: '3.3 · patterns and trends', title: "Quy luật và xu hướng", sub: "điều gì thay đổi, và khi nào nó đảo chiều",
    body: `
      <p class="lede">Một xu hướng là hướng đi của nhiều điểm dữ liệu cùng nhau. Các câu hỏi về xu hướng hỏi theo hướng nào, khi nào đổi chiều, và đổi bao nhiêu.</p>
      <p>Hình cho thấy sáu năm lượng khách của một bảo tàng thành phố, tính bằng nghìn (giả định):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>Hãy đọc nó như một câu chuyện có bước ngoặt. Lượng khách giảm từ ${T.v[0]} nghìn xuống ${T.v[lo]} nghìn vào năm ${T.years[lo]} (đỏ), rồi tăng mỗi năm sau đó, vượt mức năm ${T.years[0]} vào năm ${T.years[up]}.</p>
      <p>Tiếng Đức nói về xu hướng nên học thành một bộ:</p>
      <ul>
        <li>${de("steigen, zunehmen, wachsen")} (tăng); ${de("sinken, abnehmen, zurückgehen")} (giảm); ${de("gleich bleiben")} (giữ ổn định).</li>
        <li>${de("den Höchststand / Tiefststand erreichen")} (đạt đỉnh / chạm đáy); ${de('übertreffen')} (vượt qua); ${de("sich erholen")} (phục hồi).</li>
        <li>${de("doppelt so viele, die Hälfte, ein Drittel")}; ${de("um 20 Prozent")} (20 phần trăm); ${de("sieben von zehn")}.</li>
        <li>Tiếng Đức viết số thập phân bằng dấu phẩy và hàng nghìn bằng dấu chấm: ${de("1.200 Jugendliche")}, ${de("41,5 Prozent")}.</li>
      </ul>
      <p>Một lựa chọn điển hình: ${de("Die Besucherzahlen haben sich erholt und das frühere Niveau übertroffen.")} Đúng ở đây. Các cái bẫy của nó: ${de("sind ständig gesunken")} (chúng chỉ giảm một lần) và ${de("sind gleich geblieben")} (chúng chưa bao giờ giảm).</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 40 }, lit: 'low', look: {}, scene: 'trend',
    fig: "Một đợt giảm, rồi phục hồi",
  },
  {
    kicker: '3.4 · how an article is organized', title: "Một bài báo được xây dựng thế nào", sub: "mở đầu, bối cảnh, triển khai, giọng nói, kết luận",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${de("Wie ist der Artikel aufgebaut?")} or ${de("Welche Funktion hat der dritte Satz?")}</p>
      <p>An article written for Atlas (the street and the baker are hypothetical; the East Side Gallery is real):</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="de">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back to 1990, when artists from all over the world painted a stretch of the Berlin Wall, now the East Side Gallery. Its function is not to teach you about Berlin; it gives the new mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${de("zuerst … dann … schließlich")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "Mỗi câu và nhiệm vụ của nó",
  },
  {
    kicker: '3.5 · literary text', title: "Một văn bản văn học", sub: "Rilke, và hình dạng của một bài thơ",
    body: `
      <p class="lede">Literary Text (Văn bản văn học) là một dạng bài đọc: một bài thơ, một câu chuyện, một cảnh kịch. Các câu hỏi hỏi nó có nghĩa gì và được dựng ra sao.</p>
      <p>Rainer Maria Rilke, sinh ở Praha năm 1875, viết bài này ở Paris khoảng năm 1902, sau khi ngắm một con báo trong vườn thú Jardin des Plantes:</p>
      ${verse(M.POEM.stanzas, M.POEM.who)}
      ${say(M.POEM.stanzas.flat().map(l => ['A', l]), "Nghe bài thơ", 'lecture')}
      <p>Cấu trúc tiến vào trong, từng khổ thơ một (đỏ trong hình):</p>
      <table class="data">${M.POEM.roles.map(([d, e], i) => `<tr><td>${i + 1}</td><td lang="de">${d}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Khổ đầu lật chiếc lồng từ trong ra ngoài: những song sắt dường như đi qua nó, chứ không phải nó đi qua chúng, cho đến khi chỉ còn ${de("tausend Stäbe")} và sau chúng là ${de("keine Welt")}. Khổ hai biến bước đi của nó thành một điệu nhảy quanh một ${de("Mitte")} nơi một ý chí lớn đứng tê dại. Khổ ba cho một hình ảnh vào, và nó chết trong tim con vật. Dòng cuối của nó ngắn hơn các dòng khác một bước chân: bài thơ dừng lại đột ngột, như hình ảnh ấy.</p>
      <p>Các câu hỏi về một bài thơ như thế này:</p>
      <ul>
        <li>${de("Welches Stilmittel wird in Vers 3 und 4 verwendet?")} Sự lặp lại (${de("die Wiederholung")}: ${de("tausend Stäbe … tausend Stäben")}).</li>
        <li>${de("Was zeigt der Vergleich „wie ein Tanz von Kraft“?")} Sức mạnh không có nơi nào để đi.</li>
        <li>Từ vựng văn học: ${de("der Vers")} (dòng thơ), ${de("die Strophe")} (khổ thơ), ${de("der Reim")}, ${de("die Stimmung")} (tâm trạng), ${de("der Vergleich")} (phép so sánh).</li>
        <li>Cách viết cổ là bình thường trong các văn bản cũ: ${de('daß')} là ${de('dass')} ngày nay.</li>
      </ul>`,
    cam: { target: [ST.poem - 1, 2.6, 0], az: -10, el: 16, dist: 42 }, lit: 'panther', look: {}, scene: 'poem',
    fig: "Song sắt, một vòng tròn, một hình ảnh",
  },
  {
    kicker: '3.6 · promotional material', title: "Một tấm áp phích", sub: "tiêu đề, chi tiết, và lời kêu gọi hành động",
    body: `
      <p class="lede">Tài liệu quảng bá được dựng để khiến bạn làm một việc gì đó. Cấu trúc của nó gần như luôn giống nhau: một dòng tiêu đề gây chú ý, các chi tiết cung cấp thông tin, một lời kêu gọi hành động.</p>
      <p>Một tấm áp phích viết cho Atlas (khu chợ là giả định):</p>
      ${passage(M.POSTER.lines)}
      <p>Dòng tiêu đề (xanh lam) nêu tên sự kiện; các dòng 2 đến 5 là những sự kiện người đọc cần (cái gì, khi nào, giá bao nhiêu, dành gì cho trẻ em); dòng ${M.POSTER.call + 1} (đỏ) là lời kêu gọi hành động: ${de(M.POSTER.lines[M.POSTER.call])} Hãy để ý ${de("Sie")} trang trọng: một tấm áp phích tiếng Đức gửi đến người lớn mà nó không quen thường giữ khoảng cách ấy, kể cả khi thân thiện.</p>
      <p>Câu hỏi về áp phích xoay quanh đối tượng (${de("An wen richtet sich das Plakat?")}: thợ thủ công trong vùng và các gia đình), mục đích, chi tiết và suy luận: ${de("Anmeldung nötig")} (cần đăng ký) gợi ý xưởng cho trẻ em có số chỗ hạn chế. Hai chữ viết tắt cần biết: ${de("e. V.")} (${de("eingetragener Verein")}, một hội đã đăng ký) và ${de("Uhr")} với đồng hồ 24 giờ.</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "Tấm áp phích yêu cầu bạn làm gì",
  },
  {
    kicker: '3.7 · relative clauses', title: "Nối các ý bằng der, die, das", sub: "đại từ quan hệ, và động từ ở cuối",
    body: `
      <p class="lede">Use a variety of cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${de(M.REL.a)} ${de(M.REL.b)} In the figure the repeated ${de("der Maler")} gives way to the relative pronoun ${de('der')} (red), and the verb ${de('hat')} (red) slides to the end of its clause:</p>
      <p>${de(M.REL.joined)} (The painting is Albrecht Dürer’s self-portrait of 1500, now in the Alte Pinakothek in Munich.)</p>
      <p>Two rules make German relative clauses:</p>
      <ul>
        <li><b>The verb goes to the end.</b> A relative clause is a subordinate clause, so its conjugated verb stands last, after any participle or infinitive: ${de("…, der das Bild gemalt hat")}. A comma always opens it, and closes it if the sentence goes on.</li>
        <li><b>Gender and number from the noun; case from the clause.</b> The pronoun agrees with the noun it refers to (${de("der Maler")}: masculine singular) but takes the case of its job inside its own clause.</li>
      </ul>
      <table class="data"><tr><th></th><th>masc.</th><th>fem.</th><th>neut.</th><th>plural</th></tr>${M.RELATIVES.map(r => `<tr>${r.map((c, i) => i ? `<td lang="de">${c}</td>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</table>
      <table class="data">${M.REL_EG.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric’s organization row counts relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.6], az: 0, el: 46, dist: 48 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "Động từ trượt về cuối",
  },
  {
    kicker: '3.8 · comparisons', title: "So sánh", sub: "höher als, so hoch wie, am höchsten",
    body: `
      <p class="lede">So sánh là ngữ pháp của việc mô tả nghệ thuật: tòa nhà này, phong cách kia, xưa và nay.</p>
      <p>Trong hình, thánh đường (xanh lam) đổi chiều cao bên cạnh bảo tàng, và đường đỏ đánh dấu chiều cao của bảo tàng:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="de">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>So sánh hơn thêm ${de('-er')} và đi với ${de('als')}: ${de("schöner als")}, ${de("moderner als")}. Nhiều tính từ ngắn còn thêm dấu umlaut: ${de("alt, älter")}; ${de("groß, größer")}.</li>
        <li>Ngang bằng: ${de("so … wie")}; ${de("nicht so … wie")} là cách nói lịch sự cho ít hơn.</li>
        <li>So sánh nhất: ${de("am … -sten")} sau động từ (${de("Dieses Bild gefällt mir am besten")}), hoặc ${de("der, die, das … -ste")} trước danh từ (${de("das höchste Gebäude")}).</li>
        <li>Dạng bất quy tắc: ${M.IRREG.map(([a, b, c]) => `${de(a)} → ${de(b)}, ${de(c)}`).join('; ')}.</li>
      </ul>
      <p>Một ví dụ thật để nhớ: ${de("Das Ulmer Münster ist höher als der Kölner Dom.")} Tháp Ulm cao ${M.TOWERS.ulm} m, tháp nhà thờ cao nhất thế giới từ 1890 cho đến khi Sagrada Família ở Barcelona vượt qua vào năm 2025; các tháp nhọn của Köln cao ${M.TOWERS.koeln} m.</p>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "Thấp hơn, cao bằng, cao hơn",
  },
  {
    kicker: '3.9 · register', title: "Thanh ghi", sub: "một người bạn, hay một hội đồng giám khảo",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${de(r.form)})</td><td lang="de">${r.de}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.de, `Nghe: ${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the possessives all move together: ${de("du kommst, dir, dein")} against ${de("Sie kommen, Ihnen, Ihr")}. Formal ${de("Sie")} and its forms are always capitalized, which is how you tell it from ${de('sie')} (she, they) in writing. To a group of friends, it is ${de('ihr')}: ${de("Kommt ihr zu meiner Präsentation?")}</p>
      <p>Your Project Presentation is a formal talk: open with ${de("Guten Tag")} or ${de("Heute möchte ich Ihnen … vorstellen")}, not ${de("Hallo Leute!")}. Avoid fillers (${de("ähm, halt, sozusagen")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "Khoảng cách chính là sắc thái ngôn ngữ",
  },
  {
    kicker: '3.10 · research strategies', title: "Nghiên cứu dự án", sub: "từ các nguồn đến các yếu tố",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project topic is published in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${de(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="de">${s}</td><td lang="de">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘the German-speaking world’, but brass bands in an Upper Austrian village, or Carnival (${de("die Fasnacht")}) in Basel.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in German and note them</b> (${de("Laut einem Artikel aus …")}, ${de("In einem Interview erklärt …")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not general knowledge.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit through the AP Digital Portfolio by April 30, is the only thing you may look at while you present.</p>`,
    cam: { target: [ST.research + 1, 1.6, 0], az: 0, el: 22, dist: 54 }, lit: 'sources', look: {}, scene: 'research',
    fig: "Mỗi nguồn gắn với một yếu tố",
  },
  {
    kicker: '3.11 · the Project Presentation', title: "Bài thuyết trình dự án", sub: `${M.PRES.prep} phút chuẩn bị, ${M.PRES.talk} phút nói`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="de">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions (${de("Erstens … Außerdem … Zum Schluss …")}); <b>language control</b>, varied structures (relative clauses, comparisons, the verb in the right place) and culturally relevant expressions (${de("das Kulturerbe")}, ${de("die Tradition pflegen")}, ${de("Gänsehaut bekommen")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Guten Tag. Heute möchte ich Ihnen vorstellen, wie die Volksmusik die Identität einer Gemeinschaft in den Schweizer Alpen ausdrückt. Ich spreche über drei Faktoren: die Instrumente, die Lieder und die Feste.", "Nghe: một phần mở đầu")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "Năm phần, theo thứ tự được nói",
  },
  {
    kicker: '3.12 · rate and intonation', title: "Nhịp độ và ngữ điệu", sub: "một câu trần thuật trở thành câu hỏi thế nào",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>A German yes/no question usually puts the verb first (${de("Kommst du zum Konzert?")}) and rises at the end. In speech the same rise can turn a statement into a question with no change of word order. In the figure the syllables rise and fall with the voice: ${de(M.TONE.forms[0])} falls at the end; ${de(M.TONE.forms[1])} rises on the last syllable (red), checking or surprised.</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "Nghe: câu hỏi" : "Nghe: câu trần thuật")).join(' ')}
      <ul>
        <li>Questions with a question word (${de("Wo …? Warum …?")}) usually fall, like statements.</li>
        <li>In a list, the voice rises on each item and falls on the last: ${de("die Instrumente, die Lieder und die Feste")}.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Long words</b>: German compounds (${de("Kunsthandwerkermarkt")}) are said as one word with one main stress, on the first part. Practice your opening and transitions aloud until they flow.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 34 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "Cao độ, từng âm tiết một",
  },
  {
    kicker: '3.13 · word stress', title: "Trọng âm từ", sub: "gốc từ, từ vay mượn, tiền tố",
    body: `
      <p class="lede">Clear pronunciation (the delivery row) depends on putting the stress where a German ear expects it. German writes no accent marks, so the rules have to be learned.</p>
      <p>The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="de">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "Nghe")}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Native words</b> stress the stem, usually the first syllable: ${de("Bilder, malen, Maler, Farbe")}.</li>
        <li><b>Unstressed prefixes</b> never take the stress: ${de("be-, ge-, er-, ver-, zer-, ent-, emp-")}: ${de("beschreiben, gemalt, verstehen")}.</li>
        <li><b>Separable prefixes</b> always do: ${de("ausstellen, anfangen, vorstellen")}. So ${de("die Ausstellung")} (exhibition) is stressed on ${de('Aus-')}.</li>
        <li><b>Loanwords</b> often keep their stress late: ${de("Museum, Theater, Konzert, Musik, Skulptur")}; and endings like ${de("-ei, -ie, -tion, -ur")} are stressed: ${de("Malerei, Galerie, Tradition, Kultur")}.</li>
      </ul>
      <p>Two sounds that change meaning: the umlauts (${de('schon')} already, ${de('schön')} beautiful) and the length of a vowel (${de("Stadt")} city, short; ${de("Staat")} state, long).</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w1', look: {}, scene: 'stress',
    fig: "Âm tiết mang trọng âm, từng từ một",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Trung Âu như một phù điêu giấy. Liechtenstein và Luxembourg, nơi tiếng Đức cũng là ngôn ngữ chính thức, quá nhỏ so với các ô của bản đồ này.", facts: () => [["các địa điểm được ghim", `${M.SITES.length}`]] },
  dach: { text: "Đức, Áo và Thụy Sĩ: tiếng Đức là ngôn ngữ chính thức ở cả ba (ở Thụy Sĩ bên cạnh tiếng Pháp, tiếng Ý và tiếng Romansh).", facts: () => [['countries', "Deutschland, Österreich, die Schweiz"]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.de}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one activity could be named, so the bars add to more than 100%.`, facts: () => S.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Opera: thanh thấp nhất, điều mà bản tin thấy đáng chú ý ở chính Viên.", facts: () => [[S[M.CHART_KEY][0], `${S[M.CHART_KEY][1]}%`]] },
  radio: { text: "Nguồn âm thanh: một phóng viên và một thính giả trẻ, viết cho Atlas, đọc bằng tiếng Đức của người Áo.", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "Năm xu hướng gãy: điểm thấp nhất, sau đó mỗi năm đều tăng.", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["lại trên " + T.years[0], String(T.years[up])]] },
  article: { text: "Một bài báo viết cho Atlas, từng câu một: mỗi câu làm gì.", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Rilke, Der Panther: ba khổ thơ bốn dòng, vần abab, đi từ ánh nhìn đến bước đi rồi đến trái tim.", facts: s => { const k = M.turn(s, 'poem', 3).k; return [[`stanza ${k + 1}`, M.POEM.roles[k][0]]]; } },
  cage: { text: "Những song sắt dường như đi qua nó: “als ob es tausend Stäbe gäbe”.", facts: () => [['poem', "Neue Gedichte, 1907"]] },
  panther: { text: "Con báo đi vòng quanh một tâm điểm nơi một ý chí lớn đứng tê dại; thỉnh thoảng một hình ảnh bước vào, và chết trong tim nó.", facts: s => [['now', M.POEM.roles[M.turn(s, 'poem', 3).k][1]]] },
  poster: { text: "Một tấm áp phích viết cho Atlas: tiêu đề, chi tiết, lời kêu gọi hành động.", facts: () => [["lời kêu gọi hành động", M.POSTER.lines[M.POSTER.call]]] },
  first: { text: "Câu đầu tiên: nó nêu tên họa sĩ, danh từ mà đại từ quan hệ sẽ chỉ ngược lại.", facts: () => [['', M.REL.a]] },
  joined: { text: "Một câu có mệnh đề quan hệ: der chỉ ngược lại der Maler, và động từ chia đi về cuối.", facts: s => [['now', M.relU(M.U(s, 'rel')).go > 0.5 ? M.REL.joined : M.REL.b]] },
  towers: { text: "Một bảo tàng (trái) và một nhà thờ lớn (phải) giả định.", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "Chiều cao của bảo tàng, được mang sang: dưới đỉnh thánh đường, niedriger als; bằng nhau, so hoch wie; trên đỉnh, höher als.", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "Văn phong như khoảng cách: du cho một người bạn, Sie cho một hội đồng.", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.de]]; } },
  sources: { text: `Nghiên cứu cho một chủ đề luyện tập: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `Bài thuyết trình gồm năm phần: ${M.PRES.talk} phút, ít nhất ${M.PRES.factors} yếu tố.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "Cùng những từ ấy như một câu trần thuật và một câu hỏi: chỉ cao độ của âm tiết cuối khác nhau.", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
};
