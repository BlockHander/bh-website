// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the notice, the stories, the scripts) is
// written for Atlas, set inside lang="zh-Hans" (its traditional form, from ../hant.js, in lang="zh-Hant") so translation
// leaves it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the
// CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/zh/js/speech.js';

const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "听") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const km = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第 6 章", title: "全球背景", sub: "一个社区、它的河流，以及更广阔的世界",
    body: `
      <p class="lede">The last unit asks how the world reaches into Chinese-speaking communities, and what one person can do about it.</p>
      <p>Its essential questions, in the CED’s Chinese: ${zh('全球性现象怎样影响讲中文的社区？')} (How do global phenomena impact Chinese-speaking communities?) ${zh('在了解和回应全球性现象方面，个人有什么作用？')} (What role do individuals play in understanding and responding to them?) ${zh('复杂的问题怎样影响一个社会的文化？')} (How do complex issues affect a society’s culture?)</p>
      <p>The figure draws China’s two great rivers from source to sea. ${M.RIVERS.map(r => `${zh(r.zh, r.py)}，${r.en}，长约${km(r.km)}公里`).join('; ')}. The Yangtze is the longest river in China, and ${zh('长江')} means simply ‘the long river’; the Yellow River, second, is called ${zh('母亲河', "mu3qin1 he2")}, the mother river, because Chinese civilization grew up along it. Cities, farms, dams and floods along both are the stuff of this unit’s contexts: the natural world, history, policy and planning, transportation, global communication.</p>
      <p>The skills are all of them at once: every interpretive skill and, in writing, the <b>Story Narration</b>, taught in full here.</p>`,
    cam: { target: [ST.rivers + 1, 0, -5], az: 0, el: 64, dist: 56 }, lit: 'yellow', look: {}, scene: 'rivers',
    fig: "长江与黄河",
  },
  {
    kicker: '6.1 · audio and chart', title: "当年与现在", sub: "一幅两个年份的图表，以及一则关于它的报道",
    body: `
      <p class="lede">Identify data points, patterns and trends. A chart with two years asks you to read change, not just size.</p>
      <p>The chart (${M.POWER.place}):</p>
      <table class="data"><tr><th>${zh(M.POWER.title)}</th><th></th><th>${M.POWER.years[0]}</th><th>${M.POWER.years[1]}</th></tr>${M.POWER.rows.map(([z, en, a, b]) => row(zh(z), en, `${a}%`, `${b}%`)).join('')}</table>
      <p>The report (written for Atlas):</p>
      ${say(M.REPORT, "听报道", 'report')}
      <p>Match the words to the numbers. ${zh('三分之二以上')} (over two thirds) is coal’s ${M.POWER.rows[0][2]}% in ${M.POWER.years[0]}; ${zh('不到一半')} (under half) is its ${M.POWER.rows[0][3]}% now. ${zh('增加得最快')} (grew fastest) points to solar (red), ${M.POWER.rows[3][2]}% to ${M.POWER.rows[3][3]}%, and wind. Then the report adds what no chart can: a family’s lower bills, and an expert’s caution that sun and wind depend on the weather.</p>
      <p>Trend words: ${zh('增加', 'zeng1jia1')}, ${zh('减少', 'jian3shao3')}, ${zh('提高', 'ti2gao1')} (rise), ${zh('下降', 'xia4jiang4')} (fall), ${zh('翻了一番', "fan1 le5 yi4 fan1")} (doubled), ${zh('变化不大', "bian4hua4 bu2 da4")} (little change).</p>`,
    cam: { target: [ST.chart - 1.5, 2, 0], az: -10, el: 18, dist: 48 }, lit: 'chart', look: {}, scene: 'chart',
    fig: "两个年份并排",
  },
  {
    kicker: '6.2 · article', title: "一条重新回来的河", sub: "主旨以及支撑它的内容",
    body: `
      <p class="lede">Main idea and details, on an Article: what it is about, and the details that show it.</p>
      <p>Read this article, written for Atlas (the town and people are hypothetical):</p>
      ${passage(M.ARTICLE.lines, M.ARTICLE.title)}
      <p>Sentence 1 is the past: a black, smelly river with almost no fish. Sentence ${M.ARTICLE.main + 1}, lit red, is the point: ${zh(M.ARTICLE.lines[M.ARTICLE.main])} (After more than ten years of work, the water is clear and the river is the town’s most beautiful place again.) The details (blue) say how: the government closed three paper mills and built a sewage plant; residents formed a volunteer ‘river chief’ team (${zh('河长', 'he2zhang3')}); egrets came back.</p>
      <p>The last line is a quotation, and quotations at the end often restate the main idea in a person’s words: Grandpa Li swam here as a child, and now his grandson can too.</p>
      <p>Note ${zh('又……又……', "you4 … you4 …")} (both … and …): ${zh('又黑又臭')}, black and smelly; and ${zh('经过', 'jing1guo4')} (after, through) for a long process.</p>`,
    cam: { target: [ST.read, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'article', look: {}, scene: 'read',
    fig: "重点，以及它是怎样做到的",
  },
  {
    kicker: '6.3 · conversation', title: "改变主意", sub: "观点，以及它怎样变化",
    body: `
      <p class="lede">Determine point of view, perspective, tone or attitude. In a Conversation the attitudes can change before the end.</p>
      ${say(M.TALK, "听对话")}
      <p>Two classmates (written for Atlas) discuss a plan to ban disposable cups and plastic bags in the cafeteria. In the figure each speaker’s position is a lever: back is against the ban, forward is for it; the speaker talking is red.</p>
      <ul>
        <li>A is for it from the start, with a number: ${zh('一天要用两千多个纸杯')} (over two thousand paper cups a day).</li>
        <li>B objects: ${zh('太麻烦了')} (too much trouble), then concedes, ${zh('这倒是', "zhe4 dao4 shi4")} (that’s true), and agrees with a condition: ${zh('如果食堂能卖便宜的杯子……我就同意')}.</li>
        <li>They end on a joint plan: a suggestion to the student council.</li>
      </ul>
      <p>So ‘How does B’s attitude change?’ has the answer ‘from reluctant to conditionally supportive’. Listen for the turning words: ${zh('这倒是')}, ${zh('可是')}, ${zh('不过')}, ${zh('那好吧')}.</p>`,
    cam: { target: [ST.talk, 1.2, 0], az: -10, el: 30, dist: 32 }, lit: 'stances', look: {}, scene: 'talk',
    fig: "两种立场，其中一种在变",
  },
  {
    kicker: '6.4 · synthesis', title: "两份材料，一个结论", sub: "两者合起来能得出什么",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The hardest questions in a two-source set ask what both sources, together, support.</p>
      <p>Source 1, an article (written for Atlas):</p>
      ${passage(M.SYNTH.s1)}
      <p>Source 2, a chart (hypothetical): the share of commuters in one city who cycle to work.</p>
      <table class="data">${M.SYNTH.s2.map(([y, v]) => row(y, `${v}%`)).join('')}</table>
      <p>Neither source says the conclusion alone. The article gives the bike lanes and the health finding; the chart gives the trend. In the figure each feeds a rod (red) into the conclusion: ${zh(M.SYNTH.conclusion)} (${M.SYNTH.en}).</p>
      <p>A conclusion choice is wrong if it goes past the sources (‘cars will soon be banned’), reverses one (‘fewer people cycle’), or rests on one source when the question says both.</p>`,
    cam: { target: [ST.synth, 1, 0.4], az: 0, el: 44, dist: 36 }, lit: 'conclusion', look: {}, scene: 'synth',
    fig: "两份材料汇入一个结论",
  },
  {
    kicker: '6.5 · inference', title: "通知没有说的话", sub: "从上下文推出隐含的意思",
    body: `
      <p class="lede">Infer implied meaning through context. Questions begin ‘What is most likely true…?’ or ‘What can be inferred…?’.</p>
      <p>A notice at a scenic area (written for Atlas):</p>
      ${passage(M.NOTICE.lines)}
      <p>It never says ‘you cannot come in’. But line ${M.NOTICE.implied + 1} (red) does the work: ${zh(M.NOTICE.lines[M.NOTICE.implied])} (today’s tickets are all booked), with the daily limit before it. So: ${M.NOTICE.said}. And ${zh('谢谢您的理解')} (thank you for your understanding) is how Chinese notices soften a refusal.</p>
      <p>An inference must follow from the text; it is not a guess about the world. ‘The area is closed tomorrow’ goes against line 4; ‘the area is too crowded to be enjoyable’ is an opinion the notice never gives.</p>`,
    cam: { target: [ST.infer, 2, 0], az: -6, el: 8, dist: 18 }, lit: 'notice', look: {}, scene: 'infer',
    fig: "暗示答案的那一行",
  },
  {
    kicker: '6.6 · organizing structures', title: "问题、原因、解决办法", sub: "一篇报道是怎样搭起来的",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. News reports about the natural world often follow one shape: a problem, its cause, a solution, a result.</p>
      ${say(M.BUILD.script, "听报道", 'report')}
      <p>The report (written for Atlas) is about spring dust storms in northern China and the tree-planting meant to stop them. The figure deals out its parts in order:</p>
      <ol>${M.BUILD.parts.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>Each part has its signal: a cause, ${zh('原因', 'yuan2yin1')} or ${zh('因为')}; a purpose, ${zh('为了解决这个问题', "wei4le5 jie3jue2 zhe4ge5 wen4ti2")} (to solve this problem); a result, ${zh('已经……了')}. A question ‘How is the report organized?’ is answered by naming the parts in order.</p>
      <p>The ‘Green Great Wall’ (${zh('绿色长城')}) is the popular name for the shelter-belt forests planted across northern China since the late 1970s.</p>`,
    cam: { target: [ST.build, 0.6, -0.4], az: -6, el: 50, dist: 22 }, lit: 'parts', look: {}, scene: 'build',
    fig: "这篇报道的四个部分",
  },
  {
    kicker: '6.7 · connectors', title: "一……就……、只要……就……、除了……以外", sub: "再学三个关联词",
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
    fig: "两个分句，被连接起来",
  },
  {
    kicker: '6.8 · the bei passive', title: "它遭遇了什么", sub: "被，用于某物或某人被怎样处理",
    body: `
      <p class="lede">汉语用${zh('被', 'bei4')}把受影响的事物放在前面，这是在故事里讲某人遭遇了什么的自然方式，常常是不愉快的事。</p>
      <p>图中，方块起初是一个${zh('把')}句（做事的人在前）；然后小树（红色）移到前面，${zh('把')}变成了${zh('被')}：</p>
      <table class="data">${row(zh('大风把小树吹倒了。'), M.BEI.en[0])}${row(zh('小树被大风吹倒了。'), M.BEI.en[1])}</table>
      <ul>
        <li>句式：事物 + ${zh('被')} + 施事者 + 动词 + 结果（${zh('吹倒了')}、${zh('偷走了')}、${zh('打破了')}）。动词很少单独出现。</li>
        <li>施事者可以省略：${zh('我的自行车被偷了。')} 我的自行车被偷了。</li>
        <li>${zh('被')}通常是报告发生了坏事；报道好消息时，汉语倾向于用主动句。</li>
      </ul>
      <p>${one('小树被大风吹倒了，小明把它绑好了。')} 小树被吹倒了，小明把它绑了起来：被用于它遭遇了什么，把用于他对此做了什么。</p>`,
    cam: { target: [ST.bei, 0.6, 0.6], az: 0, el: 44, dist: 30 }, lit: 'bei', look: {}, scene: 'bei',
    fig: "受影响的事物移到前面",
  },
  {
    kicker: '6.9 · organization', title: "推动故事的词", sub: "先、然后、突然、最后",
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
    fig: "一个故事的时间线",
  },
  {
    kicker: "考试 · 故事叙述", title: "故事叙述", sub: "四幅图，一个故事",
    body: `
      <p class="lede">考试第3题：“Use all four pictures to narrate a complete story that follows the order of the pictures.”它占分数的7.5%，与电子邮件回复共用30分钟。</p>
      <p>四幅图，按图中摆出的样子（这里用文字描述）：</p>
      <ol>${M.STORY.pictures.map(p => `<li>${p}</li>`).join('')}</ol>
      <p>每幅图是一个阶段：${M.STORY.stages.map(([z, en]) => `${zh(z)} (${en})`).join(', ')}。一篇得满分的故事，为 Atlas 而写：</p>
      ${both(M.STORY.model)}
      <p>它为什么成功：每幅图都在里面，而且按顺序；它给人物起了名字并让他们说话（${zh('爷爷说……')}）；时间词承载着故事（${zh('先')}、${zh('然后')}、${zh('没想到')}、${zh('突然')}、${zh('第二天一早')}、${zh('后来')}）；而且它超出了图画，写到了它们的意义，一个男孩和一棵树一起长大。评分指南的最高一级：一个“即使没有图片也清楚”的故事。</p>`,
    cam: { target: [ST.story, 0.6, 0.4], az: 0, el: 50, dist: 70 }, lit: 'pic2', look: {}, scene: 'story',
    fig: "四幅图，按顺序讲述",
  },
  {
    kicker: "考试 · 故事叙述的评分", title: "故事怎样评分", sub: "三行里的八个得分点",
    body: `
      <p class="lede">故事叙述按分项评分标准打分，三行共${M.RUBRIC.reduce((a, r) => a + r[1], 0)}分（CED第115–118页）。图中逐个得分点地构建每一行。</p>
      <table class="data"><tr><th>评分项</th><th>分数</th><th>最高一级</th></tr>${M.RUBRIC.map(([r, n, t]) => row(r, n, t)).join('')}</table>
      <ul>
        <li><b>叙事展开</b>：故事完整但没有细节或对话，或漏掉了一幅图，降到2分；只有“对图画的描述”而没有叙述，降到1分。</li>
        <li><b>组织</b>计入衔接手段，“不限于特定的词”：回指的代词（${zh('它')}、${zh('他们')}）、连词、过渡。</li>
        <li><b>语言控制</b>只在错误妨碍理解时才计入；句子简单但都清楚的故事，也能得2分。</li>
      </ul>
      <p>常见的失分：逐幅描述每张图（${zh('第一张图里有……')}）而不是讲一个故事；忘了第四幅图；故事没有结尾。在你的计划里先写结尾。</p>`,
    cam: { target: [ST.rubric, 0.8, 0.4], az: -8, el: 26, dist: 24 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "三行里的八个得分点",
  },
  {
    kicker: '6.12 · written conventions', title: "打出正确的字", sub: "一个拼音，几个汉字",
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
    fig: "选出句子需要的那个字",
  },
  {
    kicker: "考试 · 整场考试", title: "整场考试", sub: "六个部分，两个部分（节）",
    body: `
      <p class="lede">大约1小时50分钟，2027年5月起在 Bluebook 上数字化进行。图中把每个部分立成一根按其所占比例画的柱子：自由回答为蓝色，选择题为红色。</p>
      <table class="data"><tr><th>部分</th><th>节</th><th>占比</th></tr>${M.EXAM.map(e => row(e.q, e.sec, `${e.share}%`)).join('')}</table>
      <p>第二部分的策略，用数字说话：听力是${M.MC.listening.minutes}分钟${M.MC.listening.n}道题，所以每题约一分钟；阅读是${M.MC.reading.minutes}分钟${M.MC.reading.n}道题，每题略多于一分钟。</p>
      <ul>
        <li>读每段材料的引导语；它会告诉你是谁、在哪里，以及是什么类型的文本。</li>
        <li>在读短文或听音频之前，先读五个问题；它们是用英语写的，会告诉你要找什么。</li>
        <li>每道题都要作答：答错不扣分。</li>
        <li>材料同时给出简体和繁体字；读你认识的那一种，打字时只用一种字形。</li>
      </ul>
      <p>这本书里的一切都指向CED在开头几页点明的一个目标：交流，“理解别人，也被别人理解”。</p>`,
    cam: { target: [ST.exam + 0.4, 2.2, 0], az: -8, el: 18, dist: 54 }, lit: 'exam', look: {}, scene: 'exam',
    fig: "考试的六个部分",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "中国及其邻国，纸浮雕。", facts: () => M.RIVERS.map(r => [r.en, `约${km(r.km)}公里`]) },
  ...Object.fromEntries(M.RIVERS.map(r => [r.key, { text: `${r.en}（${r.zh}），${r.nick[0]}：${r.nick[1]}。画经${r.cities.map(c => c[1]).join(', ')}。`, facts: () => [['length', `约${km(r.km)}公里`]] }])),
  chart: { text: `一座城市${M.POWER.years.join(' and ')}按来源划分的电力（假设数据）：${M.POWER.years[0]}为蓝色，${M.POWER.years[1]}为红色。`, facts: () => M.POWER.rows.map(([z, en, a, b]) => [en, `${a}% → ${b}%`]) },
  radio: { text: "音频材料：一位记者和一位居民，为 Atlas 而写。", facts: () => [['lines', `${M.REPORT.length}`]] },
  article: { text: "为 Atlas 而写的一篇文章。主旨是第2句；细节说明了这条河是怎样被治理干净的。", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "主旨及其细节" : p.main > 0.5 && p.back < 0.5 ? "主旨" : "还没有"]]; } },
  speakers: { text: "为 Atlas 而写的一段对话，有两位同学。正在说话的那位亮着。", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [[`line ${k + 1}`, M.TALK[k][1]]]; } },
  stances: { text: "每位说话人对禁用的立场：往后是反对，往前是赞成。", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [['A', M.STANCE[k][0] ? 'for' : 'against'], ['B', M.STANCE[k][1] ? 'for' : 'against']]; } },
  sources: { text: "为 Atlas 而写的两份材料：一篇文章和一幅骑车通勤者比例的图表。", facts: () => M.SYNTH.s2.map(([y, v]) => [y, `${v}%`]) },
  conclusion: { text: "两份材料合起来支持的结论。", facts: () => [['conclusion', M.SYNTH.en]] },
  notice: { text: "为 Atlas 而写的一则通知。它从没说“今天禁止入内”；第3行暗示了这一点。", facts: () => [['implied', M.NOTICE.said]] },
  parts: { text: "这篇报道的结构：问题、原因、解决办法、结果。", facts: () => M.BUILD.parts.map(([z, en]) => [z, en]) },
  pairs: { text: "两个分句，由一个关联词连接。", facts: s => { const g = M.PAIRS[M.pairsU(M.U(s, 'pairs')).k]; return [[`${g.a} … ${g.b}`, g.en]]; } },
  bei: { text: "“被”字句：受影响的事物、被、施事者、动词及其结果。", facts: () => [['把', M.BEI.en[0]], ['被', M.BEI.en[1]]] },
  timeline: { text: "一个故事的时间词，按故事使用它们的顺序。", facts: () => M.SEQ.map(w => [w.zh, w.en]) },
  ...Object.fromEntries(M.STORY.pictures.map((p, i) => [`pic${i}`, { text: `图${i + 1}：${p}`, facts: () => [['stage', `${M.STORY.stages[i][0]}: ${M.STORY.stages[i][1]}`]] }])),
  rubric: { text: "故事叙述的评分指南：三行共8分。", facts: () => M.RUBRIC.map(([r, n]) => [r, `${n} points`]) },
  type: { text: "打汉字：拼音带出几个读音相同的字。", facts: s => { const t = M.TYPE[M.typeU(M.U(s, 'type')).k]; return [[pinyin(t.py), t.cands.join(' ')], ['here', t.cands[t.key]]]; } },
  exam: { text: "AP汉语考试，按所占分数的比例。", facts: () => M.EXAM.map(e => [e.q, `${e.share}%`]) },
};
