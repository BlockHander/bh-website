// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the ad, the column, the scripts) is written for Atlas,
// set inside lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it
// alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's wording
// (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage } from '../hant.js';
import { listen } from '/vi/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Nghe") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const T = t => `<span lang="zh-Hant">${t}</span>`;
const H = t => `<span lang="zh-Hans">${t}</span>`;   // simplified alone, where the page sets the traditional beside it itself

export const PAGES = [
  {
    kicker: "Chương 2", title: "Ngôn ngữ và văn hóa", sub: "một ngôn ngữ, hai hệ chữ, và nền văn hóa nằm trong từng từ",
    body: `
      <p class="lede">Unit 2 asks how a language and the culture that speaks it shape each other, and how both change.</p>
      <p>The CED’s essential questions:</p>
      <ul>${M.ESSENTIAL.map(([z, en]) => `<li>${zh(z)} ${en}</li>`).join('')}</ul>
      <p>The figure starts with the most visible change of all. Mainland China simplified hundreds of characters in the 1950s and 1960s, and Malaysia’s Chinese schools and Singapore (too small for this map’s tiles) write the simplified forms (red): ${H('汉字')}. Taiwan and Hong Kong (blue), and Macau, kept the traditional ones: ${T('漢字')}. It is one language either way, read aloud the same: hànzì, Chinese characters.</p>
      <p>The unit’s reading and listening practice four task types: Audio Report, Conversation, Article and Promotional Material, with two learning objectives, the <b>audience</b> a text is for and its <b>point of view, tone or attitude</b>. Its writing builds toward the Email Response and the Story Narration: register, idioms, organization and the written conventions of Chinese, its characters and punctuation.</p>
      <p>Characters come first, because they are the convention every written answer is read in.</p>`,
    cam: { target: [ST.map, 0, 0], az: 0, el: 64, dist: 72 }, lit: 'p0', look: {}, scene: 'map',
    fig: "Mỗi hệ chữ được viết ở đâu",
  },
  {
    kicker: '2.1 · how characters are built', title: "Hai nghĩa tạo nên nghĩa thứ ba", sub: "chữ hội ý",
    body: `
      <p class="lede">Use standard conventions of written language. In Chinese the first convention is the character itself, and characters are built from parts.</p>
      <p>A few characters put two meanings side by side to make a third. In the figure, two part tiles (red) slide together and the whole character (blue) rises:</p>
      <table class="data">${M.IDEO.map(c => row(zh(c.parts.join(' + ')), c.glosses.join(' + '), `= ${zh(c.ch)}`, pinyin(c.py), c.en)).join('')}</table>
      <p>A woman with a child is good; the sun and the moon together are bright; a person leaning on a tree is resting. These are the explanations the characters have been taught with for centuries, and they make good memory hooks, though they are not how most characters work (the next page).</p>
      <p>Parts change shape to fit: 人 (person) becomes ${zh('亻')} on the left of a character, 水 (water) becomes ${zh('氵')}, 心 (heart) becomes ${zh('忄')}. Knowing these left-hand forms lets you see the parts in a character you have never met.</p>`,
    cam: { target: [ST.build, 0.6, 0.6], az: 0, el: 48, dist: 18 }, lit: 'whole', look: {}, scene: 'build',
    fig: "Hai bộ phận, một chữ",
  },
  {
    kicker: '2.2 · meaning and sound', title: "Một phần nghĩa và một phần âm", sub: "chữ hình thanh",
    body: `
      <p class="lede">Hầu hết các chữ (hơn 80%, theo các ước tính thông thường) ghép một phần gợi nghĩa, tức bộ thủ, với một phần gợi âm.</p>
      <ul>${M.PHONO.map(c => `<li>${zh(c.ch)} ${pinyin(c.py)} (${c.en}) = ${H(c.rad)} (${c.radEn}) + ${H(c.snd)} (${pinyin(c.sndPy)}).</li>`).join('')}</ul>
      <p>Ở ${zh('妈')}, phần âm vẫn đọc gần giống (mǎ, mā). Ở ${zh('河')}, nó đã lệch đi (kě, hé): gợi ý ấy đã cũ, và âm đã thay đổi qua các thế kỷ.</p>
      <p>Hình vẽ xếp thẳng hàng bốn chữ chung một phần âm, ${zh('青')} ${pinyin(M.QING.py)} (xanh lam), và thắp sáng từng bộ thủ (đỏ) lần lượt:</p>
      <table class="data">${M.QING.rows.map(r => row(`${H(r.rad)} + ${H('青')}`, r.radEn, `= ${zh(r.ch)}`, pinyin(r.py), r.en)).join('')}</table>
      <p>Cả bốn chữ đều đọc là qing, với các thanh điệu khác nhau, và bộ thủ cho bạn biết lĩnh vực: nước cho “trong”, mặt trời cho “nắng”, lời nói cho “mời”, tim cho “tình cảm”. Từ điển được sắp xếp theo bộ thủ (Từ điển Khang Hy năm 1716 dùng ${M.COMMON.radicals}). Một danh sách năm 1988 về các chữ thông dụng nêu ${M.COMMON.common.toLocaleString('en-US')} chữ thông dụng và ${M.COMMON.less.toLocaleString('en-US')} chữ ít thông dụng hơn.</p>
      <p>Trong bài thi bạn gõ, nên bạn chọn chữ chứ không vẽ chữ, nhưng các bộ phận là cách bạn phân biệt ${zh('请')} với ${zh('情')} trong danh sách bạn chọn.</p>`,
    cam: { target: [ST.sound + 0.6, 0.6, 0], az: 0, el: 56, dist: 34 }, lit: 'q2', look: {}, scene: 'sound',
    fig: "Một phần âm, bốn bộ thủ",
  },
  {
    kicker: '2.3 · simplified and traditional', title: "Giản thể và phồn thể", sub: "đổi một bộ phận một lần, mọi chữ chứa nó đều đổi theo",
    body: `
      <p class="lede">Việc giản hóa không vẽ lại từng chữ một. Phần lớn là giản hóa một thành tố, và mọi chữ được cấu tạo từ thành tố ấy đều đổi theo.</p>
      <p>Trong hình vẽ, mỗi thành tố phồn thể (xanh lam) đứng cạnh dạng giản thể mà nó đã trở thành (đỏ):</p>
      <table class="data">${M.SIMP.map(r => row(`${T(r.trad)} → ${H(r.simp)}`, r.en, r.eg.map(e => `${T(e[0])} → ${H(e[1])} ${pinyin(e[2])}, ${e[3]}`).join('<br>'))).join('')}</table>
      <p>Vì vậy một khi bạn biết ${T('言')} → ${H('讠')}, bạn có thể đọc ${T('說話')} thành ${H('说话')} và ${T('請')} thành ${H('请')}. Nhiều chữ thông dụng không đổi chút nào: ${zh('人')}, ${zh('大')}, ${zh('中')}, ${zh('好')}, ${zh('家')}.</p>
      <p>Bài thi hỏi gì:</p>
      <ul>
        <li>Mọi văn bản đọc và kịch bản âm thanh đều được cho ở cả hai dạng; hãy đọc dạng bạn đã học.</li>
        <li>Bạn viết theo dạng nào cũng được, nhưng giữ một dạng: một câu trả lời trộn lẫn ${H('说')} và ${T('話')} cho thấy việc kiểm soát các quy ước viết còn cẩu thả.</li>
        <li>Trong sách này, hãy mở dạng phồn thể dưới bất kỳ bài đọc nào để so sánh.</li>
      </ul>`,
    cam: { target: [ST.simp + 1.4, 0.6, 0], az: 0, el: 56, dist: 28 }, lit: 's0', look: {}, scene: 'simp',
    fig: "Một thành tố, trước và sau",
  },
  {
    kicker: '2.4 · intended audience', title: "Dành cho ai?", sub: "tài liệu quảng bá và đối tượng của nó",
    body: `
      <p class="lede">Determine the intended audience. Promotional Material (an ad, a flyer, a web page that invites or sells) usually says who it wants, if you read the small lines.</p>
      <p>This ad was written for Atlas (the camp is hypothetical):</p>
      ${passage(M.AD.lines)}
      <p>The audience lines are lit red: line 2, ${zh('你是在海外长大的华裔青少年吗？')} (Are you a teenager of Chinese descent who grew up abroad?), and line 4: students aged ${M.AD.ages[0]} to ${M.AD.ages[1]} who speak a little Chinese. ${zh('寻根', 'xun2gen1')}, ‘seeking roots’, in the title says the same thing in two characters.</p>
      <p>Audience questions on the exam read like this: ‘For whom is the advertisement intended?’ The wrong choices are people the ad mentions without addressing (the parents whose hometown it is) or people near the audience (any student of Chinese; adult travellers). Read the details as a reader would act on them: ${M.AD.fee.toLocaleString('en-US')} yuan, airfare not included, sign up by May 1.</p>
      <p>A cultural reference to explain, as the CED asks: ${zh('粽子', 'zong4zi5')} are sticky-rice parcels wrapped in leaves, made for the Dragon Boat Festival, ${zh('端午节')}. ${zh('欲报从速')} is a set phrase of ads: if you want to sign up, hurry.</p>`,
    cam: { target: [ST.read - 5, 2.6, 0], az: -6, el: 8, dist: 20 }, lit: 'ad', look: {}, scene: 'read',
    fig: "Những dòng nêu tên người đọc",
  },
  {
    kicker: '2.5 · point of view and tone', title: "Người viết nghĩ gì?", sub: "một bài báo: nêu một quan điểm, rồi đáp lại bằng quan điểm khác",
    body: `
      <p class="lede">Determine the point of view, perspective, tone or attitude. Opinion pieces often state someone else’s view first, then turn.</p>
      <p>This column was written for Atlas:</p>
      ${passage(M.COLUMN.lines, M.COLUMN.title)}
      <p>Sentence ${M.COLUMN.other[0] + 1} (blue) is the parents’ worry: that online language makes children’s essays careless. Sentence ${M.COLUMN.own[0] + 1}, ${zh('我却不这么看')} (but I don’t see it that way), is the turn, and everything after it (red) is the writer’s own view: language is alive, and online words can make Chinese livelier, as long as students know which words suit which occasion.</p>
      <p>Words that signal the turn: ${zh('却', 'que4')}, ${zh('但是', 'dan4shi4')}, ${zh('不过', 'bu2guo4')}, ${zh('其实', 'qi2shi2')} (actually). Words that set the tone: ${zh('担心')} (worried), ${zh('支持')} (support), ${zh('反对')} (oppose), ${zh('怀疑')} (doubtful), ${zh('乐观')} (optimistic).</p>
      <p>On the exam the question is in English (‘What is the writer’s attitude toward online language?’) and the choices are words like supportive, critical, worried, indifferent. The key is the writer’s view, not a view the writer reports.</p>`,
    cam: { target: [ST.read + 5, 2.6, 0], az: 6, el: 8, dist: 20 }, lit: 'column', look: {}, scene: 'read',
    fig: "Bước chuyển, và quan điểm theo sau",
  },
  {
    kicker: '2.6 · conversation', title: "Một cuộc hội thoại", sub: "nghe để nhận ra thái độ: câu đối và chữ 福 treo ngược",
    body: `
      <p class="lede">Hội thoại là một dạng bài nghe: hai người nói chuyện, và các câu hỏi hỏi về chủ đề gì, mỗi người nói gì, và họ cảm thấy ra sao.</p>
      <p>Hãy nghe hai học sinh nói chuyện một tuần trước Tết Nguyên đán (viết cho Atlas):</p>
      ${say(M.TALK, "Nghe cuộc hội thoại")}
      <p>Hình vẽ cho thấy họ đang nói về điều gì. ${zh('春联', 'chun1lian2')} là câu đối: hai dòng đối nhau gồm những lời chúc tốt lành viết trên giấy đỏ và dán hai bên cửa, với một bức hoành phi, ${zh('横批', 'heng2pi1')}, ở phía trên. Rồi đến một chữ ${zh('福', 'fu2')} (phúc, may mắn) dán ngược, cho một phép chơi chữ mà cô gái giải thích: ${zh('倒', 'dao4')} (ngược) nghe giống ${zh('到', 'dao4')} (đến), nên “福 ngược” nghe như “phúc đã đến”.</p>
      <p>Thái độ nằm trong những từ nhỏ: Mark khiêm tốn về thư pháp của mình (${zh('写得不好看')}), nhẹ nhõm và háo hức (${zh('太好了！')}), và vui khi học được điều mới (${zh('原来是这样！')}: ra là vậy!). Lời khuyên của CED cho các bài hội thoại: trước khi nghe, hãy biết mỗi câu hỏi hỏi gì, để bạn bắt được chi tiết khi nó lướt qua.</p>`,
    cam: { target: [ST.door, 3.2, 0], az: -10, el: 10, dist: 22 }, lit: 'fu', look: {}, scene: 'door',
    fig: "Câu đối, và chữ 福 lật ngược",
  },
  {
    kicker: '2.7 · audio report', title: "Một bản tin âm thanh", sub: "gõ pinyin, và quên cách viết chữ",
    body: `
      <p class="lede">Audio Report is the other listening task type of this unit: a news-style report, often with a voice or two besides the reporter.</p>
      <p>Listen (written for Atlas; the survey is hypothetical):</p>
      ${say(M.REPORT, "Nghe bản tin", 'report')}
      <p>The figure shows how most people now write Chinese: they type the pinyin (blue), without tones, and pick the character from a list of everything with that sound. Typing ${M.INPUT.py} offers ${M.INPUT.cands.map(c => zh(c)).join(' ')}; to write ${zh(M.INPUT.word)} you pick ${zh(M.INPUT.cands[M.INPUT.want])} (red).</p>
      <p>The report’s topic is a side effect: ${zh('提笔忘字', "ti2 bi3 wang4 zi4")}, picking up a pen and forgetting a character. The question ‘What does 提笔忘字 most likely mean?’ is answered from the report’s own explanation (working out words from context), which follows it at once: ${zh('拿起笔来，却想不起一个常用字怎么写')}.</p>
      <p>Points of view: the student admits it happens to him; the teacher is not too worried (${zh('不必太担心')}). For the exam, the same skill: you type your Story Narration and Email Response this way, so read the candidate list with care, and reread for the right character with the right sound.</p>`,
    cam: { target: [ST.input, 0.6, 0], az: 0, el: 50, dist: 18 }, lit: 'cands', look: {}, scene: 'input',
    fig: "gõ qing, chọn 请",
  },
  {
    kicker: '2.8 · register', title: "Bạn và bạn", sub: "你, 您, và các danh xưng mà mọi người dùng",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. Chinese marks respect in the pronoun and, even more, in how you name someone.</p>
      <p>The figure sets a distance for each person you speak to: close for an equal, wide (red) for someone older or in authority:</p>
      <table class="data">${M.REG.map(r => row(r.to, zh(r.zh), r.formal ? "您: kính trọng" : "你: thông thường")).join('')}</table>
      <ul>
        <li>${zh('您', 'nin2')} is the respectful you: for teachers, a friend’s parents, older people, customers. ${zh('你', 'ni3')} is for friends, classmates and anyone younger.</li>
        <li>Address people by title, not by given name. A teacher is surname + ${zh('老师')}; a man you don’t know well, surname + ${zh('先生')}.</li>
        <li>Children call their parents’ friends ${zh('叔叔')} and ${zh('阿姨')}, as if family (Chapter 1).</li>
      </ul>
      <table class="data">${M.TITLES.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>On the Email Response, the writer sets the register: a reply to a principal takes ${zh('您')} and a formal closing; a reply to a friend takes ${zh('你')}. The rubric’s language-control row checks that you keep it the whole way through. ${one('王老师，您好！谢谢您的帮助。', "Nghe: gửi thầy cô")}</p>`,
    cam: { target: [ST.register, 1.6, 0], az: 0, el: 20, dist: 22 }, lit: 'register', look: {}, scene: 'register',
    fig: "Khoảng cách trong lời chào",
  },
  {
    kicker: '2.9 · idioms', title: "Thành ngữ bốn chữ", sub: "成语: một câu chuyện trong bốn chữ",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Chinese has thousands of ${zh('成语', 'cheng2yu3')}, set phrases, mostly of four characters, many from classical stories.</p>
      <p>The figure glosses each character in turn (red), then gives the meaning of the whole (blue). The whole is rarely the sum:</p>
      <table class="data">${M.IDIOMS.map(i => row(zh(i.zh), pinyin(i.py), i.gl.join(' · '), i.en)).join('')}</table>
      <ul>${M.IDIOMS.filter(i => i.src).map(i => `<li>${zh(i.zh)}: trích từ ${i.src}.</li>`).join('')}</ul>
      <p>The rubrics for the Story Narration and the Email Response list ‘culturally relevant expressions’ under language control: one well-placed idiom shows range. Use one you are sure of, in the right place: ${zh('我们去中国的时候要入乡随俗。')} (When we go to China we should follow local customs.) ${zh('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')} (Cycling to school is exercise and good for the environment: two gains in one.)</p>`,
    cam: { target: [ST.idiom, 0.4, 0.8], az: 0, el: 48, dist: 20 }, lit: 'idiom', look: {}, scene: 'idiom',
    fig: "Từng chữ một, rồi cả cụm",
  },
  {
    kicker: '2.10 · punctuation', title: "Dấu câu tiếng Trung", sub: "các dấu toàn chiều rộng, và hai dấu mà trang tiếng Anh không có",
    body: `
      <p class="lede">Punctuation counts among the written conventions. Chinese marks each take a full character’s space, and two have no English equal.</p>
      <p>${zh(M.PUNCT.tokens.join(''))} I like <i>Journey to the West</i>, <i>Dream of the Red Chamber</i> and <i>Water Margin</i> best. The figure raises its marks (red) one kind at a time:</p>
      <table class="data">${M.LIST.map(([m, z, en]) => row(zh(m), zh(z), en)).join('')}</table>
      <ul>
        <li>The <b>enumeration comma</b> ${zh('、')} separates items in a list; the ordinary comma ${zh('，')} separates clauses.</li>
        <li><b>Title marks</b> ${zh('《》')} go round the name of a book, film, song or newspaper, where English uses italics.</li>
        <li>The full stop is a small circle, ${zh('。')}, not a dot.</li>
      </ul>
      <p>When you type, the Chinese input method gives you these marks; switching to English mid-sentence gives you a narrow comma and a dot. Graders read a response with no punctuation, or with English marks throughout, as weaker control of written conventions.</p>`,
    cam: { target: [ST.punct, 0.4, 0.8], az: 0, el: 48, dist: 46 }, lit: 'punct', look: {}, scene: 'punct',
    fig: "Các dấu câu, từng loại một",
  },
  {
    kicker: '2.11 · the email', title: "Các phần của một email", sub: "lời chào, mở đầu, nội dung, kết thư, chữ ký",
    body: `
      <p class="lede">The Email Response asks you to reply to an email from a friend or a member of the community. The parts of a Chinese email are fixed, and the rubric’s organization row looks for them: a top score includes ‘a greeting and closing’.</p>
      <p>The figure deals them out in order (red is the part being set):</p>
      <table class="data">${M.EMAIL.map(e => row(e.part, zh(e.zh), e.en)).join('')}</table>
      <p>Two registers, the same frame:</p>
      <ul>
        <li>To a teacher: ${zh('王老师：')} / ${zh('您好！')} … ${zh('此致')} on one line, ${zh('敬礼')} on the next, then ${zh("学生 马克")}. 此致敬礼 is the formal ‘respectfully yours’.</li>
        <li>To a friend: ${zh('小美：')} / ${zh('你好！')} … ${zh('祝好！')} or ${zh('祝你快乐！')}, then your name.</li>
      </ul>
      <p>Organization inside the body counts too: open by responding to the email (${zh('谢谢你的邮件')}, ${zh('收到你的邮件很高兴')}), answer each question in its own paragraph, and link them (${zh('另外')}, besides; ${zh('首先')}, first). Chapter 4 practises the whole task.</p>`,
    cam: { target: [ST.email, 0.6, 0], az: -10, el: 56, dist: 24 }, lit: 'email', look: {}, scene: 'email',
    fig: "Một email, từng phần một",
  },
  {
    kicker: "Bài thi · phần viết", title: "Hai nhiệm vụ viết", sub: "Kể lại câu chuyện và Trả lời email, 30 phút",
    body: `
      <p class="lede">Phần B của bài tự luận cho bạn ${M.WRITING.minutes} phút cho hai nhiệm vụ gõ máy, mỗi nhiệm vụ chiếm ${M.WRITING.story.weight}% bài thi và được chấm trên thang ${M.WRITING.story.points} điểm.</p>
      <table class="data"><tr><th>nhiệm vụ</th><th>bạn làm gì</th><th>các hàng tiêu chí</th></tr>
        ${row("Kể lại Câu chuyện", "kể câu chuyện mà bốn bức tranh cho thấy, theo đúng thứ tự, như một bài tập ở lớp", M.WRITING.story.rows.map(([n, p]) => `${n} ${p}`).join(' · '))}
        ${row("Trả lời Email", "trả lời một email, đáp ứng cả hai yêu cầu của nó", M.WRITING.email.rows.map(([n, p]) => `${n} ${p}`).join(' · '))}</table>
      <p>Các kỹ năng của đơn vị này bổ sung gì cho mỗi hàng:</p>
      <ul>
        <li><b>Kiểm soát ngôn ngữ</b> (3 điểm): vốn từ và cấu trúc đa dạng, “các cách diễn đạt phù hợp văn hóa” (một thành ngữ, một cụm từ cố định), chữ viết đúng, dấu câu tiếng Trung, và với email là văn phong phù hợp với người viết.</li>
        <li><b>Tổ chức</b> (2 điểm): phần đầu, phần giữa và phần cuối của câu chuyện được nối với nhau (${zh('先')}, ${zh('然后')}, ${zh('后来')}, ${zh('最后')}); lời chào và lời kết của email, các câu trả lời theo thứ tự.</li>
        <li><b>Phát triển</b> (3 điểm): dùng hết mọi bức tranh, kèm chi tiết hoặc lời thoại; trả lời cả hai yêu cầu, kèm chi tiết hoặc ví dụ.</li>
      </ul>
      <p>Chia thời gian đều nhau, và để lại hai phút để đọc lại tìm các chữ sai do chọn nhầm từ danh sách gõ.</p>`,
    cam: { target: [ST.write, 0.6, 0.4], az: -8, el: 46, dist: 34 }, lit: 'reply', look: {}, scene: 'write',
    fig: "Bốn bức tranh và một email",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Đông Á và Đông Nam Á. Cùng một ngôn ngữ được viết bằng chữ giản thể ở Trung Quốc đại lục, Singapore và Malaysia, và bằng chữ phồn thể ở Đài Loan, Hồng Kông và Ma Cao.", facts: () => [['simplified', "Trung Quốc đại lục, Singapore, Malaysia"], ['traditional', "Đài Loan, Hồng Kông, Ma Cao"]] },
  ...Object.fromEntries(M.SCRIPTS.map((p, i) => [`p${i}`, { text: `${p.name} (${p.zh}) viết chữ ${p.script}.`, facts: () => [['characters', p.script === 'simplified' ? '汉字' : '漢字']] }])),
  parts: { text: "Hai bộ phận: mỗi bộ phận là một chữ, hoặc một dạng của một chữ, với nghĩa riêng.", facts: s => { const c = M.IDEO[M.turn(s, 'build', M.IDEO.length).k]; return [[c.parts.join(' + '), c.glosses.join(' + ')]]; } },
  whole: { text: "Chữ mà hai nghĩa tạo nên khi ghép lại.", facts: s => { const c = M.IDEO[M.turn(s, 'build', M.IDEO.length).k]; return [[c.ch, `${pinyin(c.py)}: ${c.en}`]]; } },
  ...Object.fromEntries(M.QING.rows.map((r, i) => [`q${i}`, { text: `${r.ch} = ${r.rad} (${r.radEn}) + 青: bộ thủ cho biết lĩnh vực, 青 cho biết âm.`, facts: () => [['reading', pinyin(r.py)], ['meaning', r.en]] }])),
  ...Object.fromEntries(M.SIMP.map((r, i) => [`s${i}`, { text: `Thành tố ${r.trad} (${r.en}) được giản hóa thành ${r.simp}, và mọi chữ được cấu tạo từ nó cũng đổi theo.`, facts: () => r.eg.map(e => [`${e[0]} → ${e[1]}`, e[3]]) }])),
  ad: { text: "Một mẩu quảng cáo viết cho Atlas: tài liệu quảng bá. Đối tượng của nó được nêu ở dòng 2 và dòng 4.", facts: () => [['ages', `${M.AD.ages[0]}–${M.AD.ages[1]}`], ['fee', `${M.AD.fee.toLocaleString('en-US')} yuan`]] },
  column: { text: "Một chuyên mục ý kiến viết cho Atlas: một quan điểm khác trước (xanh lam), rồi đến bước chuyển và quan điểm riêng của người viết (đỏ).", facts: () => [["bước ngoặt", M.COLUMN.lines[M.COLUMN.own[0]]]] },
  door: { text: "Một cánh cửa nhà vào dịp Tết Nguyên đán.", facts: () => [["các câu trong cuộc hội thoại", `${M.TALK.length}`]] },
  couplets: { text: "Câu đối Tết (春联): hai dòng đối nhau gồm những lời chúc trên giấy đỏ ở hai bên cửa, và một bức hoành phi (横批) ở phía trên.", facts: () => [['pieces', '3']] },
  fu: { text: "福 (phúc, may mắn), dán ngược: 倒 (ngược) và 到 (đến) đều đọc là dào, nên 福倒了 nghe giống 福到了.", facts: s => [['now', M.doorU(M.U(s, 'door')).fu > 0.5 ? "ngược" : 'upright']] },
  typed: { text: "Pinyin được gõ không có thanh điệu: bộ gõ đưa ra mọi chữ có âm đó.", facts: () => [['typed', M.INPUT.py]] },
  cands: { text: "Các chữ ứng viên cho qing. Người viết chọn theo nghĩa.", facts: () => [['wanted', `${M.INPUT.cands[M.INPUT.want]} in ${M.INPUT.word}`]] },
  register: { text: "Văn phong như khoảng cách: gần với 你, xa với 您.", facts: s => { const r = M.REG[M.turn(s, 'register', M.REG.length).k]; return [['to', r.to], ['greeting', r.zh]]; } },
  idiom: { text: "Một thành ngữ bốn chữ, giải nghĩa từng chữ; nghĩa của cả cụm hiếm khi là tổng của các chữ.", facts: s => { const i = M.IDIOMS[M.turn(s, 'idiom', M.IDIOMS.length).k]; return [[i.zh, i.en]]; } },
  punct: { text: "Một câu với các dấu câu toàn chiều rộng.", facts: s => { const m = M.PUNCT.marks[M.PUNCT.order[M.turn(s, 'punct', M.PUNCT.order.length).k]]; return [[m[0], m[2]]]; } },
  email: { text: "Các phần của một email tiếng Trung, theo thứ tự.", facts: s => { const g = M.emailU(M.U(s, 'email')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['part', k < 0 ? "chưa có" : `${M.EMAIL[k].part}: ${M.EMAIL[k].zh}`]]; } },
  story: { text: "Kể lại câu chuyện: bốn bức tranh, được kể thành một câu chuyện theo thứ tự của chúng.", facts: () => [['points', `${M.WRITING.story.points}`], ['weight', `${M.WRITING.story.weight}%`]] },
  reply: { text: "Trả lời email: một thư trả lời đáp ứng cả hai yêu cầu, bằng văn phong phù hợp với người viết.", facts: () => [['points', `${M.WRITING.email.points}`], ['weight', `${M.WRITING.email.weight}%`]] },
};
