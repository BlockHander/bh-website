// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French is set inside lang="fr" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Verlaine's (public domain; source in model.js); every other French
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const one = (t, label = "Nghe", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="fr">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.book} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Ngôn ngữ và văn hóa", sub: "một ngôn ngữ mang những người nói nó như thế nào",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${fr(M.nb("Comment la langue et la culture s’influencent-elles mutuellement ?"))}</p>
      <p>Start with a number: seventy. In France it is ${fr('soixante-dix')}, sixty-ten, and ninety is ${fr('quatre-vingt-dix')}, four-twenties-ten. In Belgium and French-speaking Switzerland (red in the figure) it is ${fr('septante')} and ${fr('nonante')}. France (blue) keeps the old counting in twenties, and Québec and most of francophone Africa count as France does.</p>
      <p>A number is a small thing, but it is the kind of difference the course is about. French is spoken on five continents, and the exam’s sources come from all of them: a radio report from Montréal, an article from Dakar, a poem from Paris. Which word a speaker uses, and which <i>you</i>, tells you where they are from and how they see the person they are talking to.</p>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write French’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map - 8.4, 0, 3.1], az: 0, el: 64, dist: 46 }, lit: 'septante', look: {}, scene: 'map',
    fig: "Nơi bảy mươi là septante",
  },
  {
    kicker: '2.1 · tu and vous', title: "Sắc thái ngôn ngữ như khoảng cách", sub: "cùng một câu hỏi cho ba người nghe",
    body: `
      <p class="lede">Sắc thái ngôn ngữ là mức độ trang trọng của bạn với ai đó, và trong tiếng Pháp nó được cài sẵn trong đại từ và động từ. Hình vẽ nó như khoảng cách.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="fr">${x.form}</td><td lang="fr">${x.fr}</td></tr>`).join('')}</table>
      <p>Cùng một câu hỏi, ba khoảng cách. Với một người bạn khoảng cách nhỏ: ${fr('tu')}, ${fr("tu viens")}. Với một người hàng xóm lớn tuổi nó rộng ra: ${fr('vous')}, ${fr("vous venez")}. Với hiệu trưởng nó lại rộng thêm, với một danh hiệu (${fr("Madame")}) cộng thêm ${fr('vous')}. Chuyển từ ${fr('vous')} sang ${fr('tu')} là một bước trong một mối quan hệ, và tiếng Pháp có các động từ cho việc đó: ${fr('tutoyer')} và ${fr('vouvoyer')}. ${fr(M.nb("On se tutoie ?"))} xin phép để làm điều đó.</p>
      <p>Sắc thái ngôn ngữ cũng là bằng chứng khi bạn đọc. Một văn bản gọi người đọc là ${fr('tu')} (${fr(M.nb("Tu arrives à Montréal… ?"))}) nhắm tới người trẻ hoặc bạn bè đồng trang lứa; văn bản dùng ${fr('vous')} (${fr(M.nb("Madame, Monsieur, nous vous informons que…"))}) thì trang trọng, thường là của một doanh nghiệp hoặc một tổ chức. Các câu hỏi về đối tượng dự kiến (${fr(M.nb("À qui ce texte s’adresse-t-il ?"))}) thường được trả lời qua dạng của đại từ <i>bạn</i>.</p>
      <p>Và nó khác nhau theo nơi chốn. Ở Québec ${fr('tu')} đến sớm hơn nhiều so với ở Pháp, ngay cả với người phục vụ bàn hay một thầy cô. Trong nhiều gia đình Tây Phi, trẻ em nói ${fr('vous')} với người thân lớn tuổi như một dấu hiệu tôn trọng. Quy tắc không phải là “vous thì lạnh lùng”; mà là “nghe trước, rồi khớp theo.”</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "Khoảng cách chính là sắc thái ngôn ngữ",
  },
  {
    kicker: '2.2 · regional variety', title: "Đếm quá sáu mươi", sub: "Pháp, Bỉ và Thụy Sĩ",
    body: `
      <p class="lede">Bạn sẽ nghe tiếng Pháp từ nhiều quốc gia trong bài thi. Các con số là nơi dễ thấy sự khác biệt nhất, và một câu hỏi nghe có thể xoay quanh một con số.</p>
      <table class="data"><tr><th></th>${M.PLACES_N.map(p => `<th>${p}</th>`).join('')}</tr>${M.NUMS.map(n => `<tr><td>${n.v}</td>${n.w.map(w => `<td lang="fr">${w}</td>`).join('')}</tr>`).join('')}</table>
      <ul>
        <li>Pháp xây 70 đến 99 trên các chục hai mươi: ${fr('soixante-dix')} là 60 + 10, ${fr('quatre-vingts')} là 4 × 20, ${fr('quatre-vingt-dix-neuf')} là 4 × 20 + 10 + 9.</li>
        <li>Bỉ và Thụy Sĩ nói ${fr('septante')} và ${fr('nonante')}. ${fr("Huitante")} cho 80 là của Thụy Sĩ, và chỉ ở các bang Vaud, Valais và Fribourg; Genève nói ${fr('quatre-vingts')} (màu đỏ trên bảng đánh dấu một từ khác với của Pháp).</li>
        <li>${fr('Quatre-vingts')} chỉ thêm <i>s</i> khi không có gì theo sau nó: ${fr("quatre-vingts ans")}, nhưng ${fr("quatre-vingt-deux ans")}.</li>
      </ul>
      <p>Hệ thống nào cũng đúng trong tiếng Pháp của chính bạn; chỉ cần nhận ra tất cả. Một mức giá ${fr("nonante euros")} của người Bỉ cũng là 90 euro như ${fr("quatre-vingt-dix euros")} của người Paris.</p>
      ${one("Ça fait nonante-cinq euros, s’il vous plaît.", "Nghe: một mức giá ở Bruxelles", 'fr-BE')}`,
    cam: { target: [ST.nums, 0, 0.4], az: 0, el: 56, dist: 44 }, lit: 'numboard', look: {}, scene: 'nums',
    fig: "Từ bảy mươi đến chín mươi chín, ba cách",
  },
  {
    kicker: '2.3 · the intended audience', title: "Dành cho ai?", sub: "một bài báo và một biểu đồ",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="fr">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${fr(M.ARTICLE.lines[0].split(' Attends')[0])} It speaks to a student arriving from elsewhere, as ${fr('tu')}, and gives advice (${fr("Notre conseil…")}). Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Most young people still say ${fr('vous')} to an older stranger (${M.CHART.rows[0][1]}%) or an employer (${M.CHART.rows[1][1]}%), fewer than half to a teacher (${M.CHART.rows[2][1]}%), and almost none to their parents (${M.CHART.rows[4][1]}%): the article’s quick ${fr('tu')}, measured.</p>`,
    cam: { target: [ST.article + 3.6, 2.2, 0], az: -6, el: 12, dist: 74 }, lit: 'article', look: {}, scene: 'article',
    fig: "Dòng nêu tên người đọc của nó",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "Hai quan điểm", sub: "một bản tin âm thanh",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.REPORT_LANG, label: "Nghe bản tin", kind: 'report' })}
      <p>A radio report written for Atlas, voiced from Québec: should French say ${fr('courriel')} or ${fr('e-mail')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${fr(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${fr("Ça ne m’inquiète pas du tout")} and ${fr("jamais été aussi vivant")}; the writer says ${fr("Moi, ça m’inquiète")} and ${fr("C’est de la paresse")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${fr("l’important, c’est que tout le monde se comprenne")}).</p>
      <p>The debate is real. ${fr("Courriel")} was coined in Québec, where the Office québécois de la langue française recommends French words for new things, and France’s official terminology commission adopted it in 2003; in everyday speech in France ${fr('mail')} is still common.</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${fr("optimiste, inquiet, critique, enthousiaste, indifférent, nostalgique, ironique, objectif")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 60 }, lit: 'views', look: {}, scene: 'report',
    fig: "Hai quan điểm, một sợi dây",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "Giọng điệu trong một bài thơ", sub: "Verlaine, Il pleure dans mon cœur",
    body: `
      <p class="lede">Văn bản Văn học là một dạng bài đọc: một bài thơ, một câu chuyện, một cảnh. Các câu hỏi về giọng điệu hỏi giọng nói cảm thấy gì, và bằng chứng nằm trong âm thanh và hình thức nhiều như trong các từ.</p>
      <p>Đề từ của bài thơ: ${fr(M.nb(M.POEM.epigraph))}</p>
      ${verse(M.POEM.lines)}
      <p>Paul Verlaine (1844–1896) xuất bản nó trong ${fr(M.POEM.book)} năm ${M.POEM.year}. Dòng đầu được xây dựng trên một tiếng vang: ${fr("il pleure")} (nó khóc) nghe gần giống ${fr("il pleut")} (trời mưa). Hình làm sáng hai phía của tiếng vang đó: cơn mưa bên ngoài (xanh dương) và trái tim bên trong (đỏ).</p>
      <p>Giọng điệu là u sầu, một sự mệt mỏi không có nguyên nhân. Người nói tìm một nguyên nhân và không thấy: ${fr(M.nb("Quoi ! nulle trahison ?"))} (Sao! không có sự phản bội?), ${fr("Ce deuil est sans raison")}. Khổ cuối nêu điều tệ nhất: ${fr("la pire peine / De ne savoir pourquoi")}, nỗi đau tệ nhất là không biết vì sao. Các dòng ngắn và ${fr('cœur')} và ${fr('pluie')} lặp lại khiến bài thơ nghe như cơn mưa đều đặn mà nó mô tả.</p>
      <p>Các từ chỉ giọng điệu cho bài thi: ${fr("mélancolique, nostalgique, résigné, angoissé, serein, joyeux, ironique")}.</p>`,
    cam: { target: [ST.poem, 5.4, 0], az: -6, el: 8, dist: 36 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "Mưa bên ngoài, lòng bên trong",
  },
  {
    kicker: '2.6 · passé composé and imparfait', title: "Kể một câu chuyện", sub: "bối cảnh dùng imparfait, các sự kiện dùng passé composé",
    body: `
      <p class="lede">Mọi câu chuyện tiếng Pháp đều dùng cùng lúc hai thì quá khứ. Imparfait vẽ nên bối cảnh; passé composé đẩy cốt truyện đi tới.</p>
      ${passage(M.STORY.map(x => x.fr))}
      ${one(M.STORY.map(x => x.fr).join(' '), "Nghe câu chuyện", 'fr-CA')}
      <p>Một đêm Giáng sinh ở thành phố Québec, viết riêng cho Atlas (${fr('tourtière')} là món bánh nhân thịt của một ${fr('réveillon')} ở Québec). Trên trục thời gian của hình, các imparfait là những đoạn kéo dài (màu xanh): ${M.STORY.filter(x => x.span).map(x => fr(x.verb)).join(', ')} đang diễn ra, không thấy lúc bắt đầu hay kết thúc. Các passé composé là những cột mốc (màu đỏ): ${M.STORY.filter(x => x.at !== undefined).map(x => fr(x.verb)).join(', ')} đã xảy ra, cái này nối tiếp cái kia, trong bối cảnh ấy.</p>
      <ul>
        <li><b>Imparfait</b>: bối cảnh, mô tả, giờ giấc và thời tiết (${fr("c’était, il faisait froid")}), điều đang diễn ra (${fr('préparait')}), điều từng lặp đi lặp lại.</li>
        <li><b>Passé composé</b>: các sự kiện đã hoàn tất theo thứ tự, nhất là sau ${fr("tout à coup")}.</li>
      </ul>
      <p>Dòng cuối có cả hai: ${fr(M.nb("ma cousine est entrée : elle arrivait de Paris"))}. Cô ấy bước vào (một sự kiện); cô ấy đang trên đường từ Paris tới (bối cảnh của sự kiện đó). Khi đọc, sự chuyển đổi cho bạn biết hành động bắt đầu khi nào; khi viết, dùng đúng cho thấy sự đa dạng cấu trúc mà hàng tiêu chí kiểm soát ngôn ngữ đánh giá cao.</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "Các đoạn và các cột mốc",
  },
  {
    kicker: '2.7 · the passé composé', title: "Cấu tạo passé composé", sub: "avoir hoặc être, và phân từ",
    body: `
      <p class="lede">Passé composé gồm hai từ: một động từ trợ ở thì hiện tại, rồi phân từ quá khứ. Hầu hết động từ dùng ${fr('avoir')}; một danh sách ngắn dùng ${fr('être')}. Bảng chia cho một động từ mỗi loại, từng ngôi một.</p>
      <table class="data"><tr><th></th><th lang="fr">fêter (avoir)</th><th lang="fr">arriver (être)</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="fr">${p}</td><td lang="fr">${M.PC_AVOIR[i]}</td><td lang="fr">${M.PC_ETRE[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Với ${fr('être')}, phân từ hòa hợp với chủ ngữ như một tính từ: ${fr("elle est arrivée")}, ${fr("ils sont arrivés")}, ${fr("elles sont arrivées")}.</li>
        <li>Các động từ ${fr('être')} là động từ chỉ sự đến và đi và sự thay đổi trạng thái: ${M.WITH_ETRE.map(fr).join(', ')}; và mọi động từ phản thân (${fr("je me suis levée")}).</li>
        <li>Với ${fr('avoir')}, phân từ không hòa hợp với chủ ngữ (${fr("elles ont fêté")}); nó chỉ hòa hợp với tân ngữ trực tiếp đứng trước nó (${fr("la fête qu’elles ont organisée")}).</li>
      </ul>
      <p>Imparfait chỉ có một bước: lấy dạng ${fr('nous')} của thì hiện tại, bỏ ${fr('-ons')}, thêm ${fr("-ais, -ais, -ait, -ions, -iez, -aient")}: ${M.IMPF.map(fr).join(', ')}. Chỉ ${fr('être')} là bất quy tắc (${fr('j’étais')}).</p>
      <table class="data"><tr><td>passé composé</td><td lang="fr">${M.CUES.pc.join(', ')}</td></tr><tr><td>imparfait</td><td lang="fr">${M.CUES.impf.join(', ')}</td></tr></table>
      <p>Các dấu hiệu giúp ích, nhưng ý nghĩa mới quyết định: ${fr("Chaque année, nous fêtions Noël chez mes grands-parents, mais cette année-là, nous l’avons fêté à Paris.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'pcboard', look: {}, scene: 'past',
    fig: "J’ai fêté, je suis arrivé",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "Thành ngữ", sub: "những cách nói mang nhiều nghĩa hơn từng chữ",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="fr">${d.fr.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${fr("Il m’a posé un lapin")}: he put down a rabbit for me?), look for the figurative one.</p>
      <p>Some expressions belong to a place. One exclamation, <i>how great!</i>, four ways:</p>
      <table class="data">${M.COOL.map(([e, w]) => `<tr><td lang="fr">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${fr(M.COOL[1][0])} is fine in a conversation and out of place in an argumentative essay, where ${fr("il faut souligner que")} or ${fr("sans aucun doute")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "Năm thành ngữ, từng cái một",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "Một vật, ba từ", sub: "Tiếng Pháp trên thế giới",
    body: `
      <p class="lede">Tiếng Pháp là một ngôn ngữ với nhiều vốn từ theo vùng. Các nguồn trong đề thi đến từ nhiều nơi, nên cùng một vật có thể có tên khác nhau trong hai nguồn của cùng một bộ đề.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="fr">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>Các bữa ăn là cái bẫy. Ở Québec, Bỉ và Thụy Sĩ, ${fr("le déjeuner")} là bữa sáng và ${fr("le dîner")} là bữa trưa; ở Pháp chúng là bữa trưa và bữa tối. Một lời mời ${fr("à dîner")} nghĩa là buổi trưa ở Brussels và buổi tối ở Paris.</p>
      <p>Thêm vài từ từ khắp thế giới nói tiếng Pháp:</p>
      <table class="data">${M.MORE.map(([a, b, c]) => `<tr><td lang="fr">${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>Từ vựng theo vùng không phải là lỗi: CED yêu cầu bạn hiểu ‘nhiều kiểu người nói ngôn ngữ đích’, không chỉ một chuẩn. Với bài viết của mình, hãy chọn một biến thể và giữ nguyên nó; khi không biết một từ, hãy mô tả nó (diễn đạt vòng, Chương 1).</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "Từng hàng một",
  },
  {
    kicker: '2.10 · written conventions', title: "Viết cho đúng", sub: "dấu, chữ thường, khoảng trắng",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${fr(M.MARKS.wrong.join(' '))} → ${fr(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${fr(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Accents that tell words apart</b>: ${fr('où/ou')} (where, or), ${fr('à/a')} (to, has), ${fr('là/la')} (there, the), ${fr('dû/du')}.</li>
        <li><b>Small letters</b> for days, months and languages: ${fr("le lundi, en mai, le français")}. A nationality is capitalized as a noun and not as an adjective: ${fr("les Français")}, but ${fr("la cuisine française")}.</li>
        <li><b>Spaces before</b> ${fr('? ! : ;')} and inside ${fr("« guillemets »")}, the French quotation marks: ${fr(M.nb("Il a dit : « Tu viens ? »"))}</li>
        <li><b>Accents on capitals</b> are standard in careful writing: ${fr("À bientôt, État")}.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for accents takes a minute. The College Board also accepts the 1990 spelling reform (${fr("la nouvelle orthographe")}): ${fr('paraitre')} without its circumflex is not penalized.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "Từng dấu một",
  },
  {
    kicker: '2.11 · organization', title: "Một bài luận, có tổ chức", sub: "các đoạn văn và những từ nối chúng",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="fr">${e.fr}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="fr">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${fr("de plus")} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "Năm đoạn văn, chia ra",
  },
  {
    kicker: '2.12 · integrating sources', title: "Đan các nguồn vào bài", sub: "mỗi nguồn gắn với một luận điểm",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td>${x.name} (${x.kind})</td><td lang="fr">${x.claim}</td><td lang="fr">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or author, as the prompt allows.</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${fr("Cela montre que…")}, ${fr("Par conséquent,…")}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${fr("Bien que la source 2 affirme que…, …")}; ${fr("bien que")} takes the subjunctive).</li>
      </ul>
      <p>The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 2, 1.6, 0], az: -4, el: 14, dist: 50 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Các nguồn gắn với luận điểm",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "So sánh văn hóa", sub: "phong tục và lễ hội",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&amp;A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row: the Tabaski, as Senegal and much of West Africa call Eid al-Adha, and Thanksgiving.</p>
      <table class="data"><tr><th></th><th lang="fr">${M.COMPARE.left}</th><th lang="fr">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="fr">${r.l}</td><td lang="fr">${r.r}</td></tr>`).join('')}</table>
      <p>A comparison earns credit when it goes past the list to a perspective. Both are family feasts built around one dish. At the Tabaski the sheep is sacrificed in memory of Abraham, and part of the meat is given to neighbors and to those who have less: the feast is a duty of sharing. Thanksgiving centers on gratitude within the family. The Tabaski follows the Islamic lunar calendar, so it comes about eleven days earlier each year; Thanksgiving is fixed to a weekday.</p>
      <p>A comparison sentence: ${fr("Au Sénégal, les familles partagent la viande du mouton avec leurs voisins, alors qu’aux États-Unis, le repas de Thanksgiving reste surtout familial ; dans les deux cas, cependant, la fête réunit toute la famille autour d’un plat.")}</p>
      <p>Useful structures: ${fr("alors que, tandis que, en revanche, comme, à la différence de, aussi … que, plus … que")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 62 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Hai lễ hội, nối từng hàng",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Tây Âu và Maghreb. Ở đây tiếng Pháp đếm bảy mươi và chín mươi theo hai cách.", facts: () => [["so sánh các số", `${M.NUMS.length}`]] },
  septante: { text: "Septante (70) và nonante (90): Bỉ và vùng nói tiếng Pháp của Thụy Sĩ. Huitante (80) được dùng ở Vaud, Valais và Fribourg.", facts: () => [['70', 'septante'], ['90', 'nonante']] },
  soixante: { text: "Soixante-dix và quatre-vingt-dix: Pháp, đếm theo hai mươi. Québec và phần lớn châu Phi nói tiếng Pháp đếm giống vậy.", facts: () => [['70', 'soixante-dix'], ['90', 'quatre-vingt-dix']] },
  pair: { text: "Một người nói và một người nghe: khoảng cách giữa họ là văn phong, do người nghe là ai quyết định.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  numboard: { text: "Từ bảy mươi đến chín mươi chín ở Pháp, Bỉ và vùng nói tiếng Pháp của Thụy Sĩ. Màu đỏ: từ khác với của Pháp.", facts: s => { const n = M.NUMS[M.turn(s, 'nums', M.NUMS.length).k]; return [[`${n.v}`, n.w.join(' · ')]]; } },
  article: { text: "Một bài báo viết riêng cho Atlas, dành cho học sinh đến Montréal: dòng đầu nêu tên người đọc của nó.", facts: () => [['audience', "học sinh đến học, xưng hô bằng tu"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Hai quan điểm từ một bản tin âm thanh viết riêng cho Atlas, và một điểm chung của chúng (đường nối màu đỏ).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["họ đồng ý", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}: toàn bộ bài thơ. Màu xanh: cơn mưa; màu đỏ: trái tim.`, facts: () => [['tone', 'melancholy'], ['published', `${M.POEM.year}`]] },
  timeline: { text: "Một buổi tối trên trục thời gian, từ khoảnh khắc đầu tiên đến khoảnh khắc cuối cùng của đêm Giáng sinh.", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "Bối cảnh, dùng imparfait: điều đang diễn ra, không thấy lúc bắt đầu hay kết thúc.", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.fr]) },
  events: { text: "Các sự kiện, dùng passé composé: đã hoàn tất, theo thứ tự.", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.fr]) },
  pcboard: { text: "Passé composé: fêter với avoir, arriver với être (phân từ của nó hòa hợp với chủ ngữ).", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PC_AVOIR[k]} · ${M.PC_ETRE[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.fr.join(' ')}: từng chữ một, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "Một vật, từ ngữ của ba nơi: Pháp, Québec và Bỉ.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "Một câu hỏi gõ vội, được sửa từng quy ước một.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "Các đoạn văn của một bài luận, mỗi đoạn mở đầu bằng một từ nối.", facts: () => M.ESSAY.map(e => [e.part, e.fr]) },
  srcs: { text: "Ba nguồn, mỗi nguồn nối với luận điểm nó hỗ trợ, và được trích dẫn.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `So sánh văn hóa: ${M.COMPARE.left} và ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
