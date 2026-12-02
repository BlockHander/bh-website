// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the email, the guidance, the audio scripts) is written
// for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced through
// listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Nghe") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Khoa học và công nghệ", sub: "một xã hội xây dựng, kết nối và chuẩn bị như thế nào",
    body: `
      <p class="lede">Unit 4 asks what drives innovation, how technology changes the ways people connect, and what it does to a society.</p>
      <p>The figure draws one answer across the map. On October 1, ${M.OPENED}, the Tokaido Shinkansen opened between ${M.STATIONS.map(s => ja(rb(s.ja, s.read))).filter((_, i) => i === 0 || i === 3).join(' and ')}, ${M.KM} km of new line through ${M.STATIONS.slice(1, 3).map(s => ja(s.ja)).join(' and ')}, nine days before the Tokyo Olympics. It was the world’s first high-speed railway, and the fastest trains now cover it in under two and a half hours.</p>
      <p>Unit 4’s learning objectives are the ones for reading and listening to technical material: the meaning of words from context (a kanji you know inside a word you don’t), and connecting information across sources (a chart and a report). For speaking and writing: culturally relevant expressions, register, explaining with examples and cohesive devices. Its free-response tasks are the Project Presentation and the Project Q&A.</p>
      <p>The CED’s recommended contexts for the unit: innovations and emerging technologies, personal technology and communication, science in everyday life, and the societal impacts of science and technology.</p>`,
    cam: { target: [ST.map + 1, 0, -2], az: 0, el: 60, dist: 46 }, lit: 'line', look: {}, scene: 'map',
    fig: "Từ Tokyo đến Shin-Osaka",
  },
  {
    kicker: '4.1 · cultural products, practices, perspectives', title: "Sẵn sàng trước khi nó xảy ra", sub: "cảnh báo sớm và buổi diễn tập",
    body: `
      <p class="lede">Nhật Bản nằm ở nơi bốn mảng kiến tạo gặp nhau, và công nghệ cùng thói quen của họ quanh động đất là một ví dụ rõ ràng về các sản phẩm và thực hành đứng trên một quan điểm.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p><b>Sản phẩm</b> (xanh): từ năm ${M.EEW}, Cơ quan Khí tượng Nhật Bản phát ${ja(rb('緊急地震速報', 'きんきゅうじしんそくほう'))}, một cảnh báo đến điện thoại, TV và radio vài giây trước khi rung chấn mạnh. <b>Thực hành</b>: ${ja(rb('防災訓練', 'ぼうさいくんれん'))}, các buổi diễn tập ở trường học và khu dân cư, nhiều buổi vào ${ja('9月1日')}, ${ja(rb('防災の日', 'ぼうさいのひ'))} (Ngày Phòng chống Thiên tai), ngày kỷ niệm trận động đất lớn Kantō năm ${M.BOUSAI.year}.</p>
      <p><b>Quan điểm</b> (đỏ) là điều làm cho cả hai trở nên có nghĩa: chuẩn bị từ trước, và chịu trách nhiệm với nhau. Một bài thuyết trình nêu tên cảnh báo mới chỉ mô tả một sản phẩm; bài giải thích vì sao cả một khu phố cùng luyện tập thì đã cho thấy một quan điểm.</p>
      ${one('地震です。机の下に入ってください。', "Nghe: điều đầu tiên một buổi diễn tập nói")}`,
    cam: { target: [ST.ppp, 1.2, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Một buổi diễn tập đứng trên một quan điểm",
  },
  {
    kicker: '4.2 · counters', title: "Đếm đồ vật", sub: "đơn vị đếm tùy vào hình dạng",
    body: `
      <p class="lede">Tiếng Nhật đếm bằng đơn vị đếm: một con số cộng với một từ chỉ loại vật. Biểu đồ và văn bản kỹ thuật đầy rẫy chúng.</p>
      <table class="data"><tr><th>đơn vị đếm</th><th>dùng cho</th><th>1 · 2 · 3 · 4 · 5</th></tr>${M.COUNTERS.map(c => row([ja(rb(c.c, c.read)), c.for, ja(c.reads.join('・'))])).join('')}</table>
      <p>Trong hình, mỗi hàng thêm các vật của nó từng cái một và cách đọc đi theo; những cách đọc đổi âm chuyển sang màu đỏ. Sự thay đổi theo âm thanh, không theo nghĩa của đơn vị đếm: 1, 6, 8 và 10 có xu hướng rút ngắn thành chữ nhỏ ${ja('っ')} trước <i>h</i>, <i>k</i>, <i>s</i> và <i>t</i> (${ja('いっぽん')}, ${ja('いっこ')}), và sau 3 âm <i>h</i> thường bị hữu thanh hóa (${ja('さんぼん')}).</p>
      <ul>
        <li>${ja('パソコンが三台あります。')} Có ba chiếc máy tính.</li>
        <li>${ja('チケットを二枚ください。')} Cho tôi hai vé.</li>
        <li>Khi không có đơn vị đếm đặc biệt, dùng chuỗi thuần Nhật ${ja('ひとつ、ふたつ、みっつ、よっつ、いつつ')} (đến mười), dùng được cho hầu hết mọi thứ.</li>
      </ul>
      <p>Thứ tự là danh từ, trợ từ, số + đơn vị đếm, động từ: ${ja('ペンを二本買いました')}, không đặt “hai cây bút” ở phía trước.</p>`,
    cam: { target: [ST.count, 0.6, 0], az: 0, el: 50, dist: 30 }, lit: 'c0', look: {}, scene: 'count',
    fig: "Đồ vật được đếm, từng đơn vị đếm một",
  },
  {
    kicker: '4.3 · numbers in charts', title: "Những con số lớn", sub: "nhóm theo bốn: 万 và 億",
    body: `
      <p class="lede">Identify data points, patterns and trends. In Japanese the first trap is the size of the number.</p>
      <p>English groups digits in threes (thousand, million); Japanese in fours: ${ja(rb('万', 'まん'))} is ten thousand and ${ja(rb('億', 'おく'))} is a hundred million. The figure splits 123,456,789 at the Japanese breaks (red): ${ja(M.jaNum(123456789))}, said ${ja("いちおく にせんさんびゃくよんじゅうごまん ろくせんななひゃくはちじゅうきゅう")}.</p>
      <table class="data">${M.BIG.map(b => row([b.n.toLocaleString('en-US'), ja(rb(b.ja, b.read))])).join('')}</table>
      <p>So a million is ${ja('百万')} (a hundred ten-thousands), and Japan’s population, about ${M.POP.toLocaleString('en-US')}, is ${ja(M.jaNum(M.POP) + '人')}, said ${ja('一億二千四百万人')}.</p>
      <p>Two habits for charts: count the zeros in fours from the right before reading a large number aloud, and watch the unit in the chart’s heading, ${ja('（万人）')} or ${ja('（億円）')}, which multiplies every number below it.</p>`,
    cam: { target: [ST.num, 0.6, 0.4], az: 0, el: 40, dist: 26 }, lit: 'breaks', look: {}, scene: 'num',
    fig: "123,456,789 = 1億2345万6789",
  },
  {
    kicker: '4.4 · words in context', title: "Một chữ kanji bạn biết, trong một từ bạn chưa biết", sub: "nghĩa từ các thành phần của từ ghép",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. In Japanese the best cue is often inside the word.</p>
      <p>Most technical words are compounds of two kanji, and each kanji keeps its meaning. Know ${ja(rb(M.DEN.k, M.DEN.read))} (${M.DEN.en}), and a whole family of words opens. The figure lights them one at a time:</p>
      <table class="data">${M.COMPOUNDS.map(c => row([ja(rb(c.w, c.read)), `電 + ${ja(c.part)} (${c.pen})`, c.en])).join('')}</table>
      <p>The meaning of a compound is a guess you check against the sentence. ${ja('電池')} is “electricity pond”: a store of electricity, a battery. In ${ja('スマホの電池がなくなった')}, a phone’s battery running out is the only reading that fits.</p>
      <p>The exam asks exactly this. The CED’s sample set ends: ‘In paragraph 3, what does the kanji 寮 mean?’ (dormitory). Use the kanji’s parts, the kana around it and the sentence’s situation; you rarely need the dictionary meaning.</p>`,
    cam: { target: [ST.kanji, 0.6, 0.6], az: 0, el: 56, dist: 22 }, lit: 'den', look: {}, scene: 'kanji',
    fig: "Một chữ kanji, bốn từ",
  },
  {
    kicker: '4.5 · connecting sources', title: "Âm thanh và biểu đồ", sub: "một khảo sát về thời gian dùng điện thoại, và một bản tin về nó",
    body: `
      <p class="lede">Connect information within or across sources. In an Audio and Chart set the last questions ask what the two sources say together.</p>
      <p>The chart, a hypothetical survey of ${M.SURVEY.n.toLocaleString('en-US')} high-school students:</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${say(M.REPORT, "Nghe bản tin", 'report')}
      <p>Connect them. The report’s ${ja('二時間以上')} (two hours or more) is the sum of the last three rows, ${M.OVER2}%: ${ja('七割を超える')}, over seven in ten. Its ${ja('五人に一人近く')} (close to one in five) is the red bar, ${M.SURVEY.rows[M.CHART_KEY][2]}%. What only the audio gives: the expert’s worry about sleep, and the student who studies on her phone but puts it outside her room at eleven.</p>
      <p>Words for ranges: ${ja('未満')} (under, not including), ${ja('以上')} (or more), ${ja('以下')} (or less), ${ja('〜を対象にした')} (aimed at, taken among).</p>`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Cột mà bản tin nói đến",
  },
  {
    kicker: '4.6 · instructional guidance', title: "Làm theo chỉ dẫn", sub: "một máy bán vé, từng bước một",
    body: `
      <p class="lede">Hướng dẫn (Instructional Guidance) trong phần nghe đưa ra các bước theo thứ tự; câu hỏi hỏi một bước, thứ tự, hoặc một điều kiện.</p>
      <p>Hướng dẫn ở ga về cách nạp tiền vào thẻ IC đi tàu (viết cho Atlas):</p>
      ${say(M.GUIDE, "Nghe hướng dẫn", 'announcement')}
      <table class="data">${M.STEPS.map((s, i) => row([`${i + 1}`, ja(s.ja), s.en])).join('')}</table>
      <p>Những từ sắp xếp các bước là những từ cần lắng nghe: ${ja('まず')} (trước hết), ${ja('次に')} (tiếp theo), ${ja('それから')} (sau đó), ${ja('最後に')} (cuối cùng). Dạng đề nghị ${ja('〜てください')} đánh dấu từng việc cần làm, và ${ja('〜ないでください')} đánh dấu điều duy nhất không được làm (${ja('忘れないでください')}, đừng quên thẻ).</p>
      <p>Một thông tin thêm ở cuối là câu hỏi được ưa chuộng: ${ja('一万円札も使えます')}, tờ mười nghìn yên cũng được nhận. ${ja('も')} (cũng) là từ mang thông tin đó.</p>`,
    cam: { target: [ST.steps, 1, 0], az: -10, el: 40, dist: 22 }, lit: 'guide', look: {}, scene: 'steps',
    fig: "Năm bước theo thứ tự",
  },
  {
    kicker: '4.7 · the potential form', title: "Nó cho phép bạn làm gì", sub: "có thể: 〜える, 〜られる, できる",
    body: `
      <p class="lede">Công nghệ được mô tả bằng điều nó làm cho có thể, và tiếng Nhật có một dạng động từ cho điều đó: thể khả năng.</p>
      <table class="data"><tr><th>nhóm</th><th>cách biến đổi</th></tr>${Object.entries(M.GROUP).map(([k, v]) => row([k === 'irr' ? 'irregular' : `${k}-verbs`, ja(v)])).join('')}</table>
      <p>Bảng biến từng động từ (xanh) thành thể khả năng (đỏ), từng động từ một:</p>
      <table class="data">${M.POT.map(p => row([ja(p.v), ja(p.p), p.en])).join('')}</table>
      <ul>
        <li>Điều bạn có thể làm thường đi với ${ja('が')}: ${ja('このアプリで日本語の新聞が読めます')}. Với ứng dụng này bạn có thể đọc báo tiếng Nhật.</li>
        <li>Thể khả năng tự nó là một động từ ru: ${ja('読めない')} (không đọc được), ${ja('読めました')} (đã đọc được).</li>
        <li>Trong lời nói, ${ja('見られる')} thường được rút gọn thành ${ja('見れる')}; hãy viết dạng đầy đủ trong kỳ thi.</li>
      </ul>`,
    cam: { target: [ST.pot, 0, 0.4], az: 0, el: 56, dist: 26 }, lit: 'board', look: {}, scene: 'pot',
    fig: "Từng động từ và điều nó có thể làm",
  },
  {
    kicker: '4.8 · giving advice', title: "Bạn nên…", sub: "〜たほうがいい và 〜ないほうがいい",
    body: `
      <p class="lede">Use examples to provide advice or information. The everyday pattern for advice is ${ja('ほうがいい')}, “it is the better side.”</p>
      <table class="data">${M.ADVICE.map(a => row([ja(a.words.join('')), a.en, a.form])).join('')}</table>
      <p>In the figure the form before ${ja('ほうがいい')} (blue) lights red. The trap is the tense: advice to do something takes the past ${ja('た')} form, though it is about the future (${ja('寝たほうがいい')}); advice not to takes the plain negative (${ja('見ないほうがいい')}).</p>
      <ul>
        <li>Soften it with ${ja('〜と思います')} or ${ja('〜ですよ')}: ${ja('早く寝たほうがいいと思いますよ')}.</li>
        <li>Give the example the objective asks for: ${ja('たとえば、私は夜十時からスマホを使わないようにしています。')}</li>
        <li>Stronger: ${ja('〜てはいけません')} (must not); suggestion: ${ja('〜たらどうですか')} (why not …?).</li>
      </ul>`,
    cam: { target: [ST.advice, 0.6, 0], az: 0, el: 46, dist: 30 }, lit: 'ad0', look: {}, scene: 'advice',
    fig: "Nên làm, và không nên làm, trước ほうがいい",
  },
  {
    kicker: '4.9 · cohesive devices', title: "Nối các câu", sub: "まず, それに, しかし, だから",
    body: `
      <p class="lede">Use a variety of cohesive devices. The organization rows of every free-response rubric look for them.</p>
      <p>In the figure five sentences of a short talk lie as bars, and a connector (red) drops in front of each of the last four:</p>
      <table class="data">${M.CONNECT.map(c => row([ja(c.c), c.en, c.does])).join('')}</table>
      <p>${ja('まず、スマホは便利です。それに、勉強にも使えます。しかし、使いすぎると、よく眠れません。だから、夜は使わないほうがいいと思います。')}</p>
      <p>Other devices count too: ${ja('たとえば')} (for example), ${ja('一方')} (on the other hand), ${ja('つまり')} (in short), ${ja('その結果')} (as a result), and the conjunctions inside a sentence, ${ja('〜が')} (but), ${ja('〜ので')} (because). The rubric’s top score asks for ‘a variety’: the same ${ja('そして')} five times earns one point, not two.</p>`,
    cam: { target: [ST.connect + 1, 0.6, 0], az: 0, el: 58, dist: 26 }, lit: 'connectors', look: {}, scene: 'connect',
    fig: "Các từ nối giữa các câu",
  },
  {
    kicker: '4.10 · culturally relevant expressions', title: "Từ mượn, kiểu Nhật", sub: "rút gọn, ghép lại và được làm ra ở Nhật",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. In technology most of them are loanwords that Japanese has made its own.</p>
      <p>Long loanwords are clipped, often to four kana: the figure keeps the red pieces and drops the rest. ${M.LOAN.map(l => `${ja(l.parts.join(''))} → ${ja(l.to)} (${l.from})`).join('; ')}.</p>
      <table class="data">${M.MORELOAN.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>Some are made in Japan from English parts and mean nothing in English (${ja('コンセント')}), so say them in Japanese, not as English. In a presentation the natural word is the clipped one: ${ja('パソコン')}, not ${ja('パーソナルコンピューター')}; ${ja('スマホ')} in speech, ${ja('スマートフォン')} in a formal article.</p>`,
    cam: { target: [ST.loan, 0.6, 0], az: 0, el: 46, dist: 26 }, lit: 'l0', look: {}, scene: 'loan',
    fig: "Từ dài, được rút gọn",
  },
  {
    kicker: '4.11 · correspondence', title: "Một email từ bạn bè", sub: "kanji trong ngữ cảnh, trong lối viết thân mật",
    body: `
      <p class="lede">Correspondence on the reading part can be casual, between friends, and a question will ask what a word means in it.</p>
      <p>An email written for Atlas (the people are hypothetical). ${ja(`件名：${M.MAIL.subject}`)}</p>
      ${passage(M.MAIL.lines)}
      <p>Line ${M.MAIL.target + 1} (red): ${ja(M.MAIL.word)} sits after ${ja('競技で')} (in the event) and before an exclamation mark, and the next line says the hard work paid off. So it is a result, and a good one: ${M.MAIL.en} (${ja(rb(M.MAIL.word, M.MAIL.read))}). Line ${M.MAIL.other + 1} (blue): ${ja(M.MAIL.word2)} is where they worked every evening; ${ja('部')} is the club of ${ja('部活')}, ${ja('室')} a room: ${M.MAIL.en2}.</p>
      <p>Notice the register: plain forms and ${ja('よ')}, ${ja('ね')}, ${ja('な')} at the ends of sentences. That is how friends write; a question on tone or relationship can turn on it.</p>`,
    cam: { target: [ST.mail, 2.4, 0], az: -6, el: 8, dist: 20 }, lit: 'mail', look: {}, scene: 'mail',
    fig: "Hai từ, đọc từ ngữ cảnh",
  },
  {
    kicker: '4.12 · the Project Presentation', title: "Bài thuyết trình dự án", sub: "ba yếu tố, và quan điểm bên dưới chúng",
    body: `
      <p class="lede">Vào ngày thi, bạn trình bày dự án của khóa học mà bạn đã nghiên cứu: ${M.PRES.prep} phút chuẩn bị với Personalized Project Reference của bạn, rồi ${M.PRES.talk} phút ghi âm. Nó chiếm ${M.PRES.weight}% bài thi (${M.PRES.points} điểm).</p>
      <p>CED yêu cầu bạn giải thích ‘ít nhất ba yếu tố với chi tiết liên quan’ và cho thấy ‘mối quan hệ giữa các quan điểm văn hóa và các sản phẩm/thực hành văn hóa’. Một cấu trúc làm được cả hai, trượt ra từng phần trong hình:</p>
      <table class="data">${M.PRES.parts.map(p => row([ja(p.ja), p.en])).join('')}</table>
      <p>Trích dẫn nguồn khi nói: ${ja('〜によると')} (theo …), ${ja('資料1によると、…')}. Dùng ${ja('です・ます')} xuyên suốt; đây là một bài nói trước khán giả. Các hàng của thang chấm, tính bằng điểm:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => row([r, `${n}`])).join('')}</table>`,
    cam: { target: [ST.pres + 0.6, 1, 0], az: -10, el: 40, dist: 24 }, lit: 'parts', look: {}, scene: 'pres',
    fig: "Mở bài, ba yếu tố, kết luận",
  },
  {
    kicker: '4.13 · delivery', title: "Sáu phút", sub: "cách dùng thời gian chuẩn bị và bài nói",
    body: `
      <p class="lede">The task runs on a clock: the figure fills ${M.PRES.prep} minutes of preparation (blue), then ${M.PRES.talk} of talking (red).</p>
      <ul>
        <li><b>Preparing:</b> number your three factors on the reference, with one example and one source for each; write the opening sentence out.</li>
        <li><b>Talking:</b> about a minute for the introduction and the first factor, a minute for the other two, the last half minute for the perspective. Running short costs task-execution points; running out of time costs the conclusion.</li>
        <li><b>Delivery</b>: an even pace and natural intonation. Pausing between parts is fine; filling gaps with ${ja('えーと')} once or twice is natural, every sentence is not.</li>
      </ul>
      <p>Then the Project Q&A follows: four questions, 40 seconds each. Chapter 1 has a practice set.</p>
      ${one('私の発表のテーマは、日本の防災です。三つの点からお話しします。', "Nghe: một phần mở đầu")}`,
    cam: { target: [ST.clock, 0.6, 0.4], az: 0, el: 34, dist: 24 }, lit: 'talk', look: {}, scene: 'clock',
    fig: "Ba phút chuẩn bị, ba phút nói",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Trung bộ Honshu, từ Tokyo đến Osaka: hành lang mà Tokaido Shinkansen phục vụ.", facts: () => [['opened', `Ngày 1 tháng 10 năm ${M.OPENED}`]] },
  line: { text: "Tokaido Shinkansen, tuyến đường sắt cao tốc đầu tiên trên thế giới.", facts: s => [['line', `${M.KM} km`], ['drawn', `${Math.round(100 * M.mapU(M.U(s, 'map')).grow)}%`]] },
  stations: { text: "Bốn trong số các ga của nó.", facts: () => M.STATIONS.map(s => [s.name, s.ja]) },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.ja}).`, facts: () => [['here', p.eg]] }])),
  ...Object.fromEntries(M.COUNTERS.map((c, i) => [`c${i}`, { text: `${c.c} (${c.read}): ${c.for}.`, facts: s => { const n = M.countU(M.U(s, 'count')).n; return [['counted', n ? c.reads[n - 1] : "chưa có"]]; } }])),
  number: { text: "123,456,789, nhóm theo bốn từ bên phải như người Nhật đọc.", facts: () => [["Tiếng Nhật", M.jaNum(123456789)]] },
  breaks: { text: "万 (mười nghìn) và 億 (một trăm triệu): các điểm ngắt mỗi bốn chữ số.", facts: () => [['10,000', '一万'], ['100,000,000', '一億']] },
  den: { text: `${M.DEN.k} (${M.DEN.read}): ${M.DEN.en}. Nó giữ nghĩa đó trong mọi từ mà nó mở đầu.`, facts: () => [['words', M.COMPOUNDS.map(c => c.w).join(' · ')]] },
  ...Object.fromEntries(M.COMPOUNDS.map((c, i) => [`k${i}`, { text: `${c.w} (${c.read}): ${c.en}.`, facts: () => [['parts', `電 + ${c.part} (${c.pen})`]] }])),
  chart: { text: `Một khảo sát ${M.SURVEY.n.toLocaleString('en-US')} học sinh (giả định): thời gian dùng điện thoại thông minh mỗi ngày.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "Hàng mà bản tin nhấn mạnh: gần một học sinh trên năm dùng điện thoại bốn giờ một ngày trở lên.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`], ["2 giờ trở lên", `${M.OVER2}%`]] },
  radio: { text: "Nguồn âm thanh: một phóng viên và một học sinh, viết riêng cho Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  guide: { text: "Nạp tiền vào thẻ IC đi tàu: năm bước, theo thứ tự.", facts: s => { const k = M.stepsU(M.U(s, 'steps')).findIndex(v => v > 0.5); return [['step', k < 0 ? "giữa các bước" : `${k + 1}: ${M.STEPS[k].en}`]]; } },
  board: { text: "Thể khả năng: động từ u đổi u thành e và thêm る; động từ ru thêm られる; する và 来る là bất quy tắc.", facts: s => { const v = M.POT[M.turn(s, 'pot', M.POT.length).k]; return [[v.v, v.p]]; } },
  ...Object.fromEntries(M.ADVICE.map((a, i) => [`ad${i}`, { text: `${a.words.join('')}: ${a.en}`, facts: () => [['form', a.form]] }])),
  sentences: { text: "Một bài nói ngắn năm câu, vẽ thành các thanh theo độ dài.", facts: () => [['sentences', `${M.SENTS.length}`]] },
  connectors: { text: "Các từ nối ghép các câu: mỗi từ cho biết câu sau liên hệ với câu trước ra sao.", facts: () => M.CONNECT.map(c => [c.c, c.en]) },
  ...Object.fromEntries(M.LOAN.map((l, i) => [`l${i}`, { text: `${l.to}, rút gọn từ ${l.parts.join('')} (${l.from}).`, facts: () => [['kept', l.keep.map(k => l.parts[k]).join(' + ')]] }])),
  mail: { text: "Một email giữa bạn bè, viết cho Atlas: các dạng thường thân mật.", facts: () => [[M.MAIL.word, M.MAIL.en], [M.MAIL.word2, M.MAIL.en2]] },
  parts: { text: "Bài thuyết trình gồm năm phần: mở bài, ba yếu tố, một kết luận nêu tên quan điểm.", facts: s => { const k = M.presU(M.U(s, 'pres')).findIndex(v => v > 0.5); return [['part', k < 0 ? '—' : M.PRES.parts[k].ja]]; } },
  clock: { text: "Sáu phút của bài làm.", facts: s => [['minute', M.clockU(M.U(s, 'clock')).toFixed(1)]] },
  prep: { text: "Chuẩn bị: ba phút, với Personalized Project Reference của bạn.", facts: () => [['minutes', `${M.PRES.prep}`]] },
  talk: { text: "Bài thuyết trình: ba phút, được ghi âm.", facts: () => [['minutes', `${M.PRES.talk}`], ['points', `${M.PRES.points}`]] },
};
