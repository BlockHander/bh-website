// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish is set inside lang="es" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Bécquer's (public domain; source in model.js); every other Spanish
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const one = (t, label = "Nghe", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="es">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Ngôn ngữ và văn hóa", sub: "một ngôn ngữ mang những người nói nó như thế nào",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${es("¿Cómo se influyen la lengua y la cultura entre sí?")}</p>
      <p>Start with one word: <i>you</i>. Spanish has several, and which one a speaker uses says where they are from and how close they feel to you. The figure maps two of them:</p>
      <ul>
        <li><b>${es("Vos")}</b> (red) is the everyday informal <i>you</i> in Argentina, Uruguay, Paraguay and most of Central America, and is heard beside ${es('tú')} in parts of Colombia, Chile, Bolivia, Ecuador and Venezuela (the small red tiles: by region or by register, not everywhere), and in pockets elsewhere, such as Chiapas in Mexico.</li>
        <li><b>${es("Vosotros")}</b> (blue) is the informal plural <i>you</i> of Spain. In the Americas, ${es('ustedes')} serves for every group, friends or strangers.</li>
      </ul>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write Spanish’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'general', look: {}, scene: 'map',
    fig: "Nơi người ta nói vos và vosotros",
  },
  {
    kicker: '2.1 · tú and usted', title: "Sắc thái ngôn ngữ như khoảng cách", sub: "cùng một câu hỏi cho ba người nghe",
    body: `
      <p class="lede">Sắc thái trang trọng là mức độ lịch sự của bạn với một người, và trong tiếng Tây Ban Nha nó nằm ngay trong động từ. Hình vẽ nó thành khoảng cách.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="es">${x.form}</td><td lang="es">${x.es}</td></tr>`).join('')}</table>
      <p>Cùng một câu hỏi, ba khoảng cách. Với bạn bè, khoảng cách nhỏ: ${es('tú')}, ${es('vienes')}. Với người hàng xóm lớn tuổi, nó rộng ra: ${es('usted')}, dùng động từ ngôi thứ ba (${es('viene')}). Với thầy hiệu trưởng, nó lại rộng thêm, với một danh xưng (${es("señora directora")}) đặt trước ${es('usted')}.</p>
      <p>Sắc thái trang trọng cũng là bằng chứng khi bạn đọc. Một văn bản gọi người đọc là ${es('tú')} (${es("¿Vienes a estudiar…?")}) nhắm đến người trẻ hoặc bạn bè đồng trang lứa; văn bản dùng ${es('usted')} (${es("Estimado cliente, le informamos…")}) thì trang trọng, thường là của một doanh nghiệp hay tổ chức. Các câu hỏi về đối tượng người đọc (${es("¿A quién va dirigido el texto?")}) thường được trả lời nhờ dạng của từ <i>bạn</i>.</p>
      <p>Và nó thay đổi theo từng nơi. Ở một số vùng của Colombia và Costa Rica, nhiều gia đình dùng ${es('usted')} với nhau, như dấu hiệu của sự thân thương chứ không phải của khoảng cách. Quy tắc không phải là "usted thì lạnh lùng", mà là "nghe trước, rồi dùng cho khớp".</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "Khoảng cách chính là sắc thái ngôn ngữ",
  },
  {
    kicker: '2.2 · vos and vosotros', title: "Năm cách nói \"bạn\"", sub: "tú, vos, usted, vosotros, ustedes",
    body: `
      <p class="lede">Bạn sẽ nghe cả năm cách này trong bài thi, vì các nguồn của nó đến từ khắp thế giới nói tiếng Tây Ban Nha. Bạn cần nhận ra tất cả, và tự mình dùng nhất quán một hệ thống.</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="es">${v}</th>`).join('')}<th>dùng ở</th></tr>${M.YOU.map((y, r) => `<tr><td lang="es">${y}</td>${M.FORMS[r].map(f => `<td lang="es">${f}</td>`).join('')}<td>${M.WHERE[r]}</td></tr>`).join('')}</table>
      <ul>
        <li>Các dạng ${es('vos')} ở thì hiện tại được nhấn ở phần đuôi: ${es('hablás')}, ${es('comés')}, ${es('vivís')}; và ${es("vos sos")} cho <i>bạn là</i>.</li>
        <li>${es("Usted")} và ${es('ustedes')} dùng các dạng ngôi thứ ba, vì xưa kia chúng là danh xưng: ${es("vuestra merced")}, <i>ngài</i>.</li>
        <li>Hàng ${es('vosotros')} (màu xanh trong hình) chỉ có ở Tây Ban Nha: ${es("¿Vosotros sois de Madrid?")}</li>
      </ul>
      <p>Khi tự nói và viết, dùng giọng vùng nào cũng đúng; trộn lẫn chúng trong một câu thì không. Hãy chọn ${es('tú')} (hoặc ${es('vos')}) cho bạn bè và ${es('usted')} cho trường hợp trang trọng, và giữ các động từ và đại từ đi kèm lựa chọn của bạn (${es('te')} với ${es('tú')}, ${es('le/lo/la')} với ${es('usted')}).</p>
      ${one("¿Vos sos de Buenos Aires? ¡Qué bueno! ¿Y qué querés hacer este fin de semana?", "Nghe: vos, từ Argentina", 'es-AR')}`,
    cam: { target: [ST.vos, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'you', look: {}, scene: 'vos',
    fig: "Năm dạng, mỗi lần một hàng",
  },
  {
    kicker: '2.3 · the intended audience', title: "Dành cho ai?", sub: "một bài báo và một biểu đồ",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="es">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${es("¿Vienes a estudiar a Medellín?")} It speaks to a student arriving from elsewhere, as ${es('tú')}, and gives advice (${es("Nuestro consejo…")}). Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Almost everyone (${M.CHART.rows[0][1]}%) uses ${es('usted')} with strangers, but ${M.CHART.rows[3][1]}% also use it with their parents: the article’s ${es('usted')} of affection, measured.</p>`,
    cam: { target: [ST.article + 3.5, 2.2, 0], az: -6, el: 12, dist: 60 }, lit: 'article', look: {}, scene: 'article',
    fig: "Dòng nêu tên người đọc của nó",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "Hai quan điểm", sub: "một bản tin âm thanh",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "Nghe bản tin", kind: 'report' })}
      <p>A radio report written for Atlas, voiced from Spain: should Spanish say ${es("correo electrónico")} or ${es('email')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${es(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${es("No me preocupa nada")} and ${es("más vivo que nunca")}; the writer says ${es("A mí sí me preocupa")} and ${es("Es pura pereza")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${es("lo importante es que todos nos entiendan")}).</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${es("optimista, preocupado, crítico, entusiasta, indiferente, nostálgico, irónico, objetivo")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "Hai quan điểm, một sợi dây",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "Giọng điệu trong một bài thơ", sub: "Bécquer, Rima LIII",
    body: `
      <p class="lede">Văn bản văn học là một dạng bài đọc: một bài thơ, một câu chuyện, một cảnh kịch. Câu hỏi về giọng điệu hỏi giọng nói cảm thấy gì, và bằng chứng nằm ở hình thức cũng nhiều như ở từ ngữ.</p>
      ${verse(M.POEM.lines)}
      <p>Gustavo Adolfo Bécquer (1836–1870) viết những bài thơ tình được trích dẫn nhiều nhất bằng tiếng Tây Ban Nha; các bài Rimas ra mắt một năm sau khi ông mất. Từng dòng: những con én đen sẽ trở lại treo tổ trên ban công của em (màu xanh trong hình), nhưng những con đã dừng lại ngắm vẻ đẹp của em và niềm hạnh phúc của anh, những con đã học tên chúng ta, ${es("ésas… ¡no volverán!")} (màu đỏ).</p>
      <p>Giọng điệu là hoài niệm và cam chịu, và cấu trúc tạo nên điều đó. Mỗi khổ thơ hứa một sự trở lại (${es('volverán')}) và khổ tiếp theo lấy nó đi (${es("no volverán")}). Các dấu chấm lửng (${es('Ésas…')}) là khoảng ngừng trước cú đánh. Lưu ý cách viết cũ: các ấn bản của Bécquer viết giới từ ${es('a')} có dấu, ${es('á')}; ngày nay nó không còn dấu.</p>`,
    cam: { target: [ST.poem, 3.2, 0], az: -6, el: 8, dist: 32 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "Điều gì trở lại, và điều gì sẽ không",
  },
  {
    kicker: '2.6 · preterite and imperfect', title: "Kể một câu chuyện", sub: "bối cảnh ở thì imperfecto, các sự kiện ở thì pretérito",
    body: `
      <p class="lede">Mọi câu chuyện bằng tiếng Tây Ban Nha đều dùng cùng lúc hai thì quá khứ. Thì imperfecto (quá khứ chưa hoàn thành) vẽ nên khung cảnh; thì pretérito (quá khứ hoàn thành) đẩy cốt truyện tiến lên.</p>
      ${passage(M.STORY.map(x => x.es))}
      ${one(M.STORY.map(x => x.es).join(' '), "Nghe câu chuyện")}
      <p>Trên trục thời gian của hình, các động từ imperfecto là các đoạn kéo dài (màu xanh): ${M.STORY.filter(x => x.span).map(x => es(x.verb)).join(', ')} đang diễn ra, không thấy điểm bắt đầu hay kết thúc. Các động từ pretérito là các cột mốc (màu đỏ): ${M.STORY.filter(x => x.at !== undefined).map(x => es(x.verb)).join(', ')} đã xảy ra, cái này nối tiếp cái kia, bên trong khung cảnh.</p>
      <ul>
        <li><b>Imperfecto</b>: bối cảnh, mô tả, thời gian và thời tiết (${es("era, hacía frío")}), điều đang diễn ra (${es('preparaba')}), điều từng xảy ra thường xuyên.</li>
        <li><b>Pretérito</b>: các sự kiện đã hoàn thành theo trình tự, đặc biệt sau ${es("de repente")}.</li>
      </ul>
      <p>Dòng cuối có cả hai: ${es("entró mi prima, que llegaba de Madrid")}. Cô ấy bước vào (một sự kiện); cô ấy đang trên đường từ Madrid đến (bối cảnh của sự kiện đó). Khi đọc, sự chuyển đổi này cho bạn biết hành động bắt đầu khi nào; khi viết, dùng đúng thể hiện sự đa dạng cấu trúc mà hàng tiêu chí kiểm soát ngôn ngữ chấm điểm cao.</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "Các đoạn và các cột mốc",
  },
  {
    kicker: '2.7 · the two past tenses', title: "Tạo thì quá khứ", sub: "celebrar, ở thì pretérito và imperfecto",
    body: `
      <p class="lede">Bảng chia một động từ có quy tắc ở cả hai thì quá khứ, mỗi lần một ngôi.</p>
      <table class="data"><tr><th></th><th lang="es">pretérito</th><th lang="es">imperfecto</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="es">${p}</td><td lang="es">${M.PRET[i]}</td><td lang="es">${M.IMPF[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Thì pretérito có dấu viết ở ${es('yo')} và ${es('él')}: ${es("celebré, celebró")}. Không có dấu, ${es('celebro')} là thì hiện tại.</li>
        <li>Thì pretérito của ${es('nosotros')} giống thì hiện tại (${es('celebramos')}); ngữ cảnh quyết định.</li>
        <li>Với động từ ${es('-er')} và ${es('-ir')}, thì imperfecto kết thúc bằng ${es('-ía')}: ${es("comía, vivíamos")}. Chỉ có ba động từ bất quy tắc ở thì imperfecto: ${es("ser (era), ir (iba), ver (veía)")}.</li>
      </ul>
      <p>Các từ báo hiệu từng thì:</p>
      <table class="data"><tr><td>pretérito</td><td lang="es">${M.CUES.preterite.join(', ')}</td></tr><tr><td>imperfecto</td><td lang="es">${M.CUES.imperfect.join(', ')}</td></tr></table>
      <p>Các từ báo hiệu có ích, nhưng ý nghĩa mới quyết định: ${es("Cada año celebrábamos la Nochebuena en casa de los abuelos, pero ese año la celebramos en Madrid.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'pastboard', look: {}, scene: 'past',
    fig: "Celebré, celebraba",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "Thành ngữ", sub: "những cách nói mang nhiều nghĩa hơn từng chữ",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="es">${d.es.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${es("Me tomó el pelo")}: he took my hair?), look for the figurative one.</p>
      <p>Some expressions change with the country. One exclamation, <i>how cool!</i>, five ways:</p>
      <table class="data">${M.COOL.map(([e, w]) => `<tr><td lang="es">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${es("¡Qué guay!")} is fine in a conversation and out of place in an argumentative essay, where ${es("sin lugar a dudas")} or ${es("cabe destacar que")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "Năm thành ngữ, từng cái một",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "Một vật, ba từ", sub: "Tiếng Tây Ban Nha trên thế giới",
    body: `
      <p class="lede">Tiếng Tây Ban Nha là một ngôn ngữ với các vốn từ vựng theo vùng. Các nguồn trong bài thi đến từ nhiều nước, nên cùng một vật có thể có tên khác nhau trong hai nguồn của một bộ đề.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="es">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>Hai lưu ý. Một từ có thể mang nghĩa khác nhau ở những nơi khác nhau: ${es('camión')} ở đâu cũng là xe tải, và ở Mexico còn là xe buýt thành phố. Và các từ vùng miền không phải là lỗi: CED yêu cầu bạn hiểu "nhiều kiểu người nói ngôn ngữ đích", chứ không chỉ một chuẩn.</p>
      <p>Khi tự viết, hãy chọn một giọng vùng và giữ nguyên, và khi không biết một từ vùng miền, hãy mô tả nó (nói vòng, Chương 1).</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "Từng hàng một",
  },
  {
    kicker: '2.10 · written conventions', title: "Viết cho đúng", sub: "dấu hỏi, dấu sắc, chữ thường",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${es(M.MARKS.wrong.join(' '))} → ${es(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${es(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>¿ and ¡</b> open every question and exclamation, where it begins, even mid-sentence: ${es("Si llueve, ¿vamos al cine?")}</li>
        <li><b>Question words take an accent</b> when they ask, directly or indirectly: ${es('¿Qué?')}, ${es("No sé dónde está")}; not when they don’t: ${es("El libro que leí")}.</li>
        <li><b>Small letters</b> for days, months, languages and nationalities: ${es("el lunes, en mayo, el español, los mexicanos")}. Countries and cities stay capitalized: ${es("México")}.</li>
        <li><b>Accents that tell words apart</b>: ${es("tú/tu, él/el, sí/si, más/mas")}.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for ¿, ¡ and accents takes a minute.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "Từng dấu một",
  },
  {
    kicker: '2.11 · organization', title: "Một bài luận, có tổ chức", sub: "các đoạn văn và những từ nối chúng",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="es">${e.es}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="es">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${es('además')} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "Năm đoạn văn, chia ra",
  },
  {
    kicker: '2.12 · integrating sources', title: "Đan các nguồn vào bài", sub: "mỗi nguồn gắn với một luận điểm",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td>${x.name} (${x.kind})</td><td lang="es">${x.claim}</td><td lang="es">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or author, as the prompt allows.</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${es("Esto demuestra que…")}, ${es("Por lo tanto,…")}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${es("Aunque la Fuente 2 afirma que…, …")}).</li>
      </ul>
      <p>The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 2, 1.6, 0], az: -4, el: 14, dist: 50 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Các nguồn gắn với luận điểm",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "So sánh văn hóa", sub: "phong tục và lễ hội",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row:</p>
      <table class="data"><tr><th></th><th lang="es">${M.COMPARE.left}</th><th lang="es">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="es">${r.l}</td><td lang="es">${r.r}</td></tr>`).join('')}</table>
      <p>A comparison earns credit when it goes past the list to a perspective. Both traditions give children gifts from visitors who come in the night; in Spain the gifts arrive on Epiphany, so the season of celebration runs on to January 6. A comparison sentence: ${es("En España, los niños reciben los regalos el 6 de enero, mientras que en Estados Unidos los abren el 25 de diciembre; en los dos países, sin embargo, la noche anterior es la más esperada.")}</p>
      <p>Useful structures: ${es("mientras que, en cambio, al igual que, a diferencia de, tanto … como, más … que")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 54 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Hai lễ hội, nối từng hàng",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Thế giới Đại Tây Dương. Tiếng Tây Ban Nha nói \"bạn\" khác nhau ở mỗi bên của nó, và ngay trong từng nước.", facts: () => [["các dạng của \"bạn\"", `${M.YOU.length}`]] },
  general: { text: "Voseo phổ biến: vos là từ \"bạn\" thân mật hằng ngày, trong lời nói và thường cả trong văn viết.", facts: () => [['countries', M.VOSEO.general.join(', ')]] },
  partial: { text: "Voseo chỉ ở một số vùng hoặc sắc thái, bên cạnh tú (vẽ bằng các ô nhỏ hơn: không phải cả nước).", facts: () => [['countries', M.VOSEO.partial.join(', ')]] },
  spain: { text: "Vosotros: từ \"các bạn\" thân mật (số nhiều) của Tây Ban Nha. Châu Mỹ Latin dùng ustedes cho mọi nhóm.", facts: () => [['example', "¿Vosotros sois de Madrid?"]] },
  pair: { text: "Một người nói và một người nghe: khoảng cách giữa họ là văn phong, do người nghe là ai quyết định.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  you: { text: "Năm dạng của \"bạn\" ở thì hiện tại của hablar, comer và ser.", facts: s => { const k = M.turn(s, 'vos', M.YOU.length).k; return [[M.YOU[k], M.FORMS[k].join(', ')], ['used', M.WHERE[k]]]; } },
  article: { text: "Một bài báo viết cho Atlas, dành cho học sinh đến Medellín: dòng đầu gọi tên người đọc của nó.", facts: () => [['audience', "học sinh đến học, được gọi bằng tú"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Hai quan điểm từ một bản tin âm thanh viết riêng cho Atlas, và một điểm chung của chúng (đường nối màu đỏ).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["họ đồng ý", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}: hai khổ thơ đầu. Xanh: điều sẽ trở lại; đỏ: điều sẽ không.`, facts: () => [['tone', "hoài niệm, cam chịu"], ['published', `${M.POEM.year}`]] },
  timeline: { text: "Một buổi tối trên trục thời gian, từ khoảnh khắc đầu của Nochebuena đến khoảnh khắc cuối.", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "Bối cảnh, ở thì imperfecto: điều đang diễn ra, không thấy điểm bắt đầu hay kết thúc.", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.es]) },
  events: { text: "Các sự kiện, ở thì pretérito: đã hoàn thành, theo thứ tự.", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.es]) },
  pastboard: { text: "Celebrar ở thì pretérito và imperfecto.", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PRET[k]} · ${M.IMPF[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.es.join(' ')}: từng chữ một, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "Một thứ, từ ngữ của ba nước: Tây Ban Nha, Mexico và Argentina.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "Một câu hỏi gõ vội, được sửa từng quy ước một.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "Các đoạn văn của một bài luận, mỗi đoạn mở đầu bằng một từ nối.", facts: () => M.ESSAY.map(e => [e.part, e.es]) },
  srcs: { text: "Ba nguồn, mỗi nguồn nối với luận điểm nó hỗ trợ, và được trích dẫn.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `So sánh văn hóa: ${M.COMPARE.left} và ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
