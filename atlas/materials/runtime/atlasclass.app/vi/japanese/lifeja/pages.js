// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the article, the ad, the emails, the audio scripts) is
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

export const PAGES = [
  {
    kicker: "Chương 5", title: "Cuộc sống đương đại", sub: "trường học, công việc, ẩm thực, giải trí, du lịch",
    body: `
      <p class="lede">Unit 5 asks how traditions shape contemporary life, and what shapes a person’s choices: school, work, food, health, media, sports, travel.</p>
      <p>The figure runs one weekday of a Japanese high-school student (a hypothetical but common pattern): ${M.BLOCKS.map(b => `${ja(rb(b.ja, b.read))} (${b.en}) ${M.hm(b.t0)}–${M.hm(b.t1)}`).join(', ')}. Club activities (${ja('部活')}, red) are where many students spend their afternoons, often six days a week.</p>
      <p>Unit 5’s interpretive objectives are the hardest in the course: synthesize meaning to draw logical conclusions, and infer implied meaning through context. Its task types: Audio Report, Conversation, Article, Article and Chart, Promotional Material. Its written tasks are the two on the exam’s writing part: the <b>Story Narration</b> and the <b>Email Response</b>. And it asks for all three cultural objectives, describing, comparing and reflecting.</p>`,
    cam: { target: [ST.day + 1, 0.6, 0], az: -48, el: 28, dist: 30 }, lit: 'b1', look: {}, scene: 'day',
    fig: "Một ngày trong tuần",
  },
  {
    kicker: '5.1 · cultural products, practices, perspectives', title: "Bữa trưa ở trường", sub: "học sinh phục vụ bữa ăn, rồi dọn dẹp",
    body: `
      <p class="lede">At most Japanese elementary and junior-high schools, lunch is part of the school day, and students run it.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The <b>product</b> (blue) is the tray: ${ja(rb('給食', 'きゅうしょく'))}, one menu for everyone, eaten in the classroom with the teacher. The <b>practice</b>: students on ${ja(rb('給食当番', 'きゅうしょくとうばん'))}, in white coats and caps, serve their classmates; everyone says ${ja('いただきます')} together; afterwards the class cleans its own room (${ja(rb('掃除', 'そうじ'))}).</p>
      <p>The <b>perspective</b> (red): school teaches how to live in a group, taking turns and taking responsibility, as well as subjects. Reflect on the significance of a practice like this: not just that students clean, but what a school that has them clean believes.</p>`,
    cam: { target: [ST.ppp, 1, -0.6], az: -20, el: 32, dist: 32 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Bữa trưa đặt trên một quan điểm",
  },
  {
    kicker: '5.2 · inferring implied meaning', title: "Người nói chắc chắn đến đâu?", sub: "かもしれない, そうだ, でしょう, はずだ",
    body: `
      <p class="lede">Infer implied meaning through context. Japanese speakers rarely state things flatly; the sentence ending tells you how sure they are.</p>
      <table class="data">${M.SURE.map(w => row([ja(w.ja), w.en, ja(w.eg)])).join('')}</table>
      <p>The figure orders them from less sure to more sure (the heights show the order, not a measure). Now a conversation between two club members (written for Atlas):</p>
      ${say(M.CONVO, "Nghe cuộc hội thoại")}
      <p>What can you infer? Yuto has had a cough since yesterday (${ja('ずっとせきが出ていて')}), so he missed practice. His friend thinks he <i>might</i> miss tomorrow’s game (${ja('無理かもしれない')}). He will play anyway, and his reason, ${ja('キャプテンだし、みんなに迷惑をかけたくないから')}, says what he values: not letting the team down. A question asking “What does Yuto’s answer suggest about him?” wants that inference, which no single line states.</p>
      <p>Also listen for the trailing ${ja('…')}: a sentence left unfinished (${ja('熱はないんだけど')}, I don’t have a fever, but…) asks the listener to fill in the rest.</p>`,
    cam: { target: [ST.sure, 1.2, 0], az: 0, el: 22, dist: 24 }, lit: 'sure', look: {}, scene: 'sure',
    fig: "Từ có lẽ đến chắc là",
  },
  {
    kicker: '5.3 · drawing conclusions', title: "Bài báo và biểu đồ", sub: "câu lạc bộ trường, qua con số và lời văn",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. An Article and Chart set asks what follows from the two together.</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${passage(M.ARTICLE)}
      <p>The article puts the chart into words: ${ja('約八割')} (about eight in ten) is the two club rows together, ${M.IN}%; ${ja('半分を超えた')} is sports clubs at ${M.SURVEY.rows[0][2]}%; ${ja('五人に一人ほど')} is the red bar, ${M.SURVEY.rows[M.CHART_KEY][2]}%. Then it adds what the chart can’t: why some students have no club (part-time jobs, cram school) and that more clubs now rest two days a week.</p>
      <p>A conclusion question might ask which statement both sources support (most students belong to a club) or what the article suggests about club life (it is changing to allow more rest). A choice that is true of the chart but contradicted by the article, or the other way round, is the usual trap.</p>`,
    cam: { target: [ST.chart - 3, 1.6, 0], az: -10, el: 18, dist: 30 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Những học sinh không có câu lạc bộ",
  },
  {
    kicker: '5.4 · giving and receiving', title: "Cho, cho tôi, nhận", sub: "あげる, くれる, もらう",
    body: `
      <p class="lede">Tiếng Nhật có ba động từ cho một cuộc trao đổi, và bạn dùng động từ nào tùy vào chiều so với bạn.</p>
      <table class="data">${M.GIVE.map(g => row([ja(g.v), ja(g.s), g.en, g.rule])).join('')}</table>
      <p>Trong hình, cuốn sách đi qua lại giữa tôi (xanh) và một người bạn, còn mũi tên (đỏ) chỉ chiều đi. ${ja('あげる')} hướng ra xa tôi; ${ja('くれる')} hướng về phía tôi; ${ja('もらう')} diễn tả cùng một món quà đi vào nhưng người nhận làm chủ ngữ, còn người cho được đánh dấu bằng ${ja('に')} hoặc ${ja('から')}.</p>
      <ul>
        <li>“Nhóm của tôi” được tính là tôi: ${ja('友だちが妹にケーキをくれました')} (bạn tôi tặng em gái tôi một chiếc bánh).</li>
        <li>Với dạng te, chúng diễn tả ơn huệ: ${ja('母が駅まで送ってくれました')}, mẹ tôi đã tử tế chở tôi ra ga. Đây là cách tiếng Nhật thể hiện lòng biết ơn mà không cần nói cảm ơn, và phần Story Narration đánh giá cao điều này.</li>
      </ul>`,
    cam: { target: [ST.give, 1.4, 0.4], az: 0, el: 26, dist: 22 }, lit: 'dir', look: {}, scene: 'give',
    fig: "Món quà đi theo hướng nào",
  },
  {
    kicker: '5.5 · the te-iru form', title: "Đang diễn ra, hay vẫn đúng", sub: "hai nghĩa của 〜ている",
    body: `
      <p class="lede">Dạng te + ${ja('いる')} có hai nghĩa, và động từ quyết định nghĩa nào.</p>
      <table class="data">${M.TEIRU.map(t => row([ja(t.s), t.en, t.kind])).join('')}</table>
      <p>Trên trục thời gian, đoạn màu đỏ là điều ${ja('〜ている')} mô tả. Với động từ hành động (${ja('見る')}, ${ja('食べる')}, ${ja('勉強する')}), đó là hành động đang diễn ra qua thời điểm hiện tại. Với động từ chỉ sự thay đổi (${ja('結婚する')}, ${ja('住む')}, ${ja('知る')}, ${ja('来る')}), đó là trạng thái mà sự thay đổi để lại: cột màu xanh là khoảnh khắc nó xảy ra, và đoạn màu đỏ chạy từ đó đến hiện tại.</p>
      <ul>
        <li>${ja('東京に住んでいます')}: Tôi sống ở Tokyo (tôi chuyển đến đó và vẫn đang ở).</li>
        <li>${ja('田中さんを知っていますか')}: Bạn có biết Tanaka không? (Không phải ${ja('知りますか')}.)</li>
        <li>Thói quen cũng vậy: ${ja('毎朝ジョギングをしています')}, sáng nào tôi cũng chạy bộ.</li>
      </ul>`,
    cam: { target: [ST.teiru, 0.8, 0.4], az: 0, el: 30, dist: 24 }, lit: 'span', look: {}, scene: 'teiru',
    fig: "Một hành động, và một trạng thái",
  },
  {
    kicker: '5.6 · culturally relevant expressions', title: "Những câu nói trong một ngày", sub: "câu nói cố định và lời đáp của chúng",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Some phrases go with fixed moments of the day, and a student who uses them sounds like someone who has lived there.</p>
      <table class="data"><tr><th>phrase</th><th>when</th><th>the reply</th></tr>${M.PHRASES.map(p => row([ja(p.ja), p.en, p.reply ? ja(p.reply) : '—'])).join('')}</table>
      <p>The figure lights them along a day. None translates well: ${ja('いただきます')} is literally “I humbly receive,” a thanks to everyone (and everything) that made the meal. ${ja('おつかれさまでした')} acknowledges shared effort, said to teammates after practice or colleagues after work.</p>
      <p>In a Story Narration they are the culturally relevant expressions the language-control row looks for: ${ja('「いってきます！」と言って、家を出ました。')}</p>
      ${one('ただいま。今日は部活で疲れたけど、楽しかったよ。', "Nghe: về đến nhà")}`,
    cam: { target: [ST.phrases, 0.8, 0.4], az: 0, el: 32, dist: 26 }, lit: 'phrases', look: {}, scene: 'phrases',
    fig: "Những câu cố định trong một ngày",
  },
  {
    kicker: '5.7 · cultural comparison', title: "So sánh đời sống học đường", sub: "từng hàng một, kèm quan điểm bên dưới",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&A asks for a comparison in at least one answer.</p>
      <table class="data"><tr><th>Japan</th><th></th><th>many US schools</th></tr>${M.COMPARE.map(c => row([ja(c.a), c.ae, c.b])).join('')}</table>
      <p>The figure ties each row across (red to blue). A comparison earns the point when it goes past the list to a reason: ${ja('日本では生徒が掃除をしますが、アメリカでは清掃員がします。日本の学校は、自分たちの場所を自分たちで大切にすることを教えているのだと思います。')}</p>
      <p>Useful frames: ${ja('〜では…が、〜では…')} (in A …, but in B …), ${ja('〜と同じように')} (just as), ${ja('〜と違って')} (unlike), ${ja('一方')} (on the other hand). Avoid judging one side better; the rubric asks for understanding, not a verdict.</p>`,
    cam: { target: [ST.compare, 2.6, 0], az: 0, el: 16, dist: 34 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Nhật Bản và nhiều trường ở Mỹ, từng hàng một",
  },
  {
    kicker: '5.8 · aizuchi', title: "Lắng nghe thành tiếng", sub: "những lời đáp ngắn giữ cho cuộc trò chuyện tiếp diễn",
    body: `
      <p class="lede">Trong tiếng Nhật, người nghe cũng lên tiếng: những lời đáp ngắn gọi là ${ja(rb('相づち', 'あいづち'))} cho thấy bạn đang theo dõi.</p>
      <table class="data">${M.AIZUCHI.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>Hình gửi chúng, từng câu một, từ người nghe trở lại người nói. Im lặng trong cuộc gọi có thể nghe như đường truyền bị đứt; một ${ja('なるほど')} hay ${ja('そうですね')} đặt đúng lúc là phép lịch sự, không phải sự ngắt lời.</p>
      <p>Trong kỳ thi, ${ja('そうですね')} cũng là cách tự nhiên để mở đầu câu trả lời trong lúc bạn suy nghĩ, và nó lấp đầy giây đầu tiên của câu trả lời Project Q&A tốt hơn nhiều so với im lặng hay “ừm”: ${ja('そうですね…。私がこのテーマを選んだのは、…')}</p>`,
    cam: { target: [ST.aizuchi, 1.6, 0], az: -6, el: 20, dist: 22 }, lit: 'aizuchi', look: {}, scene: 'aizuchi',
    fig: "Lời đáp của người nghe",
  },
  {
    kicker: '5.9 · promotional material', title: "Một quảng cáo", sub: "du lịch: nó đem lại gì, và với điều kiện nào",
    body: `
      <p class="lede">Promotional Material on the reading part is an ad, a brochure or a web page; the questions ask what it offers, to whom, and under what conditions.</p>
      <p>An ad for an inn in the mountains (written for Atlas; hypothetical):</p>
      ${passage(M.AD)}
      <p>The price line (red): ${ja('平日のご宿泊は、一泊二食付きで一万二千円')}, weekdays ${M.AD_PRICE.toLocaleString('en-US')} yen a night with two meals. The condition (blue): the free shuttle needs a reservation, ${ja('要予約')}. And the last line rules out pets in the inn’s politest way, ${ja('ご遠慮ください')} (literally “please refrain”).</p>
      <p>Drawing conclusions: the price is for weekdays, so a question about a Saturday stay can’t be answered from the ad; someone with a dog should look elsewhere. Ads reward reading every condition.</p>
      <p>Note the honorific language of service: ${ja('ご覧いただけます')}, ${ja('お客様')}, ${ja('ご宿泊')}. Chapter 6 takes it apart.</p>`,
    cam: { target: [ST.promo, 2.4, 0], az: -6, el: 8, dist: 20 }, lit: 'ad', look: {}, scene: 'promo',
    fig: "Giá và điều kiện",
  },
  {
    kicker: '5.10 · the Story Narration', title: "Kể lại câu chuyện", sub: "bốn bức tranh, một câu chuyện trọn vẹn",
    body: `
      <p class="lede">Bài viết đầu tiên: bốn bức tranh, và một câu chuyện trọn vẹn đi theo chúng. Nó chiếm ${M.WRITE.weight}% bài thi (${M.STORY.points} điểm).</p>
      <p>Đề của CED: ‘Hãy dùng cả bốn bức tranh để kể một câu chuyện trọn vẹn theo đúng thứ tự các bức tranh.’ Một bài mẫu, mỗi bức tranh một câu, mỗi câu mở đầu bằng một từ nối (màu đỏ trong hình):</p>
      <table class="data">${M.STORY.panels.map((p, i) => row([`${i + 1}`, p.en, ja(p.ja)])).join('')}</table>
      <p>Các hàng của thang chấm: ${M.STORY.rows.map(([r, n]) => `${r} (${n})`).join(', ')}. Để đạt mức cao nhất của từng hàng:</p>
      <ul>
        <li><b>Narrative:</b> cả bốn bức tranh, cộng thêm chi tiết và lời thoại mà tranh không cho thấy: ${ja('「あっ、遅刻だ！」')}.</li>
        <li><b>Organization:</b> có mở đầu, thân bài và kết thúc, nối với nhau bằng nhiều phương tiện khác nhau: ${ja('ある朝、それから、すると、ところが、最後に')}.</li>
        <li><b>Language control:</b> dùng thì quá khứ xuyên suốt, với dạng te, ${ja('〜ながら')}, ${ja('〜てしまう')} (tiếc nuối) và ${ja('〜てくれる')} (một ơn huệ).</li>
      </ul>`,
    cam: { target: [ST.story, 0.6, 0.4], az: 0, el: 50, dist: 38 }, lit: 'connectors', look: {}, scene: 'story',
    fig: "Bốn bức tranh, bốn từ nối",
  },
  {
    kicker: '5.11 · the Email Response', title: "Phản hồi email", sub: "hai câu hỏi, hai câu trả lời, đúng mức độ trang trọng",
    body: `
      <p class="lede">The second writing task: an email from a friend or someone in the community that asks for two things; you reply to both. It is ${M.WRITE.weight}% of the exam (${M.WRITE.points} points).</p>
      <p>An email written for Atlas. ${ja(`差出人：${M.MAIL.from}　件名：${M.MAIL.subject}`)}</p>
      ${passage(M.MAIL.lines)}
      <p>The two requests are sentences ${M.MAIL.asks.map(i => i + 1).join(' and ')}: what high-school students in your country do on weekends, and which you prefer, weekends or weekdays, and why. The reply in four parts, slid out in the figure:</p>
      <table class="data">${M.REPLY.map(r => row([ja(r.ja), r.en, ja(r.eg)])).join('')}</table>
      <p>Register is scored in the language-control row: the writer uses ${ja('です・ます')}, so you do too, all the way through. Answering only one question caps message development at 2 of 3.</p>`,
    cam: { target: [ST.email, 1, 0], az: -10, el: 40, dist: 24 }, lit: 'reply', look: {}, scene: 'email',
    fig: "Lời chào, hai câu trả lời, lời kết",
  },
  {
    kicker: "Kỳ thi · phần viết", title: "Ba mươi phút cho cả hai", sub: "chia nhịp cho bài kể chuyện và email",
    body: `
      <p class="lede">The two writing tasks share one block of ${M.WRITE.minutes} minutes, and you type both in Japanese.</p>
      <p>The figure splits it evenly, about ${M.WRITE.story} minutes for the story (blue) and ${M.WRITE.email} for the email (red); both are worth ${M.WRITE.points} points. In each:</p>
      <ul>
        <li>Two minutes planning: for the story, a connector and a detail per picture; for the email, which sentences ask the two questions.</li>
        <li>Ten minutes writing; three minutes rereading for particles, verb endings, and the kanji-kana conversion your keyboard chose (${ja('はし')}: ${ja('橋')} or ${ja('箸')}?).</li>
      </ul>
      <p>Typing Japanese means typing the reading in roman letters and converting: <i>kyou</i> → ${ja('今日')}. If a conversion goes wrong, kana is always acceptable; a wrong kanji is a spelling error.</p>`,
    cam: { target: [ST.write, 0.6, 0.4], az: 0, el: 34, dist: 24 }, lit: 'em', look: {}, scene: 'write',
    fig: "Bài kể chuyện, rồi đến email",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  day: { text: "Một ngày trong tuần của một học sinh cấp ba (giả định): trường học, câu lạc bộ, trường luyện thi.", facts: s => [['now', M.hm(M.dayU(M.U(s, 'day')))]] },
  ...Object.fromEntries(M.BLOCKS.map((b, i) => [`b${i}`, { text: `${b.ja} (${b.read}): ${b.en}.`, facts: () => [['from', M.hm(b.t0)], ['to', M.hm(b.t1)]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.ja}).`, facts: () => [['here', p.eg]] }])),
  sure: { text: "Các đuôi câu cho biết người nói chắc chắn đến đâu, từ ít chắc đến chắc hơn.", facts: s => { const w = M.SURE[M.turn(s, 'sure', M.SURE.length).k]; return [[w.ja, w.en]]; } },
  chart: { text: `Một khảo sát ${M.SURVEY.n.toLocaleString('en-US')} học sinh (giả định): tham gia câu lạc bộ ở trường.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "Hàng mà câu thứ ba của bài báo nói đến: cứ khoảng năm học sinh thì có một em không thuộc câu lạc bộ nào.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`], ["trong câu lạc bộ", `${M.IN}%`]] },
  article: { text: "Bài báo, viết cho Atlas: năm câu về cùng một khảo sát.", facts: () => [['sentences', `${M.ARTICLE.length}`]] },
  pair: { text: "Tôi (xanh) và một người bạn.", facts: s => { const g = M.GIVE[M.turn(s, 'give', M.GIVE.length).k]; return [[g.v, g.en]]; } },
  book: { text: "Món đồ được trao.", facts: () => [['verbs', "あげる · くれる · もらう"]] },
  dir: { text: "Hướng của món quà: ra xa tôi là あげる; về phía tôi là くれる (hoặc もらう, với tôi làm chủ ngữ).", facts: s => [['rule', M.GIVE[M.turn(s, 'give', M.GIVE.length).k].rule]] },
  teiru: { text: "Một trục thời gian từ quá khứ đến tương lai, hiện tại ở giữa.", facts: s => [['now', M.TEIRU[M.teiruU(M.U(s, 'teiru')).k].s]] },
  span: { text: "Điều 〜ている mô tả: một hành động đang diễn ra, hoặc một trạng thái kéo dài đến hiện tại.", facts: s => [['kind', M.TEIRU[M.teiruU(M.U(s, 'teiru')).k].kind]] },
  event: { text: "Sự thay đổi mở đầu trạng thái: anh ấy đã cưới, và vẫn đang có vợ.", facts: () => [['verb', '結婚する']] },
  phrases: { text: "Những câu cố định vào các thời điểm cố định trong ngày.", facts: s => { const p = M.PHRASES[M.turn(s, 'phrases', M.PHRASES.length).k]; return [[p.ja, p.en]]; } },
  compare: { text: "So sánh đời sống học đường: Nhật Bản bên trái, nhiều trường ở Mỹ bên phải.", facts: () => M.COMPARE.map(c => [c.ae, c.b]) },
  talk: { text: "Một người nói và một người nghe.", facts: () => [['aizuchi', `${M.AIZUCHI.length} câu thường gặp`]] },
  aizuchi: { text: "Aizuchi: những lời đáp ngắn của người nghe.", facts: s => { const a = M.AIZUCHI[M.turn(s, 'aizuchi', M.AIZUCHI.length).k]; return [[a[0], a[1]]]; } },
  ad: { text: "Quảng cáo một nhà trọ, viết cho Atlas: tài liệu quảng bá.", facts: () => [["giá ngày thường", `${M.AD_PRICE.toLocaleString('en-US')} yên, hai bữa ăn`], ['shuttle', "miễn phí, cần đặt trước"]] },
  panels: { text: "Bốn bức tranh: bị muộn, chạy, tàu rời ga, bố chở đi.", facts: () => M.STORY.panels.map((p, i) => [`${i + 1}`, p.en]) },
  connectors: { text: "Các từ nối mở đầu từng phần của câu chuyện.", facts: () => M.STORY.panels.map((p, i) => [`picture ${i + 1}`, p.c]) },
  reply: { text: "Bài trả lời gồm bốn phần: lời chào, câu trả lời cho mỗi câu hỏi, lời kết.", facts: s => { const k = M.emailU(M.U(s, 'email')).findIndex(v => v > 0.5); return [['part', k < 0 ? '—' : M.REPLY[k].en]]; } },
  clock: { text: "Phần viết: ba mươi phút cho cả hai bài.", facts: s => [['minute', M.writeU(M.U(s, 'write')).toFixed(1)]] },
  st: { text: "Bài Story Narration: khoảng mười lăm phút.", facts: () => [['points', `${M.STORY.points}`]] },
  em: { text: "Bài Email Response: khoảng mười lăm phút.", facts: () => [['points', `${M.WRITE.points}`]] },
};
