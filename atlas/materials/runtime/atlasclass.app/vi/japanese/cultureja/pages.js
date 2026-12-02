// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the flyer, the conversation, the email, the story) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced
// through listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where
// it is quoted.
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
    kicker: "Chương 2", title: "Ngôn ngữ và văn hóa", sub: "một ngôn ngữ mang những người nói nó như thế nào",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: who you are talking to changes the words you choose, and the words a language borrows tell its history.</p>
      <p>Japanese travelled with the people who left Japan. The figure lights Japan (red), then two of the places where organized emigration began (blue): ${M.ABROAD.map(a => `${a.name} (${ja(a.ja)}), ${a.year}`).join('; ')}. The first, in ${M.HAWAII.year}, went to ${M.HAWAII.name} (${ja(M.HAWAII.ja)}), off this map in the mid-Pacific. Brazil now has the largest community of Japanese descent outside Japan, and in São Paulo and Honolulu Japanese is still a heritage language passed between generations.</p>
      <p>The unit’s learning objectives are about reading people as well as words: who a text is for and what its speaker thinks and feels. Its grammar is the grammar of relationships and of storytelling: the levels of politeness, and the te-form that strings actions into a story. Its free-response tasks are the two writing questions, the <b>Story Narration</b> and the <b>Email Response</b>.</p>
      <p>The essential question: ${ja('言語と文化はどのように影響し合っていますか。')} (How do language and culture influence each other?)</p>`,
    cam: { target: [ST.map + 5.1, 0, 0.7], az: 0, el: 70, dist: 136 }, lit: 'japan', look: {}, scene: 'map',
    fig: "Tiếng Nhật trên thế giới",
  },
  {
    kicker: '2.1 · register', title: "Lịch sự là khoảng cách", sub: "dạng thường, です・ます, và keigo",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. In Japanese the register is in the verb itself.</p>
      <p>The figure stands the same question at three distances, one lit at a time:</p>
      <table class="data"><tr><th>level</th><th>to</th><th>says</th></tr>${M.LEVELS.map(l => row([`${ja(rb(l.ja, l.read))} ${l.name}`, l.to, `${ja(l.say)}<br>${l.en}`])).join('')}</table>
      <p>Keigo works two ways: <b>honorific</b> verbs raise the other person (their actions), <b>humble</b> verbs lower you (your actions toward them). A few common verbs have their own words:</p>
      <table class="data"><tr><th></th><th>polite</th><th>honorific (them)</th><th>humble (me)</th></tr>${M.KEIGO.map(k => row([k.en, ja(k.polite), ja(k.hon), ja(k.hum)])).join('')}</table>
      <p>For the exam, です・ます is the safe default: the Email Response to a teacher or community member and every spoken task. Mixing levels (${ja('行く')} in one sentence, ${ja('行きます')} in the next) is the register slip the rubric’s language-control row names: ‘shifts between registers.’</p>
      ${one('先生も、明日の発表会にいらっしゃいますか。', "Nghe: keigo nói với thầy cô")}`,
    cam: { target: [ST.reg, 1, 0], az: 0, el: 40, dist: 40 }, lit: 'lv1', look: {}, scene: 'reg',
    fig: "Cùng một câu hỏi ở ba khoảng cách",
  },
  {
    kicker: '2.2 · the intended audience', title: "Dành cho ai?", sub: "tài liệu quảng bá và người đọc của nó",
    body: `
      <p class="lede">Determine the intended audience. A text names its readers, or shows them in its words.</p>
      <p>A flyer, written for Atlas (the library is hypothetical):</p>
      ${passage(M.FLYER.lines)}
      <p>The audience is in line ${M.FLYER.audience + 1} (red): ${ja('小学生のみなさん')}, elementary-school children. The clues pile up: the easy invitation ${ja('〜してみませんか')} (why not try …?), the reassurance that beginners are welcome, and the kana-heavy spelling. Line ${M.FLYER.also + 1} (blue) adds a second group: ${ja(`${rb('保護者', 'ほごしゃ')}の方`)}, parents or guardians, addressed more formally with ${ja('ご参加いただけます')}.</p>
      <p>Audience questions ask ‘For whom is this flyer intended?’ The wrong choices are usually people the text mentions but does not address: here, the teacher (${ja('先生')}) or the library staff.</p>
      <p>Words to know: ${ja('書道')} (calligraphy), ${ja('筆')} (brush), ${ja('持ち物')} (what to bring), ${ja('もうしこみ')} (sign-up).</p>`,
    cam: { target: [ST.promo, 2.6, 0], az: -6, el: 8, dist: 22 }, lit: 'flyer', look: {}, scene: 'promo',
    fig: "Dòng nêu tên người đọc",
  },
  {
    kicker: '2.3 · point of view', title: "Hai quan điểm", sub: "một cuộc trò chuyện về keigo ở nơi làm việc",
    body: `
      <p class="lede">Determine the points of view, perspectives, tone, or attitude. Conversation is a listening task type: two speakers, and questions on what each one thinks.</p>
      <p>Two students talk about a part-time job (written for Atlas):</p>
      ${say(M.CONVO, "Nghe cuộc hội thoại")}
      <p>The figure sorts their points into two columns. Aya (A) worries that bad keigo is rude to customers and thinks working will teach it. Ken (B) thinks memorizing the manual is enough and that daily practice is a burden. One tie (red) joins them: both say keigo is hard (${ja('難しい')}).</p>
      <p>How speakers signal a view:</p>
      <ul>
        <li>${ja('〜と思う')} (I think …), ${ja('〜んじゃない？')} (isn’t it …?: a soft suggestion), ${ja('そうかなあ')} (I wonder: polite doubt).</li>
        <li>${ja('でも')} (but) turns from agreement to disagreement: listen for what comes after it.</li>
        <li>Casual speech between friends drops です・ます: ${ja('始めるんだ')}, ${ja('大変だよ')}. That too tells you who they are to each other.</li>
      </ul>`,
    cam: { target: [ST.views, 1.6, 0], az: 0, el: 22, dist: 34 }, lit: 'views', look: {}, scene: 'views',
    fig: "Nơi hai người nói đồng ý",
  },
  {
    kicker: '2.4 · loanwords', title: "Từ nước ngoài", sub: "các từ katakana và lịch sử của chúng",
    body: `
      <p class="lede">Những từ vay mượn của một ngôn ngữ là bản ghi các mối tiếp xúc của nó. Tiếng Nhật viết chúng bằng katakana.</p>
      <table class="data"><tr><th></th><th>nghĩa là</th><th>từ</th></tr>${M.LOANS.map(l => row([ja(l.w), l.en, `${l.from}: <i>${l.src}</i>`])).join('')}</table>
      <ul>
        <li>Những từ cổ nhất đến từ các thương nhân và nhà truyền giáo Bồ Đào Nha thế kỷ 16 (${ja('パン')}) và người Hà Lan, quốc gia châu Âu duy nhất được phép buôn bán ở Nagasaki trong thời Edo (${ja('コーヒー')}).</li>
        <li>Nhiều từ tiếng Anh bị rút gọn: ${ja('テレビ')}, ${ja('スマホ')} (điện thoại thông minh), ${ja('コンビニ')} (cửa hàng tiện lợi).</li>
        <li>Một số được tạo ra ở Nhật từ các thành phần tiếng Anh và mang nghĩa mà tiếng Anh không có: ${ja('サラリーマン')} (nhân viên văn phòng ăn lương).</li>
      </ul>
      <p>Khi gặp katakana bạn không biết, hãy đọc to lên: âm thanh thường dẫn đến tiếng Anh. Nhưng hãy kiểm tra nghĩa trong ngữ cảnh: ${ja('アルバイト')} là việc làm thêm, không phải công việc nói chung.</p>`,
    cam: { target: [ST.loan, 0.6, 0.6], az: 0, el: 42, dist: 38 }, lit: 'loans', look: {}, scene: 'loan',
    fig: "Năm từ đến từ đâu",
  },
  {
    kicker: '2.5 · the te-form', title: "Dạng te", sub: "một quy tắc cho mỗi kiểu đuôi",
    body: `
      <p class="lede">Dạng te nối các động từ, đưa ra yêu cầu (${ja('〜てください')}), và tạo ${ja('〜ている')}. Đây là dạng động từ mà một câu chuyện cần nhiều nhất.</p>
      <p>Với động từ る, bỏ ${ja('る')} và thêm ${ja('て')}. Với các động từ còn lại (động từ う) quy tắc tùy vào kana cuối. Bảng sáng lên từng hàng một:</p>
      <table class="data"><tr><th>đuôi</th><th>dạng từ điển</th><th>dạng te</th><th></th></tr>${M.TE.map(t => row([ja(t.rule), ja(t.dict), ja(t.te), t.en])).join('')}</table>
      <p>Hai cái bẫy: ${ja('行く')} kết thúc bằng ${ja('く')} nhưng nhận ${ja('行って')}, không phải ${ja('行いて')}; và một số động từ kết thúc bằng ${ja('る')} là động từ う: ${ja("帰る → 帰って")}, ${ja("入る → 入って")}, ${ja("走る → 走って")}.</p>
      <p>Dạng quá khứ (${ja('た')}) theo đúng các quy tắc y hệt: ${ja("買って / 買った")}, ${ja("読んで / 読んだ")}. Học một dạng là bạn có cả hai.</p>`,
    cam: { target: [ST.te, 0, 0.4], az: 0, el: 60, dist: 30 }, lit: 'teboard', look: {}, scene: 'te',
    fig: "Từ dạng từ điển sang dạng te",
  },
  {
    kicker: '2.6 · verb chains', title: "Nối các hành động", sub: "te, te, te, và thì ở cuối",
    body: `
      <p class="lede">Một câu tiếng Nhật có thể mang cả một chuỗi hành động: mọi động từ trừ động từ cuối ở dạng te, và chỉ động từ cuối mang thì và mức lịch sự.</p>
      <p>${ja(`${rb('朝', 'あさ')}${rb('起', 'お')}きて、${rb('顔', 'かお')}を${rb('洗', 'あら')}って、ご${rb('飯', 'はん')}を${rb('食', 'た')}べて、${rb('学校', 'がっこう')}に${rb('行', 'い')}きました。`)}</p>
      <p>Trong hình, các dạng te (đỏ) đến theo thứ tự và động từ cuối (xanh lam) khép chuỗi lại: ${M.CHAIN.map(c => c.en).join(' ')} Vì ${ja('行きました')} ở quá khứ và lịch sự, cả chuỗi ở quá khứ và lịch sự.</p>
      <ul>
        <li>Dạng te nghĩa là ‘rồi’: các hành động xảy ra theo thứ tự đó.</li>
        <li>Với hai hành động không theo thứ tự nào, dùng ${ja('〜たり〜たりします')}: ${ja('週末は本を読んだり、映画を見たりします')}.</li>
        <li>Đừng nối mãi: ba hoặc bốn hành động mỗi câu đọc tốt; mười thì như một danh sách.</li>
      </ul>
      <p>Bài Kể lại câu chuyện thưởng đúng điều này: các hành động theo thứ tự, được nối lại, với thì đặt đúng ở cuối mỗi câu.</p>`,
    cam: { target: [ST.chain, 0.6, 0.6], az: 0, el: 40, dist: 40 }, lit: 'chain', look: {}, scene: 'chain',
    fig: "Bốn hành động, một thì",
  },
  {
    kicker: '2.7 · culturally relevant expressions', title: "Những câu nói trong một ngày", sub: "câu nói cố định và lời đáp của chúng",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Japanese daily life runs on set phrases, each with its moment and often its fixed reply.</p>
      <table class="data"><tr><th>when</th><th>you say</th><th>the reply</th></tr>${M.DAY.map(d => row([d.en, ja(d.say), d.reply ? ja(d.reply) : '—'])).join('')}</table>
      <p>The figure runs one day from ${6}:00 to ${22}:00; each phrase rises at its hour (red), its reply beside it (blue).</p>
      <p>These are practices that carry perspectives. ${ja('いただきます')} uses the humble verb for <i>receive</i>: thanks to everyone (and everything) that made the meal. ${ja('いってきます')} means ‘I’ll go and come back’: leaving is spoken as a promise to return. ${ja('お疲れさまでした')} acknowledges shared effort.</p>
      <p>Using one where it fits (${ja('よろしくお願いします')} to end a self-introduction, ${ja('お返事を楽しみにしています')} to close an email) is what the rubrics mean by ‘culturally relevant expressions.’</p>`,
    cam: { target: [ST.day, 1.6, 0.4], az: 0, el: 28, dist: 44 }, lit: 'day', look: {}, scene: 'day',
    fig: "Một ngày các câu nói cố định",
  },
  {
    kicker: '2.8 · written conventions', title: "Viết cho đúng", sub: "kana, kanji, và các ô của genkō yōshi",
    body: `
      <p class="lede">Use standard conventions of written language. On a typed exam the conventions are punctuation, the right kana, and the right kanji.</p>
      <p>Japanese students learn them on <b>genkō yōshi</b>, squared paper with one character per square. The figure writes a short diary entry, written for Atlas, and lights each rule’s square in turn:</p>
      <ol>${M.RULES.map(r => `<li>${r.rule}</li>`).join('')}</ol>
      <p>Typed on the exam, the same habits show up as:</p>
      <ul>
        <li>${ja('、')} and ${ja('。')}, never a comma or a full stop; ${ja('「」')} for quotations, never “ ”.</li>
        <li>Small kana where they belong: ${ja('きって')} (stamp), not ${ja('きつて')}; ${ja('きょう')} (today), not ${ja('きよう')}.</li>
        <li>Long vowels spelled out: ${ja('おとうさん')}, ${ja('せんせい')}; ${ja('ー')} only in katakana: ${ja('コーヒー')}.</li>
        <li>The right kanji from the IME’s choices: ${ja('会う')} (meet) and ${ja('合う')} (fit) are both <i>au</i>.</li>
      </ul>`,
    cam: { target: [ST.genko, 0, 0.6], az: 0, el: 62, dist: 25 }, lit: 'genko', look: {}, scene: 'genko',
    fig: "Một chữ mỗi ô",
  },
  {
    kicker: '2.9 · tone and attitude', title: "ね và よ", sub: "âm tiết cuối định ra giọng điệu",
    body: `
      <p class="lede">A Japanese sentence often ends with a small particle that tells you how the speaker stands toward the listener. Tone questions live there.</p>
      <table class="data">${M.NE.map(n => row([ja(n.words.join('')), n.does, n.en])).join('')}</table>
      <p>The figure turns the last tile from ${ja('ね')} to ${ja('よ')}; nothing else changes, and the sentence goes from shared to informative.</p>
      <ul>
        <li>${ja('ね')}: agreement and warmth. ${ja('いい天気ですね')} is small talk; it expects ${ja('そうですね')}.</li>
        <li>${ja('よ')}: news or emphasis. Pushed hard, it can sound insistent.</li>
        <li>${ja('か')}: a question. ${ja('かなあ')}: wondering aloud, often a polite doubt.</li>
      </ul>
      ${say([['A', 'この絵、きれいですね。'], ['B', 'そうですね。あ、この画家、来月も展示会をしますよ。']], "Nghe: ね, rồi よ")}`,
    cam: { target: [ST.ne, 0.6, 0.6], az: 0, el: 42, dist: 26 }, lit: 'ne', look: {}, scene: 'ne',
    fig: "Ô cuối đổi",
  },
  {
    kicker: '2.10 · the Email Response', title: "Phản hồi email", sub: "trả lời cả hai câu hỏi, theo thứ tự, đúng cấp độ",
    body: `
      <p class="lede">Câu 4 của bài thi: đọc email của một người bạn hoặc một thành viên cộng đồng và gõ một thư trả lời đáp ứng cả hai yêu cầu của nó. Câu này chiếm ${M.WRITING.weight}% bài thi (${M.EMAIL.points} điểm); bạn có ${M.WRITING.minutes} phút cho nó cùng với bài Kể lại câu chuyện.</p>
      <p>Email mẫu của CED, từ ${ja(M.EMAIL.from)} (tiêu đề ${ja(M.EMAIL.subject)}), hỏi nước bạn có những sự kiện theo mùa nào và bạn thích sự kiện nào nhất, và vì sao. Một thư trả lời, viết cho Atlas, gồm năm phần (hình trượt từng phần ra lần lượt):</p>
      <table class="data">${M.EMAIL.parts.map(p => row([p.name, ja(p.ja)])).join('')}</table>
      <p>Ba hàng của thang điểm, và điều giúp đạt mức cao nhất của mỗi hàng:</p>
      <ul>${M.EMAIL.rows.map(([n, p]) => `<li><b>${n}</b> (${p} điểm)${n === 'Message development' ? ": cả hai yêu cầu được trả lời, với chi tiết và ví dụ" : n === 'Organization' ? ": có lời chào và lời kết, và các phương tiện liên kết nối các ý" : ": nhiều từ vựng và cấu trúc, ít lỗi, một cấp độ ngôn ngữ xuyên suốt"}.</li>`).join('')}</ul>
      <p>Một mẫu bị mất điểm: chỉ trả lời câu hỏi đầu, hoặc trả lời cả hai mỗi câu một dòng không có lý do hay ví dụ. Hãy trả lời yêu cầu 1, rồi yêu cầu 2, mỗi cái với ${ja('たとえば')} hoặc ${ja('〜からです')}.</p>`,
    cam: { target: [ST.email + 0.6, 1, 0], az: -10, el: 32, dist: 26 }, lit: 'email', look: {}, scene: 'email',
    fig: "Năm phần của một thư trả lời",
  },
  {
    kicker: '2.11 · the Story Narration', title: "Kể lại câu chuyện", sub: "bốn bức tranh, một câu chuyện, được nối lại",
    body: `
      <p class="lede">Câu 3 của bài thi: bốn bức tranh, và một câu chuyện bạn viết ‘theo thứ tự của các bức tranh’. ${M.POINTS[0]} điểm, ${M.WRITING.weight}% bài thi.</p>
      <p>Hình bày bốn bức tranh và nối chúng, theo thứ tự, bằng những từ đưa câu chuyện đi tiếp (đỏ). Một câu chuyện cho chúng, viết cho Atlas:</p>
      ${passage(M.STORY.map(s => s.ja))}
      <table class="data">${M.STORY.map((s, i) => row([`${i + 1}`, ja(rb(s.join, s.read)), s.en, s.pic])).join('')}</table>
      <p>Thang điểm chấm sự triển khai câu chuyện (đủ bốn bức tranh, một câu chuyện hoàn chỉnh, chi tiết và lời thoại), tổ chức (mở đầu, thân và kết, nối bằng các phương tiện liên kết), và kiểm soát ngôn ngữ. Vì vậy:</p>
      <ul>
        <li>Một hoặc hai câu cho mỗi bức tranh, ở thì quá khứ, です・ます hoặc dạng thường nhưng không bao giờ cả hai.</li>
        <li>Một chi tiết không bức tranh nào cho thấy (vì sao cậu quên ô) và một câu thoại trong ${ja('「」')} nâng câu chuyện lên trên mức miêu tả.</li>
        <li>Giới thiệu một nhân vật bằng ${ja('が')}, rồi tiếp tục bằng ${ja('は')} (Chương 1).</li>
      </ul>`,
    cam: { target: [ST.story, 0.8, 0.6], az: 0, el: 40, dist: 50 }, lit: 'joins', look: {}, scene: 'story',
    fig: "Bốn bức tranh, nối theo thứ tự",
  },
  {
    kicker: "Kỳ thi · các bài viết", title: "Cách chấm bài viết", sub: "hai bài, mỗi bài ba hàng",
    body: `
      <p class="lede">Phần I, Phần B: hai bài viết trong ${M.WRITING.minutes} phút, mỗi bài ${M.POINTS[0]} điểm, mỗi bài ${M.WRITING.weight}% bài thi.</p>
      <table class="data"><tr><th>hàng</th>${M.WRITING.tasks.map(t => `<th>${t.name}</th>`).join('')}</tr>${[0, 1, 2].map(i => row([M.WRITING.tasks[0].rows[i][0].replace('Narrative', 'Narrative / message'), ...M.WRITING.tasks.map(t => `${t.rows[i][1]} points`)])).join('')}</table>
      <p>Hình vẽ các hàng của mỗi bài thành các cột điểm. Hai thang điểm có cùng hình dạng: nội dung 3, tổ chức 2, ngôn ngữ 3. Điều đó nghĩa là một câu trả lời ngắn, an toàn không thể được điểm cao: nội dung và tổ chức cộng lại là 5 trong 8 điểm, và cả hai đều cần bạn viết đủ để triển khai và nối các ý.</p>
      <ul>
        <li>Dành khoảng một phút lên kế hoạch cho mỗi bài: điều xảy ra trong mỗi bức tranh; bạn sẽ nói gì với mỗi yêu cầu.</li>
        <li>Hãy viết một mạch, rồi dùng những phút cuối để kiểm tra tiểu từ, đuôi động từ và cấp độ ngôn ngữ.</li>
        <li>Gõ máy: IME đổi kana thành kanji. Kana không bao giờ sai; kanji sai thì có thể. Khi không chắc, hãy để nguyên bằng kana.</li>
      </ul>`,
    cam: { target: [ST.rubric, 1.4, 0.6], az: 0, el: 24, dist: 30 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Nội dung, tổ chức, ngôn ngữ",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Thế giới bằng giấy nổi, cắt lấy Thái Bình Dương và châu Mỹ.", facts: () => [['lit', "Nhật Bản và ba cộng đồng gốc Nhật"]] },
  japan: { text: "Nhật Bản, nơi tiếng Nhật là ngôn ngữ quốc gia.", facts: () => [['language', '日本語']] },
  ...Object.fromEntries(M.ABROAD.map((a, i) => [`a${i}`, { text: `${a.name} (${a.ja}): làn sóng di cư có tổ chức từ Nhật Bản bắt đầu năm ${a.year}.`, facts: () => [['began', `${a.year}`]] }])),
  ...Object.fromEntries(M.LEVELS.map((l, i) => [`lv${i}`, { text: `${l.name} (${l.ja}), cho ${l.to}.`, facts: () => [['says', l.say], ['means', l.en]] }])),
  flyer: { text: "Một tờ rơi viết cho Atlas: tài liệu quảng bá. Dòng nói về đối tượng màu đỏ; dòng mời nhóm thứ hai màu xanh lam.", facts: () => [['audience', '小学生'], ['also', '保護者']] },
  views: { text: "Các ý của hai người nói thành hai cột. Đường nối nối ý duy nhất cả hai cùng nêu.", facts: () => [["họ đồng ý", M.VIEWS[0].points[M.AGREE]]] },
  loans: { text: "Từ vay mượn bằng katakana, mỗi từ từ một mối tiếp xúc khác nhau.", facts: s => { const l = M.LOANS[M.turn(s, 'loan', M.LOANS.length).k]; return [[l.w, `${l.en}, từ ${l.from}`]]; } },
  teboard: { text: "Dạng te: đuôi của dạng từ điển quyết định quy tắc.", facts: s => { const t = M.TE[M.turn(s, 'te', M.TE.length).k]; return [[t.dict, t.te], ['rule', t.rule]]; } },
  chain: { text: "Một chuỗi dạng te; chỉ động từ cuối mang thì.", facts: () => [["thì lấy từ", M.CHAIN.at(-1).w]] },
  day: { text: "Một ngày các câu nói cố định, 6:00 đến 22:00.", facts: s => { const d = M.dayU(M.U(s, 'day')); return [['hour', `${Math.floor(d.now)}:00`]]; } },
  ...Object.fromEntries(M.DAY.map((d, i) => [`d${i}`, { text: `${d.say}: ${d.en}.`, facts: () => [['at', `${d.h}:00`], ['reply', d.reply || 'none']] }])),
  genko: { text: "Genkō yōshi: một chữ mỗi ô, kể cả dấu câu và kana nhỏ.", facts: s => { const k = M.turn(s, 'genko', M.RULES.length).k; return [[`rule ${k + 1}`, M.RULES[k].rule]]; } },
  ne: { text: "Một câu có tiểu từ cuối quyết định giọng điệu.", facts: s => { const n = M.NE[M.neU(M.U(s, 'ne')).k]; return [[n.end, n.does]]; } },
  email: { text: "Một thư trả lời email gồm năm phần: lời chào, cả hai câu trả lời, một câu hỏi lại, lời kết.", facts: s => { const k = M.emailU(M.U(s, 'email')).k; return [['part', M.EMAIL.parts[k].name]]; } },
  ...Object.fromEntries(M.STORY.map((st, i) => [`f${i}`, { text: `Bức tranh ${i + 1}: ${st.pic}.`, facts: () => [["được nối bằng", `${st.join} (${st.en})`]] }])),
  joins: { text: "Những từ nối đưa câu chuyện từ bức tranh này sang bức tranh khác.", facts: () => M.STORY.map(s => [s.join, s.en]) },
  ...Object.fromEntries(M.WRITING.tasks.map((t, i) => [`t${i}`, { text: `${t.name}: ${M.POINTS[i]} điểm.`, facts: () => t.rows.map(([n, p]) => [n, `${p}`]) }])),
  rubric: { text: `Hai bài viết dùng chung ${M.WRITING.minutes} phút.`, facts: () => [['each', `${M.WRITING.weight}% điểm thi`]] },
};
