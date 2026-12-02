// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the ad, the emails, the scripts) is written
// for Atlas, set inside lang="zh-Hans" (its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves
// it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's
// wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/zh-tw/js/speech.js';

const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "聽") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "第 4 章", title: "科學與科技", sub: "發明如何改變詞語、習慣與生活",
    body: `
      <p class="lede">Unit 4 asks what drives discovery, how technology connects people, and what it does to a society: ${zh('科学或科技的进步对社会有什么影响？')} (What is the societal impact of scientific or technological advancements?)</p>
      <p>Chinese schoolbooks open the subject with ${zh('四大发明', "si4 da4 fa1ming2")}, the four great inventions, lit one at a time in the figure: ${M.FOUR.map(f => `${zh(f.zh, f.py)} (${f.en})`).join(', ')}. They are taught as a source of pride and as a lesson in how ideas travel: each spread from China to the rest of the world.</p>
      <p>The unit’s skills are about the words technology brings and the sources that report on it:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues. New technology makes new words, and Chinese builds them from parts you already know.</li>
        <li>Connect information within or across sources: an article and its chart, a report and its interview.</li>
        <li>In writing, register, examples and advice, and cohesive devices, all of which the <b>Email Response</b> scores.</li>
      </ul>
      <p>The task types: Audio Report, Conversation, Article, Article and Chart, and Promotional Material.</p>`,
    cam: { target: [ST.four, 1, 0], az: 0, el: 36, dist: 40 }, lit: 'f0', look: {}, scene: 'four',
    fig: "四大發明",
  },
  {
    kicker: '4.1 · cultural products, practices, perspectives', title: "掃碼付款", sub: "一項產品、一種習俗，以及它們底下的價值",
    body: `
      <p class="lede">Describe cultural products, practices and perspectives. Technology is culture too: what people adopt, and how fast, says what they value.</p>
      <p>In Chinese cities a market stall, a taxi or a noodle shop shows a printed card with a ${zh(M.PPP[0].zh, M.PPP[0].py)}, a QR code: the <b>product</b> (blue). The <b>practice</b> is ${zh(M.PPP[1].zh, M.PPP[1].py)}: the customer scans it with a phone and pays, for almost anything, often without carrying cash at all. Under both is a <b>perspective</b> (red): ${M.PPP[2].eg}.</p>
      <p>Be careful how you state a perspective. ‘Chinese people love technology’ is a generalization the rubric does not reward; ‘paying by phone spread quickly because it was faster and easier than cash, so people now expect convenience’ links the practice to a value with a reason.</p>
      <p>Useful words: ${zh('付钱', "fu4 qian2")} (pay), ${zh('现金', 'xian4jin1')} (cash), ${zh('方便', 'fang1bian4')} (convenient), ${zh('普遍', 'pu3bian4')} (widespread), ${zh('习惯', 'xi2guan4')} (habit; be used to).</p>`,
    cam: { target: [ST.qr, 1.4, 0], az: -20, el: 38, dist: 36 }, lit: 'perspective', look: {}, scene: 'qr',
    fig: "站在觀念之上的習俗",
  },
  {
    kicker: '4.2 · words from their parts', title: "由部分組成的詞", sub: "電腦、手機",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. In Chinese the first cue is inside the word: most words are two characters, and each character keeps a meaning.</p>
      <p>In the figure two parts (blue) slide together into a word (red):</p>
      <table class="data">${M.WORDS.map(w => row(zh(w.word), pinyin(w.py), w.parts.map(([z, en]) => `${zh(z)} ${en}`).join(' + '), w.en)).join('')}</table>
      <p>So an unknown word on the exam is rarely unknown all the way through. ${zh('网')} (net) appears in ${zh('网站', 'wang3zhan4')} (website), ${zh('网友', 'wang3you3')} (online friend), ${zh('上网', "shang4 wang3")} (go online); ${zh('机')} (machine) in ${zh('飞机', 'fei1ji1')} (airplane, ‘flying machine’), ${zh('机器人', 'ji1qi4ren2')} (robot, ‘machine person’).</p>
      <p>Long names shrink to two characters, as ${zh('高速铁路')} becomes ${zh('高铁')}: ${zh('北京大学')} is ${zh('北大')}. When you meet a two-character word you don’t know, ask what each part means, then check the guess against the sentence around it.</p>`,
    cam: { target: [ST.words, 0.8, 0.6], az: 0, el: 40, dist: 26 }, lit: 'word', look: {}, scene: 'words',
    fig: "兩個部分組成一個詞",
  },
  {
    kicker: '4.3 · words in context', title: "上下文中的一個詞", sub: "它周圍的句子會解釋它",
    body: `
      <p class="lede">第二條線索在詞的外面。像「网购达人 最可能是什麼意思？」這樣的問題，答案在它前面的句子裡。</p>
      <p>讀這篇為 Atlas 撰寫的文章（文中人物是假設的）：</p>
      ${passage(M.ARTICLE.lines, M.ARTICLE.title)}
      <p>圖把最後一句裡的新詞（紅色）點亮：${zh(M.ARTICLE.target)}。它前面的幾行（藍色）就是線索：劉奶奶學會了網上買菜，現在還教她的鄰居。它的各部分也吻合：${zh('网购')}（網路購物）+ ${zh('达人')}（行家、高手）。所以：${M.ARTICLE.guess}。</p>
      <p>要找的三種線索：</p>
      <ul>
        <li><b>解釋</b>：下一句說明它的意思（${zh('就是')}，${zh('也就是说')}：也就是）。</li>
        <li><b>對比</b>：${zh('以前……现在……')} 或 ${zh('可是')} 告訴你，這個詞和你認識的某個東西相反。</li>
        <li><b>舉例</b>：${zh('比如')}（例如）列出它的各種情形。</li>
      </ul>
      <p>${zh('“网购达人”')} 外面的引號也是一條線索：中文寫作者會把新詞或帶玩笑意味的詞放進引號裡。</p>
`,
    cam: { target: [ST.context, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'article', look: {}, scene: 'context',
    fig: "這個詞，以及解釋它的句子",
  },
  {
    kicker: '4.4 · connecting sources', title: "文章與圖表", sub: "哪一列支持哪一項主張",
    body: `
      <p class="lede">Connect information within or across sources. In an Article and Chart set, at least one question asks which statement the chart supports, or what one source adds to the other.</p>
      <p>The chart (a hypothetical survey of ${M.LINK.n} adults in one city):</p>
      <table class="data">${M.LINK.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('')}</table>
      <p>The article makes three claims. In the figure each claim (right) is tied in red to the row that supports it (left):</p>
      <ul>${M.LINK.claims.map(([z, en, r]) => `<li>${zh(z)}：${en}。由 ${zh(M.LINK.rows[r][0])} 支持，${M.LINK.rows[r][2]}%。</li>`).join('')}</ul>
      <p>Two traps. A claim can be true and still have no row behind it (the article’s reasons, quotations and predictions are not in a chart). And watch the size words: ${zh('大部分', 'da4bu4fen5')} (most) needs more than half; ${zh('还不太普遍')} (not yet common) fits ${M.LINK.rows[2][2]}%, not ${M.LINK.rows[1][2]}%. Learn the comparisons the article uses: ${zh('A比B多得多')} (A is far more than B).</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 22, dist: 36 }, lit: 'link', look: {}, scene: 'link',
    fig: "每一項主張都連到它的那一列",
  },
  {
    kicker: '4.5 · audio report', title: "一則音訊報導", sub: "一班新火車，以及這項改變的兩面",
    body: `
      <p class="lede">Audio Report is a listening task type: a news-style report, often with a voice from someone it affects. Connecting what the reporter says with what the speaker adds is connecting sources again.</p>
      ${say(M.REPORT, "聽這則報導", 'report')}
      <p>The report (written for Atlas) is about a small city and the high-speed train, ${zh('高铁')}. The figure lays out the trip on a time strip: ${M.TRIP.before} hours by bus before (blue), ${M.TRIP.after} hour by train now (red).</p>
      <ul>
        <li>The reporter gives the facts: ${zh(`以前要坐${['零', '一', '两', '三', '四', '五'][M.TRIP.before]}个小时的汽车`)}, now ${zh('只要一个小时')}.</li>
        <li>The commuter gives the effect on one life: ${zh('现在每个周五晚上坐高铁回家')}.</li>
        <li>The last line turns: ${zh('不过')} (however) introduces a downside, a shopkeeper whose business is worse. The word ${zh('反而', "fan3'er2")} (on the contrary) signals the unexpected result.</li>
      </ul>
      <p>Questions on reports like this ask for the main idea, a detail, the speaker’s attitude, and what the last part adds. Listen for the turn words: ${zh('不过')}, ${zh('但是')}, ${zh('反而')}, ${zh('另外')}.</p>`,
    cam: { target: [ST.report - 2, 0.8, 0.4], az: 0, el: 40, dist: 34 }, lit: 'train', look: {}, scene: 'report',
    fig: "五小時，然後一小時",
  },
  {
    kicker: '4.6 · conversation', title: "一段對話", sub: "兩個聲音，以及他們同意的事",
    body: `
      <p class="lede">對話是五種聽力題型之一：兩個人在說話，常常是學生。你得跟上誰說了什麼。</p>
      ${say(M.TALK, "聽這段對話")}
      <p>兩位同學（為 Atlas 撰寫）談一個會寫作業的 AI 應用程式。圖依序點亮每位說話者，以及正在說的那一句（紅色）。</p>
      <ul>
        <li>小美的經驗：${zh('它写得很快，可是有好几个地方是错的')}：很快，但有好幾處是錯的。</li>
        <li>她改用的做法：${zh('我只是用它帮我检查语法，作文还是自己写的')}：只用來檢查文法；作文她自己寫。</li>
        <li>另一位同學的評斷：${zh('既能学习，又不会被老师批评')}：她能學到東西，也不會被批評。${zh('既……又……')}（既……又……）連接兩個好處。</li>
      </ul>
      <p>對話題的最後常問某人的感受，或他接下來要做什麼。這裡的態度是贊同，由 ${zh('这个办法不错')}（這樣做很好）表現出來。</p>
`,
    cam: { target: [ST.talk, 1.2, 1.2], az: -10, el: 30, dist: 22 }, lit: 'turns', look: {}, scene: 'talk',
    fig: "一輪接一輪",
  },
  {
    kicker: '4.7 · promotional material', title: "廣告是給誰看的？", sub: "讀的人不一定是使用的人",
    body: `
      <p class="lede">Promotional Material asks for the audience and the purpose. In this ad, written for Atlas, the person who reads it and the person who uses the product are not the same.</p>
      ${passage(M.AD.lines)}
      <p>Line ${M.AD.audience + 1} (red) speaks to ${zh('您')}: ${zh(M.AD.lines[M.AD.audience])} (Your parents are getting older and you are not with them: can you be at ease?). The reader is the <b>buyer</b>, ${M.AD.buyer}; the watch is for the <b>user</b> (blue), ${M.AD.user}. The details prove it: ${zh('字大、声音大，老人一学就会')} (big characters, loud sound, older people learn it at once).</p>
      <p>Then the offer: a Spring Festival price of ${M.AD.price} yuan and ${zh('送给父母最好的礼物')}, the best gift for your parents. The ad sells on a perspective: grown children should look after their parents, even from far away.</p>
      <p>Note ${zh('一……就……')}: as soon as … (then) …: ${zh('一学就会')}, learn it and you can do it.</p>`,
    cam: { target: [ST.ad + 1.4, 1.8, 0.4], az: -8, el: 14, dist: 32 }, lit: 'people', look: {}, scene: 'ad',
    fig: "買家與使用者",
  },
  {
    kicker: '4.8 · cohesive devices', title: "成對出現的連接詞", sub: "每個子句各一個",
    body: `
      <p class="lede">Use a variety of cohesive devices. Both writing rubrics give a point for ‘a variety of cohesive devices’, and Chinese connectors often come in pairs, one in each clause.</p>
      <p>In the figure the two connectors (red) drop into place around the clauses (blue):</p>
      <table class="data">${M.GLUE.map(g => row(zh(g.s.join('，')), pinyin(g.py), g.en)).join('')}</table>
      <ul>
        <li>${zh('虽然')} needs its ${zh('但是')} (or ${zh('可是')}); English drops the ‘but’, Chinese keeps it.</li>
        <li>${zh('如果')} pairs with ${zh('就')}, which goes after the subject of the second clause: ${zh('如果明天下雨，我们就不去了')}.</li>
        <li>For the order of an email or a story: ${zh('首先', 'shou3xian1')} (first), ${zh('另外', 'ling4wai4')} (besides), ${zh('然后', 'ran2hou4')} (then), ${zh('总之', 'zong3zhi1')} (in short).</li>
      </ul>
      <p>The rubric counts variety. An email that joins every sentence with ${zh('然后')} has a cohesive device; one that uses ${zh('虽然……但是')}, ${zh('不但……而且')} and ${zh('另外')} has a variety.</p>`,
    cam: { target: [ST.glue, 0.8, 0.6], az: 0, el: 42, dist: 36 }, lit: 'glue', look: {}, scene: 'glue',
    fig: "兩個連接詞，兩個子句",
  },
  {
    kicker: '4.9 · advice and idioms', title: "建議，以及幾個固定說法", sub: "電子郵件要求的內容，自然地說出來",
    body: `
      <p class="lede">Use examples to provide advice or information and to explain opinions. Many Email Response prompts ask for advice; the rubric rewards idiomatic and culturally relevant expressions.</p>
      <p>Ways to give advice, from friendly to careful:</p>
      <table class="data">${M.ADVICE.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>Advice earns its point with an example or a reason: ${zh('我建议你先试用一个星期，因为很多应用第一个星期是免费的。')} (I suggest you try it for a week first, because many apps are free the first week.)</p>
      <p>A few set phrases, shown character by character in the figure:</p>
      <table class="data">${M.IDIOMS.map(i => row(zh(i.zh), pinyin(i.py), i.lit, i.en)).join('')}</table>
      <p>Use them where they fit, not to decorate: ${zh('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')} (Cycling to school is exercise and protects the environment: two gains from one action.) ${one('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')}</p>`,
    cam: { target: [ST.advice, 0.8, 0.6], az: 0, el: 40, dist: 26 }, lit: 'idiom', look: {}, scene: 'advice',
    fig: "逐字拆解的一個成語",
  },
  {
    kicker: '4.10 · register', title: "寫給朋友，寫給校長", sub: "同一個請求，兩種距離",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The Email Response is written to ‘a friend or member of the community’, and the rubric’s language-control row checks that the register fits.</p>
      <p>In the figure the distance is the register: close for a friend, far (red) for a principal.</p>
      <table class="data"><tr><th></th><th>to a friend</th><th>to a principal</th></tr>
        ${row('greeting', zh(M.REG.friend.to + M.REG.friend.hi), zh(M.REG.formal.to + M.REG.formal.hi))}
        ${row('asking', zh(M.REG.friend.ask), zh(M.REG.formal.ask))}
        ${row('closing', zh(M.REG.friend.bye), zh(M.REG.formal.bye))}</table>
      <ul>
        <li>${zh('您')} for the principal, ${zh('你')} for the friend, and keep it: switching between them in one email is a register slip.</li>
        <li>A title, not a name: ${zh('王校长')}, ${zh('李老师')}, ${zh('张阿姨')}. ${zh('尊敬的')} (respected) begins a formal letter.</li>
        <li>${zh('请问')} (may I ask) and ${zh('能否')} (whether it is possible) are the formal ways to ask; ${zh('能不能')} is the everyday one.</li>
        <li>${zh("此致　敬礼")} closes a formal letter (此致 on one line, 敬礼 on the next); ${zh('祝好')} or ${zh('祝你学习进步')} closes a friendly one.</li>
      </ul>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: 0, el: 28, dist: 26 }, lit: 'register', look: {}, scene: 'reg',
    fig: "對朋友近，對校長遠",
  },
  {
    kicker: "考試 · 電子郵件回覆", title: "電子郵件回覆", sub: "兩個請求，兩個回答，8 分",
    body: `
      <p class="lede">考試第 4 題：讀一封朋友或社區成員寄來的電子郵件，打出一封回信，回答它的<b>兩個</b>請求。它占總分的 7.5%，${M.EMAIL.points} 分，並和故事敘述共用 30 分鐘。</p>
      <p>一封練習用的電子郵件（為 Atlas 撰寫）：</p>
      ${both([`发件人：${M.EMAIL.from}`, `邮件主题：${M.EMAIL.subject}`])}
      ${passage(M.EMAIL.lines)}
      <p>先找出兩個請求：${zh('应该有哪些活动？')}（應該有哪些活動？）和 ${zh('你愿意帮什么忙？')}（你願意怎麼幫忙？）。圖依序發出回答的四個部分；兩個回答是紅色：</p>
      <ol>${M.EMAIL.parts.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>評分項目：${M.EMAIL.rows.map(([r, n]) => `${r.toLowerCase()} ${n}`).join(', ')}。訊息發展要兩個請求都用相關的細節回答才拿 3 分；只把一個請求答好是 2 分。組織需要問候語和結尾語。語言控制包含語體：這是一位老師，所以用 ${zh('赵老师，您好！')}。</p>
      <p>計畫兩分鐘，寫約二十分鐘，剩下的時間用來檢查是否從拼音清單裡選錯了字（${zh('在')} 誤成 ${zh('再')}、${zh('的')} 誤成 ${zh('得')}）。</p>
`,
    cam: { target: [ST.email, 0.6, -0.4], az: -6, el: 50, dist: 24 }, lit: 'email', look: {}, scene: 'email',
    fig: "問候、兩個回答、結尾",
  },
  {
    kicker: "考試 · 自由作答", title: "自由作答部分", sub: "四個任務，占一半的分數",
    body: `
      <p class="lede">第一部分是四道題，占總分 50%，時間 40 到 45 分鐘。圖把每一題做成一條表示所占比例的長條；在這裡最能精確練習的，是兩道寫作題。</p>
      <table class="data"><tr><th>題目</th><th>部分</th><th>占比</th><th>時間</th></tr>${M.FRQ.map(f => row(f.q, f.part, `${f.share}%`, f.time)).join('')}</table>
      <ul>
        <li><b>專題簡報</b>和<b>專題問答</b>來自你的課程專題：一個一月公布的題目，你研究它，並把大綱寫進你的個人專題參考資料，考試當天可以使用。</li>
        <li><b>故事敘述</b>要你說出四張圖片的故事（上一章教過）；<b>電子郵件回覆</b>要回答兩個請求（上一頁）。</li>
        <li>寫作題要打字作答，可用簡體或繁體字。要練習打拼音並選出正確的字：課程與考試說明（CED）提醒學生要持續「練習打字並辨認想要的字」。</li>
      </ul>
`,
    cam: { target: [ST.exam, 2, 0], az: -8, el: 18, dist: 30 }, lit: 'frq', look: {}, scene: 'exam',
    fig: "四道自由作答題",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  ...Object.fromEntries(M.FOUR.map((f, i) => [`f${i}`, { text: `${f.en}：${f.zh}，中國學校所教的四大發明（四大发明）之一。`, facts: () => [['pinyin', pinyin(f.py)]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}：${p.zh}（${pinyin(p.py)}）。`, facts: () => [['here', p.eg]] }])),
  word: { text: "兩個字，各有各的意思，組成一個詞。", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.word, `${pinyin(w.py)}: ${w.en}`], ['parts', w.parts.map(p => `${p[0]} ${p[1]}`).join(' + ')]]; } },
  article: { text: "一篇為 Atlas 撰寫的文章。新詞在最後一句；它前面的句子解釋它。", facts: () => [[M.ARTICLE.target, M.ARTICLE.guess]] },
  link: { text: `一張圖表（一項針對 ${M.LINK.n} 位成年人的假設調查）和一篇文章的各項主張，每一項都連到支持它的那一列。`, facts: () => M.LINK.rows.map(([z, en, v]) => [en, `${v}%`]) },
  trip: { text: "從一座小城到省會的路程，高速列車通車前後（為 Atlas 撰寫）。", facts: () => [["搭公車", `${M.TRIP.before} h`], ["搭火車", `${M.TRIP.after} h`]] },
  train: { text: "同一趟路程，改搭高速列車。", facts: () => [['saved', `${M.TRIP.before - M.TRIP.after} h`]] },
  radio: { text: "聽力資料：一位記者和一位通勤者，為 Atlas 撰寫。", facts: () => [['lines', `${M.REPORT.length}`]] },
  speakers: { text: "兩位同學的對話，為 Atlas 撰寫。正在說話的那位亮起。", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [['speaking', M.TALK[k][0] === 'A' ? "同學" : "小美"]]; } },
  turns: { text: "對話的每一句，依序排列；正在說的那一句是紅色。", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [[`line ${k + 1}`, M.TALK[k][1]]]; } },
  ad: { text: "一則為 Atlas 撰寫的廣告：給年長父母的智慧手錶，對象是他們的成年子女。", facts: () => [['price', `${M.AD.price} yuan`]] },
  people: { text: "買家讀廣告；使用者戴手錶。", facts: () => [['buyer', M.AD.buyer], ['user', M.AD.user]] },
  glue: { text: "成對的連接詞：每個子句各一個。", facts: s => { const g = M.GLUE[M.glueU(M.U(s, 'glue')).k]; return [[`${g.a} … ${g.b}`, g.en]]; } },
  idiom: { text: "一個固定說法，整個學起來。", facts: s => { const i = M.IDIOMS[M.adviceU(M.U(s, 'advice')).k]; return [[i.zh, `${pinyin(i.py)}: ${i.en}`]]; } },
  register: { text: "語體就是距離：對朋友近，對校長遠。", facts: () => [['friend', `${M.REG.friend.hi} … ${M.REG.friend.bye}`], ['principal', `${M.REG.formal.hi} … ${M.REG.formal.bye}`]] },
  email: { text: "電子郵件回覆的四個部分：問候、兩個回答、結尾。", facts: () => M.EMAIL.rows.map(([r, n]) => [r, `${n} points`]) },
  frq: { text: "第一部分，自由作答：兩道出自課程專題的口說題，和兩道寫作題。", facts: () => M.FRQ.map(f => [f.q, `${f.share}%`]) },
};
