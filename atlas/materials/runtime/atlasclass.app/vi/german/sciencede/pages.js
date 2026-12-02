// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the interview, the instructions, the essay)
// is written for Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="de"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v} %`]), [`<span lang="de">${M.SURVEY.title}</span>`, '%']);
// the essay's audio source (Quelle 1): written for Atlas, the electrician hypothetical
const QUELLE1 = [
  ['A', "Immer mehr Mieterinnen und Mieter fragen, ob sie ein kleines Solarmodul an den Balkon hängen dürfen."],
  ['B', "Technisch ist das einfach: Man steckt das Gerät in die Steckdose, und der Strom fließt direkt in die Wohnung. Aber es muss sicher befestigt sein, gerade bei Wind."],
  ['A', "Manche Vermieter sagen nein, weil sie Schäden an der Fassade fürchten."],
];

export const PAGES = [
  {
    kicker: "Chương 4", title: "Khoa học và công nghệ", sub: "từ trong ngữ cảnh, các nguồn liên kết và bài luận",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in German-speaking communities, and it asks more of your German: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>The German-speaking countries have a long record here. The figure pins five places in turn: ${M.PLACES.map(p => `${p.name} ở ${de(p.city)} (${p.year})`).join(', ')}.</p>
      <p>The unit’s essential questions: ${de("Welche Rolle spielen Erfindungen und Entdeckungen in Wissenschaft und Technologie?")} ${de("Wie fördert Technologie die weltweite Kommunikation?")} ${de("Welche Auswirkungen haben wissenschaftliche und technologische Entwicklungen auf die Gesellschaft?")}</p>
      <p>Its reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position using all three.</p>
      <p>On the way, three pieces of German grammar that technical texts lean on: the imperative, separable verbs, and the passive.</p>`,
    cam: { target: [ST.map, 0, 0], az: 0, el: 62, dist: 56 }, lit: 'pl2', look: {}, scene: 'map',
    fig: "Năm địa điểm khoa học",
  },
  {
    kicker: '4.1 · words in context', title: "Từ suy ra từ ngữ cảnh", sub: "đọc một từ lạ nhờ các từ bên cạnh",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence has one word you may not know (red): ${de(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => de(M.CONTEXT.words[k])).join(', ')}. Farmers, moisture, soil: whatever farmers do less often because a sensor measures the soil’s moisture, it must be to ${M.CONTEXT.gloss}.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A farm, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${de('bewässern')} stands second, after a plural subject, and ends in <i>-n</i>: a verb in the present, something farmers do.</li>
        <li><b>The word inside the word</b>: ${de('be-')} + ${de("Wasser")} + <i>-n</i>. Inside ${de('bewässern')} is ${de("Wasser")}, water. German builds long words from short ones you already know (next page).</li>
        <li><b>Cause and contrast words</b>: ${de('weil')}, ${de('aber')}, ${de('sondern')}, ${de("das heißt")} (that is) often explain the word for you.</li>
      </ul>
      <p>Word-in-context questions look like ${de("Was bedeutet das Wort „bewässern“ in diesem Zusammenhang?")} The right choice fits <i>this</i> sentence; a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 84 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "Các từ bên cạnh cho bạn biết nghĩa của từ",
  },
  {
    kicker: '4.2 · compound nouns', title: "Danh từ ghép", sub: "từ dài tạo từ những từ ngắn",
    body: `
      <p class="lede">Tiếng Đức viết một ý mới thành một từ: ${de("der Handschuh")}, một giày tay, là chiếc găng tay. Tách một từ ghép ra là bạn đọc được nó.</p>
      <p>Trong hình, hai danh từ khép lại thành một, và một mạo từ đi cùng chúng. Nó luôn là mạo từ của danh từ <b>cuối</b> (đỏ); danh từ đầu (xanh lam) chỉ thu hẹp nghĩa:</p>
      ${table(M.COMPOUNDS.map(c => [`${c.parts.map(p => p.join(' ')).join(' + ')}`, `${c.art} ${c.word}`, c.en]))}
      <ul>
        <li>Danh từ cuối là vật; những danh từ trước nói đó là loại nào. ${de("Ein Kraftwerk")} là một loại ${de("Werk")}, không phải một loại ${de("Kraft")}.</li>
        <li>Đôi khi có một chữ cái nối chúng: ${de("Sonne")} + <i>n</i> + ${de("Energie")}, ${de("Forschung")} + <i>s</i> + ${de("Labor")}.</li>
        <li>Chỉ chữ cái đầu của cả từ được viết hoa: ${de("der Datenschutz")}, không phải <i>DatenSchutz</i>.</li>
      </ul>
      <p>Các từ ghép bạn sẽ gặp trong các bài đọc của đơn vị này:</p>
      ${table(M.LONG)}
      <p>Khi đọc một từ dài, hãy bắt đầu từ cuối: ${de("das Handyladegerät")} là một ${de("Gerät")} (thiết bị) ${de('lädt')} (sạc) một ${de("Handy")}.</p>`,
    cam: { target: [ST.compound, 0.5, 0.4], az: 0, el: 48, dist: 34 }, lit: 'c0', look: {}, scene: 'compound',
    fig: "Danh từ cuối quyết định",
  },
  {
    kicker: '4.3 · cognates', title: "Từ cùng gốc và từ giống mà khác nghĩa", sub: "khi từ tiếng Anh trông giống giúp ích, và khi nó nói dối",
    body: `
      <p class="lede">Tiếng Đức và tiếng Anh là hai ngôn ngữ chị em, và khoa học thêm các từ Latin và Hy Lạp vào cả hai. Hầu hết các từ trông giống nhau đều giúp ích; một số nổi tiếng thì gây hiểu lầm.</p>
      <p>Trong hình, mỗi từ tiếng Đức được nối với từ tiếng Anh trông giống nó. Từ cùng gốc thật chuyển sang xanh lam; từ giống mà khác nghĩa chuyển sang đỏ, kèm nghĩa thật của chúng:</p>
      ${table(M.COGNATES.map(c => [c.de, c.looks, c.means]), ["Đức", "trông giống", 'means'])}
      <p>Những từ cùng gốc thật giúp tiếng Đức kỹ thuật trở nên dễ: ${M.TRUE.map(de).join(', ')}. Những từ giống mà khác nghĩa cần thuộc lòng:</p>
      ${table(M.FALSE)}
      <p>Trong kỳ thi, một phương án gây nhiễu thường là từ giống mà khác nghĩa: một lựa chọn đọc ${de("Er bekommt eine Nachricht")} thành “anh ấy trở thành một tin nhắn” thay vì “anh ấy nhận được một tin nhắn”. Khi một từ trông giống làm câu trở nên kỳ lạ, hãy thử nghĩa còn lại.</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "Từ trông giống thật và giả",
  },
  {
    kicker: '4.4 · article and chart', title: "Kết nối một bài báo và một biểu đồ", sub: "cùng một sự kiện bằng lời và bằng số",
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the cooperative is hypothetical) is about plug-in solar panels on balconies, which Germans call a ${de("Balkonkraftwerk")}, a balcony power station:</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${de("vier von fünf Haushalten")} is the chart’s ${M.SURVEY.rows[M.CHART_KEY][1]} %. Questions on the pair work the same way:</p>
      <ul>
        <li>${de("Laut der Grafik …")} reads one number; ${de("Laut dem Artikel und der Grafik …")} needs both.</li>
        <li>The article rounds (${de("vier von fünf")}, ${de("mehr als die Hälfte")}, ${de("jeder Dritte")}); the chart is exact. Match the claim to the bar.</li>
        <li>German writes a decimal comma and a space before the percent sign: ${de('81,5 %')}.</li>
      </ul>`,
    cam: { target: [ST.chart - 1.5, 2.2, 0], az: -8, el: 16, dist: 60 }, lit: 'link', look: {}, scene: 'chart',
    fig: "Một câu nối với thanh của nó",
  },
  {
    kicker: '4.5 · the interview', title: "Nghe một cuộc phỏng vấn", sub: "hỏi và đáp, kết nối với nhau",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Swiss voices (the researcher is hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "Nghe cuộc phỏng vấn", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The old method (${de("mit Messstangen über das Eis")}, on foot with measuring poles) was dangerous and slow: that is the problem.</li>
        <li>The drone answers it: an hour over the whole glacier, thousands of photos, a 3D model.</li>
        <li>The last answer qualifies the first: the drone does not replace work on the ice, because the data still has to be checked ${de("vor Ort")} (on site).</li>
      </ul>
      <p>Swiss Standard German is the German you read and hear in Switzerland’s news. It writes <i>ss</i> where Germany and Austria write <i>ß</i> (${de("Strasse")} for ${de("Straße")}, ${de('heissen')} for ${de('heißen')}) and has its own words: ${de("das Velo")} (bicycle), ${de('parkieren')} (to park). Everyday speech there is Swiss German dialect, which the exam does not use.</p>
      <p>Questions to expect: ${de("Warum benutzt die Forscherin Drohnen?")} (cause), ${de("Was kann die Drohne nicht ersetzen?")} (connection), and one that goes beyond: ${de("Welche Frage wäre passend, um das Interview fortzusetzen?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "Hỏi, đáp, hỏi, đáp",
  },
  {
    kicker: '4.6 · instructional guidance', title: "Chỉ dẫn và lời khuyên", sub: "nghe các bước, đưa ra các bước",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in an Austrian voice (a bank’s app, hypothetical):</p>
      ${listen(M.STEPS.map(s => ['A', s.de]), { lang: M.STEPS_LANG, label: "Nghe các chỉ dẫn", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one that says what <i>not</i> to do is red:</p>
      ${passage(M.STEPS.map(s => s.de))}
      <p>Two things to notice. Every step is a ${de("Sie")} command (the next page), and most end on a small word: ${de('herunter')}, ${de('ein')}, ${de('weiter')}, ${de('ab')}. Those are the prefixes of separable verbs, split off to the end (two pages on). Listen to the end of the sentence before you decide what it says: ${de("Schalten Sie … ein")} and ${de("Schalten Sie … aus")} are opposites.</p>
      <p>Questions ask ${de("Was soll man zuerst tun?")} or ${de("Was soll man auf keinen Fall tun?")} Listen for sequence words: ${de('zuerst')}, ${de('dann')}, ${de('danach')}, ${de("zum Schluss")}, ${de('vorher')}.</p>
      <p>To give advice yourself, soften the command: ${de("Ich empfehle Ihnen, …")}, ${de("Sie sollten …")}, ${de("Es ist besser, wenn …")}, ${de("An Ihrer Stelle würde ich …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "Năm bước, theo thứ tự",
  },
  {
    kicker: '4.7 · the imperative', title: "Lối mệnh lệnh", sub: "Sie, du và ihr",
    body: `
      <p class="lede">German has three ways to tell someone to do something, one for each word for <i>you</i>. The board lights them a row at a time.</p>
      ${table(M.IMP_VERBS.map((v, c) => [v, ...M.IMPS.map(r => r[c])]), ['', ...M.IMP_ROWS])}
      ${table(M.IMP_HOW.map(([w, how, eg]) => [w, how, de(eg)]), ['to', 'how', "ví dụ"])}
      <ul>
        <li><b>Sie</b> keeps the pronoun, after the verb: ${de("Machen Sie!")} Without it, it reads as an infinitive.</li>
        <li><b>du</b> drops the pronoun and the <i>-st</i>: ${de("du nimmst")} → ${de('Nimm!')}. Verbs whose stem ends in <i>-d</i>, <i>-t</i> or a hard cluster keep an <i>-e</i>: ${de('Warte!')}, ${de('Öffne!')}</li>
        <li><b>sein</b> is irregular in all three: ${de("Seien Sie, sei, seid")}.</li>
        <li>Written instructions for everyone often use the infinitive at the end: ${de("Bitte nicht berühren.")} (Please do not touch.)</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${de('du')}, a group of friends ${de('ihr')}, a teacher, an official or the reader of a formal text ${de("Sie")}. ${de("Bitte")} softens any of them.</p>`,
    cam: { target: [ST.imper, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'imp', look: {}, scene: 'imper',
    fig: "Ba hàng câu mệnh lệnh",
  },
  {
    kicker: '4.8 · separable verbs', title: "Động từ tách được", sub: "tiền tố đi xuống cuối",
    body: `
      <p class="lede">Nhiều động từ kỹ thuật gồm hai phần: ${de('einschalten')} (bật), ${de('aufladen')} (sạc), ${de('herunterladen')} (tải xuống). Trong mệnh đề chính, động từ đứng thứ hai và tiền tố của nó đi xuống tận cuối.</p>
      <p>Trong hình, động từ nguyên mẫu (tiền tố màu đỏ, gắn với động từ màu xanh lam) tách ra: động từ vào vị trí của nó trong câu và tiền tố trượt xuống cuối.</p>
      ${table(M.SPLIT.map(v => [v.infinitive, v.sentence, v.en]))}
      <p>Các tiền tố tách được thường gặp, mỗi tiền tố cũng là một từ riêng:</p>
      ${table(M.SEP)}
      <ul>
        <li><b>Trọng âm</b> cho bạn biết: tiền tố tách được mang trọng âm (${de('EINschalten')}); còn tiền tố không tách được, ${M.INSEP.map(de).join(', ')}, thì không bao giờ mang trọng âm và không bao giờ tách (${de("Ich verstehe das Gerät")}).</li>
        <li><b>Trong mệnh đề phụ</b> động từ đi xuống cuối và tiền tố nhập lại với nó: ${de("…, weil ich das Handy jeden Abend auflade.")}</li>
        <li><b>Quá khứ phân từ</b> đặt <i>ge</i> vào giữa chúng: ${de('eingeschaltet')}, ${de('aufgeladen')}, ${de('heruntergeladen')}.</li>
      </ul>
      <p>Khi nghe, hãy chờ đến cuối mệnh đề: tiền tố có thể làm đổi hoàn toàn nghĩa (${de("Er ruft an")}, anh ấy gọi điện; ${de("Er ruft aus")}, anh ấy gọi lớn).</p>`,
    cam: { target: [ST.split, 0.6, 0], az: 0, el: 46, dist: 36 }, lit: 'sp0', look: {}, scene: 'split',
    fig: "Tiền tố dời xuống cuối",
  },
  {
    kicker: '4.9 · the passive', title: "Thể bị động", sub: "werden và một phân từ, bao quanh phần giữa của câu",
    body: `
      <p class="lede">Tiếng Đức khoa học và kỹ thuật thường bỏ qua ai là người thực hiện hành động. Thể bị động là cách làm việc đó: một dạng của ${de('werden')} cộng với quá khứ phân từ.</p>
      <p>Trong hình, câu được lật lại. ${de("Das Handy")} (xanh lam) dời lên đầu; ${de('wird')} chiếm vị trí thứ hai; phân từ ${de('recycelt')} đi xuống cuối. Hai phần của động từ (đỏ) khép quanh mọi thứ còn lại như một dấu ngoặc, ${de("Satzklammer")}:</p>
      ${table([[`${M.PASSIVE.active.words.join(' ')}.`, M.PASSIVE.active.en], [`${M.PASSIVE.passive.order.map(k => M.PASSIVE.passive.words[k]).join(' ')}.`, M.PASSIVE.passive.en]])}
      ${table(M.PASS_MORE)}
      <ul>
        <li><b>Thì</b> do ${de('werden')} mang: ${de('wird')} (hiện tại), ${de('wurde')} (quá khứ đơn), ${de("ist … worden")} (hoàn thành; ở thể bị động, phân từ của werden là ${de('worden')}, không phải ${de('geworden')}).</li>
        <li><b>Tác nhân</b>, nếu được nêu, đi với ${de('von')}: ${de("Das Gerät wurde von einer Firma in Graz entwickelt.")}</li>
        <li><b>Không phải tương lai.</b> ${de("Das Handy wird recycelt")} là bị động (được tái chế); ${de("Das Handy wird alt")} dùng werden một mình (trở nên cũ); ${de("Ich werde das Handy recyceln")} là tương lai (một động từ nguyên mẫu ở cuối).</li>
      </ul>
      <p>Mẹo đọc: ${de("es wurde entdeckt")}, ${de("es wird erwartet")}, ${de("man sagt")} tường thuật điều đã được tìm thấy hoặc dự kiến mà không nêu ai. Một câu hỏi hỏi ai đã làm có thể không có đáp án trong văn bản, và lựa chọn đúng nói như vậy.</p>`,
    cam: { target: [ST.passive, 0.8, 0.4], az: 0, el: 40, dist: 30 }, lit: 'bracket', look: {}, scene: 'passive',
    fig: "Dấu ngoặc của động từ",
  },
  {
    kicker: '4.10 · integrating sources', title: "Dùng cả ba nguồn", sub: "bằng chứng, có trích dẫn, cho lập trường của bạn",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, in the CED’s own wording: ${de(`Sie schreiben einen Aufsatz für einen Hochschulkurs über die Frage: ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources: ${M.SOURCES.map(s => `${de(s.name)}, một ${de(s.de)}`).join('; ')}. The Hörtext (written for Atlas; an electrician and a reporter, hypothetical):</p>
      ${listen(QUELLE1, { lang: M.LANG, label: "Nghe Quelle 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Quelle 2 is the Leipzig article and Quelle 3 the chart (five pages back). In the figure each source (blue) is tied to a claim, and the claims hold up the position (red): ${de(M.POSITION)}</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${de("Die Vorsitzende sagt: „Wir wollen niemanden zwingen, sondern zeigen, dass es funktioniert“ (Quelle 2).")}</li>
        <li><b>Paraphrase</b>: ${de("Ein Elektriker erklärt, dass das Modul sicher befestigt sein muss (Quelle 1).")}</li>
        <li><b>Cite a number</b>: ${de(`Laut der Infografik wollen ${M.SURVEY.rows[1][1]} % der Haushalte die Umwelt schützen (Quelle 3).`)}</li>
      </ul>
      <p>The CED accepts any clear way to name a source: title, author, source number, or a mix. Verbs that bring one in: ${de("laut, nach, … sagt, erklärt, betont, zeigt, behauptet")}. ${de("Laut")} and ${de('nach')} take the dative: ${de("laut dem Artikel")}, ${de("nach der Grafik")}.</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "Mỗi nguồn được nối với một luận điểm",
  },
  {
    kicker: '4.11 · organization', title: "Tổ chức bài luận", sub: "năm đoạn, một lập trường",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow throughout, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name}: ${p.de}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="de">Immer mehr Menschen wollen ihren Strom selbst erzeugen, auch wenn sie zur Miete wohnen. Ich bin der Meinung, dass Mieterinnen und Mieter ein Balkonkraftwerk installieren dürfen sollten, aber nur mit klaren Regeln für die Sicherheit.</blockquote>
      <blockquote lang="de">Erstens senken die Module die Stromkosten. Laut der Infografik (Quelle 3) nennen ${M.SURVEY.rows[0][1]} % der Haushalte das Stromsparen als Grund. Im Artikel (Quelle 2) liest man außerdem, dass ein Modul genug Strom für den Kühlschrank und das WLAN liefert. Deshalb ist ein Balkonkraftwerk gerade für Mieter mit wenig Geld sinnvoll.</blockquote>
      <p>Notice the position at the end of the introduction (Row A), two sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${de('deshalb')} draws the conclusion from the evidence).</p>
      <p>Build the paragraphs around your claims, not around the sources. The CED’s scoring notes put an essay organized as ‘source-by-source summaries rather than claims’ at 1 point in Row D, not 2.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and which side it supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "Bài luận, từng đoạn một",
  },
  {
    kicker: '4.12 · cohesive devices', title: "Từ nối và trật tự từ", sub: "có từ giữ động từ ở vị trí thứ hai, có từ đẩy nó xuống cuối",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas. In German, the connector you choose also decides where the verb goes.</p>
      <p>The figure keeps one idea after ${de(M.LINK.first)} and changes the connector (red). Watch the verb (red, labelled):</p>
      ${table(M.LINK.turns.map(t => [t.text, t.what]))}
      <ul>
        <li><b>Adverbs</b> such as ${de('deshalb')}, ${de('trotzdem')}, ${de('außerdem')} take first place, so the verb stays second and the subject moves behind it: ${de("Deshalb lernen die Schüler weniger")}, never <i>Deshalb die Schüler lernen</i>.</li>
        <li><b>Subordinating conjunctions</b> such as ${de('weil')}, ${de('dass')}, ${de('obwohl')}, ${de('wenn')} send the verb to the end, after a comma.</li>
        <li><b>Coordinating conjunctions</b> ${de("und, aber, oder, denn, sondern")} change nothing: ${de("…, denn die Schüler lernen weniger.")}</li>
      </ul>
      ${table(M.CONNECTORS)}
      <p>Variety counts: the rubric’s top organization score names cohesive devices used effectively, and an essay that says ${de('und')} and ${de('auch')} throughout reads as limited. Mixing ${de('weil')} and ${de('deshalb')} also shows Row E that you control German word order.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0], az: 0, el: 44, dist: 30 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "Từ nối làm động từ dời chỗ",
  },
  {
    kicker: "Kỳ thi · Bài luận nghị luận", title: "Bài luận được chấm thế nào", sub: "năm hàng, mười điểm",
    body: `
      <p class="lede">Câu hỏi 3 của Phần I: ${M.ESSAY.minutes} phút, ${M.ESSAY.weight} kỳ thi, được chấm theo năm hàng với ${M.ESSAY.points} điểm.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "điều điểm cao nhất cần có"])}
      <p>Hình điền đầy tấm bảng cho một bài luận mẫu: ${M.SCORED.reduce((a, b) => a + b, 0)} trên ${M.ESSAY.points}. Bài luận có lập trường rõ ràng, dùng cả ba nguồn và được tổ chức tốt, nhưng phần lớn chỉ tóm tắt các nguồn mà không giải thích chúng ủng hộ lập trường ra sao (Hàng C), và phần kiểm soát ngôn ngữ để mất một điểm.</p>
      <p>Nhiệm vụ diễn ra thế nào vào ngày thi:</p>
      <ul>
        <li>Một bộ đếm ngược ${M.ESSAY.countdown} phút chạy trước khi âm thanh phát: hãy đọc hướng dẫn, đề bài và hai nguồn in trong thời gian đó.</li>
        <li>Nguồn âm thanh phát ${M.ESSAY.plays} lần. Lần đầu ghi chú ý chính, lần thứ hai ghi chi tiết và các con số.</li>
        <li>Ghi chú của CED cho Hàng A: một lập trường có điều kiện (‘còn tùy …’) vẫn được điểm nếu nó đáp lại đề bài; một bài luận bằng tiếng Anh không được điểm nào.</li>
        <li>Hàng E không thưởng việc sao chép: ngôn ngữ chép nguyên từ các nguồn mà không diễn giải lại sẽ bị trừ điểm. Hãy diễn đạt các sự kiện của nguồn bằng tiếng Đức của chính bạn.</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Thang chấm, điền từng hàng",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Trung Âu dạng phù điêu giấy. Tiếng Đức là ngôn ngữ chính thức ở Đức, Áo, Thụy Sĩ, Liechtenstein và Luxembourg.", facts: () => [["các địa điểm được ghim", `${M.PLACES.length}`]] },
  dach: { text: "Đức, Áo và Thụy Sĩ, nơi phần lớn người nói tiếng Đức sinh sống. Thụy Sĩ có bốn ngôn ngữ quốc gia; tiếng Đức được nói rộng rãi nhất.", facts: () => [['countries', "Deutschland, Österreich, die Schweiz"]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`pl${i}`, { text: `${p.name}, ${p.city}: ${p.what}.`, facts: () => [['since', `${p.year}`]] }])),
  csentence: { text: "Một câu có một từ lạ. Các từ lân cận là manh mối: chủ đề, ngữ pháp, từ chỉ nguyên nhân.", facts: () => [["bằng tiếng Anh", M.CONTEXT.en]] },
  unknown: { text: "Từ lạ: bewässern, be- + Wasser: tưới nước hoặc tưới tiêu.", facts: () => [["đọc từ", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.COMPOUNDS.map((c, i) => [`c${i}`, { text: `${c.art} ${c.word}: ${c.en}. Danh từ cuối quyết định mạo từ.`, facts: () => [['parts', c.parts.map(p => p.join(' ')).join(' + ')]] }])),
  cog: { text: "Các từ tiếng Đức nối với những từ tiếng Anh trông giống chúng. Từ cùng gốc thật (xanh lam) có cùng nghĩa; từ giống mà khác nghĩa (đỏ) thì không.", facts: () => M.COGNATES.map(c => [c.de, c.means]) },
  article: { text: "Một bài báo viết cho Atlas; hợp tác xã là giả định. Câu 2 là câu mà biểu đồ đo.", facts: () => [["câu được nối", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `Một khảo sát (giả định): ${M.SURVEY.place}. Được chọn nhiều hơn một đáp án.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v} %`]) },
  link: { text: "Mối liên hệ: “vier von fünf” trong bài báo là cột đầu tiên của biểu đồ.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]} %`]] },
  speakers: { text: "Một người dẫn chương trình radio và một nhà nghiên cứu sông băng, viết cho Atlas, với giọng người Thụy Sĩ.", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "Các lượt nói của cuộc phỏng vấn, theo thứ tự: câu hỏi màu xanh lam, câu trả lời màu giấy.", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "Các chỉ dẫn dưới dạng câu mệnh lệnh với Sie, theo thứ tự. Bước màu đỏ nói điều không nên làm.", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  imp: { text: "Thể mệnh lệnh: Sie giữ đại từ sau động từ; du bỏ nó và đuôi -st; ihr bỏ đại từ.", facts: s => { const k = M.turn(s, 'imper', 3).k; return [[M.IMP_ROWS[k], M.IMPS[k].join(' ')]]; } },
  ...Object.fromEntries(M.SPLIT.map((v, i) => [`sp${i}`, { text: `${v.infinitive}: trong mệnh đề chính, tiền tố đi xuống cuối.`, facts: () => [['sentence', v.sentence]] }])),
  psentence: { text: "Từ chủ động sang bị động: tân ngữ trở thành chủ ngữ, werden đứng thứ hai, phân từ đi xuống cuối.", facts: s => { const p = M.passiveU(M.U(s, 'passive')); return [['now', p.s > 0.5 ? "Das Handy wird im Werk recycelt." : "Das Werk recycelt das Handy."]]; } },
  bracket: { text: "Dấu ngoặc của động từ (Satzklammer): động từ đã chia đứng thứ hai, phân từ đứng cuối, mọi thứ khác nằm giữa chúng.", facts: () => [['here', "wird … recycelt"]] },
  srcs: { text: "Ba nguồn của một Bài luận lập luận: một Hörtext nghe hai lần, một Artikel và một Infografik. Hàng B: hai nguồn được 1 điểm, cả ba được 2.", facts: s => [["được nối với một luận điểm", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} trên 3`]] },
  position: { text: "Lập trường: một câu trả lời rõ ràng cho đề bài, được các luận điểm đỡ (Hàng A, 1 điểm).", facts: () => [['here', M.POSITION]] },
  paras: { text: "Một bài luận gồm năm đoạn: mở bài với lập trường, ba đoạn thân bài với các nguồn, kết luận.", facts: () => M.PARAS.map(p => [p.name, p.de]) },
  connector: { text: "Từ nối quyết định trật tự từ: deshalb giữ động từ ở vị trí thứ hai (chủ ngữ dời ra sau nó); weil đẩy nó xuống cuối.", facts: s => { const t = M.LINK.turns[M.turn(s, 'cohesion', M.LINK.turns.length).k]; return [['now', t.text]]; } },
  first: { text: "Câu đứng trước từ nối.", facts: () => [['', M.LINK.first]] },
  rubric: { text: `Thang chấm Argumentative Essay: các hàng A đến E, ${M.ESSAY.points} điểm.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
