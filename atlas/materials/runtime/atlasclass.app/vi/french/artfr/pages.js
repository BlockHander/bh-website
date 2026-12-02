// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Hugo's poem, quoted verbatim (source in model.js), all set inside lang="fr" so translation leaves it
// alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Nghe") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (stanzas, who) => `<blockquote lang="fr">${stanzas.map(s => s.join('<br>')).join('<br><br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed(), R = M.SURVEY.rows;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Nghệ thuật và sáng tạo", sub: "một cộng đồng làm ra gì, và nói lên điều gì",
    body: `
      <p class="lede">Chủ đề 3 hỏi nghệ thuật định hình đời sống hằng ngày như thế nào, phản ánh và thách thức quan điểm của một nền văn hóa ra sao, các cộng đồng coi trọng nó thế nào và nó ghi lại lịch sử như thế nào.</p>
      <p>Hình ghim năm địa điểm nghệ thuật và lễ hội trên khắp thế giới nói tiếng Pháp:</p>
      <ul>${M.SITES.map(s => `<li>${fr(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>Các bối cảnh của chủ đề là kiến trúc, di sản nghệ thuật, cái đẹp và mỹ học, thời trang và thiết kế, văn học, và nghệ thuật thị giác và biểu diễn. Hai trong số các câu hỏi cốt lõi của nó, bằng tiếng Pháp của CED: ${fr("Comment l’art et la créativité peuvent-ils influencer la vie quotidienne ?")} và ${fr("Comment l’art peut-il à la fois défier et refléter les perspectives culturelles ?")}</p>
      <p>Chủ đề này quan trọng gấp đôi. Các kỹ năng đọc của nó (dữ liệu, xu hướng, cách một văn bản được xây dựng) xuyên suốt toàn bộ phần trắc nghiệm. Và đây là nơi dự án của khóa học được xây dựng: nghiên cứu, một dàn ý, và Bài thuyết trình Dự án bạn trình bày vào ngày thi.</p>`,
    cam: { target: [ST.map + 1.4, 0, -3.4], az: 0, el: 64, dist: 72 }, lit: 'louvre', look: {}, scene: 'map',
    fig: "Năm địa điểm nghệ thuật và lễ hội",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "Một nhạc cụ như một sản phẩm", sub: "cây kora, griot, và vì sao chúng quan trọng",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has.</p>
      <p>The figure builds one example from West Africa, where French is an official or working language in Mali, Senegal and Guinea:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${fr(p.fr)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The kora is the ${M.KORA.strings}-string harp-lute of the Mande peoples. It is played by the ${fr('griots')} (in Mande, <i>jeli</i>), families of musicians and storytellers who have kept histories, such as the epic of Sundiata, and each family’s lineage in song and speech for centuries.</p>
      <p>This is the move the presentation rubric rewards. ‘The kora is made from a calabash’ describes a product. ‘A griot sings a family’s lineage at a baptism or a wedding’ adds a practice. ‘The griot is called on because, in this culture, memory is kept in the spoken word, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("Au Mali et au Sénégal, le griot chante l’histoire des familles en jouant de la kora.", "Nghe: một câu về cây kora")}`,
    cam: { target: [ST.ppp, 1.4, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Một nhạc cụ đứng trên một quan điểm",
  },
  {
    kicker: '3.2 · data points', title: "Đọc dữ liệu", sub: "một biểu đồ và bản báo cáo nói về nó",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="fr">${M.SURVEY.title}</th><th>%</th></tr>${R.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; voices from Montréal, in Québec French):</p>
      ${say(M.REPORT, "Nghe bản tin", 'report', M.REPORT_LANG)}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${fr("Quel pourcentage de jeunes va au théâtre ?")} (${R[4][1]}%).</li>
        <li><b>A value in words</b>: the report turns ${R[0][1]}% into ${fr("plus de sept jeunes sur dix")}. Expect the exam to paraphrase numbers this way: ${fr("la moitié")} (half), ${fr("un quart")}, ${fr("deux sur trois")}.</li>
        <li><b>What the numbers don’t say</b>: the chart puts museums (red) at ${R[M.CHART_KEY][1]}%; only the voice adds that many young people discovered them with school.</li>
      </ul>
      <p>Listen for the regional voice: the young Montrealer says ${fr('pis')}, everyday Québec speech for ${fr('puis')} (and, then). Respondents could choose more than one outing, so the bars add to more than 100%.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Cột mà bản tin nói đến",
  },
  {
    kicker: '3.3 · patterns and trends', title: "Quy luật và xu hướng", sub: "điều gì thay đổi, và khi nào nó đảo chiều",
    body: `
      <p class="lede">Xu hướng là hướng đi của nhiều số liệu gộp lại. Các câu hỏi về xu hướng hỏi theo hướng nào, đảo chiều khi nào và bao nhiêu.</p>
      <p>Hình cho thấy sáu năm lượng khách của một bảo tàng nghệ thuật thành phố, tính bằng nghìn (giả định):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>Hãy đọc nó như một câu chuyện có bước ngoặt. Lượng khách giảm từ ${T.v[0]} nghìn xuống ${T.v[lo]} nghìn năm ${T.years[lo]} (đỏ), rồi tăng mỗi năm sau đó, vượt mức năm ${T.years[0]} vào năm ${T.years[up]}.</p>
      <p>Tiếng Pháp của xu hướng đáng học thành một bộ:</p>
      <ul>
        <li>${fr("augmenter, croître, progresser")} (tăng); ${fr("diminuer, baisser, chuter")} (giảm); ${fr("rester stable")} (giữ ổn định).</li>
        <li>${fr("atteindre un sommet / son niveau le plus bas")} (đạt đỉnh / chạm đáy); ${fr('dépasser')} (vượt); ${fr("se redresser, reprendre")} (phục hồi).</li>
        <li>${fr("le double, la moitié, un tiers")}; ${fr("une hausse de 20 %")}, ${fr("une baisse de 20 %")}; ${fr("sept sur dix")}.</li>
      </ul>
      <p>Một lựa chọn điển hình: ${fr("La fréquentation a repris et a dépassé son niveau d’avant.")} Ở đây đúng. Các bẫy của nó: ${fr("a diminué de façon constante")} (nó chỉ giảm một lần) và ${fr("est restée stable")} (nó chưa bao giờ). Trong các con số tiếng Pháp, dấu thập phân là dấu phẩy và hàng nghìn cách nhau bằng một khoảng trắng: ${fr('1 000')}, ${fr('2,5 %')}.</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "Một đợt giảm, rồi phục hồi",
  },
  {
    kicker: '3.4 · how an article is organized', title: "Một bài báo được xây dựng thế nào", sub: "mở đầu, bối cảnh, triển khai, giọng nói, kết luận",
    body: `
      <p class="lede">Identify organizing and rhetorical structures and strategies. Questions ask ${fr("Comment l’article est-il organisé ?")} or ${fr("Quel est le rôle de la troisième phrase ?")}</p>
      <p>An article written for Atlas (the street and Nadia are hypothetical; Brussels’ comic-strip murals are real):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="fr">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back to Brussels, whose walls have carried murals of Belgian comic strips since the early 1990s. Its function is not to teach you about comics; it gives this mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${fr("d’abord… ensuite… enfin")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "Mỗi câu và nhiệm vụ của nó",
  },
  {
    kicker: '3.5 · literary text', title: "Một văn bản văn học", sub: "Hugo, và hình dạng của một bài thơ",
    body: `
      <p class="lede">Văn bản Văn học là một dạng bài đọc: một bài thơ, một câu chuyện, một cảnh. Các câu hỏi hỏi nó có nghĩa gì và được xây dựng thế nào.</p>
      ${verse(M.POEM.stanzas, M.POEM.who)}
      ${say(M.POEM.stanzas.flat().map(l => ['A', l]), "Nghe bài thơ", 'lecture')}
      <p>(“Ngày mai, lúc rạng đông, vào giờ đồng quê trắng lên, tôi sẽ lên đường. Bạn thấy đấy, tôi biết rằng bạn đang đợi tôi…”)</p>
      <p>Cấu trúc là một <b>hành trình được kể ở thì tương lai</b>, được vẽ trong hình thành ba bước, mỗi khổ một bước: lên đường (${fr("je partirai, j’irai")}), chính cuộc đi bộ (${fr("je marcherai")}), việc đến nơi. Trong mười một dòng, người đọc có thể tin rằng đây là một người yêu đi gặp ai đó. Dòng 11 làm nó đổi hướng (đỏ): ${fr("je mettrai sur ta tombe")}. ‘Bạn’ đang chờ đã chết. Hugo ghi ngày bài thơ là 3 tháng 9 năm 1847, đêm trước ngày giỗ lần thứ tư của con gái ông, Léopoldine.</p>
      <p>Các câu hỏi về một bài thơ như thế này:</p>
      <ul>
        <li>${fr("Quel temps verbal domine le poème ?")} Thì tương lai đơn (${fr("le futur simple")}).</li>
        <li>${fr("Qu’apprend-on dans le dernier vers de la troisième strophe ?")} Rằng người đó đã chết: bước ngoặt của bài thơ.</li>
        <li>Từ vựng văn học: ${fr("le vers")} (dòng), ${fr("la strophe")} (khổ thơ), ${fr("le ton")}, ${fr("la répétition")}, ${fr('l’anaphore')} (${fr("j’irai… j’irai")}).</li>
      </ul>`,
    cam: { target: [ST.poem + 0.6, 3.4, 0], az: -6, el: 8, dist: 30 }, lit: 'walk', look: {}, scene: 'poem',
    fig: "Ba khổ thơ, một chuyến đi",
  },
  {
    kicker: '3.6 · promotional material', title: "Một tấm áp phích", sub: "tiêu đề, chi tiết, và lời kêu gọi hành động",
    body: `
      <p class="lede">Tài liệu quảng bá được tạo ra để khiến bạn làm điều gì đó. Cấu trúc của nó gần như luôn giống nhau: một tiêu đề thu hút, các chi tiết cung cấp thông tin, một lời kêu gọi hành động.</p>
      <p>Một tấm áp phích viết cho Atlas (lễ hội là giả định):</p>
      ${passage(M.POSTER.lines)}
      <p>Tiêu đề (xanh dương) nêu tên sự kiện; các dòng 3 đến 5 là những dữ kiện người đọc cần (khi nào, ở đâu, bao nhiêu tiền, dành gì cho trẻ em); dòng ${M.POSTER.call + 1} (đỏ) là lời kêu gọi hành động: ${fr(M.POSTER.lines[M.POSTER.call])} Hãy để ý ${fr('vous')}: quảng cáo tiếng Pháp thường gọi công chúng bằng ${fr('vous')}, vừa lịch sự vừa số nhiều, trong khi một tấm áp phích tiếng Tây Ban Nha thường sẽ nói ${fr('tú')}.</p>
      <p>Hãy đọc giờ và ngày theo kiểu Pháp: ${fr("14 h")} là 2 giờ chiều, và ngày đứng trước tháng (${fr("le 1er juin")}, với ${fr('1er')} cho mồng một). Các câu hỏi về áp phích xoay quanh đối tượng (${fr("À qui s’adresse l’affiche ?")}), mục đích, chi tiết và suy luận: ${fr("dans la limite des places disponibles")} (trong khi còn chỗ) gợi ý rằng đến sớm là khôn ngoan.</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "Tấm áp phích yêu cầu bạn làm gì",
  },
  {
    kicker: '3.7 · relative pronouns', title: "Nối các ý bằng qui và que", sub: "đại từ quan hệ như sự liên kết",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${fr(M.REL.a)} ${fr(M.REL.b)} In the figure the repeated ${fr("le griot")} (red) gives way to ${fr('qui')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${fr(M.REL.joined.join(' '))}</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="fr">${r}</td><td>${e}</td><td lang="fr">${x}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Qui or que?</b> Not person versus thing, as in English: ${fr('qui')} is the subject of the verb that follows (${fr("l’artiste qui expose")}), ${fr('que')} its object (${fr("le tableau que nous avons vu")}). ${fr("Que")} becomes ${fr('qu’')} before a vowel; ${fr('qui')} never does.</li>
        <li>${fr("Dont")} replaces ${fr('de')} + a noun: ${fr("parler de ce peintre")} → ${fr("le peintre dont je t’ai parlé")}.</li>
        <li>With ${fr('que')} and a compound past, the past participle agrees with the noun before it: ${fr("les fresques que j’ai vues")}.</li>
      </ul>
      <p>The rubric’s organization row counts cohesive devices like these; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 50 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "Hai câu thành một",
  },
  {
    kicker: '3.8 · transitions', title: "Từ chuyển ý", sub: "những từ cho người nghe biết bạn đang đi đâu",
    body: `
      <p class="lede">Từ chuyển ý là biển chỉ đường: mỗi từ cho người nghe biết ý tiếp theo liên hệ với ý trước thế nào. Tấm bảng nhóm chúng theo chức năng, mỗi lần một hàng.</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="fr">${t.fr.join(', ')}</td></tr>`).join('')}</table>
      <p>Hai lưu ý:</p>
      <ul>
        <li>${fr("Bien que")} (mặc dù) đi với thức giả định: ${fr("Bien que ce soit cher, ça vaut la peine.")} ${fr("Même si")} (ngay cả khi) đi với thức chỉ định: ${fr("Même si c’est cher…")}</li>
        <li>${fr("Puisque")} đưa ra một lý do mà người nghe đã chấp nhận; ${fr("parce que")} đưa ra thông tin mới; ${fr("c’est pourquoi")} và ${fr('donc')} đưa ra một kết quả.</li>
      </ul>
      <p>Với một bài thuyết trình, hãy thêm các từ chuyển ý tạo cấu trúc cho một bài nói: ${fr("Tout d’abord…")}, ${fr("Un autre facteur important est…")}, ${fr('Enfin…')}, ${fr("Pour conclure…")}. Khi nói, chúng làm việc mà các đoạn văn làm trên giấy.</p>
      ${one("Tout d’abord, l’art raconte l’histoire de la communauté. De plus, il réunit plusieurs générations. Cependant, il doit aujourd’hui trouver de nouveaux publics.", "Nghe: các từ chuyển ý trong một bài nói")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "Các từ chuyển ý, từng chức năng một",
  },
  {
    kicker: '3.9 · comparisons', title: "So sánh", sub: "plus, moins và aussi … que",
    body: `
      <p class="lede">So sánh là ngữ pháp của việc mô tả nghệ thuật: tòa nhà này, phong cách kia, xưa và nay.</p>
      <p>Trong hình, nhà thờ lớn (xanh dương) đổi chiều cao bên cạnh bảo tàng, và đường đỏ đánh dấu chiều cao của bảo tàng:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="fr">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Với tính từ: ${fr("plus / moins / aussi + tính từ + que")}. Tính từ vẫn hòa hợp: ${fr("La tour est plus haute que le musée.")}</li>
        <li>Với danh từ: ${fr("plus de / moins de / autant de + danh từ + que")} (${fr("autant de tableaux que")}); với động từ, ${fr("plus que, moins que, autant que")} (${fr("Elle peint plus que moi.")}).</li>
        <li>So sánh nhất lặp lại mạo từ khi tính từ đứng sau danh từ: ${fr("l’œuvre la plus célèbre du musée")}. Lưu ý ${fr('de')} (trong / của) theo sau nó, không phải ${fr('dans')}.</li>
        <li>Các dạng bất quy tắc: ${M.IRREG.map(([a, b, c]) => `${fr(a)} → ${fr(b)}, ${fr(c)}`).join('; ')}. ${fr("Meilleur")} là tính từ (một bộ phim hay hơn), ${fr('mieux')} là trạng từ (cô ấy hát hay hơn).</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "Cao hơn, cao bằng, ít cao hơn",
  },
  {
    kicker: '3.10 · register', title: "Tu hay vous", sub: "một người bạn, hay một hội đồng giám khảo",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a jury.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="fr">${r.fr}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.fr, `Nghe: ${r.who}`)).join(' ')}
      <p>The pronouns, the verbs and the vocabulary move together: ${fr('ça')} becomes ${fr('cela')}, a question by intonation (${fr("Tu viens ?")}) becomes one by inversion (${fr("Viendrez-vous ?")}).</p>
      <ul>
        <li>${fr("Vous")} is both the polite singular and every plural: a group of friends is ${fr('vous')} too.</li>
        <li>Where the line falls varies across the francophone world: in Québec ${fr('tu')} reaches further (colleagues, often strangers of your age); in France, ${fr('vous')} stays longer with adults you don’t know.</li>
      </ul>
      <p>Your Project Presentation is a formal talk: open with ${fr("Bonjour à tous")} or ${fr("Aujourd’hui, je vais vous présenter…")}, not ${fr("Salut, les amis !")} Avoid fillers (${fr("genre, euh, tu vois")}); the delivery row lists them among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "Khoảng cách chính là sắc thái ngôn ngữ",
  },
  {
    kicker: '3.11 · research strategies', title: "Nghiên cứu dự án", sub: "từ các nguồn đến các yếu tố",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project prompt and a packet of 6–8 sources arrive in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic built on the unit’s essential question: ${fr(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="fr">${s}</td><td lang="fr">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Africa’ or ‘the French-speaking world’, but Dakar, or Montréal’s Haitian community.</li>
        <li><b>Pick three factors</b> that answer the prompt, and look for one specific example of each.</li>
        <li><b>Use credible sources, and note them</b> (${fr("D’après un article de…")}): the CED warns against personal anecdotes and stereotypes in place of researched examples, and asks for cultural institutions, reputable news and authentic media from the community.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit in AP Digital Portfolio by April 30, is what you may look at while you present.</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 22, dist: 42 }, lit: 'sources', look: {}, scene: 'research',
    fig: "Mỗi nguồn gắn với một yếu tố",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "Bài thuyết trình dự án", sub: `${M.PRES.prep} phút chuẩn bị, ${M.PRES.talk} phút nói`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="fr">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${fr("le patrimoine")}, ${fr("la tradition orale")}, ${fr("ça me donne la chair de poule")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Bonjour à tous. Aujourd’hui, je vais vous présenter comment l’art raconte l’histoire d’une communauté de Dakar. Je vais parler de trois facteurs : la parole des griots, les fresques et les festivals.", "Nghe: một phần mở đầu")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "Năm phần, theo thứ tự được nói",
  },
  {
    kicker: '3.13 · rate and intonation', title: "Nhịp độ và ngữ điệu", sub: "một câu trần thuật trở thành câu hỏi thế nào",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points.</p>
      <p>In everyday French a yes/no question often has exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${fr(M.TONE.forms[0])} falls at the end; ${fr(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "Nghe: câu hỏi" : "Nghe: câu trần thuật")).join(' ')}
      <ul>
        <li><b>Stress</b> falls on the last syllable of each group of words, not of each word: ${fr("un festival / de musique / en plein air")}. Words inside the group run level.</li>
        <li><b>Linking</b>: French joins words. ${fr("Enchaînement")} carries a pronounced final consonant onto the next vowel (${fr('une‿œuvre')}); ${fr('liaison')} sounds a normally silent one (${fr('les‿artistes')}, ${fr('vous‿allez')}). Never link over ${fr('et')}: ${fr("Paris et | Dakar")}.</li>
        <li>Questions with a question word (${fr("Où… ? Pourquoi… ?")}) usually fall, like statements.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "Cao độ, từng âm tiết một",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Thế giới nói tiếng Pháp ở hai bờ Đại Tây Dương: Pháp, Tây Phi, Haïti và Québec.", facts: () => [["các địa điểm được ghim", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.fr}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one outing could be chosen, so the bars add to more than 100%.`, facts: () => R.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Bảo tàng: cột mà bản báo cáo nêu riêng ra, và giải thích bằng các chuyến tham quan cùng nhà trường.", facts: () => [[R[M.CHART_KEY][0], `${R[M.CHART_KEY][1]}%`]] },
  radio: { text: "Nguồn âm thanh: một phóng viên và một cô gái Montréal trẻ, viết cho Atlas, bằng tiếng Pháp Québec.", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "Năm xu hướng gãy: điểm thấp nhất, sau đó mỗi năm đều tăng.", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["lại trên " + T.years[0], String(T.years[up])]] },
  article: { text: "Một bài báo viết cho Atlas, từng câu một: mỗi câu làm gì.", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Victor Hugo, « Demain, dès l’aube… »: ba khổ thơ, mười hai dòng, một cuộc đi bộ được kể ở thì tương lai.", facts: () => [['stanzas', `${M.POEM.stanzas.length}`], ['tense', "le futur simple"]] },
  walk: { text: "Cuộc đi bộ, từng khổ thơ một. Khổ thứ ba (đỏ) làm bài thơ đổi hướng: người đang chờ nằm trong một ngôi mộ.", facts: s => [["các khổ thơ được hiển thị", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.stanzas.length}`]] },
  poster: { text: "Một tấm áp phích viết cho Atlas: tiêu đề, chi tiết, lời kêu gọi hành động.", facts: () => [["lời kêu gọi hành động", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "Một câu có mệnh đề quan hệ: qui thay cho chủ ngữ bị lặp.", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "Câu thứ hai. Chủ ngữ của nó lặp lại chủ ngữ của câu đầu, nên nó có thể trở thành một mệnh đề quan hệ.", facts: () => [['', M.REL.b]] },
  transitions: { text: "Các từ chuyển ý được nhóm theo chức năng.", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.fr.join(', ')]]; } },
  towers: { text: "Một bảo tàng (trái) và một nhà thờ lớn (phải) giả định.", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "Chiều cao của bảo tàng, được chuyển sang: phía trên nó, plus haut; ngang bằng, aussi haut que; phía dưới, moins haut.", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "Sắc thái ngôn ngữ như khoảng cách: tu cho một người bạn, vous cho một hội đồng giám khảo.", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.fr]]; } },
  sources: { text: `Nghiên cứu cho một chủ đề luyện tập: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `Bài thuyết trình gồm năm phần: ${M.PRES.talk} phút, ít nhất ${M.PRES.factors} yếu tố.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "Cùng những từ ấy như một câu trần thuật và một câu hỏi: chỉ cao độ của âm tiết cuối khác nhau.", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
