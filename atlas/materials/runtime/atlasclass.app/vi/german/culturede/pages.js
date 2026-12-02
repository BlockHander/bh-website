// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German is set inside lang="de" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Goethe's (public domain; source in model.js); every other German
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const one = (t, label = "Nghe", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="de">${lines.join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (viết năm ${M.POEM.written})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Ngôn ngữ và văn hóa", sub: "một ngôn ngữ mang những người nói nó như thế nào",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${de("Wie beeinflussen sich Sprache und Kultur gegenseitig?")}</p>
      <p>Start with one word: <i>hello</i>. German says it differently in each region, and the greeting tells you where you are. The figure lights them in turn:</p>
      <ul>${[...M.REGIONS, ...M.PINS].map(r => `<li><b>${r.name}</b> (${de(r.de)}): ${de(r.hi)}</li>`).join('')}</ul>
      <p>German is an official language in Germany, Austria, Switzerland (one of its four national languages, with French, Italian and Romansh), Liechtenstein (its only one) and Luxembourg (beside French and Luxembourgish). It is also one of Belgium’s three official languages, spoken in the east around Eupen, and is co-official in South Tyrol, in Italy. ${de("Moien")} is Luxembourgish, the everyday language there; German is a language of school, the press and the law.</p>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic expressions, write German’s conventions correctly, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map, 0, 2], az: 0, el: 64, dist: 92 }, lit: 'r3', look: {}, scene: 'map',
    fig: "Tiếng Đức chào hỏi thế nào",
  },
  {
    kicker: '2.1 · du ihr and Sie', title: "Sắc thái ngôn ngữ như khoảng cách", sub: "cùng một câu hỏi cho bốn người nghe",
    body: `
      <p class="lede">Văn phong là mức độ trang trọng của bạn với một người, và tiếng Đức xây nó vào đại từ và động từ. Hình vẽ nó như khoảng cách.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="de">${x.form}</td><td lang="de">${x.de}</td></tr>`).join('')}</table>
      <table class="data"><tr><th></th><th>dùng cho</th><th lang="de">sein</th><th lang="de">haben</th><th lang="de">kommen</th></tr>${M.YOU.map(y => `<tr><td lang="de">${y.form}</td><td>${y.use}</td><td lang="de">${y.sein}</td><td lang="de">${y.haben}</td><td lang="de">${y.kommen}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Sie")} dùng cùng động từ với ${de('sie')} (họ) và luôn được viết hoa: ${de("Kommen Sie?")} Nó dùng cho một người hay nhiều người.</li>
        <li>Dùng ${de('du')} là ${de('duzen')}; dùng ${de("Sie")} là ${de('siezen')}. Việc chuyển được đề nghị, không tự ý: người lớn tuổi hơn hay cấp cao hơn nói ${de("Wollen wir uns duzen?")}</li>
        <li>Học sinh nói ${de("Sie")} với thầy cô, với ${de("Herr")} hoặc ${de("Frau")} và họ: ${de("Frau Becker, haben Sie kurz Zeit?")}</li>
      </ul>
      <p>Văn phong cũng là bằng chứng khi bạn đọc. Một văn bản nói ${de('du')} với người đọc nhắm đến giới trẻ hoặc người ngang hàng; một văn bản nói ${de("Sie")} (${de("Sehr geehrte Kundin, sehr geehrter Kunde, wir informieren Sie…")}) là trang trọng, thường là của doanh nghiệp hay một tổ chức. Các câu hỏi về đối tượng dự định (${de("An wen richtet sich der Text?")}) thường được trả lời bằng dạng của <i>you</i>.</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "Khoảng cách chính là sắc thái ngôn ngữ",
  },
  {
    kicker: '2.2 · regional vocabulary', title: "Một vật, ba từ", sub: "Tiếng Đức ở Đức, Áo và Thụy Sĩ",
    body: `
      <p class="lede">Tiếng Đức có nhiều hơn một chuẩn. Tiếng Đức của người Áo và tiếng Đức chuẩn của Thụy Sĩ là tiếng Đức viết đúng, với từ riêng của chúng, và các nguồn trong bài thi đến từ cả ba nước.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th lang="de">${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="de">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>Trong hình, một từ sáng đỏ khi nó khác với từ của Đức (xanh lam). Ở Viên cà chua thường là ${de("der Paradeiser")}; ở Thụy Sĩ một ổ bánh mì trắng mềm là ${de("das Weggli")}. Ở vùng nói tiếng Đức của Thụy Sĩ, người ta nói các phương ngữ tiếng Đức Thụy Sĩ (${de("Schweizerdeutsch")}) trong đời sống hằng ngày và viết tiếng Đức chuẩn, cũng là thứ bạn sẽ nghe trên tin tức Thụy Sĩ.</p>
      <p>Cùng một đơn đặt hàng, ở Viên và ở Zürich (viết cho Atlas):</p>
      ${M.VOICES.map(v => one(v.de, `Listen: ${v.where}`, v.lang)).join(' ')}
      <p>Từ vùng miền không phải lỗi: CED yêu cầu bạn hiểu ‘a variety of speakers of the target language’. Trong bài viết của riêng bạn, hãy chọn một biến thể và giữ nguyên nó.</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "Từng hàng một",
  },
  {
    kicker: '2.3 · the intended audience', title: "Dành cho ai?", sub: "một bài báo và một biểu đồ",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="de">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): someone starting an apprenticeship (${de("die Lehre")}; an apprentice is ${de("ein Azubi")}, short for ${de("Auszubildende")}), addressed as ${de('du')}, and given advice (${de("Unser Tipp…")}). Clues to an audience: the form of address, what the text assumes you know, and what it asks you to do.</p>
      <p>The chart puts numbers on the article’s rule. Almost all (${M.CHART.rows[0][1]}%) say ${de('du')} to colleagues their own age, but only ${M.CHART.rows[2][1]}% to the boss: the ${de("Du")} has to be offered.</p>`,
    cam: { target: [ST.article + 4.9, 2.2, 0], az: -6, el: 12, dist: 84 }, lit: 'article', look: {}, scene: 'article',
    fig: "Dòng nêu tên người đọc của nó",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "Hai quan điểm", sub: "một bản tin âm thanh",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "Nghe bản tin", kind: 'report' })}
      <p>A radio report written for Atlas: English words in German, ${de("Meeting")} or ${de("Besprechung")}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${de(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${de("Ich sehe das ganz gelassen")} and ${de("Das Deutsche lebt")}; the journalist says ${de("Ich sehe das kritischer")} and ${de("Oft ist das einfach Bequemlichkeit")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${de("Hauptsache, alle verstehen einander")}).</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${de("optimistisch, besorgt, kritisch, begeistert, gleichgültig, nostalgisch, ironisch, sachlich, gelassen")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "Hai quan điểm, một sợi dây",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "Giọng điệu trong một bài thơ", sub: "Goethe, Ein gleiches",
    body: `
      <p class="lede">Literary Text là một dạng bài đọc: một bài thơ, một câu chuyện, một cảnh kịch. Các câu hỏi về giọng điệu hỏi giọng nói cảm thấy gì, và bằng chứng nằm ở hình thức nhiều như ở lời.</p>
      ${verse(M.POEM.lines)}
      ${one(M.POEM.lines.join(' '), "Nghe bài thơ")}
      <p>Goethe (1749–1832) viết tám dòng này năm ${M.POEM.written}, trên tường một túp lều gỗ ở Kickelhahn, một ngọn đồi gần Ilmenau ở Thüringen; chúng xuất hiện trong toàn tập của ông dưới nhan đề ${de("Ein gleiches")} (<i>một bài nữa cùng loại</i>), sau bài ${de("Wandrers Nachtlied")} đầu tiên của ông, và cũng được biết đến dưới tên đó. Trên mọi đỉnh núi là yên tĩnh; trên ngọn cây bạn hầu như không cảm thấy một hơi gió; những chú chim nhỏ lặng im trong rừng (xanh lam trong hình). Rồi bài thơ quay sang người đọc: ${de("Warte nur, balde / Ruhest du auch")}, cứ chờ đã, chẳng bao lâu bạn cũng sẽ nghỉ ngơi (đỏ).</p>
      <p>Giọng điệu bình lặng và yên ả, với điều gì đó sâu hơn bên dưới: sự yên nghỉ sắp đến có thể là giấc ngủ, hoặc cái chết. Các dòng ngắn dần khi thế giới lắng xuống, và từ cuối, ${de('auch')}, gập người đọc vào sự tĩnh lặng ấy. Cách viết cổ là của chính bài thơ: ${de("Ueber")} cho ${de("Über")}, ${de('spürest')} và ${de('ruhest')} cho ${de('spürst')} và ${de('ruhst')}, ${de('balde')} cho ${de('bald')}.</p>`,
    cam: { target: [ST.poem, 3, 0], az: -6, el: 8, dist: 28 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "Thế giới lắng xuống, rồi bước ngoặt",
  },
  {
    kicker: '2.6 · the Perfekt', title: "Nói về quá khứ", sub: "khung câu",
    body: `
      <p class="lede">Thì quá khứ thường ngày của tiếng Đức nói là ${de("Perfekt")}: một trợ động từ, ${de('haben')} hoặc ${de('sein')}, và một quá khứ phân từ. Chúng đứng ở đâu mới là điểm chính.</p>
      <table class="data">${M.KLAMMER.map(k => `<tr><td lang="de">${k.now.map(i => k.words[i]).join(' ')}.</td><td lang="de">${k.perf.map(i => k.words[i]).join(' ')}.</td><td>${k.en}</td></tr>`).join('')}</table>
      <p>Trong hình, động từ hiện tại gập lại; trợ động từ thế chỗ nó, đứng thứ hai trong câu, và quá khứ phân từ đi tận cuối câu (cả hai màu đỏ). Cùng nhau chúng khép quanh mọi thứ khác như một cái khung: các sách ngữ pháp tiếng Đức gọi nó là ${de("Satzklammer")}, khung câu. Bất cứ gì bạn thêm vào (khi nào, ở đâu, với ai) đều nằm bên trong nó: ${de("Wir sind am Sonntag mit den Großeltern nach Wien gefahren.")}</p>
      <ul>
        <li>Động từ có quy tắc: ${de('ge-')} + gốc + ${de('-t')}: ${de("kaufen → gekauft, machen → gemacht")}.</li>
        <li>Động từ bất quy tắc kết thúc bằng ${de('-en')}, thường kèm đổi nguyên âm: ${de("fahren → gefahren, gehen → gegangen, trinken → getrunken")}.</li>
        <li>Không có ${de('ge-')} cho động từ kết thúc bằng ${de('-ieren')} hoặc có tiền tố không nhấn: ${de("telefoniert, besucht, verstanden")}. Tiền tố tách được đứng trước nó: ${de("aufmachen → aufgemacht")}.</li>
      </ul>
      <p>Tiếng Anh đặt cả động từ lại với nhau (<i>we have bought</i>); tiếng Đức giữ câu mở cho đến từ cuối. Khi nghe, hãy chờ quá khứ phân từ: nó cho bạn biết điều gì đã xảy ra.</p>`,
    cam: { target: [ST.klammer, 0.6, 0.4], az: 0, el: 46, dist: 44 }, lit: 'k0', look: {}, scene: 'klammer',
    fig: "Khung câu khép lại",
  },
  {
    kicker: '2.7 · haben or sein', title: "Haben hay sein", sub: "trợ động từ nào",
    body: `
      <p class="lede">Hầu hết động từ lập ${de("Perfekt")} với ${de('haben')}. Một nhóm nhỏ hơn, động từ chuyển từ nơi này sang nơi khác và động từ đổi trạng thái, dùng ${de('sein')}.</p>
      <table class="data"><tr><th></th><th lang="de">haben</th><th lang="de">sein</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="de">${p}</td><td lang="de">${M.HABEN[i]}</td><td lang="de">${M.SEIN[i]}</td></tr>`).join('')}</table>
      <table class="data"><tr><td lang="de">haben</td><td lang="de">${M.PARTS.haben.join(', ')}</td></tr><tr><td lang="de">sein</td><td lang="de">${M.PARTS.sein.join(', ')}</td></tr></table>
      <ul>
        <li><b>${de('sein')}</b>: đổi chỗ (${de("Ich bin nach Graz gefahren")}) hoặc đổi trạng thái (${de("Er ist eingeschlafen")}, ${de("Das Kind ist gewachsen")}), và chính ${de('sein')} và ${de('bleiben')}: ${de("Wir sind zu Hause geblieben")}.</li>
        <li><b>${de('haben')}</b>: mọi trường hợp còn lại, kể cả mọi động từ có tân ngữ trực tiếp: ${de("Ich habe das Auto gefahren")} (tôi đã lái chiếc xe) dùng ${de('haben')}, vì chiếc xe là tân ngữ.</li>
      </ul>
      <p>Ở Nam Đức, Áo và Thụy Sĩ, một vài động từ chỉ vị trí dùng ${de('sein')}: ${de("Ich bin gesessen")}, nơi miền bắc nói ${de("Ich habe gesessen")}. Cả hai đều chuẩn trong vùng của mình.</p>`,
    cam: { target: [ST.aux, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'auxboard', look: {}, scene: 'aux',
    fig: "Haben và sein, từng ngôi một",
  },
  {
    kicker: '2.8 · narrating the past', title: "Quá khứ viết và quá khứ nói", sub: "Präteritum trên trang giấy, Perfekt trong lời nói",
    body: `
      <p class="lede">Tiếng Đức có một thì quá khứ thứ hai, ${de("Präteritum")} (${de("kaufte, fuhr, kam")}). Hai thì không khác nhau về nghĩa, như hai thì quá khứ của tiếng Tây Ban Nha; chúng khác nhau về văn phong.</p>
      <p>Hình kể một buổi tối hai lần (viết cho Atlas). Trước hết như một câu chuyện viết, ở ${de("Präteritum")} (xanh lam):</p>
      ${passage(M.STORY.map(x => x.prat))}
      <p>Rồi như bạn kể cho một người bạn, ở ${de("Perfekt")} (đỏ):</p>
      ${passage(M.STORY.map(x => x.perf))}
      ${one(M.STORY.map(x => x.perf).join(' '), "Nghe: bản nói", 'de-AT')}
      <ul>
        <li><b>Tường thuật viết</b> (tiểu thuyết, bản tin, các văn bản văn học trong bài thi): chủ yếu ${de("Präteritum")}.</li>
        <li><b>Lời nói</b>: chủ yếu ${de("Perfekt")}, nhất là ở miền nam, Áo và Thụy Sĩ; bản nói ở trên được đọc bằng giọng Áo.</li>
        <li>Một vài động từ vẫn ở ${de("Präteritum")} ngay cả trong lời nói: ${de("war, hatte")} và các động từ tình thái (${de("konnte, musste, wollte")}). Vì vậy câu chuyện nói vẫn dùng ${de('stand')}.</li>
      </ul>
      <p>Cho bài thi: hãy nhận ra ${de("Präteritum")} khi bạn đọc, và dùng ${de("Perfekt")} khi bạn nói. Trong bài luận, cái nào cũng đúng; hãy giữ một thì.</p>`,
    cam: { target: [ST.line, 1.2, 0.4], az: -6, el: 14, dist: 30 }, lit: 'events', look: {}, scene: 'line',
    fig: "Một buổi tối, kể hai lần",
  },
  {
    kicker: '2.9 · idiomatic expressions', title: "Thành ngữ", sub: "những cách nói mang nhiều nghĩa hơn từng chữ",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="de">${d.de.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${de("Ich verstehe nur Bahnhof")}: I understand only train station?), look for the figurative one.</p>
      <p>Use idioms you are sure of, in the register they belong to. ${de("Schwein haben")} is fine in a conversation and out of place in an argumentative essay, where ${de("ohne Zweifel")} or ${de("es ist hervorzuheben, dass")} fit better.</p>
      ${one("Morgen habe ich meine Prüfung. Drück mir die Daumen!", "Nghe: một thành ngữ được dùng")}`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "Năm thành ngữ, từng cái một",
  },
  {
    kicker: '2.10 · written conventions', title: "Viết cho đúng", sub: "danh từ viết hoa, ß, và dấu phẩy trước dass",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${de(M.MARKS.wrong.join(' '))} → ${de(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${de(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Every noun takes a capital</b>, and so does anything used as a noun: ${de("das Lesen, etwas Neues")}. Adjectives of nationality don’t: ${de("die deutsche Sprache")}.</li>
        <li><b>ß or ss</b>: since the 1996 reform, ß after a long vowel or a diphthong (${de("die Straße, groß, weiß")}), ss after a short vowel (${de("dass, der Fluss, ich muss")}). Switzerland and Liechtenstein write ss everywhere: ${de("die Strasse")}.</li>
        <li><b>A comma before every subordinate clause</b>: ${de("Ich glaube, dass…; Ich bleibe zu Hause, weil…")}.</li>
        <li><b>Quotation marks</b> open low and close high: ${de('„Hallo“')}. Swiss texts use ${de('«Hallo»')}.</li>
        <li><b>Umlauts</b> change the word: ${de('schon')} (already) and ${de('schön')} (beautiful), ${de('zahlen')} (to pay) and ${de('zählen')} (to count).</li>
      </ul>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 52 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "Từng dấu một",
  },
  {
    kicker: '2.11 · integrating sources', title: "Đan các nguồn vào bài", sub: "mỗi nguồn gắn với một luận điểm",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td lang="de">${x.name} (${x.kind})</td><td lang="de">${x.claim}</td><td lang="de">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or speaker (${de("laut Quelle 1, wie die Grafik zeigt")}).</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${de("Das zeigt, dass…")}, ${de('Deshalb…')}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${de("Zwar behauptet Quelle 2, dass…, aber…")}).</li>
      </ul>
      <p>Mind the word order after ${de('dass')}: the verb goes last (${de("Aus der Grafik geht hervor, dass junge Leute mehr Anglizismen benutzen")}). The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 3.6, 1.6, 0], az: -4, el: 14, dist: 84 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Các nguồn gắn với luận điểm",
  },
  {
    kicker: '2.12 · comparing celebrations', title: "So sánh văn hóa", sub: "phong tục và lễ hội",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&amp;A asks for a comparison in at least one answer.</p>
      <p>The figure ties two Christmases together row by row:</p>
      <table class="data"><tr><th></th><th lang="de">${M.COMPARE.left}</th><th lang="de">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="de">${r.l}</td><td lang="de">${r.r}</td></tr>`).join('')}</table>
      <p>Who brings the presents depends on the region: ${de("das Christkind")} in the south and west of Germany, in Austria and in much of Switzerland, ${de("der Weihnachtsmann")} in the north and east. On the evening of 5 December children put a boot outside the door, and by morning ${de("der Nikolaus")} has filled it.</p>
      <p>A comparison earns credit when it goes past the list to a perspective. A comparison sentence: ${de("In Deutschland packt man die Geschenke schon am Heiligabend aus, während Kinder in den USA bis zum Morgen des 25. Dezember warten; in beiden Ländern ist der Abend davor aber der spannendste.")}</p>
      <p>Useful structures: ${de("während, im Gegensatz zu, genauso wie, anders als, sowohl … als auch, mehr … als")}.</p>`,
    cam: { target: [ST.compare - 1, 2, 0], az: -4, el: 14, dist: 96 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Hai dịp Giáng sinh, nối từng hàng",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Trung Âu. Tiếng Đức là ngôn ngữ chính thức ở Đức, Áo, Thụy Sĩ, Liechtenstein và Luxembourg, và ở Bỉ và Nam Tyrol.", facts: () => [["các vùng được làm sáng", `${M.REGIONS.length}, và ${M.PINS.length} ghim`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.de}).`, facts: () => [['hello', r.hi]] }])),
  ...Object.fromEntries(M.PINS.map((r, i) => [`p${i}`, { text: `${r.name} (${r.de}): quá nhỏ so với các ô của bản đồ, nên được ghim ở thủ đô của nó.`, facts: () => [['hello', r.hi]] }])),
  pair: { text: "Một người nói và một người nghe: khoảng cách giữa họ là văn phong, do người nghe là ai quyết định.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  wordboard: { text: "Một vật, từ của ba nước: Đức, Áo và Thụy Sĩ. Đỏ: một từ khác với từ của Đức.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  article: { text: "Một bài báo viết cho Atlas, cho những người trẻ bắt đầu học nghề: dòng đầu nêu tên người đọc của nó.", facts: () => [['audience', "học viên học nghề mới, được gọi là du"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Hai quan điểm từ một bản tin âm thanh viết riêng cho Atlas, và một điểm chung của chúng (đường nối màu đỏ).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["họ đồng ý", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}. Xanh lam: thế giới đã lắng xuống; đỏ: bước ngoặt hướng về người đọc.`, facts: () => [['tone', "bình lặng, yên ả, với một chút gợi đến cái chết"], ['written', `${M.POEM.written}`]] },
  ...Object.fromEntries(M.KLAMMER.map((k, i) => [`k${i}`, { text: `Perfekt với ${k.words[k.aux] === 'haben' ? 'haben' : 'sein'}: trợ động từ đứng thứ hai, quá khứ phân từ đứng cuối, phần còn lại nằm trong khung.`, facts: () => [['present', `${k.now.map(j => k.words[j]).join(' ')}.`], ["Perfekt", `${k.perf.map(j => k.words[j]).join(' ')}.`]] }])),
  auxboard: { text: "Haben và sein ở thì hiện tại: hai trợ động từ của Perfekt.", facts: s => { const k = M.turn(s, 'aux', 6).k; return [[M.PERSONS[k], `${M.HABEN[k]} · ${M.SEIN[k]}`]]; } },
  timeline: { text: "Một buổi tối trên một trục thời gian, từ lúc đến nơi đến tiếng gõ cửa.", facts: () => [['events', `${M.STORY.length}`]] },
  events: { text: "Các sự kiện, được gọi tên ở Präteritum viết (xanh lam), rồi ở Perfekt nói (đỏ).", facts: () => M.STORY.map(x => [x.v[0], x.v[1]]) },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.de.join(' ')}: từng chữ một, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  sentence: { text: "Một câu như được gõ vội, sửa từng quy ước một.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  srcs: { text: "Ba nguồn, mỗi nguồn nối với luận điểm nó hỗ trợ, và được trích dẫn.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `So sánh văn hóa: ${M.COMPARE.left} và ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
