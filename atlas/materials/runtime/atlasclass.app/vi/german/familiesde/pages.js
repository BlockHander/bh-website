// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Nghe") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('');
const V2 = o => o.map(i => M.V2.words[i]).join(' ');

export const PAGES = [
  {
    kicker: "Chương 1", title: "Gia đình và cộng đồng", sub: "thế giới nói tiếng Đức, và cách khóa học vận hành",
    body: `
      <p class="lede">AP German là một khóa học về giao tiếp: hiểu tiếng Đức bạn đọc và nghe, và làm cho người khác hiểu mình, về những cuộc sống thật ở những nơi có thật.</p>
      <p>Tiếng Đức là ngôn ngữ chính thức ở ${M.COUNTRIES} quốc gia: ${M.REGIONS.map(r => de(r.de)).join(', ')}, và ${M.PINS.slice(0, 3).map(p => de(p.de)).join(', ')} (vùng phía đông nói tiếng Đức của Bỉ), cũng như ở ${de("Südtirol")}, một tỉnh của Ý. Hình lần lượt làm sáng từng nơi; những nơi nhỏ nhất là các chấm ghim. Khóa học yêu cầu bạn biết những nơi này như những cộng đồng, không phải một danh sách: người ta làm ra gì, làm gì, và vì sao.</p>
      <p>College Board xây dựng khóa học trên ba <b>phương thức giao tiếp</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>Sáu đơn vị kiến thức là các chủ đề, không phải các chương ngữ pháp: ${M.UNITS.join(', ')}. Ngữ pháp được dạy ở nơi nó phục vụ một nhiệm vụ. Mỗi chương ở đây lấy một chủ đề, các mục tiêu học tập của nó, các bài đọc và âm thanh của những dạng nhiệm vụ, cùng phần ngữ pháp mà các nhiệm vụ đó cần.</p>
      <p>Đơn vị 1 hỏi: ${de("Wie erleben Familien und Gemeinschaften die heutige Welt?")} (Các gia đình và cộng đồng trải nghiệm thế giới ngày nay như thế nào?)</p>`,
    cam: { target: [ST.map - 7, 0, -2.4], az: 0, el: 62, dist: 54 }, lit: 'r0', look: {}, scene: 'map',
    fig: "Nơi tiếng Đức được nói",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Sản phẩm, thực hành, quan điểm", sub: "con người làm ra gì, làm gì, và vì sao",
    body: `
      <p class="lede">Mọi câu hỏi về văn hóa trong kỳ thi đều quy về ba từ mà CED định nghĩa chính xác.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${de(p.de)}): ${p.def}.</li>`).join('')}</ul>
      <p>Hình dựng một ví dụ. <b>Sản phẩm</b> là chiếc bánh Chủ nhật (xanh lam), thường được nướng ở nhà. <b>Thực hành</b> là ${de("Kaffee und Kuchen")}: khoảng ba giờ chiều Chủ nhật, gia đình, và thường cả ông bà, quây quần quanh bàn dùng cà phê và bánh. Bên dưới cả hai là <b>quan điểm</b> (đỏ): ${M.PPP[2].eg}.</p>
      <p>Quan điểm đó được ghi vào luật. Ở Đức, Điều 140 của Luật Cơ bản giữ quy định của Hiến pháp Weimar rằng Chủ nhật được bảo vệ là ngày nghỉ, và hầu hết cửa hàng đóng cửa; Áo cũng đóng cửa hàng vào Chủ nhật. Từ chỉ điều đó là ${de("die Sonntagsruhe")}, sự yên tĩnh ngày Chủ nhật.</p>
      <p>Quan điểm được vẽ làm nền cho hai thứ còn lại đứng lên, vì hướng dẫn chấm điểm dùng nó theo cách đó: điểm cao về hiểu biết văn hóa cần những ví dụ giải thích sản phẩm hoặc thực hành liên hệ với quan điểm ra sao. Chỉ mô tả chiếc bánh thì được rất ít; giải thích rằng buổi chiều kéo dài vì Chủ nhật thuộc về gia đình mới ghi được điểm.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Một thực hành đứng trên một quan điểm",
  },
  {
    kicker: '1.2 · the main idea', title: "Đọc để tìm ý chính", sub: "một bài báo: nói về điều gì, và vì sao được viết?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas. Multigenerational houses (${de("Mehrgenerationenhäuser")}) are real, backed by a federal program since 2006; this one and its people are hypothetical.</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene; sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${de(M.ARTICLE.lines[M.ARTICLE.main])} (The house is neither a care home nor a nursery school but a meeting place where young and old help each other.) Everything after it shows that help in action.</p>
      <p>Three habits for main-idea questions (${de("Was ist die Hauptidee des Artikels?")}, ${de("Was ist der Zweck des Artikels?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end restates the idea in a speaker’s words.</li>
        <li>Watch for ${de("nicht … sondern")} (not … but): German often puts its point after ${de('sondern')}.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${de('informieren')}, ${de('überzeugen')} (persuade), ${de('kritisieren')}, ${de("werben für")} (promote), ${de('vergleichen')}, ${de('beschreiben')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Câu mà bài báo nói về",
  },
  {
    kicker: '1.3 · supporting details', title: "Chi tiết hỗ trợ", sub: "tìm sự kiện mà câu hỏi cần",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${de("Laut dem Artikel …")} or ${de("Dem Artikel nach …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${de("Wer hilft den älteren Menschen mit dem Handy?")} The article says ${de("Điện thoại thông minh")} and ${de("Senioren")}; the question says ${de("Handy")} and ${de("älteren Menschen")}. The answer is the teenagers (${de("Jugendliche")}).</li>
        <li>${de("Wie viel kostet das Mittagessen?")} ${de("Vier Euro")}, and volunteers cook it.</li>
        <li>${de("Woher kommt das Geld für das Haus?")} From the city and from donations (${de("Spenden")}).</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${de("der Stadtteil")} (district), ${de("die Kita")} (daycare, short for ${de("Kindertagesstätte")}), ${de("der Rentner, die Rentnerin")} (retiree), ${de('ehrenamtlich')} or ${de('freiwillig')} (volunteer), ${de("die Spende")} (donation).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Các chi tiết cho thấy nó",
  },
  {
    kicker: '1.4 · promotional material', title: "Tài liệu quảng bá", sub: "một tờ rơi: dành cho ai, và muốn điều gì",
    body: `
      <p class="lede">Tài liệu quảng bá là một trong bốn dạng nhiệm vụ đọc: một quảng cáo, tờ rơi, tờ gấp, trang web để bán hàng hoặc mời gọi.</p>
      <p>Tờ rơi này được viết cho Atlas; quán sửa chữa ở quận Lend của Graz, Áo, là giả định (còn quán sửa chữa nói chung thì phổ biến khắp các nước nói tiếng Đức):</p>
      ${passage(M.FLYER.lines)}
      <p>Mục đích của nó (tô đỏ) nằm ở dòng ${M.FLYER.purpose + 1}: ${de(M.FLYER.lines[M.FLYER.purpose])} Nó mời mọi người mang đồ hỏng đến và cùng sửa. Dạng mệnh lệnh ${de("Bring … mit")} nói với người đọc như ${de('du')}, như hầu hết quảng cáo nhắm đến công chúng nói chung hiện nay.</p>
      <p>Các văn bản quảng bá nhồi chi tiết vào những dòng ngắn, và câu hỏi nhắm vào chúng: khi nào (${de("jeden ersten Samstag im Monat")}), bao nhiêu tiền (${de("Eintritt frei")}), ai giúp (${de('ehrenamtliche')} thợ điện, thợ may và thợ mộc), và giới hạn (${M.FLYER.items} món mỗi người). Dòng tiêu đề ${de("Wegwerfen? Nicht mit uns!")} (Vứt đi à? Không phải ở chỗ chúng tôi!) nêu quan điểm đằng sau thực hành: đồ vật đáng được giữ lại.</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "Điều tờ rơi muốn",
  },
  {
    kicker: '1.5 · audio and chart', title: "Âm thanh và biểu đồ", sub: "một bản tin radio với một cuộc khảo sát bên cạnh",
    body: `
      <p class="lede">Âm thanh và biểu đồ là một dạng nhiệm vụ nghe: bạn đọc một biểu đồ, rồi nghe một nguồn âm thanh về cùng chủ đề, và các câu hỏi hỏi về từng nguồn và về cả hai cùng lúc.</p>
      <p>Biểu đồ (một khảo sát giả định về ${M.SURVEY.n} gia đình ở Vienna):</p>
      <table class="data"><tr><th lang="de">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>Bây giờ là bản tin, với một phóng viên và một cư dân (viết cho Atlas; giọng người Áo):</p>
      ${say(M.REPORT, "Nghe bản tin", 'report', M.REPORT_LANG)}
      <p>Hãy để ý phần âm thanh làm gì với biểu đồ. Nó biến ${M.SURVEY.rows[0][1]}% thành lời (${de("fast zwei von drei")}, gần hai phần ba) và nêu riêng cột thấp (đỏ): ${de("weniger als jede fünfte")} gia đình tham gia một câu lạc bộ (${M.SURVEY.rows[M.CHART_KEY][1]}%). Rồi cư dân đưa ra lý do mà biểu đồ không thể: ${de("Unter der Woche sind wir alle so eingespannt")} (trong tuần chúng tôi ai cũng quá bận).</p>
      <p>Hãy nghe nước Áo trong các giọng nói: lời chào ${de("Grüß Gott")}, và ${de('fix')} theo nghĩa của người Áo là “ổn định, chắc chắn”. Các câu hỏi kết hợp nhiều nguồn (${de("Laut der Tabelle und dem Bericht …")}) thưởng đúng điều này: con số từ biểu đồ, lời giải thích từ giọng nói.</p>`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -10, el: 18, dist: 42 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Cột mà bản tin nói đến",
  },
  {
    kicker: '1.6 · gender', title: "Der, die, das", sub: "ba giống, một số nhiều, và những từ đi theo sau danh từ",
    body: `
      <p class="lede">Every German noun has a gender: masculine (${de('der')}), feminine (${de('die')}) or neuter (${de('das')}). The noun decides, and the article, the adjective and the verb follow it.</p>
      <p>Use a variety of grammatical structures. In the figure the noun (blue) changes first, then the words around it, their endings in red. The first stud on each tile shows gender (red feminine, blue neuter), the second number (red plural):</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="de">${f.words.join(' ')}</td><td>${M.GENDER[f.g]}</td><td>${f.en}</td></tr>`).join('')}</table>
      <ul>
        <li>Learn every noun with its article: ${de("der Tisch, die Lampe, das Fenster")}. The gender is grammatical, not natural: ${de("das Mädchen")} (the girl) is neuter, because every noun in ${de('-chen')} is.</li>
        <li>Some endings help: ${de("-ung, -heit, -keit, -schaft")} are feminine (${de("die Gemeinschaft")}); ${de("-chen, -lein")} neuter.</li>
        <li>The plural article is ${de('die')} for all three genders; the plural ending varies (${de("Nachbarn, Kinder, Feste")}).</li>
        <li>Many nouns for people add ${de('-in')} for a woman: ${de("der Nachbar, die Nachbarin")}.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "Danh từ đổi; các từ của nó đổi theo",
  },
  {
    kicker: '1.7 · the four cases', title: "Bốn cách", sub: "mạo từ cho biết ai làm gì với ai",
    body: `
      <p class="lede">Tiếng Đức đánh dấu vai trò của mỗi cụm danh từ trong câu ngay trên mạo từ của nó. Có bốn cách như vậy.</p>
      <p>Câu trong hình chứa cả bốn: ${de(M.SENTENCE.words.join(' ') + '.')} (${M.SENTENCE.en}) Mỗi danh từ đều là giống đực, nhưng mạo từ của nó đổi theo vai trò, và tấm bảng phía sau làm sáng dạng nó mang:</p>
      <table class="data"><tr><th>cách</th><th>câu hỏi</th><th>ở đây</th><th>vai trò</th></tr>${M.ROLES.map(r => `<tr><td>${M.CASE_EN[r.c]}</td><td lang="de">${r.q}</td><td lang="de">${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}</td><td>${r.role}</td></tr>`).join('')}</table>
      <table class="data"><tr><th></th>${M.GENDERS.map(g => `<th lang="de">${g}</th>`).join('')}</tr>${M.ART.map((row, r) => `<tr><td lang="de">${M.CASES[r]}</td>${row.map(a => `<td lang="de">${a}</td>`).join('')}</tr>`).join('')}</table>
      <ul>
        <li>Chỉ giống đực đổi ở đối cách: ${de("der → den")}. ${de("Die")} và ${de('das')} giữ nguyên.</li>
        <li>Giới từ đi với một cách cố định: ${de("mit, bei, nach, von, zu, aus, seit")} đi với tặng cách (${de("mit dem Opa")}); ${de("für, ohne, gegen, durch, um")} với đối cách (${de("für den Opa")}).</li>
        <li>Sở hữu cách chủ yếu dùng trong văn viết; khi nói, ${de('von')} + tặng cách thường thay thế nó (${de("der Ball von dem Nachbarn")}, ${de("vom Nachbarn")}).</li>
      </ul>`,
    cam: { target: [ST.cases, 0.4, 0.8], az: 0, el: 50, dist: 44 }, lit: 'artboard', look: {}, scene: 'cases',
    fig: "Mỗi mạo từ làm sáng cách của nó",
  },
  {
    kicker: '1.8 · word order', title: "Động từ đứng thứ hai", sub: "bất cứ thứ gì cũng có thể đứng đầu; động từ không bao giờ dời chỗ",
    body: `
      <p class="lede">Trong câu trần thuật tiếng Đức, động từ đã chia là thành phần thứ hai. Thành phần đứng đầu là do bạn chọn; động từ giữ nguyên vị trí, và chủ ngữ lùi ra sau nó nếu có thành phần khác chiếm vị trí đầu.</p>
      <p>Hình trượt các cụm từ của một câu quanh động từ (đỏ) ở ô 2:</p>
      <table class="data">${M.V2.orders.map((o, i) => `<tr><td lang="de">${V2(o)}.</td><td>đứng đầu: ${M.V2.first[i]}</td></tr>`).join('')}</table>
      <p>Cả ba đều có nghĩa ${M.V2.en} Câu thứ ba chỉ có thể có vì các cách đánh dấu vai trò: ${de("den Enkel")} là đối cách, nên nó là người được thăm dù đứng ở đâu. Đặt nó lên đầu làm nó có sức nặng (chính cháu trai, chứ không phải ai khác, là người ông thăm).</p>
      <ul>
        <li>Thành phần đứng đầu có thể dài: ${de("Jeden Sonntag nach dem Mittagessen besucht …")}; nó vẫn chỉ tính là một.</li>
        <li>${de("Und, aber, oder, denn, sondern")} nằm ngoài phép đếm: ${de("…, aber am Sonntag besucht der Opa …")}.</li>
        <li>Câu hỏi có/không đặt động từ lên đầu: ${de("Besucht der Opa den Enkel?")} Từ để hỏi chiếm ô 1: ${de("Wann besucht der Opa den Enkel?")}</li>
      </ul>
      <p>Bắt đầu bằng cụm chỉ thời gian rồi đảo ngữ là cách nhanh để cho thấy sự đa dạng về cấu trúc trong các nhiệm vụ nói.</p>
      ${one("Am Sonntag besucht der Opa den Enkel.", "Nghe: cụm chỉ thời gian đứng đầu")}`,
    cam: { target: [ST.v2, 0.6, 0.6], az: 0, el: 40, dist: 38 }, lit: 'v2', look: {}, scene: 'v2',
    fig: "Động từ giữ vị trí thứ hai",
  },
  {
    kicker: '1.9 · family vocabulary', title: "Gọi tên một gia đình", sub: "họ hàng, và những gia đình người ta tự tạo nên",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${de('ich')} (blue) to each relative in turn: ${M.WALK.map(k => de(M.TREE.find(t => t.key === k).de)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'ich').map(t => `<tr><td lang="de">${t.de}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Die Eltern")} (parents) and ${de("die Geschwister")} (siblings) are plural-only words for the group; ${de("die Großeltern")} the grandparents.</li>
        <li>Possessives take the noun’s gender and case: ${de("mein Vater, meine Mutter, mein Kind")}; ${de("Ich besuche meinen Vater")} (accusative).</li>
        <li>${de("Die Patchworkfamilie")}, a family with children from earlier relationships, is everyday German, and a good example of a perspective: family is the people who live it, not only the people born into it.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "Từ “ich” đến từng người họ hàng",
  },
  {
    kicker: '1.10 · opinions and preferences', title: "Nói điều bạn thích và nghĩ", sub: "gefallen, mögen, và ý kiến kèm lý do",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. One of the commonest verbs for it works backward from English.</p>
      <p>${de("Mir gefällt das Fest")} means <i>I like the festival</i>, but word for word it says <i>the festival pleases me</i>. The festival is the subject, so the verb agrees with it; the person who likes it is in the dative (${de("mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen")}). In the figure the thing liked (blue) becomes plural and the verb (red) follows: ${M.GEFALLEN.map(g => `${de(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>${de("Mögen")} works like English: ${de("Ich mag Feste")}. ${de("Gern")} with a verb says you like doing it: ${de("Ich tanze gern")}; ${de("am liebsten")} is best of all.</li>
        <li>${de("Ich finde, dass …")} and ${de("Ich glaube, dass …")} send the verb to the end: ${de("Ich finde, dass Familienfeste wichtig sind.")}</li>
        <li>${de("Meiner Meinung nach")} fills the first slot, so the verb comes next: ${de("Meiner Meinung nach sind Familienfeste wichtig.")}</li>
      </ul>
      <p>Openers, from tastes to positions: ${M.OPINION.map(de).join(', ')}. On the speaking tasks, an opinion with a reason (${de("weil …")}) and an example is worth far more than the opinion alone.</p>
      ${one("Meinen Großeltern gefallen die alten Dorffeste, aber mir gefallen die Stadtfeste besser.", "Nghe: một ý kiến có sự đối lập")}`,
    cam: { target: [ST.gefallen, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'gsentence', look: {}, scene: 'gefallen',
    fig: "Động từ theo sau thứ được thích",
  },
  {
    kicker: '1.11 · circumlocution', title: "Khi bạn không có từ", sub: "diễn đạt vòng và diễn đạt lại",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure a speaker doesn’t know a German word for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${de(`${M.GAP.before} ${M.GAP.fill.join(' ')}`)} (On Saturday we are having a party where everyone brings something.)</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>German gives you a second tool: build the word. Compounds are made of parts you know, so ${de("das Familienfest")} (family party) or ${de("das Nachbarschaftsfest")} (neighborhood party) is often understood even if no dictionary lists it.</p>
      <p>The rubric rewards this. Its language-control rows credit responses that keep communication going when they hit a gap; switching to an English word drops you out of the language.</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 60 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "Một lời mô tả ở chỗ của từ",
  },
  {
    kicker: '1.12 · pronunciation', title: "Phát âm và trọng âm", sub: "dấu biến âm, ch, và âm tiết mang trọng âm",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. A few sounds and one stress rule do most of the work.</p>
      <ul>
        <li><b>Umlauts</b> change meaning, often singular to plural: ${M.UMLAUT.map(([a, b]) => `${de(a)} / ${de(b)}`).join(', ')}. For ${de('ü')}, say “ee” with rounded lips; for ${de('ö')}, “eh” with rounded lips.</li>
        <li><b>ch</b> is soft after ${de("e, i, ä, ö, ü")} and consonants (${de("ich, Milch")}) and throaty after ${de("a, o, u")} (${de("ach, Buch")}).</li>
        <li><b>ei</b> sounds like English “eye” and <b>ie</b> like “ee”: ${de("Wein")}, ${de("Wien")}. <b>w</b> is English v; <b>v</b> is usually f (${de("der Vater")}); <b>z</b> is ts.</li>
      </ul>
      <p>Stress: native German words stress their first syllable, unless it is an unstressed prefix (${de("be-, ge-, er-, ver-, zer-, ent-, emp-")}). Words from Latin and French often stress late. The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="de">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "Nghe")}</td></tr>`).join('')}</table>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w3', look: {}, scene: 'stress',
    fig: "Âm tiết mang trọng âm, từng từ một",
  },
  {
    kicker: '1.13 · the Project Q&A', title: "Hỏi đáp về dự án", sub: "bốn câu hỏi, mỗi câu nghe hai lần, mỗi câu 40 giây",
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, "Nghe: phần giới thiệu", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Câu hỏi ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason (${de("weil …")}) and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${de("In meiner Gemeinde dagegen …")} (In my community, on the other hand).</li>
        <li>The interlocutor says ${de('du')}; answer in kind. Fill the 40 seconds: a strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${de("… Entschuldigung, ich meine …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Các câu hỏi vượt qua khoảng cách",
  },
  {
    kicker: "Bài thi · trắc nghiệm", title: "Phần trắc nghiệm vận hành thế nào", sub: "mười một bộ, mỗi bộ năm câu",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in German.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that goes beyond the source: ${de("Welche Frage wäre passend für …?")} (which question would suit the author) or which title would suit a report on the same topic.</p>
      <p>Habits that pay:</p>
      <ul>
        <li>Read the introduction line of each source: it names the topic, the kind of source and where it is from.</li>
        <li>Preview the questions before the audio plays, so you listen for something.</li>
        <li>Answers follow the order of the source; the last question is usually about the whole.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "Một nguồn, năm câu hỏi",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Trung Âu dạng phù điêu giấy. Tiếng Đức được nói khắp giữa lục địa, từ Biển Bắc và Biển Baltic đến dãy Alps.", facts: () => [["chính thức ở", `${M.COUNTRIES} quốc gia, và Nam Tyrol (Ý)`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.de}).`, facts: () => [["Đức", r.note]] }])),
  ...Object.fromEntries(M.PINS.map((p, i) => [`p${i}`, { text: `${p.name} (${p.de}).`, facts: () => [["Đức", p.note]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.de}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: "Một bài báo viết riêng cho Atlas. Ý chính là câu 2, không phải câu 1; phần còn lại là các chi tiết cho thấy nó.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "ý chính và các chi tiết của nó" : p.main > 0.5 && p.back < 0.5 ? "ý chính" : "chưa có gì"]]; } },
  flyer: { text: "Một tờ rơi viết riêng cho Atlas: tài liệu quảng bá. Dòng mục đích của nó mời gọi; các dòng nhỏ mang những chi tiết mà câu hỏi cần.", facts: () => [['limit', `${M.FLYER.items} món mỗi người`], ['entry', "Eintritt frei (miễn phí)"]] },
  chart: { text: `Một khảo sát về ${M.SURVEY.n} gia đình (giả định): họ làm gì vào cuối tuần. Được chọn nhiều hơn một đáp án, nên các cột cộng lại vượt quá 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Hàng mà bản tin nêu riêng: các câu lạc bộ, nơi chưa đến một trong năm gia đình tham gia.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "Nguồn âm thanh: một phóng viên và một cư dân, viết cho Atlas, đọc bằng tiếng Đức của Áo.", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "Một câu dưới dạng các ô. Danh từ (xanh lam) định giống và số; mạo từ và tính từ theo nó, động từ theo số của nó. Chấm nổi: giống (đỏ giống cái, xanh lam giống trung), rồi số (đỏ số nhiều).", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')], ['gender', M.GENDER[M.FORMS[t.k].g]]]; } },
  casesent: { text: "Một câu có đủ bốn cách. Mọi danh từ ở đây đều giống đực, nên chỉ có mạo từ cho thấy mỗi danh từ làm vai trò nào.", facts: s => { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return [[M.CASE_EN[r.c], `${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}`], ['job', r.role]]; } },
  artboard: { text: "Mạo từ xác định ở mọi cách và mọi giống. Hãy học nó như một bảng: cột giống đực đổi nhiều nhất.", facts: s => { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return [['lit', `${M.CASES[r.c]}, ${M.GENDERS[r.g]}: ${M.ART[r.c][r.g]}`]]; } },
  v2: { text: "Động từ ở vị trí thứ hai: một thành phần đứng trước, rồi động từ đã chia, rồi phần còn lại. Chủ ngữ lùi ra sau động từ khi có thành phần khác đứng đầu.", facts: s => { const k = M.turn(s, 'v2', M.V2.orders.length).k; return [['now', V2(M.V2.orders[k])], ['first', M.V2.first[k]]]; } },
  family: { text: "Một gia đình ba thế hệ: ông bà ở phía sau, rồi các con của họ, rồi các cháu.", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "Quan hệ từ “ich” đến một người họ hàng, được gọi tên như người nói sẽ gọi.", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.de, t.en]]; } },
  gsentence: { text: "Một ý kiến với gefallen. Thứ được thích là chủ ngữ: động từ hòa hợp với nó (gefällt, gefallen), và người thích nó ở tặng cách (mir).", facts: s => { const p = M.gefallenU(M.U(s, 'gefallen')); return [['now', M.GEFALLEN[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "Diễn đạt vòng: câu tiếp tục, với một lời mô tả ở chỗ của từ cần dùng.", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `Từ mà người nói không có (“${M.GAP.missing}”). Chuyển sang tiếng Anh thì mất ý; mô tả nó thì giữ được ý.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "Người đối thoại (ghi âm) và bạn. Mỗi câu hỏi được nghe hai lần; bạn trả lời trong 40 giây.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Bốn câu hỏi, không bao giờ được thấy trước. Ít nhất một câu mời một sự so sánh văn hóa.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "Nguồn của một bộ: ở phần đọc là một văn bản (một bài báo, một biểu đồ, một văn bản văn học, một quảng cáo), ở phần nghe là một bản ghi âm.", facts: () => [["bộ trong bài thi", `${M.EXAM.sets}`]] },
  five: { text: "Năm câu hỏi mỗi bộ, tất cả bằng tiếng Đức, theo thứ tự của nguồn.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
