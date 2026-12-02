// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the article, the conversation, the audio scripts) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced
// through listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Nghe") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const kr = w => M.READ[w] ? rb(w, M.READ[w]) : w;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Bối cảnh toàn cầu", sub: "thế giới tự nhiên, lịch sử, và cách các cộng đồng gặp nhau",
    body: `
      <p class="lede">Unit 6 asks how global phenomena reach families and communities, what individuals can do about them, and how complex issues can be addressed.</p>
      <p>The figure pins Japan’s natural World Heritage sites in the order UNESCO inscribed them, from the far north to the subtropical south:</p>
      <table class="data">${M.SITES.map(s => row([`${s.year}`, ja(rb(s.ja, s.read)), s.name, s.what])).join('')}</table>
      <p>Unit 6 is the course’s last unit and draws on every interpretive objective, from details to inference; for speaking and writing it adds citing sources and the three cultural objectives: describing, comparing and reflecting on significance. Its contexts: global communication, the natural world, history, policy and planning, and transportation.</p>
      <p>Its free-response tasks are the Project Presentation and the Project Q&A, where a cultural comparison is part of the score.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 66, dist: 90 }, lit: 's2', look: {}, scene: 'map',
    fig: "Di sản thiên nhiên thế giới ở Nhật Bản",
  },
  {
    kicker: '6.1 · cultural products, practices, perspectives', title: "もったいない", sub: "nỗi tiếc vì lãng phí, và điều nó khiến người ta làm",
    body: `
      <p class="lede">Các vấn đề toàn cầu đến với một cộng đồng qua chính các giá trị của nó. Câu chuyện về lãng phí ở Nhật xoay quanh một từ.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p><b>Sản phẩm</b> (xanh lam) là ${ja(rb('風呂敷', 'ふろしき'))}: một tấm vải vuông gói một món quà, một hộp cơm hay hai chai, và được gấp lại để dùng tiếp. <b>Thực hành</b> là gói và mang bằng vải, cùng những “họ hàng” hiện đại của nó: tự mang túi, mang chai nước. Bên dưới cả hai (đỏ) là <b>quan điểm</b> được gọi tên bằng ${ja('もったいない')}: thật đáng tiếc khi lãng phí thứ vẫn còn dùng được.</p>
      <p>Trong một bài thuyết trình, từ này đáng được giải thích, không chỉ gọi tên: ${ja('「もったいない」という言葉には、物を大切にする気持ちが表れています。')} (Từ này cho thấy cảm giác đối xử với đồ vật một cách trân trọng.) Câu đó nối thực hành với quan điểm, đó là điều hàng hiểu biết văn hóa chấm điểm.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Dùng lại đứng trên もったいない",
  },
  {
    kicker: '6.2 · audio and chart', title: "Âm thanh và biểu đồ", sub: "người ta làm gì cho môi trường",
    body: `
      <p class="lede">Identify data points, patterns and trends, and connect them with what the audio adds.</p>
      <p>The chart, a hypothetical survey of ${M.SURVEY.n.toLocaleString('en-US')} adults (more than one answer allowed, so the bars add to more than 100%):</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${say(M.REPORT, "Nghe bản tin", 'report')}
      <p>The report turns the bars into words: ${M.SURVEY.rows[0][2]}% is ${ja('八割を超えました')} (over eight in ten), ${M.SURVEY.rows[1][2]}% is ${ja('約八割')}, and ${M.SURVEY.rows[4][2]}% is ${ja('四人に一人ほど')} (about one in four). It also gives the cause the chart can’t: the bag row (red) grew after plastic shopping bags began to cost money in ${M.BAG}, a national policy since July 1 of that year.</p>
      <p>A trend question asks what changed and why: ${ja('〜てから、大きく増えました')} (has risen sharply since …).</p>`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Cột mà bản tin giải thích",
  },
  {
    kicker: '6.3 · point of view', title: "Một cuộc hội thoại", sub: "hai người bạn, hai quan điểm",
    body: `
      <p class="lede">Determine point of view, perspective, tone or attitude. A Conversation set asks what each speaker thinks and how they feel.</p>
      <p>Two high-school friends, written for Atlas. Ken’s lines are red in the figure, Mai’s blue:</p>
      ${say(M.TALK.map(t => [t.who ? 'B' : 'A', t.ja]), "Nghe cuộc hội thoại")}
      ${passage(M.TALK.map(t => `${M.SPEAKERS[t.who].ja}：${t.ja}`))}
      <ul>${M.SPEAKERS.map(s => `<li><b>${s.en}</b>: ${s.view}.</li>`).join('')}</ul>
      <p>Attitude lives in small words: ${ja('えっ、本当？')} is surprise; ${ja('ちょっと心配だな')}, gentle worry (${ja('ちょっと')} softens it); ${ja('確かに')} (that’s true) concedes a point before ${ja('でも')} turns back to his own view. The plain forms and ${ja('〜んだ')}, ${ja('〜よ')}, ${ja('〜な')} tell you they are friends.</p>`,
    cam: { target: [ST.talk, 1, -1], az: 0, el: 52, dist: 24 }, lit: 'lines', look: {}, scene: 'talk',
    fig: "Hai quan điểm, từng dòng một",
  },
  {
    kicker: '6.4 · organizing structures', title: "Một bài báo được xây dựng thế nào", sub: "vấn đề, nguyên nhân, các nỗ lực, quan điểm của người viết",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Most articles on global issues follow one shape.</p>
      <p>An article written for Atlas. ${ja(M.ARTICLE.title)}</p>
      ${passage(M.ARTICLE.lines)}
      <table class="data">${M.ARTICLE.parts.map(p => row([p.name, (p.lines.length > 1 ? `sentences ${p.lines.map(l => l + 1).join(', ')}` : `sentence ${p.lines[0] + 1}`)])).join('')}</table>
      <p>The figure lights the parts in order. The signals are worth knowing: ${ja('〜と言われている')} (it is said that) reports a cause from others; ${ja('しかし')} turns from what has been done to what the writer thinks; ${ja('〜だろう')} (probably) marks the writer’s own judgment.</p>
      <p>The question that follows is often ‘How is the article organized?’ or ‘What is the purpose of the last sentence?’ Here: it presents a problem, explains its cause, describes efforts, then argues they are not enough without individual action.</p>`,
    cam: { target: [ST.article, 2.6, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'article',
    fig: "Các phần của bài báo, theo thứ tự",
  },
  {
    kicker: '6.5 · citing sources', title: "Theo…", sub: "〜によると、〜そうです",
    body: `
      <p class="lede">Reference and cite sources appropriately. In Japanese one pattern does it, and it frames the whole sentence.</p>
      <p>Put the source first with ${ja('によると')} (according to) and end the claim with ${ja('そうです')} (I hear, it is reported), after the plain form. In the figure the source (blue) and the claim change; the frame (red) stays:</p>
      <table class="data">${M.CITE.map(c => row([ja(`${c.src}によると、${c.claim.join('')}そうです。`), `Theo ${c.en}, ${c.cen}.`])).join('')}</table>
      <ul>
        <li>This ${ja('そうです')} (hearsay) follows the plain form: ${ja('降るそうです')}. Don’t confuse it with ${ja('降りそうです')} (it looks like rain), which follows the stem.</li>
        <li>For a source you are presenting from: ${ja('資料2によると')}, ${ja('この調査では')}, ${ja('〜の記事に書いてあったように')}.</li>
      </ul>
      <p>On the Project Presentation, citing your sources is part of task execution; the CED’s project asks you to draw on the source packet. One ${ja('によると')} per factor is a good habit.</p>`,
    cam: { target: [ST.cite, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'cite', look: {}, scene: 'cite',
    fig: "Một nguồn, một luận điểm, một khung",
  },
  {
    kicker: '6.6 · register', title: "Ba khoảng cách", sub: "thường, lịch sự, kính ngữ",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. In Japanese the register is in the verb.</p>
      <p>The figure asks one question (“Are you going?”) at three distances; the gap between the two people (red) is the register:</p>
      <table class="data">${M.LEVELS.map(l => row([l.name, ja(l.ja), l.to])).join('')}</table>
      <p>${ja('です・ます')} is the safe default for the exam: the Project Presentation, the Project Q&A and a reply to a teacher or a stranger all take it. Plain forms are for friends and family (and for writing in an article’s neutral style). Keigo appears when you speak to or about someone you must show respect to: a host family’s guest, a customer, an interviewer.</p>
      <p>The rubric’s language-control row on the Email Response names register outright: a reply that shifts between plain and polite loses a point there.</p>`,
    cam: { target: [ST.reg, 1.4, 0], az: 0, el: 22, dist: 32 }, lit: 'register', look: {}, scene: 'reg',
    fig: "Cùng một câu hỏi ở ba khoảng cách",
  },
  {
    kicker: '6.7 · honorific and humble verbs', title: "Sonkeigo và kenjōgo", sub: "các động từ đặc biệt cho họ, và cho bạn",
    body: `
      <p class="lede">Keigo có hai nửa. ${ja(rb('尊敬語', 'そんけいご'))} (tôn kính) dành cho hành động của người bạn kính trọng; ${ja(rb('謙譲語', 'けんじょうご'))} (khiêm nhường) dành cho hành động của chính bạn hướng về họ.</p>
      <table class="data"><tr><th></th><th>thường</th><th>tôn kính</th><th>khiêm nhường</th></tr>${M.KEIGO.map(k => row([k.en, ja(k.v), ja(kr(k.son)), ja(kr(k.ken))])).join('')}</table>
      <p>Bảng làm sáng từng động từ một, dạng tôn kính màu đỏ và dạng khiêm nhường màu xanh lam. Hầu hết động từ không có dạng đặc biệt theo hai mẫu: tôn kính ${ja('お＋stem＋になる')} (${ja('お待ちになる')}, chờ), khiêm nhường ${ja('お＋stem＋する')} (${ja('お持ちする')}, tôi sẽ mang giúp bạn).</p>
      <ul>
        <li>${ja('先生は何を召し上がりますか。')} Thưa thầy, thầy dùng gì ạ? (hành động của họ: tôn kính)</li>
        <li>${ja('私はコーヒーをいただきます。')} Tôi xin dùng cà phê. (hành động của tôi: khiêm nhường)</li>
      </ul>
      <p>Bài thi sẽ không yêu cầu bạn tạo ra nhiều keigo, nhưng việc đọc nó thì được kiểm tra: thông báo, thư từ các tổ chức và văn bản quảng bá dùng nó, và ${ja('いらっしゃる')} hay ${ja('申す')} có thể che giấu một động từ quen thuộc.</p>`,
    cam: { target: [ST.keigo, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'keigo', look: {}, scene: 'keigo',
    fig: "Sáu động từ, ba cách",
  },
  {
    kicker: '6.8 · raising and lowering', title: "Lên và xuống", sub: "hành động của ai?",
    body: `
      <p class="lede">Việc chọn giữa tôn kính và khiêm nhường phụ thuộc vào một câu hỏi: hành động đó của ai?</p>
      <p>Trong hình, bệ của thầy cô nâng lên cho một câu tôn kính, rồi bệ của bạn hạ xuống cho một câu khiêm nhường. Dù theo cách nào khoảng cách giữa hai người cũng tăng, và khoảng cách đó chính là sự kính trọng:</p>
      <table class="data">${M.UPDOWN.map(u => row([ja(u.ja), u.en, u.form])).join('')}</table>
      <ul>
        <li>Không bao giờ dùng động từ tôn kính cho chính mình: ${ja('私がいらっしゃいます')} là một lỗi kinh điển.</li>
        <li>Gia đình bạn cũng được tính là “bạn” khi nói với người ngoài (ranh giới uchi/soto của Chương 1): ${ja('父が申しておりました')}, cha tôi đã nói vậy.</li>
        <li>Trong một email công việc hay thông báo của cửa hàng, dạng khiêm nhường có ở khắp nơi: ${ja('お待ちしております')} (chúng tôi mong được đón tiếp quý khách), ${ja('ご案内いたします')} (chúng tôi sẽ hướng dẫn quý khách).</li>
      </ul>`,
    cam: { target: [ST.updown, 1.6, 0], az: 0, el: 16, dist: 18 }, lit: 'updown', look: {}, scene: 'updown',
    fig: "Nâng người kia lên, hoặc hạ mình xuống",
  },
  {
    kicker: '6.9 · comparison', title: "So sánh", sub: "より, のほうが, 一番",
    body: `
      <p class="lede">So sánh mang phần lớn các cuộc thảo luận về văn hóa và toàn cầu: cái nào lớn hơn, cũ hơn, tốt hơn, phổ biến hơn.</p>
      <p>Hình nâng ba ngọn núi cao nhất Nhật Bản theo tỷ lệ:</p>
      <table class="data">${M.PEAKS.map(p => row([ja(rb(p.ja, p.read)), p.en, `${p.m.toLocaleString('en-US')} m`])).join('')}</table>
      <ul>
        <li>Hai vật: ${ja('富士山は北岳より高いです。')} Núi Phú Sĩ cao hơn Kitadake. (${ja('より')} = hơn, đứng sau vật được so sánh.)</li>
        <li>Hỏi: ${ja('北岳と奥穂高岳と、どちらのほうが高いですか。')} — ${ja('北岳のほうが、少し高いです。')} (hơn ${M.PEAKS[1].m - M.PEAKS[2].m} m)</li>
        <li>Ba vật trở lên: ${ja('日本の山の中で、富士山が一番高いです。')} Trong các ngọn núi của Nhật Bản, Phú Sĩ cao nhất (đỏ).</li>
        <li>Bằng nhau: ${ja('〜と同じぐらい')} (khoảng bằng …); không bằng: ${ja('〜ほど…ない')} (${ja('奥穂高岳は富士山ほど高くない')}).</li>
      </ul>
      <p>Đây là công cụ của một sự so sánh văn hóa (trang sau) và của câu hỏi so sánh trong phần Hỏi đáp.</p>`,
    cam: { target: [ST.compare, 2.8, 0], az: -8, el: 16, dist: 34 }, lit: 'peaks', look: {}, scene: 'compare',
    fig: "Cao hơn, và cao nhất",
  },
  {
    kicker: '6.10 · cultural comparison', title: "So sánh các cộng đồng", sub: "trường học ở Nhật và ở Mỹ",
    body: `
      <p class="lede">Compare cultural products, practices and perspectives among distinct communities. The figure ties four points of school life across two columns.</p>
      <table class="data"><tr><th></th><th>Japan</th><th>US</th></tr>${M.COMPARE.map(c => row([c.topic, ja(c.jp), c.us])).join('')}</table>
      <p>A good comparison does three things: names the point, says how it is similar or different, and explains why. ${ja('日本の学校では、生徒が自分で教室を掃除します。アメリカでは、たいてい学校の職員が掃除します。日本では、自分たちが使う場所は自分たちできれいにするという考え方があるからだと思います。')}</p>
      <p>The words that build it: ${ja('〜では')} (in …), ${ja('一方')} (on the other hand), ${ja('〜と違って')} (unlike …), ${ja('〜と同じように')} (like …), ${ja('どちらも')} (both). A similarity counts as much as a difference: ${ja('どちらの国でも、放課後の部活動が人気です')}.</p>`,
    cam: { target: [ST.columns, 2, 0], az: 0, el: 22, dist: 40 }, lit: 'compare', look: {}, scene: 'columns',
    fig: "Hai ngôi trường, nối từng điểm một",
  },
  {
    kicker: '6.11 · organizing an opinion', title: "Một ý kiến có hình dạng", sub: "quan điểm, lý do, ví dụ, kết luận",
    body: `
      <p class="lede">Apply an appropriate organizational structure. For an opinion, four parts in a fixed order do the job in speech and in writing.</p>
      <table class="data">${M.OPINION.map(o => row([ja(o.key), ja(o.ja), o.en])).join('')}</table>
      <p>The figure slides out each part in turn. ${ja('〜と思います')} states the position politely; ${ja('なぜなら〜からです')} gives the reason (or a simple ${ja('〜ので')}); ${ja('たとえば')} brings the example the rubrics ask for; ${ja('だから')} or ${ja('このように')} closes.</p>
      ${one(M.OPINION.map(o => o.ja).join(''), "Nghe: cả ý kiến")}
      <p>On the Project Q&A, 40 seconds holds exactly this: one sentence each, and you have answered fully.</p>`,
    cam: { target: [ST.opinion, 1, 0], az: -10, el: 40, dist: 22 }, lit: 'opinion', look: {}, scene: 'opinion',
    fig: "Bốn phần, theo thứ tự",
  },
  {
    kicker: '6.12 · reflecting on significance', title: "Điều đó có nghĩa là gì", sub: "bốn khoảnh khắc của Nhật Bản và thế giới",
    body: `
      <p class="lede">Reflect on the significance of cultural products, practices and perspectives. Not what happened, but what it meant to the people it happened to.</p>
      <table class="data">${M.EVENTS.map(e => row([`${e.year}`, ja(rb(e.ja, e.read)), e.en])).join('')}</table>
      <p>The figure raises the dates on a strip. A reflection takes one and says why it mattered: ${ja('一九六四年の東京オリンピックは、戦争の後の日本が世界に戻ったことを示す大会だったと言われています。新幹線もこの年に開業しました。')} (The 1964 Tokyo Olympics are said to have shown Japan’s return to the world after the war; the Shinkansen opened the same year.)</p>
      <p>Reflection language: ${ja('〜にとって大切な意味があった')} (had important meaning for …), ${ja('〜をきっかけに')} (with … as the turning point), ${ja('今でも〜')} (even now …). Hedge a judgment that isn’t yours: ${ja('〜と言われています')}.</p>`,
    cam: { target: [ST.history, 1.4, 0], az: 0, el: 28, dist: 40 }, lit: 'e2', look: {}, scene: 'history',
    fig: "Bốn mốc thời gian, và ý nghĩa của chúng",
  },
  {
    kicker: '6.13 · the Project Q&A', title: "Câu hỏi so sánh", sub: "bốn câu hỏi, một trong số đó là so sánh",
    body: `
      <p class="lede">Trong phần Hỏi đáp dự án, hàng hiểu biết văn hóa yêu cầu ‘một sự so sánh văn hóa hoặc một suy ngẫm về mối quan hệ giữa các quan điểm văn hóa và các sản phẩm/thực hành văn hóa trong ít nhất một câu trả lời’. Hãy lên kế hoạch cho nó.</p>
      <p>Một bộ luyện tập về một bài thuyết trình về môi trường, mỗi câu hỏi nghe ${M.QA.plays} lần với ${M.QA.seconds} giây để trả lời (${M.QA.weight}% bài thi, ${M.QA.points} điểm):</p>
      ${say(M.QA.intro, "Nghe: phần giới thiệu", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Câu hỏi ${i + 1}`, kind: 'prompt', plays: M.QA.plays })} <i>${M.QA.en[i]}</i></li>`).join('')}</ol>
      <p>Câu hỏi 3 yêu cầu so sánh thẳng thắn; câu hỏi 4 mời một sự suy ngẫm. Một sự so sánh 40 giây: ${ja('私の町でもごみを分別しますが、日本ほど細かくありません。日本では「もったいない」という考え方があるので、リサイクルを大切にしていると思います。')}</p>
      <ul>
        <li>Gọi tên cả hai cộng đồng, nêu một điểm giống hoặc khác, và giải thích nó bằng một quan điểm.</li>
        <li>Giữ ${ja('です・ます')}; người đối thoại dùng nó.</li>
        <li>Nếu bạn lạc mạch, hãy bắt đầu lại với cấu trúc: ${ja('私の意見は〜です。なぜなら〜')}.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Các câu hỏi vượt qua khoảng cách",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Nhật Bản, từ Shiretoko ở phía bắc đến Iriomote ở phía nam.", facts: () => [["các di sản thiên nhiên thế giới", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map((s, i) => [`s${i}`, { text: `${s.name} (${s.ja}): ${s.what}.`, facts: () => [['inscribed', `${s.year}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.ja}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `Một cuộc khảo sát ${M.SURVEY.n.toLocaleString('en-US')} người lớn (giả định): họ làm gì cho môi trường. Được chọn nhiều hơn một đáp án.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: `Hàng mà bản tin giải thích: túi tự mang, tăng kể từ khi túi mua sắm bị tính phí vào năm ${M.BAG}.`, facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "Nguồn âm thanh: một phóng viên và một người mua sắm, viết cho Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  pair: { text: "Ken và Mai, hai người bạn: ở gần nhau, nên nói thân mật.", facts: () => M.SPEAKERS.map(s => [s.en, s.view]) },
  lines: { text: "Cuộc trò chuyện, từng dòng một: lời của Ken màu đỏ, của Mai màu xanh lam.", facts: s => { const k = M.turn(s, 'talk', M.TALK.length).k; return [[`line ${k + 1}`, M.TALK[k].ja]]; } },
  article: { text: "Một bài báo viết cho Atlas: một vấn đề, nguyên nhân của nó, các nỗ lực cho đến nay, và quan điểm của người viết.", facts: s => { const u = M.articleU(M.U(s, 'article')); return [['lit', M.ARTICLE.parts.filter((_, i) => u[i] > 0.5).map(p => p.name).join(', ') || "chưa có gì"]]; } },
  cite: { text: "Trích dẫn: nguồn với によると, luận điểm ở dạng thường, rồi そうです.", facts: s => { const c = M.CITE[M.citeU(M.U(s, 'cite')).k]; return [['source', c.src], ['claim', c.claim.join('')]]; } },
  register: { text: "Cấp độ ngôn ngữ như khoảng cách: càng xa nhau, động từ càng trang trọng.", facts: s => { const l = M.LEVELS[M.regU(M.U(s, 'reg')).k]; return [[l.name, l.ja], ['to', l.to]]; } },
  keigo: { text: "Động từ tôn kính nâng hành động của người kia lên; động từ khiêm nhường hạ hành động của chính bạn xuống.", facts: s => { const k = M.KEIGO[M.turn(s, 'keigo', M.KEIGO.length).k]; return [[k.v, `${k.son} · ${k.ken}`]]; } },
  updown: { text: "Hành động của ai? Của họ: tôn kính, nâng họ lên. Của bạn: khiêm nhường, hạ bạn xuống.", facts: s => { const d = M.UPDOWN[M.updownU(M.U(s, 'updown')).k]; return [['now', d.form]]; } },
  peaks: { text: "Ba ngọn núi cao nhất Nhật Bản, vẽ theo tỷ lệ.", facts: () => M.PEAKS.map(p => [p.en, `${p.m.toLocaleString('en-US')} m`]) },
  compare: { text: "Trường học ở Nhật (trái) và Mỹ (phải), nối từng điểm một.", facts: () => M.COMPARE.map(c => [c.topic, c.same ? 'similar' : 'different']) },
  opinion: { text: "Một ý kiến gồm bốn phần: quan điểm, lý do, ví dụ, kết luận.", facts: s => { const o = M.OPINION[M.opinionU(M.U(s, 'opinion')).k]; return [[o.key, o.en]]; } },
  years: { text: "Nhật Bản và thế giới, từ 1840 đến 2030.", facts: () => M.EVENTS.map(e => [`${e.year}`, e.ja]) },
  ...Object.fromEntries(M.EVENTS.map((e, i) => [`e${i}`, { text: `${e.year}: ${e.en}.`, facts: () => [["bằng tiếng Nhật", e.ja]] }])),
  people: { text: "Người đối thoại (ghi âm) và bạn. Mỗi câu hỏi được nghe hai lần; bạn trả lời trong 40 giây.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Bốn câu hỏi, không bao giờ biết trước. Câu hỏi 3 yêu cầu một sự so sánh.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.en[k]]]; } },
};
