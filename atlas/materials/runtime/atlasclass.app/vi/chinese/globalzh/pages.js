// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the notice, the stories, the scripts) is
// written for Atlas, set inside lang="zh-Hans" (its traditional form, from ../hant.js, in lang="zh-Hant") so translation
// leaves it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the
// CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/vi/js/speech.js';

const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Nghe") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const km = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Chương 6", title: "Bối cảnh toàn cầu", sub: "một cộng đồng, những dòng sông của nó, và thế giới rộng lớn hơn",
    body: `
      <p class="lede">The last unit asks how the world reaches into Chinese-speaking communities, and what one person can do about it.</p>
      <p>Its essential questions, in the CED’s Chinese: ${zh('全球性现象怎样影响讲中文的社区？')} (How do global phenomena impact Chinese-speaking communities?) ${zh('在了解和回应全球性现象方面，个人有什么作用？')} (What role do individuals play in understanding and responding to them?) ${zh('复杂的问题怎样影响一个社会的文化？')} (How do complex issues affect a society’s culture?)</p>
      <p>The figure draws China’s two great rivers from source to sea. ${M.RIVERS.map(r => `${zh(r.zh, r.py)}, ${r.en}, dài khoảng ${km(r.km)} km`).join('; ')}. The Yangtze is the longest river in China, and ${zh('长江')} means simply ‘the long river’; the Yellow River, second, is called ${zh('母亲河', "mu3qin1 he2")}, the mother river, because Chinese civilization grew up along it. Cities, farms, dams and floods along both are the stuff of this unit’s contexts: the natural world, history, policy and planning, transportation, global communication.</p>
      <p>The skills are all of them at once: every interpretive skill and, in writing, the <b>Story Narration</b>, taught in full here.</p>`,
    cam: { target: [ST.rivers + 1, 0, -5], az: 0, el: 64, dist: 56 }, lit: 'yellow', look: {}, scene: 'rivers',
    fig: "Trường Giang và Hoàng Hà",
  },
  {
    kicker: '6.1 · audio and chart', title: "Xưa và nay", sub: "một biểu đồ của hai năm, và một bản tin về nó",
    body: `
      <p class="lede">Identify data points, patterns and trends. A chart with two years asks you to read change, not just size.</p>
      <p>The chart (${M.POWER.place}):</p>
      <table class="data"><tr><th>${zh(M.POWER.title)}</th><th></th><th>${M.POWER.years[0]}</th><th>${M.POWER.years[1]}</th></tr>${M.POWER.rows.map(([z, en, a, b]) => row(zh(z), en, `${a}%`, `${b}%`)).join('')}</table>
      <p>The report (written for Atlas):</p>
      ${say(M.REPORT, "Nghe bản tin", 'report')}
      <p>Match the words to the numbers. ${zh('三分之二以上')} (over two thirds) is coal’s ${M.POWER.rows[0][2]}% in ${M.POWER.years[0]}; ${zh('不到一半')} (under half) is its ${M.POWER.rows[0][3]}% now. ${zh('增加得最快')} (grew fastest) points to solar (red), ${M.POWER.rows[3][2]}% to ${M.POWER.rows[3][3]}%, and wind. Then the report adds what no chart can: a family’s lower bills, and an expert’s caution that sun and wind depend on the weather.</p>
      <p>Trend words: ${zh('增加', 'zeng1jia1')}, ${zh('减少', 'jian3shao3')}, ${zh('提高', 'ti2gao1')} (rise), ${zh('下降', 'xia4jiang4')} (fall), ${zh('翻了一番', "fan1 le5 yi4 fan1")} (doubled), ${zh('变化不大', "bian4hua4 bu2 da4")} (little change).</p>`,
    cam: { target: [ST.chart - 1.5, 2, 0], az: -10, el: 18, dist: 48 }, lit: 'chart', look: {}, scene: 'chart',
    fig: "Hai năm cạnh nhau",
  },
  {
    kicker: '6.2 · article', title: "Một dòng sông trở lại", sub: "ý chính và điều hỗ trợ nó",
    body: `
      <p class="lede">Main idea and details, on an Article: what it is about, and the details that show it.</p>
      <p>Read this article, written for Atlas (the town and people are hypothetical):</p>
      ${passage(M.ARTICLE.lines, M.ARTICLE.title)}
      <p>Sentence 1 is the past: a black, smelly river with almost no fish. Sentence ${M.ARTICLE.main + 1}, lit red, is the point: ${zh(M.ARTICLE.lines[M.ARTICLE.main])} (After more than ten years of work, the water is clear and the river is the town’s most beautiful place again.) The details (blue) say how: the government closed three paper mills and built a sewage plant; residents formed a volunteer ‘river chief’ team (${zh('河长', 'he2zhang3')}); egrets came back.</p>
      <p>The last line is a quotation, and quotations at the end often restate the main idea in a person’s words: Grandpa Li swam here as a child, and now his grandson can too.</p>
      <p>Note ${zh('又……又……', "you4 … you4 …")} (both … and …): ${zh('又黑又臭')}, black and smelly; and ${zh('经过', 'jing1guo4')} (after, through) for a long process.</p>`,
    cam: { target: [ST.read, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'article', look: {}, scene: 'read',
    fig: "Điểm chính, và nó đã xảy ra thế nào",
  },
  {
    kicker: '6.3 · conversation', title: "Đổi ý", sub: "quan điểm, và cách nó dịch chuyển",
    body: `
      <p class="lede">Determine point of view, perspective, tone or attitude. In a Conversation the attitudes can change before the end.</p>
      ${say(M.TALK, "Nghe cuộc hội thoại")}
      <p>Two classmates (written for Atlas) discuss a plan to ban disposable cups and plastic bags in the cafeteria. In the figure each speaker’s position is a lever: back is against the ban, forward is for it; the speaker talking is red.</p>
      <ul>
        <li>A is for it from the start, with a number: ${zh('一天要用两千多个纸杯')} (over two thousand paper cups a day).</li>
        <li>B objects: ${zh('太麻烦了')} (too much trouble), then concedes, ${zh('这倒是', "zhe4 dao4 shi4")} (that’s true), and agrees with a condition: ${zh('如果食堂能卖便宜的杯子……我就同意')}.</li>
        <li>They end on a joint plan: a suggestion to the student council.</li>
      </ul>
      <p>So ‘How does B’s attitude change?’ has the answer ‘from reluctant to conditionally supportive’. Listen for the turning words: ${zh('这倒是')}, ${zh('可是')}, ${zh('不过')}, ${zh('那好吧')}.</p>`,
    cam: { target: [ST.talk, 1.2, 0], az: -10, el: 30, dist: 32 }, lit: 'stances', look: {}, scene: 'talk',
    fig: "Hai lập trường, một trong hai đang dịch chuyển",
  },
  {
    kicker: '6.4 · synthesis', title: "Hai nguồn, một kết luận", sub: "điều rút ra từ cả hai cùng nhau",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The hardest questions in a two-source set ask what both sources, together, support.</p>
      <p>Source 1, an article (written for Atlas):</p>
      ${passage(M.SYNTH.s1)}
      <p>Source 2, a chart (hypothetical): the share of commuters in one city who cycle to work.</p>
      <table class="data">${M.SYNTH.s2.map(([y, v]) => row(y, `${v}%`)).join('')}</table>
      <p>Neither source says the conclusion alone. The article gives the bike lanes and the health finding; the chart gives the trend. In the figure each feeds a rod (red) into the conclusion: ${zh(M.SYNTH.conclusion)} (${M.SYNTH.en}).</p>
      <p>A conclusion choice is wrong if it goes past the sources (‘cars will soon be banned’), reverses one (‘fewer people cycle’), or rests on one source when the question says both.</p>`,
    cam: { target: [ST.synth, 1, 0.4], az: 0, el: 44, dist: 36 }, lit: 'conclusion', look: {}, scene: 'synth',
    fig: "Hai nguồn đưa vào một kết luận",
  },
  {
    kicker: '6.5 · inference', title: "Điều một thông báo không nói", sub: "ý nghĩa ngầm hiểu từ ngữ cảnh",
    body: `
      <p class="lede">Infer implied meaning through context. Questions begin ‘What is most likely true…?’ or ‘What can be inferred…?’.</p>
      <p>A notice at a scenic area (written for Atlas):</p>
      ${passage(M.NOTICE.lines)}
      <p>It never says ‘you cannot come in’. But line ${M.NOTICE.implied + 1} (red) does the work: ${zh(M.NOTICE.lines[M.NOTICE.implied])} (today’s tickets are all booked), with the daily limit before it. So: ${M.NOTICE.said}. And ${zh('谢谢您的理解')} (thank you for your understanding) is how Chinese notices soften a refusal.</p>
      <p>An inference must follow from the text; it is not a guess about the world. ‘The area is closed tomorrow’ goes against line 4; ‘the area is too crowded to be enjoyable’ is an opinion the notice never gives.</p>`,
    cam: { target: [ST.infer, 2, 0], az: -6, el: 8, dist: 18 }, lit: 'notice', look: {}, scene: 'infer',
    fig: "Dòng ngụ ý đáp án",
  },
  {
    kicker: '6.6 · organizing structures', title: "Vấn đề, nguyên nhân, giải pháp", sub: "một bản tin được xây dựng thế nào",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. News reports about the natural world often follow one shape: a problem, its cause, a solution, a result.</p>
      ${say(M.BUILD.script, "Nghe bản tin", 'report')}
      <p>The report (written for Atlas) is about spring dust storms in northern China and the tree-planting meant to stop them. The figure deals out its parts in order:</p>
      <ol>${M.BUILD.parts.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>Each part has its signal: a cause, ${zh('原因', 'yuan2yin1')} or ${zh('因为')}; a purpose, ${zh('为了解决这个问题', "wei4le5 jie3jue2 zhe4ge5 wen4ti2")} (to solve this problem); a result, ${zh('已经……了')}. A question ‘How is the report organized?’ is answered by naming the parts in order.</p>
      <p>The ‘Green Great Wall’ (${zh('绿色长城')}) is the popular name for the shelter-belt forests planted across northern China since the late 1970s.</p>`,
    cam: { target: [ST.build, 0.6, -0.4], az: -6, el: 50, dist: 22 }, lit: 'parts', look: {}, scene: 'build',
    fig: "Bốn phần của bản tin",
  },
  {
    kicker: '6.7 · connectors', title: "Vừa … thì, chỉ cần, ngoài ra", sub: "thêm ba từ nối",
    body: `
      <p class="lede">Use a variety of grammatical structures. These three join clauses in stories and arguments; the figure lights each connector red in its clause.</p>
      <table class="data">${M.PAIRS.map(g => row(zh(g.s.join(g.a === '除了' ? '' : '，')), pinyin(g.py), g.en)).join('')}</table>
      <ul>
        <li>${zh('一……就……')}: one thing follows at once on another. ${zh('他一回家就打开电脑。')} As soon as he gets home he turns on the computer.</li>
        <li>${zh('只要……就……')}: a condition that is enough. ${zh('只要每个人都做一点儿，环境就会变好。')} As long as everyone does a little, the environment will improve.</li>
        <li>${zh('除了……以外，还/也……')}: besides, adding more. ${zh('除了……以外，都……')}: except, leaving it out. ${zh('除了小王以外，我们都去了。')} Everyone went except Xiao Wang.</li>
      </ul>
      <p>In a Story Narration, ${zh('一……就……')} speeds up action: ${zh('他一看到小树，就跑了过去。')}</p>`,
    cam: { target: [ST.pairs, 0.6, 0.6], az: 0, el: 44, dist: 30 }, lit: 'pairs', look: {}, scene: 'pairs',
    fig: "Hai mệnh đề, được nối",
  },
  {
    kicker: '6.8 · the bei passive', title: "Điều gì đã xảy ra với nó", sub: "被, cho điều được làm với ai đó hoặc cái gì đó",
    body: `
      <p class="lede">Tiếng Trung đặt vật bị tác động lên trước bằng ${zh('被', 'bei4')}, và đó là cách tự nhiên để kể điều đã xảy ra với ai đó trong một câu chuyện, thường là điều không mong muốn.</p>
      <p>Trong hình vẽ, các ô bắt đầu trong một câu ${zh('把')} (người làm đứng trước); rồi cái cây nhỏ (đỏ) chuyển lên đầu và ${zh('把')} trở thành ${zh('被')}:</p>
      <table class="data">${row(zh('大风把小树吹倒了。'), M.BEI.en[0])}${row(zh('小树被大风吹倒了。'), M.BEI.en[1])}</table>
      <ul>
        <li>Khuôn mẫu: vật + ${zh('被')} + người làm + động từ + điều dẫn đến (${zh('吹倒了')}, ${zh('偷走了')}, ${zh('打破了')}). Động từ hiếm khi đứng một mình.</li>
        <li>Có thể bỏ người làm: ${zh('我的自行车被偷了。')} Xe đạp của tôi bị lấy trộm.</li>
        <li>${zh('被')} thường thuật lại điều xấu xảy ra; với tin tốt, tiếng Trung thường dùng câu chủ động.</li>
      </ul>
      <p>${one('小树被大风吹倒了，小明把它绑好了。')} Cái cây nhỏ bị gió thổi nghiêng, và Tiểu Minh đã buộc nó lại: 被 cho điều xảy ra với nó, 把 cho điều cậu làm về nó.</p>`,
    cam: { target: [ST.bei, 0.6, 0.6], az: 0, el: 44, dist: 30 }, lit: 'bei', look: {}, scene: 'bei',
    fig: "Vật bị tác động chuyển lên đầu",
  },
  {
    kicker: '6.9 · organization', title: "Những từ đưa câu chuyện đi", sub: "trước tiên, sau đó, bỗng nhiên, cuối cùng",
    body: `
      <p class="lede">Apply an appropriate organizational structure. A story needs a beginning, a middle and an end, and the scoring guidelines look for ‘clear stages of the story’.</p>
      <p>The figure places a story’s time words along its time line. The two in red turn the plot:</p>
      <table class="data">${M.SEQ.map(w => row(zh(w.zh), pinyin(w.py), w.en)).join('')}</table>
      <ul>
        <li>${zh('先……然后……')} order the steps of an action.</li>
        <li>${zh('突然', 'tu1ran2')} and ${zh('没想到', "mei2 xiang3dao4")} mark the turn, the moment something goes wrong or surprises; every story in four pictures has one.</li>
        <li>${zh('后来', 'hou4lai2')} jumps forward in time (afterwards, later on); ${zh('最后', 'zui4hou4')} brings the end.</li>
      </ul>
      <p>Add a time phrase to the opening and the reader is placed at once: ${zh('上个星期六下午', "shang4 ge5 xing1qi1liu4 xia4wu3")}, ${zh('有一天', "you3 yi4 tian1")}, ${zh('第二天一早', "di4 er4 tian1 yi4 zao3")} (early the next day).</p>`,
    cam: { target: [ST.seq, 1, 0.4], az: 0, el: 36, dist: 46 }, lit: 'timeline', look: {}, scene: 'seq',
    fig: "Dòng thời gian của một câu chuyện",
  },
  {
    kicker: "Bài thi · Kể lại câu chuyện", title: "Kể lại câu chuyện", sub: "bốn bức tranh, một câu chuyện",
    body: `
      <p class="lede">Câu 3 của bài thi: “Dùng cả bốn bức tranh để kể một câu chuyện hoàn chỉnh theo thứ tự các bức tranh.” Nó chiếm 7.5% số điểm và dùng chung 30 phút với bài Trả lời email.</p>
      <p>Bốn bức tranh, như hình vẽ bày ra (được mô tả bằng lời ở đây):</p>
      <ol>${M.STORY.pictures.map(p => `<li>${p}</li>`).join('')}</ol>
      <p>Mỗi bức tranh là một giai đoạn: ${M.STORY.stages.map(([z, en]) => `${zh(z)} (${en})`).join(', ')}. Một câu chuyện đạt điểm tối đa, viết cho Atlas:</p>
      ${both(M.STORY.model)}
      <p>Điều làm nó thành công: mọi bức tranh đều có mặt, theo thứ tự; nó gọi tên các nhân vật và cho họ lời thoại (${zh('爷爷说……')}); các từ chỉ thời gian dẫn dắt nó (${zh('先')}, ${zh('然后')}, ${zh('没想到')}, ${zh('突然')}, ${zh('第二天一早')}, ${zh('后来')}); và nó vượt ra ngoài các bức tranh đến ý nghĩa của chúng, một cậu bé và một cái cây cùng lớn lên. Mức cao nhất của các hướng dẫn chấm điểm: một câu chuyện “vẫn rõ ràng ngay cả khi không có hình”.</p>`,
    cam: { target: [ST.story, 0.6, 0.4], az: 0, el: 50, dist: 70 }, lit: 'pic2', look: {}, scene: 'story',
    fig: "Bốn bức tranh, kể theo thứ tự",
  },
  {
    kicker: "Bài thi · chấm điểm Kể lại câu chuyện", title: "Câu chuyện được chấm thế nào", sub: "tám điểm trong ba hàng",
    body: `
      <p class="lede">Bài Kể lại câu chuyện được chấm theo một thang phân tích, ${M.RUBRIC.reduce((a, r) => a + r[1], 0)} điểm trong ba hàng (CED tr. 115–118). Hình vẽ dựng từng hàng theo từng điểm.</p>
      <table class="data"><tr><th>hàng</th><th>điểm</th><th>mức cao nhất</th></tr>${M.RUBRIC.map(([r, n, t]) => row(r, n, t)).join('')}</table>
      <ul>
        <li><b>Phát triển câu chuyện</b> tụt xuống 2 với một câu chuyện hoàn chỉnh nhưng không có chi tiết hay lời thoại, hoặc bỏ sót một bức tranh; xuống 1 với “chỉ là mô tả các bức tranh” mà không kể.</li>
        <li><b>Tổ chức</b> tính các phương tiện liên kết, “không giới hạn ở những từ cụ thể”: đại từ chỉ ngược lại (${zh('它')}, ${zh('他们')}), liên từ, từ chuyển ý.</li>
        <li><b>Kiểm soát ngôn ngữ</b> chỉ tính lỗi khi chúng cản trở việc hiểu; một câu chuyện với các câu đơn giản, đều rõ ràng, có thể được 2.</li>
      </ul>
      <p>Các lỗi mất điểm thường gặp: mô tả từng bức tranh lần lượt (${zh('第一张图里有……')}) thay vì kể một câu chuyện; quên bức tranh thứ tư; một câu chuyện không có kết thúc. Hãy viết phần kết trước trong dàn ý của bạn.</p>`,
    cam: { target: [ST.rubric, 0.8, 0.4], az: -8, el: 26, dist: 24 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Tám điểm trong ba hàng",
  },
  {
    kicker: '6.12 · written conventions', title: "Gõ đúng chữ", sub: "một pinyin, nhiều chữ",
    body: `
      <p class="lede">Use standard conventions of written language. On the exam you type: you enter pinyin and pick a character from a list, and the list offers several with the same sound.</p>
      <p>In the figure the pinyin (blue) brings up the candidates; the one the sentence needs rises red:</p>
      <table class="data">${M.TYPE.map(t => row(pinyin(t.py), t.cands.map(c => zh(c)).join(' '), zh(t.s.replace('___', t.cands[t.key])), t.why)).join('')}</table>
      <ul>
        <li>${zh('的')}, ${zh('得')}, ${zh('地')} are all ${pinyin('de5')}: ${zh('的')} before a noun (${zh('我的书')}), ${zh('得')} after a verb before how it was done (${zh('跑得快')}), ${zh('地')} before a verb (${zh('慢慢地走')}).</li>
        <li>Type whole words, not single syllables: ${pinyin('zai4jian4')} brings up ${zh('再见')} at once.</li>
        <li>Punctuate in Chinese: the full stop ${zh('。')}, the comma ${zh('，')}, the list comma ${zh('、')}, quotation marks ${zh('“ ”')}.</li>
      </ul>
      <p>A wrong character the reader can still follow costs little; several in a row ‘impede comprehensibility’, which the language-control row does count.</p>`,
    cam: { target: [ST.type, 0.8, 0.6], az: 0, el: 40, dist: 22 }, lit: 'type', look: {}, scene: 'type',
    fig: "Chọn chữ mà câu cần",
  },
  {
    kicker: "Bài thi · cả bài thi", title: "Cả bài thi", sub: "sáu phần, hai phần lớn",
    body: `
      <p class="lede">Khoảng 1 giờ 50 phút, làm bằng máy trên Bluebook từ tháng 5 năm 2027. Hình vẽ dựng mỗi phần thành một cột theo tỉ trọng của nó: tự luận màu xanh lam, trắc nghiệm màu đỏ.</p>
      <table class="data"><tr><th>phần</th><th>phần lớn</th><th>tỉ trọng</th></tr>${M.EXAM.map(e => row(e.q, e.sec, `${e.share}%`)).join('')}</table>
      <p>Chiến lược Phần II, theo con số: nghe có ${M.MC.listening.n} câu trong ${M.MC.listening.minutes} phút, nên khoảng một phút mỗi câu; đọc có ${M.MC.reading.n} câu trong ${M.MC.reading.minutes} phút, hơn một phút một chút mỗi câu.</p>
      <ul>
        <li>Hãy đọc phần giới thiệu của mọi nguồn; nó cho biết ai, ở đâu và loại văn bản nào.</li>
        <li>Hãy đọc năm câu hỏi trước đoạn văn hoặc âm thanh; chúng bằng tiếng Anh, và chúng cho bạn biết cần tìm gì.</li>
        <li>Hãy trả lời mọi câu: trả lời sai không bị trừ điểm.</li>
        <li>Các nguồn có cả chữ giản thể và phồn thể; hãy đọc dạng bạn biết, và giữ một hệ chữ khi gõ.</li>
      </ul>
      <p>Mọi thứ trong cuốn sách này hướng đến một mục tiêu mà CED nêu ngay những trang đầu: giao tiếp, “hiểu và được người khác hiểu”.</p>`,
    cam: { target: [ST.exam + 0.4, 2.2, 0], az: -8, el: 18, dist: 54 }, lit: 'exam', look: {}, scene: 'exam',
    fig: "Sáu phần của bài thi",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Trung Quốc và các nước láng giềng, theo kiểu phù điêu giấy.", facts: () => M.RIVERS.map(r => [r.en, `khoảng ${km(r.km)} km`]) },
  ...Object.fromEntries(M.RIVERS.map(r => [r.key, { text: `${r.en} (${r.zh}), ${r.nick[0]}: ${r.nick[1]}. Được vẽ qua ${r.cities.map(c => c[1]).join(', ')}.`, facts: () => [['length', `khoảng ${km(r.km)} km`]] }])),
  chart: { text: `Lượng điện theo nguồn của một thành phố năm ${M.POWER.years.join(' and ')} (giả định): ${M.POWER.years[0]} màu xanh lam, ${M.POWER.years[1]} màu đỏ.`, facts: () => M.POWER.rows.map(([z, en, a, b]) => [en, `${a}% → ${b}%`]) },
  radio: { text: "Nguồn âm thanh: một phóng viên và một người dân, viết cho Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  article: { text: "Một bài báo viết cho Atlas. Ý chính là câu 2; các chi tiết cho biết dòng sông đã được làm sạch thế nào.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "ý chính và các chi tiết của nó" : p.main > 0.5 && p.back < 0.5 ? "ý chính" : "chưa có gì"]]; } },
  speakers: { text: "Hai bạn cùng lớp trong một cuộc hội thoại viết cho Atlas. Người đang nói được thắp sáng.", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [[`line ${k + 1}`, M.TALK[k][1]]]; } },
  stances: { text: "Lập trường của mỗi người nói về lệnh cấm: kéo về sau là phản đối, đẩy về trước là ủng hộ.", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [['A', M.STANCE[k][0] ? 'for' : 'against'], ['B', M.STANCE[k][1] ? 'for' : 'against']]; } },
  sources: { text: "Hai nguồn viết cho Atlas: một bài báo và một biểu đồ về tỉ lệ người đi làm đạp xe.", facts: () => M.SYNTH.s2.map(([y, v]) => [y, `${v}%`]) },
  conclusion: { text: "Kết luận mà cả hai nguồn cùng nhau ủng hộ.", facts: () => [['conclusion', M.SYNTH.en]] },
  notice: { text: "Một thông báo viết cho Atlas. Nó không bao giờ nói “hôm nay không cho vào”; dòng 3 ngụ ý điều đó.", facts: () => [['implied', M.NOTICE.said]] },
  parts: { text: "Cấu trúc của bản tin: vấn đề, nguyên nhân, giải pháp, kết quả.", facts: () => M.BUILD.parts.map(([z, en]) => [z, en]) },
  pairs: { text: "Hai mệnh đề, được nối bằng một từ nối.", facts: s => { const g = M.PAIRS[M.pairsU(M.U(s, 'pairs')).k]; return [[`${g.a} … ${g.b}`, g.en]]; } },
  bei: { text: "Câu bị động 被: vật bị tác động, 被, người làm, động từ và kết quả của nó.", facts: () => [['把', M.BEI.en[0]], ['被', M.BEI.en[1]]] },
  timeline: { text: "Các từ chỉ thời gian của một câu chuyện, theo thứ tự mà câu chuyện dùng chúng.", facts: () => M.SEQ.map(w => [w.zh, w.en]) },
  ...Object.fromEntries(M.STORY.pictures.map((p, i) => [`pic${i}`, { text: `Bức tranh ${i + 1}: ${p}`, facts: () => [['stage', `${M.STORY.stages[i][0]}: ${M.STORY.stages[i][1]}`]] }])),
  rubric: { text: "Các hướng dẫn chấm điểm của bài Kể lại câu chuyện: 8 điểm trong ba hàng.", facts: () => M.RUBRIC.map(([r, n]) => [r, `${n} points`]) },
  type: { text: "Gõ tiếng Trung: pinyin hiện ra nhiều chữ cùng âm.", facts: s => { const t = M.TYPE[M.typeU(M.U(s, 'type')).k]; return [[pinyin(t.py), t.cands.join(' ')], ['here', t.cands[t.key]]]; } },
  exam: { text: "Bài thi AP Chinese, theo tỉ trọng của điểm số.", facts: () => M.EXAM.map(e => [e.q, `${e.share}%`]) },
};
