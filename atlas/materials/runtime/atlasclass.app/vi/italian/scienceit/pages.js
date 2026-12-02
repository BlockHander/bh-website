// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the interview, the instructions, the
// essay) is written for Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
// Volta's pile (described in his letter to the Royal Society of 20 March 1800), Marconi's Nobel Prize in Physics (1909,
// shared with Ferdinand Braun) and Olivetti's Programma 101 (shown in New York in 1965) are as their institutions record.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="it"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]), [`<span lang="it">${M.SURVEY.title}</span>`, '%']);
// the essay's audio source (Fonte 1): written for Atlas, the teacher hypothetical
const FONTE1 = [
  ['A', "In molte scuole si discute se i cellulari debbano restare fuori dall’aula."],
  ['B', "Da quando mettiamo via i telefoni all’inizio della lezione, i ragazzi si concentrano di più. Ma quando dobbiamo cercare qualcosa, li tiriamo fuori con il permesso."],
  ['A', "Alcuni genitori, però, vogliono che i figli possano chiamarli in caso di emergenza."],
];

export const PAGES = [
  {
    kicker: "Chương 4", title: "Khoa học và công nghệ", sub: "từ trong ngữ cảnh, các nguồn liên kết và bài luận",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in Italian-speaking communities, and it asks more of your Italian: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>Science is part of Italian culture’s products: Alessandro Volta’s electric pile, announced in 1800 (the <i>volt</i> is named for him); Guglielmo Marconi’s radio, which won him a share of the 1909 Nobel Prize in Physics; Olivetti’s Programma 101, a desktop computer shown in New York in 1965.</p>
      <p>The unit’s reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills all build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position on a question, using all three.</p>
      <p>The figure is that task in miniature. Three sources (blue) stand on the left: ${M.SOURCES.map(s => `${s.name}, ${it(s.it)}`).join('; ')}. Each is tied in turn to a claim on the right, and the claims hold up one position (red): ${it(M.POSITION)}</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "Ba nguồn dưới một lập trường",
  },
  {
    kicker: '4.1 · words in context', title: "Từ suy ra từ ngữ cảnh", sub: "đọc một từ lạ nhờ các từ bên cạnh",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence has one word you may not know (red): ${it(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => it(M.CONTEXT.words[k])).join(', ')}. Farmers, moisture, soil: whatever farmers do less of because a sensor measures the soil’s moisture, it must be ${M.CONTEXT.gloss}. ${it("Irrigare")} is to water or irrigate.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A farm, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${it('irrigano')} follows a plural subject and ends in <i>-ano</i>, so it is a verb in the present: something farmers do.</li>
        <li><b>Contrast and cause words</b>: ${it('perché')}, ${it('ma')}, ${it('invece')}, ${it('cioè')} (that is) often explain the word for you.</li>
        <li><b>The rest of the passage</b>: the word may come back in a form you know (${it('l’irrigazione')}).</li>
      </ul>
      <p>Word-in-context questions look like ${it("Che cosa significa la parola «irrigano» nel contesto dell’articolo?")} The right choice fits <i>this</i> sentence; a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 56 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "Các từ bên cạnh cho bạn biết nghĩa của từ",
  },
  {
    kicker: '4.2 · word formation', title: "Tách từ ra từng phần", sub: "tiền tố, gốc từ và đuôi từ",
    body: `
      <p class="lede">Tiếng Ý kỹ thuật được ghép từ các thành phần bạn chỉ cần học một lần và đọc được ở mọi nơi.</p>
      <p>Hình tách ba từ, tiền tố màu đỏ và gốc từ màu xanh lam:</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>Các thành phần được dùng nhiều nhất trong các bài đọc của bài này:</p>
      ${table(M.AFFIX, ['part', 'means', "ví dụ"])}
      <p>Một từ bạn chưa từng thấy, như ${it('riutilizzabile')}, tách ra thành ${it('ri-')} (lại) + ${it('utilizz-')} (dùng) + ${it('-abile')}: dùng lại được. Tiếng Ý cũng thích các đuôi làm đổi kích cỡ và sắc thái: ${it("il telefonino")} (một chiếc điện thoại di động, nghĩa đen là một chiếc điện thoại nhỏ), ${it("il portone")} (cánh cổng chính to), ${it("una casetta")}. Kết hợp điều này với các dấu hiệu ngữ cảnh ở trang trước, và hầu hết từ mới sẽ tự lộ nghĩa.</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "Tiền tố, gốc từ, đuôi từ",
  },
  {
    kicker: '4.3 · cognates', title: "Từ cùng gốc và từ giống mà khác nghĩa", sub: "khi từ tiếng Anh trông giống giúp ích, và khi nó nói dối",
    body: `
      <p class="lede">Khoa học và công nghệ có rất nhiều từ đồng nguyên, những từ tiếng Ý trông giống từ tiếng Anh vì cả hai cùng có gốc Latinh hoặc Hy Lạp. Phần lớn giúp ích; một số gây hiểu lầm (${it("i falsi amici")}).</p>
      <p>Trong hình, mỗi từ tiếng Ý được nối với từ tiếng Anh trông giống nó. Các từ đồng nguyên thật chuyển sang màu xanh lam; các từ giả chuyển sang màu đỏ, kèm nghĩa thật của chúng:</p>
      ${table(M.COGNATES.map(c => [c.it, c.looks, c.means]), ["Tiếng Ý", "trông giống", 'means'])}
      <p>Những “bạn giả” xuất hiện lặp đi lặp lại:</p>
      ${table(M.FALSE)}
      <p>Trong bài thi, đáp án gây nhiễu thường là bạn giả: một lựa chọn hiểu ${it('attuale')} là “thực tế” trong khi văn bản có nghĩa là “hiện nay”. Khi một từ đồng nguyên làm câu trở nên lạ, hãy thử nghĩa còn lại.</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "Từ trông giống thật và giả",
  },
  {
    kicker: '4.4 · article and chart', title: "Kết nối một bài báo và một biểu đồ", sub: "cùng một sự kiện bằng lời và bằng số",
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the school is hypothetical):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${it("quasi otto studenti su dieci")} is the chart’s ${M.SURVEY.rows[M.CHART_KEY][1]}%. Questions on the pair work the same way:</p>
      <ul>
        <li>${it("Secondo il grafico, …")} reads one number; ${it("Secondo l’articolo e il grafico, …")} needs both.</li>
        <li>The article rounds and paraphrases (${it("quasi otto su dieci")}); the chart is exact. Match the claim to the bar.</li>
        <li>The chart can complicate the article. Sentence 4’s students who use the phone to look things up are the chart’s ${M.SURVEY.rows[2][1]}% (${it(M.SURVEY.rows[2][0])}), not a handful.</li>
      </ul>`,
    cam: { target: [ST.chart + 0.4, 2.2, 0], az: -8, el: 16, dist: 46 }, lit: 'link', look: {}, scene: 'chart',
    fig: "Một câu nối với thanh của nó",
  },
  {
    kicker: '4.5 · the interview', title: "Nghe một cuộc phỏng vấn", sub: "hỏi và đáp, kết nối với nhau",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Swiss Italian voices from Ticino (the engineer and her app are hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "Nghe cuộc phỏng vấn", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (her grandfather ${it("irrigava a occhio")}, watered by eye, and wasted water in dry years) explains the invention.</li>
        <li>The invention (${it("alcuni sensori misurano l’umidità del terreno")}) answers the problem.</li>
        <li>The cost question leads to the solution for small growers: ${it("le cooperative")} share the sensors.</li>
      </ul>
      <p>A regional note: the Mendrisiotto is the southern tip of Ticino, and Ticino’s vineyards are mostly Merlot. Swiss Italian sounds close to the Italian of nearby Lombardy; the vocabulary is where it differs (Chapter 2).</p>
      <p>Questions to expect: ${it("Perché l’ingegnera ha deciso di creare l’app?")} (cause), ${it("Come risolve il problema dei costi?")} (connection), and one that goes beyond: ${it("Quale domanda sarebbe adatta per continuare l’intervista?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "Hỏi, đáp, hỏi, đáp",
  },
  {
    kicker: '4.6 · instructional guidance', title: "Chỉ dẫn và lời khuyên", sub: "nghe các bước, đưa ra các bước",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas:</p>
      ${listen(M.STEPS.map(s => ['A', s.it]), { lang: M.STEPS_LANG, label: "Nghe các chỉ dẫn", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.it))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${it("Che cosa bisogna fare per prima cosa?")} or ${it("Che cosa consiglia di NON fare la registrazione?")} Listen for sequence words: ${it('prima')}, ${it('poi')}, ${it('dopo')}, ${it('infine')}, ${it("prima di")}, ${it('appena')} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${it("Ti consiglio di…")}, ${it("È meglio che…")}, ${it('Dovresti…')} (you should), ${it("Se fossi in te, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "Năm bước, theo thứ tự",
  },
  {
    kicker: '4.7 · the imperative', title: "Câu mệnh lệnh", sub: "tu và Lei, khẳng định và phủ định",
    body: `
      <p class="lede">Four command forms cover almost every instruction you will read or give. The board lights them a row at a time.</p>
      ${table(M.CMD_VERBS.map((v, c) => [v, ...M.CMDS.map(r => r[c])]), ['', ...M.CMD_ROWS])}
      <ul>
        <li><b>Tu, affirmative</b>: like the present tense (${it("spegni, dormi")}), except that -are verbs end in <i>-a</i>: ${it("salva, guarda")}. Short irregulars: ${M.IRREG.map(([a, b]) => `${it(a)} → ${it(b)}`).join(', ')}.</li>
        <li><b>Tu, negative</b>: ${it('non')} + the infinitive: ${it("non spegnere, non salvare, non fare")}. This is the form students most often get wrong.</li>
        <li><b>Lei</b>, affirmative and negative: the present subjunctive (two pages on): ${it("spenga, non spenga")}.</li>
        <li><b>Pronouns</b> attach to the end of a tu command (${it('Spegnilo!')}, and with the short forms the consonant doubles: ${it('Dimmi!')}, ${it("Fammi vedere")}) but go before a Lei command: ${it("Lo spenga, per favore.")}</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${it('tu')}; a teacher, an official or the reader of a formal text gets ${it("Lei")}. Printed instructions and signs often use the infinitive: ${it("Non fumare")}, ${it("Spegnere il cellulare")}.</p>`,
    cam: { target: [ST.commands, 0, 0.4], az: 0, el: 56, dist: 34 }, lit: 'cmd', look: {}, scene: 'commands',
    fig: "Bốn hàng câu mệnh lệnh",
  },
  {
    kicker: '4.8 · the subjunctive', title: "Thể giả định sau lời khuyên", sub: "một từ kích hoạt lật mệnh đề",
    body: `
      <p class="lede">Một số động từ và cụm từ đóng vai trò “công tắc”: động từ trong mệnh đề theo sau chúng chuyển sang thể giả định (${it("il congiuntivo")}).</p>
      <p>Hình có bốn cần gạt. Ba cái được gạt xuống, và động từ của mệnh đề đổi từ ${it(M.CLAUSE.ind)} sang ${it(M.CLAUSE.subj)} (đỏ); cái thứ tư vẫn tắt, và động từ vẫn ở thể chỉ định (xanh lam):</p>
      ${table(M.TRIG.map(t => [`${t.it} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li><b>Các “công tắc”</b> trong bài này: lời khuyên và yêu cầu (${it("consigliare, chiedere, suggerire che")}), mong muốn (${it("volere, sperare, preferire che")}), và phán đoán không chủ thể (${it("è importante, è necessario, è meglio, bisogna che")}).</li>
        <li><b>Hai chủ ngữ.</b> Công tắc chỉ hoạt động khi mệnh đề có chủ ngữ mới: ${it("Voglio che tu spenga il cellulare")} nhưng ${it("Voglio spegnere il cellulare")}.</li>
        <li><b>Sự thật vẫn dùng thể chỉ định</b>: ${it("so che")}, ${it("è vero che")}, ${it("è chiaro che")}.</li>
        <li>Ba dạng số ít giống nhau (${it("che io parli, che tu parli, che lui parli")}), nên tiếng Ý thường giữ đại từ chủ ngữ: ${it("che tu")}.</li>
      </ul>
      <p>Cách tạo dạng này: lấy dạng io của thì hiện tại, bỏ <i>-o</i>, rồi đổi nguyên âm (động từ -are lấy <i>i</i>, động từ -ere và -ire lấy <i>a</i>):</p>
      ${table(M.SUBJ_FORMS.map(([a, b, c]) => [a, b, c]), ['infinitive', "io, thì hiện tại", 'congiuntivo'])}
      <p>Bất quy tắc: ${M.SUBJ_IRREG.map(([a, b]) => `${it(a)} → ${it(b)}`).join(', ')}.</p>`,
    cam: { target: [ST.subj, 0.8, -0.4], az: 0, el: 34, dist: 36 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "Gạt công tắc, đổi lối",
  },
  {
    kicker: '4.9 · si', title: "Si: không chỉ ai cụ thể", sub: "si vô nhân xưng và si bị động",
    body: `
      <p class="lede">Tiếng Ý khoa học và kỹ thuật thường bỏ qua người thực hiện hành động. ${it("Si")} chính là cách làm đó.</p>
      <p>Với một danh từ, động từ hòa hợp với danh từ ấy, như ${it('piacere')} làm. Trong hình, danh từ (xanh lam) chuyển sang số nhiều và động từ (đỏ) theo sau: ${M.SE.map(g => `${it(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>Si bị động</b> (${it("si passivante")}): ${it("si + động từ + danh từ")}, động từ số ít hoặc số nhiều cho khớp: ${it("si cercano volontari")}. Quảng cáo nén nó thành một từ: ${it("Vendesi")}, ${it("Affittasi")}, ${it("Cercasi")}.</li>
        <li><b>Si vô nhân xưng</b>: không có danh từ, động từ ở số ít: ${it("si lavora molto")}, ${it("si dice che…")} (người ta nói rằng…).</li>
      </ul>
      <p>Mẹo đọc: trong một bài báo, ${it("si è scoperto")}, ${it("si prevede")}, ${it("si stima")} cho biết điều đã được phát hiện, dự đoán hay ước tính mà không nêu ai làm. Câu hỏi hỏi ai đã làm có thể không có câu trả lời trong bài, và đáp án đúng nói rõ điều đó.</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "Động từ theo sau danh từ",
  },
  {
    kicker: '4.10 · integrating sources', title: "Dùng cả ba nguồn", sub: "bằng chứng, có trích dẫn, cho lập trường của bạn",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, with the stable wording of the exam (CED p. 100): ${it(`${M.ESSAY.stable} ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources are this chapter’s. Fonte 1, an audio report (written for Atlas):</p>
      ${listen(FONTE1, { lang: M.LANG, label: "Nghe Fonte 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Fonte 2, the article on the Bari school, and Fonte 3, the survey chart (six pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${it("La preside afferma: «Non vogliamo punire la tecnologia, ma imparare a usarla» (Fonte 2).")}</li>
        <li><b>Paraphrase</b>: ${it("Un’insegnante spiega che i ragazzi si concentrano di più quando mettono via il telefono (Fonte 1).")}</li>
        <li><b>Cite a number</b>: ${it(`Secondo il sondaggio, il ${M.SURVEY.rows[2][1]}% usa il cellulare per cercare informazioni (Fonte 3).`)}</li>
      </ul>
      <p>The prompt itself says sources may be cited by title, author or number (${it("ad es. Fonte 1")}). Verbs that introduce a source: ${it("secondo, afferma, spiega, sottolinea, sostiene, mostra")}.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Mỗi nguồn được nối với một luận điểm",
  },
  {
    kicker: '4.11 · organization', title: "Tổ chức bài luận", sub: "năm đoạn, một lập trường",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name}: ${p.it}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="it">Oggi quasi tutti gli studenti hanno un cellulare in tasca. Anche se il telefono può distrarre, credo che le scuole debbano limitarne l’uso, non vietarlo, perché serve anche per imparare.</blockquote>
      <blockquote lang="it">È vero che il cellulare distrae: secondo il sondaggio di Bari (Fonte 3), il ${M.SURVEY.rows[0][1]}% degli studenti lo usa per mandare messaggi durante le lezioni. Tuttavia, lo stesso grafico mostra che il ${M.SURVEY.rows[2][1]}% lo usa per cercare informazioni, e nell’articolo (Fonte 2) alcuni ragazzi spiegano che ne hanno bisogno per il dizionario. Quindi una regola chiara, come mettere via il telefono e tirarlo fuori con il permesso (Fonte 1), è meglio di un divieto totale.</blockquote>
      <p>Notice the position in the introduction’s last sentence (Row A), all three sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${it('quindi')} draws the conclusion from the evidence). And ${it("credo che le scuole debbano")}: in Italian an opinion with ${it("credo che")} takes the subjunctive.</p>
      <p>Build the paragraphs around your claims, not around the sources: an essay organized as source-by-source summaries loses the organization point.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and deciding which side each supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "Bài luận, từng đoạn một",
  },
  {
    kicker: '4.12 · cohesive devices', title: "Nối các ý với nhau", sub: "các từ chuyển ý cho người đọc biết điều gì đến tiếp theo",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${it(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Two notes. ${it("Sebbene")} and ${it('benché')} (although) always take the subjunctive: ${it("sebbene il cellulare distragga")}; ${it("anche se")} takes the indicative: ${it("anche se il cellulare distrae")}. And variety counts: the rubric’s top organization score names a ‘variety of cohesive devices’, so an essay that says ${it('inoltre')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 44 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "Một từ nối, bốn hướng",
  },
  {
    kicker: "Kỳ thi · Bài luận nghị luận", title: "Bài luận được chấm thế nào", sub: "năm hàng, mười điểm",
    body: `
      <p class="lede">Câu 3 của Phần I: ${M.ESSAY.minutes} phút, ${M.ESSAY.weight} của bài thi, chấm theo năm hàng với ${M.ESSAY.points} điểm.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "điều điểm cao nhất cần có"])}
      <p>Hình điền đầy bảng cho một bài luận mẫu: ${M.SCORED.reduce((a, b) => a + b, 0)} trên ${M.ESSAY.points}. Bài đã nêu quan điểm rõ ràng, dùng cả ba nguồn và giải thích các luận điểm, nhưng cách tổ chức và khả năng kiểm soát ngôn ngữ làm mất điểm.</p>
      <p>Bài thi diễn ra như thế nào vào ngày thi:</p>
      <ul>
        <li>Bạn đọc đề và hai nguồn in trong lúc đếm ngược ${M.ESSAY.countdown} phút trước khi âm thanh phát (CED tr. 100).</li>
        <li>Nguồn âm thanh phát ${M.ESSAY.plays} lần. Lần đầu ghi chú ý chính, lần thứ hai ghi chi tiết và con số.</li>
        <li>Một quan điểm có điều kiện (${it('dipende…')}) vẫn được điểm quan điểm nếu trả lời đúng đề; một bài luận viết bằng tiếng Anh không được điểm nào.</li>
        <li>Hàng B tính các nguồn được dùng để ủng hộ quan điểm, nên một nguồn bạn chỉ tóm tắt giúp ích ít hơn một nguồn bạn dùng để lập luận.</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Thang chấm, điền từng hàng",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "Ba nguồn của một Bài luận lập luận: một bản tin âm thanh nghe hai lần, một bài báo và một biểu đồ. Hàng B: hai nguồn được 1 điểm, cả ba nguồn được 2 điểm.", facts: s => [["được nối với một luận điểm", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} trên 3`]] },
  position: { text: "Lập trường: một câu trả lời rõ ràng cho đề bài, được các luận điểm đỡ (Hàng A, 1 điểm).", facts: () => [['here', M.POSITION]] },
  csentence: { text: "Một câu có một từ lạ. Các từ lân cận là manh mối: chủ đề, ngữ pháp, từ chỉ nguyên nhân.", facts: () => [["bằng tiếng Anh", M.CONTEXT.en]] },
  unknown: { text: "Từ chưa biết: irrigano, từ irrigare, nghĩa là tưới nước hoặc tưới tiêu.", facts: () => [["đọc từ", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "Các từ tiếng Ý nối với từ tiếng Anh trông giống chúng. Từ đồng nguyên thật (xanh lam) có cùng nghĩa; bạn giả (đỏ) thì không.", facts: () => M.COGNATES.map(c => [c.it, c.means]) },
  article: { text: "Một bài báo viết cho Atlas; ngôi trường là giả định. Câu 2 là câu mà biểu đồ đo.", facts: () => [["câu được nối", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `Một khảo sát (giả định): ${M.SURVEY.place}. Được chọn nhiều hơn một đáp án.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: "Mối liên hệ: “quasi otto su dieci” trong bài báo là cột đầu tiên của biểu đồ.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  speakers: { text: "Một người dẫn chương trình radio và một kỹ sư, viết cho Atlas, bằng giọng tiếng Ý của người Thụy Sĩ.", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "Các lượt nói của cuộc phỏng vấn, theo thứ tự: câu hỏi màu xanh lam, câu trả lời màu giấy.", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "Hướng dẫn dưới dạng câu mệnh lệnh, theo thứ tự. Lệnh phủ định ngôi tu (đỏ) là non + động từ nguyên mẫu.", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "Câu mệnh lệnh: tu khẳng định gần giống thì hiện tại; tu phủ định là non + động từ nguyên mẫu; Lei dùng thể giả định hiện tại.", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "Các “công tắc”: lời khuyên, mong muốn và phán đoán đưa mệnh đề tiếp theo vào thể giả định; câu nêu sự thật thì không.", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.it, t.subj ? 'congiuntivo' : 'indicativo']]; } },
  clause: { text: "Mệnh đề sau từ kích hoạt. Động từ của nó đổi lối; phần còn lại giữ nguyên.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  sesentence: { text: "Si bị động: động từ hòa hợp với danh từ theo sau.", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "Một bài luận gồm năm đoạn: mở bài với lập trường, ba đoạn thân bài với các nguồn, kết luận.", facts: () => M.PARAS.map(p => [p.name, p.it]) },
  connector: { text: "Một từ nối cho người đọc biết câu kế tiếp sẽ làm gì: bổ sung, đối lập, kết luận, minh họa.", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `Thang chấm Argumentative Essay: các hàng A đến E, ${M.ESSAY.points} điểm.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
