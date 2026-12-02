// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Nghe") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "Chương 1", title: "Gia đình và cộng đồng", sub: "thế giới nói tiếng Ý, và khóa học vận hành thế nào",
    body: `
      <p class="lede">AP Italian là một khóa học về giao tiếp: hiểu tiếng Ý bạn đọc và nghe, và làm cho người khác hiểu mình, về những cuộc sống có thật ở những nơi có thật.</p>
      <p>Tiếng Ý là ngôn ngữ chính thức của ${M.OFFICIAL.length} quốc gia: ${M.OFFICIAL.join(', ')}. Ở Thụy Sĩ nó là một trong bốn ngôn ngữ quốc gia, được nói ở Ticino và ở các thung lũng Ý của Graubünden. Nó cũng cùng chính thức ở Istria, thuộc Slovenia và Croatia, nơi có một cộng đồng người Ý lâu đời. Và nó đã đi xa: những gia đình rời nước Ý giữa thập niên 1870 và thập niên 1970 mang nó đến Argentina, Brazil, Hoa Kỳ, Canada và Úc.</p>
      <p>Hình vẽ làm sáng thế giới nói tiếng Ý từng khu vực một: ${M.AREAS.map(a => it(a.it)).join(', ')}, với ${M.MICRO.map(p => it(p.it)).join(' and ')} được ghim màu xanh. Bản thân nước Ý có ${M.REGIONS_IT} vùng, và sự khác biệt giữa ${it("il Nord")} và ${it("il Sud")} (ẩm thực, giọng nói, công việc, thậm chí nhịp của một ngày) là một chủ đề các bài đọc cứ quay lại.</p>
      <p>College Board xây dựng khóa học trên ba <b>phương thức giao tiếp</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>Sáu đơn vị là các chủ đề, không phải các chương ngữ pháp: ${M.UNITS.join(', ')}. Ngữ pháp được dạy ở nơi nó phục vụ một nhiệm vụ. Mỗi chương ở đây lấy một chủ đề, các mục tiêu học tập của nó, các bài đọc và âm thanh của các dạng bài, và ngữ pháp mà các nhiệm vụ ấy cần.</p>
      <p>Đơn vị 1 hỏi: ${it("Che cosa costituisce una famiglia nelle società di lingua italiana?")} (Điều gì tạo nên một gia đình trong các xã hội nói tiếng Ý?) và ${it("Come vivono il mondo di oggi le famiglie e le comunità?")} (Các gia đình và cộng đồng trải nghiệm thế giới ngày nay ra sao?)</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 50 }, lit: 'r0', look: {}, scene: 'map',
    fig: "Tiếng Ý được nói ở đâu",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Sản phẩm, thực hành, quan điểm", sub: "con người làm ra gì, làm gì, và vì sao",
    body: `
      <p class="lede">Mọi câu hỏi văn hóa trong bài thi đều quy về ba từ mà CED định nghĩa chính xác.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${it(p.it)}): ${p.def}.</li>`).join('')}</ul>
      <p>Hình vẽ dựng một ví dụ, ${it("il pranzo della domenica")}. <b>Sản phẩm</b> là bữa ăn và các món của nó (màu xanh), theo thứ tự của một bữa ăn Ý:</p>
      <table class="data">${M.COURSES.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p><b>Thực hành</b> là buổi sum họp: con cái, cháu chắt và thường cả cô dì, anh em họ ở bàn của ông bà, ngồi lại rất lâu sau tách cà phê. Bên dưới cả hai là <b>góc nhìn</b> (màu đỏ): ${M.PPP[2].eg}.</p>
      <p>Góc nhìn được vẽ như nền đất mà hai thứ kia đứng lên, vì đó là cách hướng dẫn chấm điểm dùng nó. Ở Project Presentation, điểm cao về hiểu biết văn hóa cần các ví dụ giải thích các sản phẩm hay thực hành liên hệ với góc nhìn ra sao. Gọi tên món lasagne được ít điểm; giải thích rằng bữa trưa kéo dài cả buổi chiều vì Chủ nhật thuộc về gia đình thì được điểm.</p>
      <p>Hãy tự kiểm tra với bất kỳ ví dụ nào: gọi tên sự vật (sản phẩm), thói quen (thực hành), và niềm tin giải thích chúng (góc nhìn).</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Một thực hành đứng trên một quan điểm",
  },
  {
    kicker: '1.2 · the main idea', title: "Đọc để tìm ý chính", sub: "một bài báo: nói về điều gì, và vì sao được viết?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${it(M.ARTICLE.lines[M.ARTICLE.main])} (Her parents stayed in Naples, but distance has not changed their bond: the family has simply found new ways to be together.) The sentences after it show those ways.</p>
      <p>Three habits for main-idea questions (${it("Qual è l’idea principale dell’articolo?")}, ${it("Qual è lo scopo dell’articolo?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the title (${it("Lontani ma vicini")}, far yet close) and Giulia’s last words restate the main idea.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${it('informare')} (inform), ${it('convincere')} (persuade), ${it('criticare')}, ${it('promuovere')} (promote), ${it('confrontare')} (compare), ${it('descrivere')}.</li>
      </ul>
      <p>A regional note: ${it("tornare giù")} (to go back down) is how Italians who moved north speak of going home to the South, and ${it('salire')} (to go up) of the trip north.</p>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Câu mà bài báo nói về",
  },
  {
    kicker: '1.3 · supporting details', title: "Chi tiết hỗ trợ", sub: "tìm sự kiện mà câu hỏi cần",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${it("Secondo l’articolo, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${it("Come resta in contatto Giulia con sua madre?")} The article says ${it("in videochiamata")}, every evening after dinner.</li>
        <li>${it("Che cosa riceve Giulia ogni mese?")} A parcel (${it("un pacco")}) from her father with pasta from Gragnano, coffee and, in December, homemade ${it('struffoli')}, the honeyed Neapolitan Christmas sweets.</li>
        <li>${it("Dove passa l’estate la famiglia?")} Three weeks at the aunt’s seaside house in Sorrento.</li>
      </ul>
      <p>Expect the paraphrase. A choice that repeats the article’s exact words is often a trap aimed at a different detail: ${it("tre settimane")} appears in the article, but about the summer, not about how often Giulia calls.</p>
      <p>Words worth knowing from this article: ${it("il legame")} (bond), ${it('trasferirsi')} (to move, to relocate), ${it('spedire')} (to send by post), ${it("fatto in casa")} (homemade), ${it("il napoletano")} (Neapolitan, the language of Naples and Campania, which the grandchildren pick up from their grandparents).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Các chi tiết cho thấy nó",
  },
  {
    kicker: '1.4 · promotional material', title: "Tài liệu quảng bá", sub: "một tờ rơi: dành cho ai, và muốn điều gì",
    body: `
      <p class="lede">Promotional Material là một trong bốn dạng bài đọc: một quảng cáo, một tờ rơi, một tập gấp, một trang web để bán hàng hoặc mời mọc.</p>
      <p>Tờ rơi này được viết riêng cho Atlas (sự kiện là giả định; San Salvario là một khu phố có thật của Turin):</p>
      ${passage(M.FLYER.lines)}
      <p>Mục đích của nó (sáng màu đỏ) nằm ở dòng ${M.FLYER.purpose + 1}: ${it(M.FLYER.lines[M.FLYER.purpose])} Nó mời hàng xóm mang một món ăn gia đình và cùng ăn ở một chiếc bàn dài trên phố. Các câu mệnh lệnh ${it('porta')} và ${it('siediti')} nói với người đọc bằng ${it('tu')}, như quảng cáo Ý vẫn thường làm.</p>
      <p>Các văn bản quảng bá nhồi chi tiết vào những dòng ngắn, và các câu hỏi nhắm vào chúng: khi nào (${it("domenica, dalle 12:30 alle 17:00")}), bao nhiêu tiền (${it('gratuita')}, miễn phí), cách tham gia (${it("prenotazione obbligatoria")}, cần đặt chỗ, trước ngày 10 tháng 9), bao nhiêu chỗ (${M.FLYER.seats}), và nếu trời mưa thì sao (${it("in caso di pioggia")}: phòng thể chất của trường). Một câu hỏi có thể yêu cầu bạn suy luận: hạn đặt chỗ và số ghế cố định đều nói “hãy đặt sớm”.</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "Điều tờ rơi muốn",
  },
  {
    kicker: '1.5 · audio and chart', title: "Âm thanh và biểu đồ", sub: "một bản tin radio với một cuộc khảo sát bên cạnh",
    body: `
      <p class="lede">Audio and Chart là một dạng bài nghe: bạn đọc một biểu đồ, rồi nghe một nguồn âm thanh về cùng chủ đề, và các câu hỏi hỏi về từng cái và về cả hai cùng lúc.</p>
      <p>Biểu đồ (một khảo sát giả định về ${M.SURVEY.n} gia đình ở Bari có con dưới ba tuổi; được chọn nhiều hơn một đáp án):</p>
      <table class="data"><tr><th lang="it">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>Bây giờ là bản tin, với một phóng viên và một người mẹ (viết riêng cho Atlas):</p>
      ${say(M.REPORT, "Nghe bản tin", 'report')}
      <p>Hãy để ý phần âm thanh làm gì với biểu đồ. Nó biến ${M.SURVEY.rows[0][1]}% thành lời (${it("sei famiglie su dieci")}, sáu gia đình trên mười) và chọn ra cột thấp (màu đỏ trong hình): ${it("meno di una famiglia su tre")} dùng nhà trẻ (${M.SURVEY.rows[M.CHART_KEY][1]}%). Rồi người mẹ đưa ra những lý do mà biểu đồ không thể: ${it("pochi posti e costa troppo")}, và niềm tin vào ${it("la nonna")}.</p>
      <p>Từ vựng về biểu đồ cần thuộc lòng: ${it("la percentuale")}, ${it("la maggioranza")}, ${it("la metà")} (một nửa), ${it("un terzo")}, ${it('aumentare')} và ${it('diminuire')} (tăng, giảm). Các câu hỏi kết hợp các nguồn (${it("Secondo il grafico e l’audio, …")}) cần con số từ biểu đồ và lời giải thích từ giọng nói.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Cột mà bản tin nói đến",
  },
  {
    kicker: '1.6 · agreement and articles', title: "Sự hòa hợp", sub: "giống và số, từ danh từ lan ra ngoài",
    body: `
      <p class="lede">In Italian the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="it">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <p>The definite article also depends on the sound that follows it:</p>
      <table class="data"><tr><th>singular</th><th>plural</th><th>before</th><th>example</th></tr>${M.ARTICLES.map(a => `<tr><td lang="it">${a.s}</td><td lang="it">${a.p}</td><td>${a.before} (${a.g === 'f' ? 'feminine' : 'masculine'})</td><td lang="it">${a.eg.join(' → ')}</td></tr>`).join('')}</table>
      <ul>
        <li>Most nouns and adjectives end in ${it("-o / -i")} (masculine) or ${it("-a / -e")} (feminine); those in ${it('-e')} have one plural, ${it('-i')}, for both: ${it("il padre, i padri; la madre, le madri")}.</li>
        <li>A <i>c</i> or <i>g</i> keeps its hard sound before ${it('-he')} in the feminine plural: ${it("simpatiche, amiche")}; the masculine often softens: ${it("simpatici, amici")}.</li>
        <li>A mixed group takes the masculine plural: ${it("i nonni")} can mean grandfather and grandmother.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "Danh từ đổi; các từ của nó đổi theo",
  },
  {
    kicker: '1.7 · essere and avere', title: "Essere và avere", sub: "là và có, và nơi chúng đổi chỗ cho nhau",
    body: `
      <p class="lede">${it("Essere")} (là) và ${it('avere')} (có) là hai động từ được dùng nhiều nhất trong tiếng Ý, và cả hai đều tạo thì quá khứ. Bảng chia chúng ở thì hiện tại, từng ngôi một:</p>
      <table class="data"><tr><th></th><th lang="it">essere</th><th lang="it">avere</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="it">${p}</td><td lang="it">${M.ESSERE[i]}</td><td lang="it">${M.AVERE[i]}</td></tr>`).join('')}</table>
      <p>Chỗ tiếng Anh nói “to be”, tiếng Ý thường nói “to have”:</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="it">${u.it}</td><td>${u.en}</td></tr>`).join('')}</table>
      <ul>
        <li>Tuổi, đói, khát, lạnh, nóng, sợ, có lý: ${it("avere … anni, fame, sete, freddo, caldo, paura, ragione")}.</li>
        <li>${it('È')} (là) có dấu; ${it('e')} (và) thì không. ${it("Ho, hai, ha, hanno")} giữ chữ <i>h</i> câm để không bị nhầm với ${it('o')} (hoặc), ${it('ai')} (tới), ${it('a')} (đến) và ${it('anno')} (năm).</li>
        <li>${it("Lei")} viết hoa chữ L là “bạn” trang trọng, và dùng cùng động từ với ${it('lui')} và ${it('lei')}: ${it("Lei è di Roma?")} (Bạn là người Rome phải không?, nói với một người lớn không quen).</li>
      </ul>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Essere và avere, từng ngôi một",
  },
  {
    kicker: '1.8 · family vocabulary', title: "Gọi tên một gia đình", sub: "họ hàng, và khi sở hữu từ bỏ mạo từ",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs, and Italian attaches a rule to them.</p>
      <p>The figure walks a red line from ${it('io')} (blue) to each relative in turn, naming each as the speaker would: ${M.WALK.map(k => it(M.TREE.find(t => t.key === k).mine)).join(', ')}.</p>
      <p>Italian possessives normally take the article (${it("la mia casa")}, my house), but with a <b>singular, unmodified</b> family noun the article drops: ${it("mia madre, mio padre, mia sorella")}. It comes back in these cases:</p>
      <table class="data">${M.ARTICLE_BACK.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>More family words, with two traps:</p>
      <table class="data">${M.MORE.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>${it("I parenti")} are all your relatives, a classic false friend. And ${it("il nipote")} covers both grandson and nephew: context tells which.</p>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 32 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "Từ “io” đến từng người thân",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "Nói điều bạn thích và nghĩ", sub: "piacere, và các động từ giống nó",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first verb for it works backward from English.</p>
      <p>${it("Mi piace la festa")} means <i>I like the party</i>, but word for word it says <i>the party is pleasing to me</i>. The party is the subject, so the verb agrees with it, not with you. In the figure the thing liked (blue) becomes plural, and the verb (red) follows: ${M.PIACERE.map(g => `${it(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>Who likes it goes in the pronoun: ${M.PRONOUNS.map(([a, b]) => `${it(a)} (${b})`).join(', ')}. With a name, use ${it('a')}: ${it("A mia nonna piace ballare")}.</li>
        <li>An infinitive counts as singular: ${it("Ci piace cucinare insieme")}.</li>
        <li>In the past ${it('piacere')} takes ${it('essere')} and agrees: ${it("Mi è piaciuta la festa; mi sono piaciuti i dolci")}.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(it).join(', ')}. On the speaking tasks, an opinion with a reason (${it('perché…')}) and an example is worth far more than the opinion alone.</p>
      ${one("Ai miei nonni piacciono le feste grandi, ma a me piacciono di più le cene tranquille.", "Nghe: một ý kiến có sự đối lập")}`,
    cam: { target: [ST.piacere, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'psentence', look: {}, scene: 'piacere',
    fig: "Động từ theo sau thứ được thích",
  },
  {
    kicker: '1.10 · circumlocution', title: "Khi bạn không có từ", sub: "diễn đạt vòng và diễn đạt lại",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the Italian for <i>${M.GAP.missing}</i> (${it("il passeggino")}); a gap opens (red), and a description fills it (blue): ${it(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. The presentation’s language-control row describes the strongest responses as ones that keep the meaning clear when they hit a gap, and the weakest as ones that fall back on English. An Italian description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${it("Cioè, …")} or ${it("Volevo dire …")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "Một lời mô tả ở chỗ của từ",
  },
  {
    kicker: '1.11 · pronunciation', title: "Trọng âm và phụ âm đôi", sub: "giọng rơi vào đâu, và giữ bao lâu",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. Two habits do most of the work in Italian: the right stressed syllable and the double consonants.</p>
      <p>Italian has five written vowels, ${M.VOWELS.map(it).join(', ')}, each clear and steady, never gliding as English vowels do. Most words are stressed on the next-to-last syllable, and the spelling only marks stress when it falls on the <b>final</b> vowel (${it("città, perché, papà, caffè")}). The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="it">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "Nghe")}</td></tr>`).join('')}</table>
      <p>A double consonant is held longer, and it changes the word:</p>
      <table class="data">${M.DOUBLES.map(([a, b, x, y]) => `<tr><td lang="it">${a}</td><td>${x}</td><td lang="it">${b}</td><td>${y}</td><td>${one(`${a}, ${b}`, "Nghe")}</td></tr>`).join('')}</table>
      <p>A regional note: accents vary across Italy and Ticino (a northern <i>s</i> between vowels is voiced, a Tuscan <i>c</i> between vowels may soften to an <i>h</i>), and the exam’s voices come from many places. Comprehensible, not “perfect”, is the standard. On the essay, a missing accent on ${it('è')} or ${it('perché')} is a spelling error.</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w3', look: {}, scene: 'stress',
    fig: "Âm tiết mang trọng âm, từng từ một",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "Hỏi đáp về dự án", sub: "bốn câu hỏi, mỗi câu nghe hai lần, mỗi câu 40 giây",
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, "Nghe: phần giới thiệu", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Câu hỏi ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${it("Nella mia comunità, invece, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${it("… scusa, volevo dire …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Các câu hỏi vượt qua khoảng cách",
  },
  {
    kicker: "Bài thi · trắc nghiệm", title: "Phần trắc nghiệm vận hành thế nào", sub: "mười một bộ, mỗi bộ năm câu",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in Italian.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${it("Quale domanda sarebbe appropriato fare a…?")} (what would be a good question to ask the speaker) or which title would suit a report on the same topic.</p>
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
  land: { text: "Nước Ý và các nước láng giềng bằng phù điêu giấy. Tiếng Ý là ngôn ngữ chính thức ở Ý, San Marino, Thành Vatican và Thụy Sĩ, và cùng chính thức ở Istria.", facts: () => [["chính thức ở", M.OFFICIAL.join(', ')], ["các vùng của nước Ý", `${M.REGIONS_IT} (${M.SPECIAL} có quy chế đặc biệt)`]] },
  ...Object.fromEntries(M.AREAS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.it}): ${r.note}.`, facts: () => [['lit', r.it]] }])),
  micro: { text: "San Marino và Thành Vatican: hai quốc gia nói tiếng Ý, mỗi nước hoàn toàn bị nước Ý bao quanh và quá nhỏ để hiện thành ô.", facts: () => M.MICRO.map(p => [p.name, p.note]) },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.it}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: "Một bài báo viết riêng cho Atlas. Ý chính là câu 2, không phải câu 1; các câu sau nó là chi tiết cho thấy ý chính.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "ý chính và các chi tiết của nó" : p.main > 0.5 && p.back < 0.5 ? "ý chính" : "chưa có gì"]]; } },
  flyer: { text: "Một tờ rơi viết riêng cho Atlas: tài liệu quảng bá. Dòng mục đích của nó mời gọi; các dòng nhỏ mang những chi tiết mà câu hỏi cần.", facts: () => [['places', `${M.FLYER.seats}`], ['cost', "gratuita (miễn phí)"]] },
  chart: { text: `Một khảo sát về ${M.SURVEY.n} gia đình (giả định): ai trông trẻ nhỏ khi bố mẹ đi làm. Được chọn nhiều hơn một đáp án, nên các cột cộng lại hơn 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Hàng mà bản tin chọn ra: nhà trẻ (asilo nido), nơi chưa đến một phần ba số gia đình dùng.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "Nguồn âm thanh: một phóng viên và một người mẹ, viết riêng cho Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "Một câu dưới dạng các thẻ. Danh từ (màu xanh) quyết định giống và số; mạo từ và tính từ hòa hợp cả hai, động từ hòa hợp về số. Các chốt: giống, rồi số; màu đỏ là giống cái hoặc số nhiều.", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "Essere và avere ở thì hiện tại. Avere cũng diễn tả tuổi, đói, khát, lạnh, nóng và có lý, chỗ tiếng Anh nói “to be”.", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.ESSERE[k]} · ${M.AVERE[k]}`]]; } },
  family: { text: "Một gia đình ba thế hệ: ông bà ở phía sau, rồi các con của họ, rồi các cháu.", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "Mối quan hệ từ “io” đến một người thân, với sở hữu từ và không có mạo từ: một danh từ gia đình số ít.", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.mine, t.en]]; } },
  psentence: { text: "Một ý kiến với piacere. Thứ được thích là chủ ngữ: động từ hợp với nó (piace, piacciono), không hợp với người thích.", facts: s => { const p = M.piacereU(M.U(s, 'piacere')); return [['now', M.PIACERE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "Diễn đạt vòng: câu tiếp tục, với một lời mô tả ở chỗ của từ cần dùng.", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `Từ mà người nói không có (“${M.GAP.missing}”). Chuyển sang tiếng Anh thì mất ý; mô tả nó thì giữ được ý.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "Người đối thoại (ghi âm) và bạn. Mỗi câu hỏi được nghe hai lần; bạn trả lời trong 40 giây.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Bốn câu hỏi, không bao giờ được thấy trước. Ít nhất một câu mời một sự so sánh văn hóa.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "Nguồn của một bộ: ở phần đọc là một văn bản (một bài báo, một biểu đồ, một văn bản văn học, một quảng cáo), ở phần nghe là một bản ghi âm.", facts: () => [["bộ trong bài thi", `${M.EXAM.sets}`]] },
  five: { text: "Năm câu hỏi mỗi bộ, tất cả bằng tiếng Ý, theo thứ tự của nguồn.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
