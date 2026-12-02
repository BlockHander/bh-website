// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the ad, the emails, the scripts) is written
// for Atlas, set inside lang="zh-Hans" (its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves
// it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's
// wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/zh/js/speech.js';

const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "听") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "第 4 章", title: "科学与技术", sub: "发明如何改变词语、习惯和生活",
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
    fig: "四大发明",
  },
  {
    kicker: '4.1 · cultural products, practices, perspectives', title: "扫码付款", sub: "一种产品，一种实践，以及它们背后的价值观",
    body: `
      <p class="lede">Describe cultural products, practices and perspectives. Technology is culture too: what people adopt, and how fast, says what they value.</p>
      <p>In Chinese cities a market stall, a taxi or a noodle shop shows a printed card with a ${zh(M.PPP[0].zh, M.PPP[0].py)}, a QR code: the <b>product</b> (blue). The <b>practice</b> is ${zh(M.PPP[1].zh, M.PPP[1].py)}: the customer scans it with a phone and pays, for almost anything, often without carrying cash at all. Under both is a <b>perspective</b> (red): ${M.PPP[2].eg}.</p>
      <p>Be careful how you state a perspective. ‘Chinese people love technology’ is a generalization the rubric does not reward; ‘paying by phone spread quickly because it was faster and easier than cash, so people now expect convenience’ links the practice to a value with a reason.</p>
      <p>Useful words: ${zh('付钱', "fu4 qian2")} (pay), ${zh('现金', 'xian4jin1')} (cash), ${zh('方便', 'fang1bian4')} (convenient), ${zh('普遍', 'pu3bian4')} (widespread), ${zh('习惯', 'xi2guan4')} (habit; be used to).</p>`,
    cam: { target: [ST.qr, 1.4, 0], az: -20, el: 38, dist: 36 }, lit: 'perspective', look: {}, scene: 'qr',
    fig: "立足于一种观念的习俗",
  },
  {
    kicker: '4.2 · words from their parts', title: "由部件构成的词", sub: "电脑，手机",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. In Chinese the first cue is inside the word: most words are two characters, and each character keeps a meaning.</p>
      <p>In the figure two parts (blue) slide together into a word (red):</p>
      <table class="data">${M.WORDS.map(w => row(zh(w.word), pinyin(w.py), w.parts.map(([z, en]) => `${zh(z)} ${en}`).join(' + '), w.en)).join('')}</table>
      <p>So an unknown word on the exam is rarely unknown all the way through. ${zh('网')} (net) appears in ${zh('网站', 'wang3zhan4')} (website), ${zh('网友', 'wang3you3')} (online friend), ${zh('上网', "shang4 wang3")} (go online); ${zh('机')} (machine) in ${zh('飞机', 'fei1ji1')} (airplane, ‘flying machine’), ${zh('机器人', 'ji1qi4ren2')} (robot, ‘machine person’).</p>
      <p>Long names shrink to two characters, as ${zh('高速铁路')} becomes ${zh('高铁')}: ${zh('北京大学')} is ${zh('北大')}. When you meet a two-character word you don’t know, ask what each part means, then check the guess against the sentence around it.</p>`,
    cam: { target: [ST.words, 0.8, 0.6], az: 0, el: 40, dist: 26 }, lit: 'word', look: {}, scene: 'words',
    fig: "两个部分组成一个词",
  },
  {
    kicker: '4.3 · words in context', title: "语境中的一个词", sub: "它周围的句子会解释它",
    body: `
      <p class="lede">第二条线索在词的外面。像“网购达人最可能是什么意思？”这样的问题，答案在它前面的句子里。</p>
      <p>读这篇为 Atlas 写的文章（文中的人物是虚构的）：</p>
      ${passage(M.ARTICLE.lines, M.ARTICLE.title)}
      <p>图把最后一句里的新词点成红色：${zh(M.ARTICLE.target)}。它前面的几句话（蓝色）就是线索：刘奶奶学会了在网上买菜，现在还教邻居。它的两个部分也吻合：${zh('网购')}（网上购物）+ ${zh('达人')}（行家，高手）。所以意思是：${M.ARTICLE.guess}。</p>
      <p>要找三种线索：</p>
      <ul>
        <li><b>解释</b>：下一句话说明它的意思（${zh('就是')}，${zh('也就是说')}：就是）。</li>
        <li><b>对比</b>：${zh('以前……现在……')} 或 ${zh('可是')} 告诉你这个词和你认识的某个词意思相反。</li>
        <li><b>举例</b>：${zh('比如')}（比如）列出它的几种情况。</li>
      </ul>
      <p>${zh('“网购达人”')} 外面的引号也是一条线索：汉语写作者会把新词或有玩笑意味的词放进引号里。</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'article', look: {}, scene: 'context',
    fig: "这个词，以及解释它的句子",
  },
  {
    kicker: '4.4 · connecting sources', title: "文章与图表", sub: "哪一行支持哪个论点",
    body: `
      <p class="lede">Connect information within or across sources. In an Article and Chart set, at least one question asks which statement the chart supports, or what one source adds to the other.</p>
      <p>The chart (a hypothetical survey of ${M.LINK.n} adults in one city):</p>
      <table class="data">${M.LINK.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('')}</table>
      <p>The article makes three claims. In the figure each claim (right) is tied in red to the row that supports it (left):</p>
      <ul>${M.LINK.claims.map(([z, en, r]) => `<li>${zh(z)}：${en}。有 ${zh(M.LINK.rows[r][0])} 支持，${M.LINK.rows[r][2]}%。</li>`).join('')}</ul>
      <p>Two traps. A claim can be true and still have no row behind it (the article’s reasons, quotations and predictions are not in a chart). And watch the size words: ${zh('大部分', 'da4bu4fen5')} (most) needs more than half; ${zh('还不太普遍')} (not yet common) fits ${M.LINK.rows[2][2]}%, not ${M.LINK.rows[1][2]}%. Learn the comparisons the article uses: ${zh('A比B多得多')} (A is far more than B).</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 22, dist: 36 }, lit: 'link', look: {}, scene: 'link',
    fig: "每个论点连到它的那一行",
  },
  {
    kicker: '4.5 · audio report', title: "一段音频报道", sub: "一条新的火车线，以及变化的两面",
    body: `
      <p class="lede">Audio Report is a listening task type: a news-style report, often with a voice from someone it affects. Connecting what the reporter says with what the speaker adds is connecting sources again.</p>
      ${say(M.REPORT, "听报道", 'report')}
      <p>The report (written for Atlas) is about a small city and the high-speed train, ${zh('高铁')}. The figure lays out the trip on a time strip: ${M.TRIP.before} hours by bus before (blue), ${M.TRIP.after} hour by train now (red).</p>
      <ul>
        <li>The reporter gives the facts: ${zh(`以前要坐${['零', '一', '两', '三', '四', '五'][M.TRIP.before]}个小时的汽车`)}, now ${zh('只要一个小时')}.</li>
        <li>The commuter gives the effect on one life: ${zh('现在每个周五晚上坐高铁回家')}.</li>
        <li>The last line turns: ${zh('不过')} (however) introduces a downside, a shopkeeper whose business is worse. The word ${zh('反而', "fan3'er2")} (on the contrary) signals the unexpected result.</li>
      </ul>
      <p>Questions on reports like this ask for the main idea, a detail, the speaker’s attitude, and what the last part adds. Listen for the turn words: ${zh('不过')}, ${zh('但是')}, ${zh('反而')}, ${zh('另外')}.</p>`,
    cam: { target: [ST.report - 2, 0.8, 0.4], az: 0, el: 40, dist: 34 }, lit: 'train', look: {}, scene: 'report',
    fig: "五小时，然后一小时",
  },
  {
    kicker: '4.6 · conversation', title: "一段对话", sub: "两个声音，以及他们一致的地方",
    body: `
      <p class="lede">“对话”是五种听力任务类型之一：两个人在交谈，常常是学生。你必须听清谁说了什么。</p>
      ${say(M.TALK, "听对话")}
      <p>两位同学（为 Atlas 编写）谈一个能写作业的 AI 应用。图依次点亮每位说话人，以及正在说的那句话（红色）。</p>
      <ul>
        <li>小美的经历：${zh('它写得很快，可是有好几个地方是错的')}：很快，但有好几处是错的。</li>
        <li>她改成怎么做：${zh('我只是用它帮我检查语法，作文还是自己写的')}：只用来检查语法；作文自己写。</li>
        <li>另一位同学的评价：${zh('既能学习，又不会被老师批评')}：她能学到东西，也不会被批评。${zh('既……又……')}（既……又……）把两个优点连在一起。</li>
      </ul>
      <p>对话题常常以某人的感受或接下来要做什么作结。这里的态度是赞同，用 ${zh('这个办法不错')}（这样好）表示。</p>`,
    cam: { target: [ST.talk, 1.2, 1.2], az: -10, el: 30, dist: 22 }, lit: 'turns', look: {}, scene: 'talk',
    fig: "一句接一句",
  },
  {
    kicker: '4.7 · promotional material', title: "广告是给谁看的？", sub: "读者不一定是使用者",
    body: `
      <p class="lede">Promotional Material asks for the audience and the purpose. In this ad, written for Atlas, the person who reads it and the person who uses the product are not the same.</p>
      ${passage(M.AD.lines)}
      <p>Line ${M.AD.audience + 1} (red) speaks to ${zh('您')}: ${zh(M.AD.lines[M.AD.audience])} (Your parents are getting older and you are not with them: can you be at ease?). The reader is the <b>buyer</b>, ${M.AD.buyer}; the watch is for the <b>user</b> (blue), ${M.AD.user}. The details prove it: ${zh('字大、声音大，老人一学就会')} (big characters, loud sound, older people learn it at once).</p>
      <p>Then the offer: a Spring Festival price of ${M.AD.price} yuan and ${zh('送给父母最好的礼物')}, the best gift for your parents. The ad sells on a perspective: grown children should look after their parents, even from far away.</p>
      <p>Note ${zh('一……就……')}: as soon as … (then) …: ${zh('一学就会')}, learn it and you can do it.</p>`,
    cam: { target: [ST.ad + 1.4, 1.8, 0.4], az: -8, el: 14, dist: 32 }, lit: 'people', look: {}, scene: 'ad',
    fig: "买家和使用者",
  },
  {
    kicker: '4.8 · cohesive devices', title: "成对出现的连接词", sub: "每个分句各用一个",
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
    fig: "两个连接词，两个分句",
  },
  {
    kicker: '4.9 · advice and idioms', title: "建议，以及几个固定短语", sub: "邮件要求的内容，说得自然些",
    body: `
      <p class="lede">Use examples to provide advice or information and to explain opinions. Many Email Response prompts ask for advice; the rubric rewards idiomatic and culturally relevant expressions.</p>
      <p>Ways to give advice, from friendly to careful:</p>
      <table class="data">${M.ADVICE.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>Advice earns its point with an example or a reason: ${zh('我建议你先试用一个星期，因为很多应用第一个星期是免费的。')} (I suggest you try it for a week first, because many apps are free the first week.)</p>
      <p>A few set phrases, shown character by character in the figure:</p>
      <table class="data">${M.IDIOMS.map(i => row(zh(i.zh), pinyin(i.py), i.lit, i.en)).join('')}</table>
      <p>Use them where they fit, not to decorate: ${zh('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')} (Cycling to school is exercise and protects the environment: two gains from one action.) ${one('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')}</p>`,
    cam: { target: [ST.advice, 0.8, 0.6], az: 0, el: 40, dist: 26 }, lit: 'idiom', look: {}, scene: 'advice',
    fig: "一个成语，逐字拆开",
  },
  {
    kicker: '4.10 · register', title: "写给朋友，写给校长", sub: "同一个请求，两种距离",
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
    fig: "对朋友近，对校长远",
  },
  {
    kicker: "考试 · 电子邮件回复", title: "电子邮件回复", sub: "两个请求，两个回答，8 分",
    body: `
      <p class="lede">考试第 4 题：读一封朋友或社区成员发来的邮件，打字回复，<b>两个</b>请求都要回答。它占总分的 7.5%，${M.EMAIL.points} 分，与“故事叙述”共用 30 分钟。</p>
      <p>一封练习邮件（为 Atlas 编写）：</p>
      ${both([`发件人：${M.EMAIL.from}`, `邮件主题：${M.EMAIL.subject}`])}
      ${passage(M.EMAIL.lines)}
      <p>先找出两个请求：${zh('应该有哪些活动？')}（应该有什么活动？）和 ${zh('你愿意帮什么忙？')}（你愿意怎么帮忙？）。图把回答的四个部分依次摆开；两个回答是红色的：</p>
      <ol>${M.EMAIL.parts.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>评分项：${M.EMAIL.rows.map(([r, n]) => `${r.toLowerCase()} ${n}`).join(', ')}。只有两个请求都用相关细节回答，信息展开才得 3 分；一个请求答得好是 2 分。组织要求有问候语和结尾。语言运用包括语体：这是一位老师，所以要用 ${zh('赵老师，您好！')}。</p>
      <p>用两分钟列提纲，写大约二十分钟，剩下的时间检查有没有从拼音候选列表里选错字（${zh('在')} 写成 ${zh('再')}，${zh('的')} 写成 ${zh('得')}）。</p>`,
    cam: { target: [ST.email, 0.6, -0.4], az: -6, el: 50, dist: 24 }, lit: 'email', look: {}, scene: 'email',
    fig: "问候语、两个回答、结尾",
  },
  {
    kicker: "考试 · 自由回答", title: "自由回答部分", sub: "四项任务，占一半分数",
    body: `
      <p class="lede">第一部分是四道题，占总分的 50%，用时 40 到 45 分钟。图把每道题画成一根按所占比例定长的条；其中最适合在这里精确练习的是两项写作任务。</p>
      <table class="data"><tr><th>题目</th><th>部分</th><th>占比</th><th>时间</th></tr>${M.FRQ.map(f => row(f.q, f.part, `${f.share}%`, f.time)).join('')}</table>
      <ul>
        <li><b>项目陈述</b>和<b>项目问答</b>出自你的课程项目：一月公布一个话题，经过调研，把提纲写在你的个人项目提示单上，考试当天可以带着它。</li>
        <li><b>故事叙述</b>讲述四幅图的故事（上一章讲过）；<b>电子邮件回复</b>回答两个请求（前一页）。</li>
        <li>写作任务要打字完成，可以用简体字或繁体字。要练习打拼音并选出正确的字：CED 提醒学生要坚持“练习打字并识别想要的字”。</li>
      </ul>`,
    cam: { target: [ST.exam, 2, 0], az: -8, el: 18, dist: 30 }, lit: 'frq', look: {}, scene: 'exam',
    fig: "四项自由回答任务",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  ...Object.fromEntries(M.FOUR.map((f, i) => [`f${i}`, { text: `${f.en}：${f.zh}，中国学校里讲授的四大发明（四大发明）之一。`, facts: () => [['pinyin', pinyin(f.py)]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}：${p.zh}（${pinyin(p.py)}）。`, facts: () => [['here', p.eg]] }])),
  word: { text: "两个字，各有各的意思，合成一个词。", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.word, `${pinyin(w.py)}: ${w.en}`], ['parts', w.parts.map(p => `${p[0]} ${p[1]}`).join(' + ')]]; } },
  article: { text: "一篇为 Atlas 写的文章。新词在最后一句；它前面的句子解释了它。", facts: () => [[M.ARTICLE.target, M.ARTICLE.guess]] },
  link: { text: `一张图表（对 ${M.LINK.n} 名成年人的假设调查）和一篇文章的论点，每个论点连到支持它的那一行。`, facts: () => M.LINK.rows.map(([z, en, v]) => [en, `${v}%`]) },
  trip: { text: "从一座小城到省会的行程，高速列车开通前后（为 Atlas 编写）。", facts: () => [["坐大巴", `${M.TRIP.before} h`], ["坐火车", `${M.TRIP.after} h`]] },
  train: { text: "同一趟行程，坐高速列车。", facts: () => [['saved', `${M.TRIP.before - M.TRIP.after} h`]] },
  radio: { text: "听力材料：一位记者和一位通勤者，为 Atlas 编写。", facts: () => [['lines', `${M.REPORT.length}`]] },
  speakers: { text: "为 Atlas 而写的一段对话，有两位同学。正在说话的那位亮着。", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [['speaking', M.TALK[k][0] === 'A' ? "同学" : "小美"]]; } },
  turns: { text: "对话的各句，按顺序排列；正在说的那句是红色。", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [[`line ${k + 1}`, M.TALK[k][1]]]; } },
  ad: { text: "一则为 Atlas 写的广告：一款给年长父母用的智能手表，对象是他们的成年子女。", facts: () => [['price', `${M.AD.price} yuan`]] },
  people: { text: "买家读广告；使用者戴手表。", facts: () => [['buyer', M.AD.buyer], ['user', M.AD.user]] },
  glue: { text: "成对的连接词：每个分句各用一个。", facts: s => { const g = M.GLUE[M.glueU(M.U(s, 'glue')).k]; return [[`${g.a} … ${g.b}`, g.en]]; } },
  idiom: { text: "一个固定短语，整体记住。", facts: s => { const i = M.IDIOMS[M.adviceU(M.U(s, 'advice')).k]; return [[i.zh, `${pinyin(i.py)}: ${i.en}`]]; } },
  register: { text: "语体就是距离：对朋友近，对校长远。", facts: () => [['friend', `${M.REG.friend.hi} … ${M.REG.friend.bye}`], ['principal', `${M.REG.formal.hi} … ${M.REG.formal.bye}`]] },
  email: { text: "电子邮件回复的四个部分：问候语、两个回答、结尾。", facts: () => M.EMAIL.rows.map(([r, n]) => [r, `${n} points`]) },
  frq: { text: "第一部分，自由回答：两项来自课程项目的口语任务和两项写作任务。", facts: () => M.FRQ.map(f => [f.q, `${f.share}%`]) },
};
