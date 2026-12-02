// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian is set inside lang="it" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Leopardi's (public domain; source in model.js); every other Italian
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const one = (t, label = "Nghe", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="it">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Ngôn ngữ và văn hóa", sub: "một ngôn ngữ mang những người nói nó như thế nào",
    body: `
      <p class="lede">Unit 2 is about how language and culture shape each other. Italian is a good place to see it: a national language that is younger, as an everyday spoken language, than the country’s regional languages.</p>
      <p>The figure maps where Italian lives and what lives beside it:</p>
      <ul>
        <li><b>Italy</b> (red): Italian is the national language. Most Italians also know a regional language or dialect (${it('dialetto')}): Neapolitan, Sicilian, Venetian, Lombard and many more, which grew from Latin alongside Tuscan, the dialect that became standard Italian.</li>
        <li><b>Italian beyond Italy</b> (small red tiles): it is one of Switzerland’s national languages, the language of the canton of Ticino and of valleys of Graubünden, and it is co-official in the coastal towns of Slovene Istria and in Croatia’s Istria County. It is also an official language of San Marino and of Vatican City.</li>
        <li><b>Beside Italian</b> (blue): in South Tyrol (${it("Alto Adige")}) German is co-official, and in the Aosta Valley French. Italian law (Law 482 of 1999) protects twelve historical minority languages, from ${it('sarda')} and ${it('friulana')} to ${it('albanese')} and ${it('greca')}.</li>
      </ul>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write Italian’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 120 }, lit: 'general', look: {}, scene: 'map',
    fig: "Tiếng Ý được nói ở đâu",
  },
  {
    kicker: '2.1 · tu and Lei', title: "Sắc thái ngôn ngữ như khoảng cách", sub: "cùng một câu hỏi cho ba người nghe",
    body: `
      <p class="lede">Văn phong là mức độ trang trọng của bạn với một người, và trong tiếng Ý nó nằm ngay trong động từ. Hình vẽ biểu thị nó như khoảng cách.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="it">${x.form}</td><td lang="it">${x.it}</td></tr>`).join('')}</table>
      <p>Cùng một câu hỏi, ba khoảng cách. Với một người bạn, khoảng cách nhỏ: ${it('tu')}, ${it('vieni')}. Với một người hàng xóm lớn tuổi, nó rộng ra: ${it("Lei")}, dùng động từ ngôi thứ ba (${it('viene')}), cùng dạng với <i>cô ấy</i>. Với thầy hiệu trưởng, nó lại rộng thêm, với một chức danh (${it('professoressa')}) đặt trên ${it("Lei")}.</p>
      <p>Khi viết cho ai đó một cách trang trọng, hãy viết hoa ${it("Lei")} và các đại từ của nó (${it("La ringrazio")}, ${it("Le scrivo")}): nó thể hiện sự tôn trọng trên trang giấy.</p>
      <p>Văn phong cũng là bằng chứng khi bạn đọc. Một văn bản nói với người đọc bằng ${it('tu')} (${it("Sei appena arrivato…?")}) nhắm tới giới trẻ hoặc người ngang hàng; văn bản dùng ${it("Lei")} (${it("Gentile cliente, La informiamo che…")}) thì trang trọng, thường là của một doanh nghiệp hoặc tổ chức. Các câu hỏi về đối tượng dự kiến (${it("A chi si rivolge il testo?")}) thường được trả lời nhờ dạng của <i>bạn</i>.</p>
      <p>Chuyển từ ${it("Lei")} sang ${it('tu')} là một sự kiện nhỏ riêng: ${it("Diamoci del tu!")} (ta dùng tu nhé), thường do người lớn tuổi hơn hoặc cấp cao hơn đề nghị.</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "Khoảng cách chính là sắc thái ngôn ngữ",
  },
  {
    kicker: '2.2 · tu Lei voi and Loro', title: "Bốn cách nói bạn", sub: "một người hay nhiều người, thân mật hay trang trọng",
    body: `
      <p class="lede">Tiếng Ý có bốn dạng của <i>bạn</i>, và bạn cần nhận ra tất cả; hai dạng làm gần hết công việc.</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="it">${v}</th>`).join('')}<th>cách dùng</th></tr>${M.YOU.map((y, r) => `<tr><td lang="it">${y}</td>${M.FORMS[r].map(f => `<td lang="it">${f}</td>`).join('')}<td>${M.WHERE[r]}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Lei")} và ${it("Loro")} dùng các dạng ngôi thứ ba, vì chúng bắt đầu là các danh xưng lịch sự (<i>ngài</i>), vốn là giống cái về ngữ pháp.</li>
        <li>Với một nhóm, ${it('voi')} là dạng thông dụng ngày nay, kể cả ở cửa hàng hay văn phòng: ${it("Signori, cosa prendete?")} ${it("Loro")} còn sót lại trong dịch vụ rất trang trọng: ${it("I signori desiderano?")}</li>
        <li>Ở một số vùng miền Nam, người lớn tuổi vẫn dùng ${it('voi')} để xưng hô tôn trọng với một người, một dạng mà tiếng Ý chuẩn đã thay bằng ${it("Lei")}. Bạn có thể nghe nó trong các bộ phim lấy bối cảnh Naples.</li>
      </ul>
      <p>Khi nói và viết của riêng bạn, hãy chọn ${it('tu')} hoặc ${it("Lei")} tùy tình huống và giữ các động từ và đại từ đi kèm (${it('ti')} với ${it('tu')}, ${it("La, Le")} với ${it("Lei")}). Đổi giữa chừng một câu trả lời là lỗi mà thang chấm để ý.</p>
      ${one("Scusi, signora, Lei sa dov’è la fermata dell’autobus? Grazie mille, è molto gentile.", "Nghe: Lei, nói với một người lạ")}`,
    cam: { target: [ST.vos, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'you', look: {}, scene: 'vos',
    fig: "Bốn dạng, từng hàng một",
  },
  {
    kicker: '2.3 · the intended audience', title: "Dành cho ai?", sub: "một bài báo và một biểu đồ",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="it">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${it("Sei appena arrivato a Napoli con l’Erasmus?")} It speaks to an exchange student, as ${it('tu')}, and gives practical advice. Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Almost every student (${M.CHART.rows[0][1]}%) uses ${it("Lei")} with professors, and almost none (${M.CHART.rows[4][1]}%) with classmates, which is the article’s rule, measured. The middle rows are where the choice is a judgment.</p>`,
    cam: { target: [ST.article + 3.5, 2.2, 0], az: -6, el: 12, dist: 60 }, lit: 'article', look: {}, scene: 'article',
    fig: "Dòng nêu tên người đọc của nó",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "Hai quan điểm", sub: "một bản tin âm thanh",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "Nghe bản tin", kind: 'report' })}
      <p>A radio report written for Atlas: should Italian say ${it('riunione')} or ${it('meeting')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${it(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${it("Non sono affatto preoccupata")} and ${it("più vivo che mai")}; the writer says ${it("Io invece sono preoccupato")} and ${it("È solo pigrizia")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${it("l’importante è farsi capire da tutti")}).</p>
      <p>The debate is real in Italy: English words fill offices and advertising, and the Accademia della Crusca, the Florentine academy founded in the sixteenth century to watch over the language, regularly proposes Italian alternatives.</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${it("ottimista, preoccupato, critico, entusiasta, indifferente, nostalgico, ironico, obiettivo")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "Hai quan điểm, một sợi dây",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "Giọng điệu trong một bài thơ", sub: "Leopardi, L’infinito",
    body: `
      <p class="lede">Literary Text là một dạng bài đọc: một bài thơ, một câu chuyện, một cảnh kịch. Các câu hỏi về giọng điệu hỏi giọng văn cảm thấy gì, và bằng chứng nằm ở hình thức cũng nhiều như ở từ ngữ.</p>
      ${verse(M.POEM.lines)}
      <p>Giacomo Leopardi (1798–1837) viết mười lăm dòng này năm 1819 ở Recanati, quê ông thuộc vùng Marche; chúng nằm trong số những dòng thơ được nghiên cứu nhiều nhất ở trường học Ý. Nhà thơ ngồi trên một ngọn đồi cô quạnh (${it("ermo colle")}) sau một hàng rào che mất đường chân trời (màu xanh trong hình). Vì không nhìn thấy, ông tưởng tượng: những không gian vô tận, những sự tĩnh lặng siêu nhiên, sự vĩnh hằng. Ý nghĩ chìm trong sự mênh mông ấy, và ${it("il naufragar m’è dolce in questo mare")}: đắm tàu là ngọt ngào với ông trong biển này (màu đỏ).</p>
      <p>Giọng điệu chuyển từ sự trìu mến điềm tĩnh (${it("Sempre caro mi fu")}) qua một khoảnh khắc sợ hãi (${it("il cor non si spaura")}: trái tim gần như hoảng sợ) đến sự buông mình ngọt ngào. Hình thức góp phần: các câu tràn qua cuối dòng (${it("interminati / Spazi")}), nên người đọc cũng cứ đi tiếp vượt mọi giới hạn.</p>
      <p>Các dạng cổ bạn sẽ gặp trong thơ: ${it('cor')} thay cho ${it('cuore')}, ${it('pensier')} thay cho ${it('pensiero')}, ${it('vo')} thay cho ${it('vado')}. Hãy nhận ra chúng; đừng viết chúng.</p>`,
    cam: { target: [ST.poem, 3.8, 0], az: -6, el: 8, dist: 36 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "Hàng rào, và biển bên kia",
  },
  {
    kicker: '2.6 · passato prossimo and imperfetto', title: "Kể một câu chuyện", sub: "bối cảnh ở imperfetto, các sự kiện ở passato prossimo",
    body: `
      <p class="lede">Một câu chuyện bằng tiếng Ý dùng cùng lúc hai thì quá khứ. ${it('imperfetto')} vẽ nên bối cảnh; ${it("passato prossimo")} đẩy cốt truyện đi tiếp.</p>
      ${passage(M.STORY.map(x => x.it))}
      ${one(M.STORY.map(x => x.it).join(' '), "Nghe câu chuyện")}
      <p>Trên trục thời gian của hình, các imperfetto là những đoạn (màu xanh): ${M.STORY.filter(x => x.span).map(x => it(x.verb)).join(', ')} đang diễn ra, không thấy điểm đầu hay điểm cuối. Các passato prossimo là những cột mốc (màu đỏ): ${M.STORY.filter(x => x.at !== undefined).map(x => it(x.verb)).join(', ')} đã xảy ra, cái này nối cái kia, bên trong bối cảnh.</p>
      <ul>
        <li><b>Imperfetto</b>: bối cảnh, miêu tả, thời gian và thời tiết (${it("era, faceva freddo")}), điều đang diễn ra (${it('riempiva')}), điều từng xảy ra thường xuyên.</li>
        <li><b>Passato prossimo</b>: các sự kiện đã hoàn tất theo trình tự, đặc biệt sau ${it('all’improvviso')}.</li>
      </ul>
      <p>Một ghi chú về vùng miền: trong văn kể chuyện viết, và trong lời nói hằng ngày ở phần lớn miền Nam (Sicily, Calabria), cùng những sự kiện ấy được kể ở ${it("passato remoto")}: ${it("suonò il campanello, mio zio aprì la porta")}. Bạn sẽ đọc thấy nó trong các văn bản văn học; khi nói và viết của riêng bạn, passato prossimo luôn đúng cho các sự kiện gần đây.</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "Các đoạn và các cột mốc",
  },
  {
    kicker: '2.7 · forming the past', title: "Tạo thì quá khứ", sub: "festeggiare, và việc chọn avere hay essere",
    body: `
      <p class="lede">Bảng chia một động từ có quy tắc ở cả hai thì quá khứ, từng ngôi một.</p>
      <table class="data"><tr><th></th><th lang="it">passato prossimo</th><th lang="it">imperfetto</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="it">${p}</td><td lang="it">${M.PERF[i]}</td><td lang="it">${M.IMPF[i]}</td></tr>`).join('')}</table>
      <p>Passato prossimo gồm hai từ: một trợ động từ ở thì hiện tại và một quá khứ phân từ (${it("-are → -ato, -ere → -uto, -ire → -ito")}). Trợ động từ là phần khó:</p>
      <ul>
        <li>Hầu hết động từ dùng ${it('avere')}: ${it("ho festeggiato, abbiamo mangiato")}.</li>
        <li>Các động từ chuyển động hoặc đổi trạng thái, và các động từ phản thân, dùng ${it('essere')}, và khi đó quá khứ phân từ hợp với chủ ngữ như một tính từ: ${M.ESSERE.slice(0, 3).map(it).join('; ')}… ${it("Mia cugina è arrivata; i nonni sono partiti.")}</li>
        <li>Các quá khứ phân từ bất quy tắc thường gặp: ${it("fatto, detto, preso, aperto, scritto, visto, venuto, stato")}.</li>
      </ul>
      <p>Những từ báo hiệu mỗi thì:</p>
      <table class="data"><tr><td>passato prossimo</td><td lang="it">${M.CUES.perfect.join(', ')}</td></tr><tr><td>imperfetto</td><td lang="it">${M.CUES.imperfect.join(', ')}</td></tr></table>
      <p>Từ báo hiệu có ích, nhưng nghĩa mới quyết định: ${it("Ogni anno festeggiavamo la Befana dai nonni, ma quell’anno l’abbiamo festeggiata a Milano.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'pastboard', look: {}, scene: 'past',
    fig: "Ho festeggiato, festeggiavo",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "Thành ngữ", sub: "những cách nói mang nhiều nghĩa hơn từng chữ",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="it">${d.it.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>${it("In bocca al lupo")} comes with its own answer: you don’t say ${it('grazie')}, you say ${it('Crepi!')} (may the wolf die). Knowing the reply is the culturally relevant part.</p>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${it("Sono al verde")}: I am at the green?), look for the figurative one.</p>
      <p>Everyday words change with the region’s own language. One word, <i>boy</i>:</p>
      <table class="data">${M.BOY.map(([e, w]) => `<tr><td lang="it">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${it("Sono al verde")} is fine with friends and out of place in an argumentative essay, where ${it("senza dubbio")} or ${it("vale la pena sottolineare che")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 44 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "Năm thành ngữ, từng cái một",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "Một vật, ba từ", sub: "Tiếng Ý khắp nước Ý và Thụy Sĩ",
    body: `
      <p class="lede">Tiếng Ý là một ngôn ngữ với các vốn từ vùng miền. Các nguồn trong bài thi đến từ khắp thế giới nói tiếng Ý, nên cùng một thứ có thể có tên khác nhau trong hai nguồn của một bộ đề.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="it">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>Ranh giới không rõ ràng (Rome nói ${it('cocomero')} và Milan nói ${it('anguria')}, và cả hai đều được hiểu ở mọi nơi), nhưng từ của một người nói thường cho bạn biết họ lớn lên ở đâu.</p>
      <p>Tiếng Ý của Thụy Sĩ, ở Ticino, có những từ hằng ngày riêng, thường chịu ảnh hưởng của tiếng Đức và tiếng Pháp:</p>
      <table class="data"><tr><th>Ticino</th><th>Ý</th><th></th></tr>${M.SWISS.map(([a, b, c]) => `<tr><td lang="it">${a}</td><td lang="it">${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>Từ vùng miền không phải lỗi: CED yêu cầu bạn hiểu ‘nhiều kiểu người nói ngôn ngữ đích’. Khi viết của riêng bạn, hãy dùng từ chuẩn, và khi bạn hoàn toàn không biết một từ, hãy mô tả nó (nói vòng, Chương 1).</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "Từng hàng một",
  },
  {
    kicker: '2.10 · written conventions', title: "Viết cho đúng", sub: "dấu, dấu lược, chữ thường",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${it(M.MARKS.wrong.join(' '))} → ${it(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${it(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Accents fall on the last syllable only</b>, and mostly grave: ${it("città, però, più, virtù")}. A few words ending in ${it('-ché')} take the acute: ${it("perché, poiché, benché")}; so do ${it('né')} and ${it('sé')}.</li>
        <li><b>Accents that tell words apart</b>: ${it('è/e')} (is/and), ${it('là/la')}, ${it('lì/li')}, ${it('sì/si')}, ${it('dà/da')}.</li>
        <li><b>Apostrophes</b>: ${it('un’amica')} but ${it("un amico")}; ${it('po’')} (a little) takes an apostrophe, not an accent; and ${it("qual è")} never has one.</li>
        <li><b>Small letters</b> for days, months, languages and nationalities: ${it("il lunedì, a giugno, l’italiano, gli svizzeri")}. Countries and cities stay capitalized.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for accents and apostrophes takes a minute.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 38 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "Từng dấu một",
  },
  {
    kicker: '2.11 · organization', title: "Một bài luận, có tổ chức", sub: "các đoạn văn và những từ nối chúng",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="it">${e.it}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="it">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${it('inoltre')} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "Năm đoạn văn, chia ra",
  },
  {
    kicker: '2.12 · integrating sources', title: "Đan các nguồn vào bài", sub: "mỗi nguồn gắn với một luận điểm",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay asks you to use all three of its sources (${it("Fonte 1, 2, 3")}).</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td lang="it">${x.name} (${x.kind})</td><td lang="it">${x.claim}</td><td lang="it">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: the prompt itself says sources may be cited by title, author or number (${it("ad es. Fonte 1")}).</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${it("Questo dimostra che…")}, ${it('Quindi…')}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${it("Anche se la Fonte 2 afferma che…, …")}).</li>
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
      <table class="data"><tr><th></th><th lang="it">${M.COMPARE.left}</th><th lang="it">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="it">${r.l}</td><td lang="it">${r.r}</td></tr>`).join('')}</table>
      <p>The Befana comes on the night before Epiphany, January 6: an old woman on a broomstick who fills the stockings of good children with sweets and leaves the naughty ones a lump of coal, today usually made of sugar. A proverb says the day closes the holidays: ${it("L’Epifania tutte le feste porta via")}.</p>
      <p>A comparison earns credit when it goes past the list to a perspective. Both traditions bring children gifts from a visitor who comes in the night; in Italy the season of celebration runs on to January 6. A comparison sentence: ${it("In Italia i bambini aspettano la Befana il 6 gennaio, mentre negli Stati Uniti aprono i regali il 25 dicembre; in tutti e due i paesi, però, la notte prima è la più attesa.")}</p>
      <p>Useful structures: ${it("mentre, invece, come, a differenza di, sia … sia, più … di")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 54 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Hai lễ hội, nối từng hàng",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Nước Ý và các nước láng giềng bằng phù điêu giấy. Tiếng Ý được nói khắp nước Ý và vượt ra ngoài biên giới; các ngôn ngữ khác đứng bên cạnh nó.", facts: () => [["các ngôn ngữ thiểu số được bảo vệ ở Ý", `${M.MINORITIES.length}`]] },
  general: { text: "Nước Ý: tiếng Ý là ngôn ngữ quốc gia, bên cạnh nhiều ngôn ngữ vùng và phương ngữ.", facts: () => [["các ngôn ngữ thiểu số (Luật 482/1999)", M.MINORITIES.join(', ')]] },
  partial: { text: "Tiếng Ý ngoài nước Ý: một ngôn ngữ quốc gia của Thụy Sĩ (Ticino và các thung lũng Graubünden), cùng chính thức ở Istria (Slovenia và Croatia).", facts: () => [['places', `${M.AREAS.ticino.name}; ${M.AREAS.istria.name}`]] },
  other: { text: "Hai vùng của Ý có ngôn ngữ chính thức thứ hai: tiếng Đức ở Nam Tyrol, tiếng Pháp ở thung lũng Aosta.", facts: () => [[M.AREAS.bolzano.it, M.AREAS.bolzano.other], [M.AREAS.aosta.it, M.AREAS.aosta.other]] },
  pair: { text: "Một người nói và một người nghe: khoảng cách giữa họ là văn phong, do người nghe là ai quyết định.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  you: { text: "Các dạng của “bạn” ở thì hiện tại của parlare, prendere và essere.", facts: s => { const k = M.turn(s, 'vos', M.YOU.length).k; return [[M.YOU[k], M.FORMS[k].join(', ')], ['used', M.WHERE[k]]]; } },
  article: { text: "Một bài báo viết riêng cho Atlas, dành cho sinh viên trao đổi đến Naples: dòng đầu của nó nêu tên người đọc.", facts: () => [['audience', "Sinh viên Erasmus, được xưng hô bằng tu"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Hai quan điểm từ một bản tin âm thanh viết riêng cho Atlas, và một điểm chung của chúng (đường nối màu đỏ).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["họ đồng ý", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}. Màu xanh: ngọn đồi và hàng rào che mất đường chân trời; màu đỏ: ý nghĩ chìm trong cái vô tận.`, facts: () => [['tone', "điềm tĩnh, rồi kinh ngạc, rồi buông mình ngọt ngào"], ['written', `${M.POEM.year}`]] },
  timeline: { text: "Một buổi tối trên trục thời gian, đêm trước Befana.", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "Bối cảnh, ở imperfetto: điều đang diễn ra, không thấy điểm đầu hay điểm cuối.", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.it]) },
  events: { text: "Các sự kiện, ở passato prossimo: đã hoàn tất, theo thứ tự.", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.it]) },
  pastboard: { text: "Festeggiare ở passato prossimo và imperfetto.", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PERF[k]} · ${M.IMPF[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.it.join(' ')}: từng chữ một, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "Một thứ, ba từ: miền Bắc, miền Trung và miền Nam nước Ý.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "Một câu hỏi gõ vội, được sửa từng quy ước một.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "Các đoạn văn của một bài luận, mỗi đoạn mở đầu bằng một từ nối.", facts: () => M.ESSAY.map(e => [e.part, e.it]) },
  srcs: { text: "Ba nguồn, mỗi nguồn nối với luận điểm nó hỗ trợ, và được trích dẫn.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `So sánh văn hóa: ${M.COMPARE.left} và ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
