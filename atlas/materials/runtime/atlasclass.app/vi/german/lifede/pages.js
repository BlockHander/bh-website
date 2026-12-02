// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the story, the guide, the audio scripts) is written for
// Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Nghe") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;
const red = t => `<b style="color:var(--red)">${t}</b>`;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Cuộc sống đương đại", sub: "đời sống hằng ngày, và so sánh nó giữa các cộng đồng",
    body: `
      <p class="lede">Đơn vị 5 nói về cách con người sống ngày nay: trường học và công việc, ăn uống và sức khỏe, thể thao, truyền thông, du lịch. Đây cũng là nơi khóa học yêu cầu bạn so sánh.</p>
      <p>Các câu hỏi cốt lõi của CED cho đơn vị này:</p>
      <ul>${M.ESSENTIAL.map(([g, e]) => `<li>${de(g)} (${e})</li>`).join('')}</ul>
      <p>Hình đặt hai ngày cạnh nhau ở một thị trấn Bavaria. Vào ${de("ein Werktag")} (xanh lam) các cửa hàng được mở từ ${M.clock(M.DAYS.work.shops[0])} đến ${M.clock(M.DAYS.work.shops[1])}; người ta tan làm để ${de("Feierabend")}, buổi tối thuộc về bạn, và nhiều gia đình ăn ${de("Abendbrot")}, một bữa tối nguội gồm bánh mì, phô mai và thịt nguội. Vào ${de("ein Sonntag")} (đỏ) các cửa hàng đóng cửa cả ngày: một tiệm bánh có thể mở vài giờ buổi sáng, còn buổi chiều dành cho ${de("Kaffee und Kuchen")} và đi dạo.</p>
      <p>Từ năm 2006, mỗi bang của Đức (${de("Đất liền")}) tự đặt giờ mở cửa cho cửa hàng: Berlin cho phép cửa hàng mở suốt ngày đêm vào các ngày trong tuần, trong khi luật của Bavaria (từ tháng 8 năm 2025) vẫn bắt đóng cửa từ 20:00 đến 6:00. Chủ nhật thì khác: Luật Cơ bản giữ nó là một ngày ‘nghỉ làm việc và nâng cao tinh thần’ (${de("der Arbeitsruhe und der seelischen Erhebung")}), và hầu như mọi cửa hàng trong cả nước đều đóng cửa.</p>
      <p>Các bối cảnh được đề xuất gồm ${M.CONTEXTS.join(', ')}. Ngữ pháp mà chương này cần: các mệnh đề có động từ ở cuối, các động từ khuyết thiếu, các giới từ hai chiều và thì tương lai.</p>`,
    cam: { target: [ST.day, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'sonntag', look: {}, scene: 'day',
    fig: "Một ngày làm việc và một ngày Chủ nhật",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "Đọc giữa các dòng", sub: "điều câu chuyện cho thấy nhưng không bao giờ nói ra",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely name feelings; they show them.</p>
      <p>A story written for Atlas:</p>
      ${passage(M.STORY.lines)}
      <p>Nowhere does it say that Mia and her father have made peace. But sentence 1 (lit red) shows Mia choosing, on her own, to put the phone away, and sentence 3 tells you why that matters: months of arguments at supper. Then the clues (blue) confirm it: the last piece of cheese pushed across without a word, and a song he hasn’t hummed in years.</p>
      <p>How to answer an inference question (${de("Was kann man aus dem Text schließen?")}, ${de("Was deutet … an?")}):</p>
      <ul>
        <li>Find the line the question points to, then read the lines around it.</li>
        <li>The right choice is never stated word for word, but every part of it is supported.</li>
        <li>Reject choices that go further than the text (${de("Mia gibt ihr Handy für immer ab")}) or that contradict it.</li>
      </ul>`,
    cam: { target: [ST.infer + 0.6, 2.8, 0], az: -6, el: 8, dist: 28 }, lit: 'story', look: {}, scene: 'infer',
    fig: "Dòng hàm ý, những dòng xác nhận",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "Rút ra kết luận từ hai nguồn", sub: "biểu đồ nói điều gì; âm thanh nói vì sao",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the best conclusions need both sources.</p>
      <p>The chart (${M.BIKE.place}): ${de(M.BIKE.title)}.</p>
      ${rows(M.BIKE.rows, ([y, v]) => `<tr><td>${y}</td><td>${v}%</td></tr>`)}
      <p>The report, with a reporter and a student from Graz (written for Atlas; Austrian voices):</p>
      ${say(M.REPORT, "Nghe bản tin", 'report', M.REPORT_LANG)}
      <p>The chart alone supports one conclusion: the share has risen every time, from ${M.BIKE.rows[0][1]}% to ${M.BIKE.rows.at(-1)[1]}% (the red line). The audio adds the cause the chart cannot give, ${de("der neue Radweg am Fluss")}, and the next step, more bike lanes to schools. Together they support a stronger conclusion: safe routes bring more students onto bikes.</p>
      <p>Listen for how numbers are spoken: ${de("nicht einmal jeder Fünfte")} (not even one in five: under 20%), ${de("fast jeder Dritte")} (almost one in three). And notice the student’s speech: ${de("fahr ich")} for ${de("fahre ich")}, the final <i>-e</i> dropped, as it often is in spoken German.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 40 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "Xu hướng xuyên qua các thanh",
  },
  {
    kicker: '5.3 · instructional guidance', title: "Hướng dẫn", sub: "các bước, và lý do một bước bị bỏ qua",
    body: `
      <p class="lede">Hướng dẫn chỉ dẫn là một dạng nhiệm vụ nghe: ai đó giải thích cách làm một việc. Các câu hỏi hỏi phải làm gì, theo thứ tự nào, và vì sao.</p>
      <p>Bất kỳ ai chuyển vào một căn hộ ở Đức đều phải đăng ký địa chỉ mới. Một hướng dẫn viết cho Atlas, dựa trên các quy định thật (Bundesmeldegesetz: đăng ký trong vòng hai tuần, kèm xác nhận của chủ nhà):</p>
      ${rows(M.STEPS, (st, i) => `<tr><td>${i + 1}</td><td lang="de">${st.de}</td><td>${st.en}</td></tr>`)}
      ${say(M.STEPS.map(st => ['A', st.de]), "Nghe bản hướng dẫn", 'announcement')}
      <p>Các chỉ dẫn là câu mệnh lệnh trang trọng với ${de("Sie")}: động từ đứng đầu, rồi đến ${de("Sie")} (${de("Buchen Sie …")}, ${de("Bringen Sie … mit")}). Hãy để ý các động từ tách được: ${de('mitbringen')} và ${de('mitnehmen')} tách ra, và tiền tố ${de('mit')} rơi xuống cuối câu.</p>
      <p>Bước ${M.STEP_INFER + 1} (đỏ) không đưa lý do. Bạn được kỳ vọng tự suy ra: ${de("Meldebescheinigung")} là bằng chứng địa chỉ mà ngân hàng, người sử dụng lao động hoặc trường học sẽ đòi hỏi. Một câu hỏi như ${de("Warum soll man die Meldebescheinigung aufbewahren?")} kiểm tra đúng điều đó.</p>`,
    cam: { target: [ST.guide + 3.2, 0.6, 0], az: -6, el: 50, dist: 60 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Năm bước, một bước để bạn tự suy ra",
  },
  {
    kicker: '5.4 · word order with weil and denn', title: "Động từ ở cuối", sub: "weil, dass, ob đẩy nó xuống đó; denn thì không",
    body: `
      <p class="lede">Tiếng Đức đặt động từ theo quy tắc. Trong mệnh đề chính, động từ đã chia đứng thứ hai; trong mệnh đề phụ, nó đi xuống tận cuối.</p>
      <p>Hãy xem hình. Hai mệnh đề dùng chung các từ của chúng; chỉ từ nối (xanh lam) đổi, và theo đó là vị trí của động từ (đỏ):</p>
      ${rows(M.JOIN, j => `<tr><td lang="de">${M.MAIN} ${j.w} ${j.end ? `${M.CLAUSE[0]} ${M.CLAUSE[2]} ${red(M.CLAUSE[1])}` : `${M.CLAUSE[0]} ${red(M.CLAUSE[1])} ${M.CLAUSE[2]}`}.</td><td>${j.kind}</td></tr>`)}
      <p>Liên từ phụ thuộc đẩy động từ xuống cuối: ${M.SUBORD.map(([a, b]) => `${de(a)} (${b})`).join(', ')}. Các liên từ đẳng lập giữ nguyên trật tự: ${M.COORD.map(([a, b]) => `${de(a)} (${b})`).join(', ')}.</p>
      <ul>
        <li>${de("Ich glaube, dass sie morgen kommt.")} (Tôi nghĩ rằng ngày mai cô ấy đến.)</li>
        <li>${de("Weißt du, ob der Laden heute offen ist?")} (Bạn có biết hôm nay cửa hàng có mở cửa không?)</li>
        <li>Với hai động từ, động từ đã chia đứng cuối cùng: ${de("…, weil ich heute arbeiten muss.")}</li>
        <li>Một mệnh đề phụ đứng đầu được tính là một vị trí, nên động từ chính đến ngay sau: ${de("Weil ich müde bin, bleibe ich zu Hause.")}</li>
      </ul>
      <p>Trong lời nói hằng ngày bạn sẽ nghe ${de('weil')} với động từ đứng thứ hai (${de("weil ich bin müde")}); trong kỳ thi, hãy viết nó với động từ ở cuối.</p>`,
    cam: { target: [ST.clause, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'clause', look: {}, scene: 'clause',
    fig: "Sau weil, động từ trượt xuống cuối",
  },
  {
    kicker: '5.5 · modal verbs', title: "Có thể, phải, được phép", sub: "động từ khuyết thiếu đứng thứ hai, động từ nguyên mẫu đứng cuối",
    body: `
      <p class="lede">Các động từ khuyết thiếu diễn đạt sự cho phép, nghĩa vụ và khả năng, ngôn ngữ của quy tắc và kế hoạch. Chúng đi kèm một khung: động từ khuyết thiếu ở vị trí thứ hai, động từ nguyên mẫu ở cuối.</p>
      <p>Tấm bảng chia ba trong số chúng, lần lượt từng ngôi. Các dạng số ít đổi nguyên âm và không có đuôi ở ${de('ich')} và ${de("er, sie, es")}:</p>
      <table class="data"><tr><th></th>${M.MODALS.map(m => `<th lang="de">${m.v}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="de">${p}</td>${M.MODALS.map(m => `<td lang="de">${m.f[r]}</td>`).join('')}</tr>`).join('')}</table>
      <p>Những từ còn lại: ${[...M.MODALS, ...M.MORE_MODALS].map(m => `${de(m.v)} (${m.en})`).join(', ')}.</p>
      <p>Dưới tấm bảng là một quy tắc của những ngày Chủ nhật ở Đức: ${de(M.RULE.words.join(' ') + '.')} (${M.RULE.en}) Một quy định liên bang về tiếng ồn cấm máy cắt cỏ ở khu dân cư cả ngày vào Chủ nhật và ngày lễ, và vào ngày làm việc từ 20:00 đến 7:00. Động từ khuyết thiếu (đỏ) đứng thứ hai; động từ nguyên mẫu (xanh lam) chờ ở cuối.</p>
      <p>Hai cái bẫy: ${de("müssen nicht")} nghĩa là <i>không cần phải</i> (${de("Am Sonntag muss man nicht arbeiten")}), còn <i>không được phép</i> là ${de("nicht dürfen")}. Và ${de('möchten')} (muốn, lịch sự) là cách muốn một cách lịch sự: ${de("Ich möchte einen Termin machen.")}</p>`,
    cam: { target: [ST.modal, 0, 1.2], az: 0, el: 56, dist: 34 }, lit: 'rule', look: {}, scene: 'modal',
    fig: "Động từ khuyết thiếu, từng ngôi một",
  },
  {
    kicker: '5.6 · two-way prepositions', title: "Đến đâu, hay ở đâu", sub: "cùng một giới từ, hai cách",
    body: `
      <p class="lede">Chín giới từ đi với cả hai cách: ${M.WECHSEL.map(de).join(', ')}. Câu hỏi quyết định. ${de('Wohin?')} (đến đâu: chuyển động hướng tới một nơi) đi với đối cách; ${de('Wo?')} (ở đâu: một vị trí) đi với tặng cách.</p>
      <p>Trong hình, cuốn sách bay vào cặp, và ô mạo từ (đỏ) nói ${de('die')}: đối cách. Khi nó nằm đó rồi, ô chuyển sang xanh lam và nói ${de('der')}: tặng cách.</p>
      ${rows(M.PUT, p => `<tr><td lang="de">${p.q}</td><td lang="de">${p.words.map((w, i) => i === M.ART ? red(w) : w).join(' ')}</td><td>${p.kase}</td><td>${p.en}</td></tr>`)}
      <p>Các động từ đi theo cặp, một động từ cho việc đặt (đối cách), một động từ cho việc ở đó (tặng cách):</p>
      ${rows(M.PAIRS, ([a, b, e]) => `<tr><td lang="de">${a}</td><td lang="de">${b}</td><td>${e}</td></tr>`)}
      <p>Dạng rút gọn che giấu cách: ${de("in dem")} → ${de('im')} (tặng cách), ${de("in das")} → ${de('ins')} (đối cách), ${de("an dem")} → ${de('am')}. Vì vậy ${de("Ich gehe ins Kino")} nhưng ${de("Ich bin im Kino")}.</p>`,
    cam: { target: [ST.wechsel, 1.2, 1.8], az: -6, el: 34, dist: 44 }, lit: 'book', look: {}, scene: 'wechsel',
    fig: "Vào trong cặp, rồi ở trong đó",
  },
  {
    kicker: '5.7 · the future', title: "Kế hoạch", sub: "thì hiện tại với một từ chỉ thời gian, hoặc werden",
    body: `
      <p class="lede">Tiếng Đức nói về tương lai chủ yếu bằng thì hiện tại: từ chỉ thời gian làm việc đó. ${de("Werden")} + động từ nguyên mẫu dùng cho dự đoán, ý định và tương lai xa hơn.</p>
      <p>Hình đặt ba kế hoạch lên dải thời gian; hai kế hoạch đầu (xanh lam) ở thì hiện tại, kế hoạch thứ ba (đỏ) dùng ${de('werden')}:</p>
      ${rows(M.PLANS, q => `<tr><td lang="de">${q.de}</td><td>${q.en}</td></tr>`)}
      <p>${de("Werden")} là động từ bất quy tắc: ${M.PERSONS.map((p, i) => de(`${p.split(',')[0]} ${M.WERDEN[i]}`)).join(', ')}. Nó đứng ở vị trí thứ hai và đẩy động từ nguyên mẫu xuống cuối, như một động từ khuyết thiếu: ${de("Ich werde nächstes Jahr in Wien studieren.")}</p>
      <p>Những từ chỉ thời gian cần có sẵn: ${['morgen', 'übermorgen', "nächste Woche", "nächstes Jahr", "nach dem Abitur", "in zehn Jahren", 'bald'].map(de).join(', ')}. Khi một trong số đó đứng đầu, động từ đến ngay sau: ${de("Nächstes Jahr mache ich …")}</p>
      <p>Trong phần hỏi đáp về dự án, một câu hỏi về tương lai (${de("Glaubst du, dass … in zwanzig Jahren …?")}) là lời mời để cho thấy điều này: ${de("Ich glaube, dass Vereine wichtig bleiben werden, weil …")}</p>`,
    cam: { target: [ST.future + 2.5, 1.8, 0], az: -6, el: 24, dist: 50 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "Các kế hoạch trên đường thời gian",
  },
  {
    kicker: '5.8 · register in writing', title: "Anna thân mến, Kính gửi Ông/Bà", sub: "lời mở đầu và lời kết định khoảng cách",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience. In writing, the first and last lines show it.</p>
      <p>The figure stands writer and reader nearer or farther apart for each letter:</p>
      <table class="data"><tr><th>to</th><th>opening</th><th>closing</th><th>you</th></tr>${M.SITUATIONS.map(t => `<tr><td>${t.who}</td><td lang="de">${t.open}</td><td lang="de">${t.close}</td><td lang="de">${t.you}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Sehr geehrte Frau Krüger")}, ${de("Sehr geehrter Herr Krüger")}: the adjective agrees with the person.</li>
        <li>After the comma, the letter goes on with a small letter: ${de("Sehr geehrte Damen und Herren, ich interessiere mich für …")}</li>
        <li>${de("Sie")}, ${de("Ihnen")} and ${de("Ihr")} are capitalized; ${de('du')} and ${de('dich')} may be, in a letter, but need not be.</li>
        <li>No comma after the closing: ${de("Mit freundlichen Grüßen")}, then your name on the next line.</li>
      </ul>
      <p>Keep the register you started with. A formal email that slips into ${de('du')} halfway through, or signs off ${de("Tschüss")}, loses the point the register earned.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "Gần hơn, rồi xa hơn",
  },
  {
    kicker: '5.9 · self-correction', title: "Sửa một lỗi nói thành tiếng", sub: "nhận ra, nói ra, nói lại cho đúng, rồi tiếp tục",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction. In a recorded answer, a repaired slip shows control.</p>
      <p>In the figure the slip (red) stays, because it was said, and the repair (blue) follows: ${de(M.FIX.words.join(' '))}. The speaker began with ${de('habe')}, heard it, and switched to ${de('bin')}, because ${de('fahren')}, a verb of motion, forms its perfect with ${de('sein')}.</p>
      <p>Phrases for the repair: ${["Entschuldigung, …", "ich meine …", "besser gesagt …", "nein, …"].map(de).join(', ')}. And to hold the floor while you think, German fillers rather than English ones: ${M.FILLERS.map(de).join(', ')}.</p>
      <ul>
        <li>Repair only what changes the meaning or what you are sure of. Stopping to fix every ending kills fluency, which is its own rubric row.</li>
        <li>Never go back to the start of the sentence: repair the word and carry on.</li>
        <li>Silence and ${de('ähm')} cost more than a slip does.</li>
      </ul>
      ${one("Letztes Jahr habe ich, äh, bin ich mit meiner Familie nach Wien gefahren, und wir haben dort Freunde besucht.", "Nghe: một lỗi nói và cách sửa")}`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "Một lỗi nói, và cách sửa",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "Trích dẫn nguồn khi bạn nói", sub: "nêu tên nguồn, rồi dùng nó",
    body: `
      <p class="lede">Trong Bài thuyết trình dự án và phần hỏi đáp, nghiên cứu bạn nêu tên là nghiên cứu mà người chấm có thể ghi nhận. Một trích dẫn nói thành tiếng chỉ cần một cụm từ.</p>
      <p>Trong hình, mỗi nguồn nhấc lên và một sợi chỉ chạy từ nó đến bạn:</p>
      ${rows(M.CITES, ([g, e]) => `<tr><td lang="de">${g}</td><td>${e}</td></tr>`)}
      <p>Hãy chú ý trật tự từ mà các cụm từ này gây ra. ${de("Laut")} đi với tặng cách và mở đầu câu, nên động từ theo sau: ${de("Laut Quelle 1 sind fast 30 Prozent …")}. Sau ${de('dass')}, động từ đi xuống cuối: ${de("Die Grafik zeigt, dass immer mehr Jugendliche mit dem Rad fahren.")}</p>
      <p>Hãy cụ thể: ${de("ein Artikel aus der „Kleinen Zeitung“")} hoặc ${de("ein Interview mit einer Lehrerin aus Graz")} cho người nghe biết nhiều hơn ${de("eine Quelle")}. Rồi nói nó cho thấy điều gì và vì sao nó quan trọng với ý của bạn.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "Một nguồn, được nêu tên khi dùng",
  },
  {
    kicker: '5.11 · cultural comparison', title: "Thực hiện một sự so sánh văn hóa", sub: "sản phẩm với sản phẩm, thực hành với thực hành, rồi vì sao",
    body: `
      <p class="lede">Phần hỏi đáp dự án thưởng một phép so sánh văn hóa trong ít nhất một câu trả lời. Một phép so sánh tốt so sánh những thứ cùng loại, rồi chạm đến quan điểm bên dưới.</p>
      <p>Hình nối ${M.COMPARE.left} với ${M.COMPARE.right}, từng hàng một:</p>
      <table class="data"><tr><th></th><th>${M.COMPARE.left}</th><th>${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.kind}</td><td>${r.a}</td><td>${r.b}</td></tr>`).join('')}</table>
      <p>Trong tiếng Đức, phép so sánh cần các từ nối của nó: ${["im Gegensatz zu", 'während', 'dagegen', "genauso wie", "ähnlich wie"].map(de).join(', ')}. ${de("Während")} là liên từ phụ thuộc, nên động từ của nó đi xuống cuối: ${de("In Deutschland sind die Läden am Sonntag zu, während bei uns fast alles offen ist.")}</p>
      <p>Thụy Sĩ khá gần với Đức ở điểm này. Một học sinh từ Zurich (giọng người Thụy Sĩ):</p>
      ${say(M.ZURICH, "Nghe: một ngày Chủ nhật ở Zurich", 'interview', M.ZURICH_LANG)}
      <p>Hãy giữ sự công bằng: ${de("in meiner Gemeinde")} hoặc ${de("in meiner Familie")}, không phải “ở Mỹ”. Một phép so sánh kết thúc ở một quan điểm (${de("Das zeigt, dass …")}) giành được điểm hiểu biết văn hóa.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "Hai ngày Chủ nhật, nối từng hàng",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "Phần hỏi đáp về dự án, chi tiết", sub: "bốn câu hỏi, mỗi câu 40 giây",
    body: `
      <p class="lede">Sau Bài thuyết trình dự án của bạn, một người đối thoại được ghi âm hỏi bốn câu hỏi bạn chưa thấy. Mỗi câu phát hai lần; bạn trả lời trong ${M.QA.seconds} giây. Phần này đáng ${M.QA.points} điểm và chiếm 15% kỳ thi.</p>
      ${say(M.QA.intro, "Nghe: phần giới thiệu", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `Câu hỏi ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>Một khuôn lấp đầy 40 giây: ${M.QA.shape.join(' → ')}. Trả lời ngay câu đầu, đưa một lý do (${de("weil …")}, động từ cuối), một ví dụ từ nghiên cứu của bạn (${de("Laut …")}), và nối nó với một quan điểm hoặc với cộng đồng của chính bạn.</p>
      <table class="data"><tr><th>hàng thang điểm</th><th>điểm</th><th>điều giúp được điểm</th></tr>${M.QA.rubric.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>Câu hỏi 3 đòi hẳn một phép so sánh; câu hỏi 4 hỏi về tương lai, cần ${de('werden')} hoặc một mệnh đề ${de('dass')}. Hãy khớp văn phong của người đối thoại: các câu hỏi này dùng ${de('du')}, nên hãy trả lời như với một giáo viên bạn quen, lịch sự nhưng không ${de("Sie")}.</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "Một câu hỏi, rồi 40 giây",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  werktag: { text: "Một ngày làm việc ở một thị trấn Bavaria: cửa hàng có thể mở từ 6:00 đến 20:00; Feierabend, rồi Abendbrot. Giờ giấc tùy từng gia đình.", facts: () => M.DAYS.work.events.map(([n, h]) => [n, M.clock(h)]) },
  sonntag: { text: `Một ngày Chủ nhật: cửa hàng đóng cửa theo luật. Theo quy định liên bang cũ, vẫn là hình mẫu cho nhiều bang, một tiệm bánh có thể mở tới ${M.BAKERY_SUNDAY} giờ.`, facts: () => M.DAYS.sun.events.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Một câu chuyện viết cho Atlas. Nó không bao giờ nói rằng Mia và cha cô đã làm hòa: nó cho thấy điều đó.", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "suy luận và các manh mối của nó" : p.clue > 0.5 && p.back < 0.5 ? "dòng ngụ ý nó" : "chưa có gì"]]; } },
  chart: { text: `${M.BIKE.title}: ${M.BIKE.place}.`, facts: () => M.BIKE.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "Kết luận mà biểu đồ hỗ trợ: tỉ lệ tăng mỗi lần. Bản tin cho biết nguyên nhân.", facts: () => [['from', `${M.BIKE.rows[0][1]}%`], ['to', `${M.BIKE.rows.at(-1)[1]}%`]] },
  radio: { text: "Bản tin âm thanh: một phóng viên và một học sinh từ Graz, Áo (viết cho Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "Đăng ký một địa chỉ mới, dưới dạng năm câu mệnh lệnh trang trọng. Câu màu đỏ để lý do cho bạn tự suy ra.", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["bước ra", `${n} of ${M.STEPS.length}`], ['inferred', "ngân hàng và người sử dụng lao động đòi hỏi nó"]]; } },
  clause: { text: "Hai mệnh đề. Sau denn, động từ vẫn đứng thứ hai; sau weil, nó đi xuống cuối mệnh đề của nó.", facts: s => { const j = M.JOIN[M.turn(s, 'clause', M.JOIN.length).k]; return [[j.w, j.kind]]; } },
  modals: { text: "Können, müssen, dürfen ở thì hiện tại. Không có đuôi ở ich và er, sie, es; một nguyên âm mới ở số ít.", facts: s => { const k = M.turn(s, 'modal', 6).k; return [[M.PERSONS[k], M.MODALS.map(m => m.f[k]).join(' · ')]]; } },
  rule: { text: "Một quy tắc ngày Chủ nhật: động từ khuyết thiếu đứng thứ hai, động từ nguyên mẫu đứng cuối.", facts: () => [['modal', M.RULE.words[M.RULE.modal]], ['infinitive', M.RULE.words[M.RULE.inf]]] },
  bag: { text: "Địa điểm. Wohin? in die Tasche (đối cách). Wo? in der Tasche (tặng cách).", facts: () => [['prepositions', M.WECHSEL.join(', ')]] },
  book: { text: "Cuốn sách: khi di chuyển vào cặp, nó đi với đối cách; khi nằm trong đó, với tặng cách.", facts: s => { const p = M.wechselU(M.U(s, 'wechsel')), q = M.PUT[p.rest > 0.5 ? 1 : 0]; return [[q.q, q.kase]]; } },
  psentence: { text: "Câu: chỉ mạo từ đổi cách.", facts: s => { const p = M.wechselU(M.U(s, 'wechsel')); return [['now', M.PUT[p.rest > 0.5 ? 1 : 0].words.join(' ')]]; } },
  strip: { text: "Thời gian, từ ngay trước hiện tại đến sau này.", facts: () => [['present', "các kế hoạch với một từ chỉ thời gian"], ['werden', "dự đoán, ý định, tương lai xa"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: q.kind === 'werden' ? "Một kế hoạch với werden + động từ nguyên mẫu." : "Một kế hoạch ở thì hiện tại: từ chỉ thời gian làm nó thành tương lai.", facts: () => [[q.de, q.en]] }])),
  pair: { text: "Bạn và người đọc của bạn. Khoảng cách chính là văn phong: gần với du, xa hơn với Sie.", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, `${t.open} … ${t.close}`]]; } },
  utterance: { text: "Một câu nói: lỗi nói vẫn còn (vì đã được nói ra), và phần sửa theo sau nó.", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "Các nguồn của bạn: một bài báo, một cuộc phỏng vấn, một biểu đồ.", facts: () => [['sources', '3']] },
  speaker: { text: "Bạn, đang trình bày: mỗi ý tưởng đến cùng với tên nguồn của nó.", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "Một lời trích dẫn nói thành tiếng.", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `Một sự so sánh văn hóa: ${M.COMPARE.left} so với ${M.COMPARE.right}, nối từng hàng một.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "Người đối thoại (được ghi âm) và bạn.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "Bốn câu hỏi, mỗi câu nghe hai lần, không bao giờ được xem trước.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "Bốn mươi giây cho mỗi câu trả lời: khoảng bốn câu.", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
