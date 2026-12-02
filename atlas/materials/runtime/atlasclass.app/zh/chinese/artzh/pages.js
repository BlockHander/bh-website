// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the poem, the scripts) is set inside
// lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it alone, and
// voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; sources are in model.js's
// header. The CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage } from '../hant.js';
import { listen } from '/zh/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "听") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const R = M.VISITS.rows;

export const PAGES = [
  {
    kicker: "第 3 章", title: "艺术与创意", sub: "一个社群创造、保存和展示的东西",
    body: `
      <p class="lede">Unit 3 asks how art shapes daily life, and what a community’s art says about what it values.</p>
      <p>The CED frames the unit with four questions:</p>
      <ul>${M.QUESTIONS.map(([z, en]) => `<li>${zh(z)} ${en}</li>`).join('')}</ul>
      <p>The figure pins four places on UNESCO’s World Heritage List for their art and architecture:</p>
      <table class="data">${M.SITES.map(s => row(zh(s.zh), pinyin(s.py), `${s.en}, ${s.where}: ${s.what}`, `${s.year}`)).join('')}</table>
      <p>Living arts are on UNESCO’s list of intangible heritage too: ${M.ICH.map(([z, en, y]) => `${zh(z)} (${en}, ${y})`).join(', ')}. The unit’s contexts run from these to fashion and design, literature, and the performing arts.</p>
      <p>The skills it practises: reading data and trends, seeing how a text or talk is built, and, for the Project Presentation, organizing a talk with cohesive devices, using culturally relevant expressions, and researching real examples.</p>`,
    cam: { target: [ST.map + 2, 0, 2], az: 0, el: 64, dist: 92 }, lit: 's0', look: {}, scene: 'map',
    fig: "四处艺术遗产",
  },
  {
    kicker: '3.1 · products, practices, perspectives', title: "倒贴的“福”", sub: "一扇新年的门，三种读法",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art in daily life is full of them.</p>
      <p>Before the Spring Festival, families decorate their doors and windows. The <b>products</b> (blue) are the decorations: a red paper diamond with ${zh('福', 'fu2')} (good fortune) brushed on it, and paper-cuts for the windows, ${zh('窗花', 'chuang1hua1')}. Chinese paper-cut was inscribed on UNESCO’s intangible heritage list in ${M.ICH[0][2]}.</p>
      <p>The <b>practice</b>: many families paste the ${zh('福')} <i>upside down</i>, as the figure turns it. Why? The <b>perspective</b> (red) is in a pun. Upside down is ${zh('倒', 'dao4')}; arrived is ${zh('到', 'dao4')}: the same sound. ${zh('福倒了', "fu2 dao4 le5")} (fortune is upside down) sounds like ${zh('福到了', "fu2 dao4 le5")} (fortune has arrived). The door is a wish that the new year brings good fortune to the household.</p>
      <p>On the Project Presentation this is the move that earns cultural understanding: not ‘they put 福 on the door’ (a description), but why it is upside down, and what that says the family hopes for.</p>`,
    cam: { target: [ST.ppp - 0.8, 2.4, 0], az: -14, el: 16, dist: 32 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "福倒了，福到了",
  },
  {
    kicker: '3.2 · data points', title: "读图表", sub: "文章与图表：题目要的那个数字",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Article and Chart is a reading task type: a text and a chart on one topic.</p>
      <p>The chart (a city museum, hypothetical): ${zh(M.VISITS.title)}. ${zh('万', 'wan4')} is ten thousand, and ${zh('人次', 'ren2ci4')} counts visits, not people (one person visiting twice is two).</p>
      <table class="data"><tr>${R.map(([y]) => `<th>${y}</th>`).join('')}</tr><tr>${R.map(([, v]) => `<td>${v}</td>`).join('')}</tr></table>
      <p>The article beside it (written for Atlas):</p>
      ${passage(M.ARTICLE, '博物馆的新观众')}
      <p>The figure lights the two bars the article compares. ${R[M.LOW][0]} is the lowest, ${R[M.LOW][1]}; ${R[M.HIGH][0]} the highest, ${R[M.HIGH][1]}: ${zh('四倍', "si4 bei4")}, ${M.TIMES} times as many. Careful with ${zh('倍')}: ${zh('是……的四倍')} means four times as many; ${zh('增加了三倍')} usually means it grew by three times, to four times as many.</p>
      <p>Questions mix the sources: the chart gives the number, the article gives the reason (${zh('夜游博物馆')}: the museum opened in the evenings). And ${zh('一下子', 'yi2xia4zi5')}, all at once, is the article’s word for the jump in ${R[4][0]}.</p>`,
    cam: { target: [ST.bars, 2.6, 0], az: -10, el: 16, dist: 44 }, lit: 'low', look: {}, scene: 'bars',
    fig: "参观人数最少，以及多出四倍",
  },
  {
    kicker: '3.3 · trends', title: "描述一种趋势", sub: "一段带有数字的音频报道",
    body: `
      <p class="lede">音频报道常常带有数字，题目会问什么变了、变了多少。图中描出了报道所描述的趋势（红色）。</p>
      <p>听这段报道（为 Atlas 而写；数字为假设）：</p>
      ${say(M.REPORT, "听报道", 'report')}
      <table class="data"><tr>${M.TREND.rows.map(([y]) => `<th>${y}</th>`).join('')}</tr><tr>${M.TREND.rows.map(([, v]) => `<td>${v}%</td>`).join('')}</tr></table>
      <p>从${M.TREND.rows[0][1]}%到${M.TREND.rows.at(-1)[1]}%：${zh('翻了一番', "fan1 le5 yi4 fan1")}，翻了一番。唯一的下降（${zh('下降', 'xia4jiang4')}）是${M.TREND.rows[2][0]}，报道也给出了原因：停课了（${zh('停课', 'ting2ke4')}）。</p>
      <p>表示变化的词：</p>
      <table class="data">${M.WORDS.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>百分数说成“百分之几”：${zh('百分之三十')}是30%。CED指出，图表在课程早期很难，“因为学生不懂这些词汇”：先学这些词，再看数字。</p>`,
    cam: { target: [ST.trend, 2.8, 0], az: 0, el: 6, dist: 28 }, lit: 'traced', look: {}, scene: 'trend',
    fig: "翻了一番，中间有一次回落",
  },
  {
    kicker: '3.4 · organizing structures', title: "一场演讲是怎样搭起来的", sub: "一场陈述：首先、其次、最后、总之",
    body: `
      <p class="lede">Identify organizing and/or rhetorical structures. Presentation is a listening task type: a talk, often by a student, and questions on how it is organized.</p>
      <p>Listen to a student’s talk on Peking opera masks, ${zh('京剧脸谱', "Jing1ju4 lian3pu3")} (written for Atlas):</p>
      ${say(M.TALK, "听陈述", 'lecture')}
      <p>The figure deals out its five parts as the talk reaches each one:</p>
      <table class="data">${M.PARTS.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>The middle point is the masks themselves. The colours tell the audience who a character is:</p>
      <table class="data">${M.MASKS.map(([z, en, means, who]) => row(zh(z), en, means, zh(who))).join('')}</table>
      <p>Structure questions ask what the speaker does first, how the points are ordered, or what an example is for (${zh('比如', 'bi3ru2')}: for example, introduces evidence). The words that open each part are the map: listen for them, and use them yourself.</p>`,
    cam: { target: [ST.talk, 1, 0], az: -8, el: 46, dist: 30 }, lit: 'parts', look: {}, scene: 'talk',
    fig: "五个部分，依次出现",
  },
  {
    kicker: '3.5 · cohesive devices', title: "连接各个想法", sub: "成对出现的关联词",
    body: `
      <p class="lede">Use a variety of cohesive devices. The CED warns that students lean on ‘and, but, and because’; Chinese connectors often come in pairs, one in each clause, and using them well is what the organization rows reward.</p>
      <p>The figure lifts the pair (red) around its two clauses:</p>
      <table class="data">${M.LINKS.map(l => row(zh(`${l.a}……${l.b}`), pinyin(l.py), l.en, zh(l.s))).join('')}</table>
      <ul>
        <li>The second word cannot be dropped as English drops it: ${zh('虽然……但是')} keeps both, where English says only although.</li>
        <li>With one subject, the first connector follows it: ${zh('她不但会画画……')}. With two subjects, it goes first: ${zh('不但她会画画，而且她的哥哥也会。')}</li>
        <li>For a sequence of points: ${zh('首先', 'shou3xian1')}, ${zh('其次', 'qi2ci4')}, ${zh('另外', 'ling4wai4')} (in addition), ${zh('最后', 'zui4hou4')}, ${zh('总之', 'zong3zhi1')}.</li>
      </ul>
      ${one('虽然京剧很难懂，但是我很喜欢看。', "Listen: 虽然……但是")}`,
    cam: { target: [ST.link, 0.6, 0.6], az: 0, el: 42, dist: 46 }, lit: 'link', look: {}, scene: 'link',
    fig: "一对关联词",
  },
  {
    kicker: '3.6 · measure words for art', title: "一幅画、一首诗、一座塔", sub: "谈艺术需要的量词",
    body: `
      <p class="lede">第1章学过了人、书和动物的量词。描述艺术需要它自己的量词：数词、量词（红色）、名词（蓝色）。</p>
      <table class="data">${M.MEASURE.map(m => row(zh(m.n + m.m + m.noun), pinyin(m.py), m.en, m.why)).join('')}</table>
      <p>${zh('这幅画')}（这幅画）、${zh('那首诗')}（那首诗）：量词也跟在${zh('这')}和${zh('那')}后面。通用的${zh('个')}也能让人听懂，但用对具体的量词，正是陈述的语言控制一项所描述的“词汇和结构的多样性”的一部分。</p>
      <p>注意拼音里${zh('一')}的声调：在${zh('幅')}和${zh('首')}前面是${pinyin('yi4')}，在${zh('座')}、${zh('件')}和${zh('部')}的第四声前面是${pinyin('yi2')}（第1章的变调）。</p>`,
    cam: { target: [ST.measure, 0.6, 0.6], az: 0, el: 42, dist: 26 }, lit: 'measure', look: {}, scene: 'measure',
    fig: "艺术的量词",
  },
  {
    kicker: '3.7 · 是……的', title: "何时、何地、怎样做成的", sub: "用“是……的”说过去的细节",
    body: `
      <p class="lede">谈论一件艺术品，常常要说它是什么时候、在哪里或怎样做成的。当事情已经知道、重点是细节时，汉语用${zh('是……的', "shi4 … de5")}把细节框起来。</p>
      <p>图中，${zh('是')}和${zh('的')}（蓝色）把细节（红色）固定在中间：</p>
      <table class="data">${M.SHIDE.map(e => row(zh(e.w.join('')), e.focus, e.en)).join('')}</table>
      <p>这座塔是真实存在的：山西应县木塔建于${M.PAGODA}年，是中国现存最古老的全木结构塔。</p>
      <ul>
        <li>细节放在${zh('是')}和动词之间：${zh('你是什么时候来的？')}你是什么时候来的？</li>
        <li>${zh('是')}在口语中可以省略；${zh('的')}不能：${zh('我昨天来的。')}</li>
        <li>说一件新发生的事，就改用${zh('了')}：${zh('我昨天买了一幅画。')}我昨天买了一幅画。如果问的是以后的事，就变成${zh('这幅画是在哪儿买的？')}</li>
      </ul>`,
    cam: { target: [ST.shide, 0.6, 0.8], az: 0, el: 44, dist: 44 }, lit: 'shide', look: {}, scene: 'shide',
    fig: "细节放在“是”和“的”之间",
  },
  {
    kicker: '3.8 · literary text', title: "一首诗的结构", sub: "李白《静夜思》",
    body: `
      <p class="lede">“文学文本”是一种阅读题型。这里是汉语中最有名的诗之一，作者是${zh('李白', "Li3 Bai2")}（701–762），选自${zh('唐诗三百首')}所收的版本：</p>
      ${passage(M.POEM.lines.map((l, i) => `${l}${i % 2 ? '。' : '，'}`), `${M.POEM.title} · ${M.POEM.author}`)}
      <table class="data">${M.POEM.lines.map((l, i) => row(pinyin(M.POEM.py[i]), M.POEM.en[i])).join('')}</table>
      ${one(M.POEM.lines.map((l, i) => `${l}${i % 2 ? '。' : '，'}`).join(''), "听这首诗")}
      <p>图中可以看出它的结构：四行，每行五个字：</p>
      <ul>
        <li><b>押韵</b>（红色）：第1、2、4行以同一个韵结尾，${pinyin('guang1')}、${pinyin('shuang1')}、${pinyin('xiang1')}。</li>
        <li><b>对仗</b>（蓝色）：第3、4行以相同的句式开头，${zh('举头')}（抬头）和${zh('低头')}（低头），上面的月亮转成了远方的家乡。</li>
        <li><b>转折</b>：被误认作霜的月光（第1–2行）变成了思乡之情（第3–4行）。</li>
      </ul>
      <p>较早的版本写作${zh('看月光')}和${zh('望山月')}；上面的版本是小学生学的那一种。考试中，文学文本的题目除了事实，还会问情绪和态度：这里是游子对家乡的思念（${zh('思故乡')}）。</p>`,
    cam: { target: [ST.poem, 0.4, 0.2], az: 0, el: 60, dist: 30 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "押韵与对仗的诗行",
  },
  {
    kicker: '3.9 · rate and intonation', title: "朗读", sub: "声调和一行中的停顿",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation patterns. The presentation’s delivery row asks for pacing and intonation the audience can follow.</p>
      <p>The graph paper plots the first line of the poem as it is read: each syllable’s tone (Chapter 1’s pitch scale), traced in red, and a pause (blue) after the second syllable.</p>
      <p>${zh(M.LINE.zh.join(''))}: ${pinyin(M.POEM.py[0])}, tones ${M.LINE.tones.join(' ')}. Five-character lines are read in two beats, two syllables and then three: ${zh('床前')} / ${zh('明月光')}.</p>
      <ul>
        <li>Keep each tone whole even when you speed up; it is the tones that let a listener follow a fast speaker.</li>
        <li>Pause at the joints of meaning, not mid-phrase: after ${zh('首先')}, after a topic, before ${zh('但是')}.</li>
        <li>A steady rate beats a fast one: the delivery row asks that the audience can follow you without effort.</li>
      </ul>
      ${one('床前明月光', "听：第1行")}`,
    cam: { target: [ST.voice, 2.7, 0], az: 0, el: 6, dist: 30 }, lit: 'reading', look: {}, scene: 'voice',
    fig: "先两拍，再三拍",
  },
  {
    kicker: '3.10 · idiomatic expressions', title: "画龙点睛", sub: "关于艺术的四字成语",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Chinese has thousands of four-character idioms, ${zh('成语', 'cheng2yu3')}, many with a story behind them.</p>
      <p>${zh('画龙点睛', "hua4 long2 dian3 jing1")}: paint a dragon, dot its eyes. A ninth-century history of painting tells of the painter ${zh('张僧繇', "Zhang1 Seng1yao2")}, who painted dragons on a temple wall without eyes, saying that if he dotted them they would fly away. People thought it nonsense and insisted; he dotted two, and those two flew off in thunder, while the eyeless ones stayed on the wall. The idiom now means ${M.IDIOM.means}.</p>
      <p>The figure lights the four characters in turn; the last, the eye ${zh('睛')}, is the point.</p>
      <table class="data">${M.MORE.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>Used well, one idiom lifts a presentation: ${zh('这幅画的颜色很简单，可是那一点红色真是画龙点睛。')} (The painting’s colours are simple, but that one touch of red really brings it to life.) Used wrongly, it stands out; choose one or two you are sure of.</p>`,
    cam: { target: [ST.idiom, 0.8, 0.6], az: 0, el: 40, dist: 28 }, lit: 'eye', look: {}, scene: 'idiom',
    fig: "一点睛，龙就活了",
  },
  {
    kicker: '3.11 · research', title: "研究一个话题", sub: "每个论断都有来源",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The Project Presentation rewards what you found, not what you assumed.</p>
      <p>The CED names the habit to avoid: students ‘often use generalizations, personal anecdotes, and even stereotypes rather than researched examples’, and it suggests credible sources: reputable news outlets, cultural institutions, government, and authentic media from the target culture.</p>
      <p>The figure ties each claim about the qipao (${zh('旗袍', 'qi2pao2')}) to its source (notes written for Atlas):</p>
      <table class="data">${M.RESEARCH.claims.map(([z, en], i) => row(zh(z), en, `${zh(M.RESEARCH.sources[i][0])} · ${M.RESEARCH.sources[i][1]}`)).join('')}</table>
      <p>A claim with no tie, like ${zh(M.RESEARCH.weak)} (${M.RESEARCH.weakEn}), is a generalization, and a wrong one: it costs the cultural-understanding row.</p>
      <p>Cite as you speak: ${zh('根据……', 'gen1ju4')} (according to), ${zh('……的文章说', "de5 wen2zhang1 shuo1")} (…’s article says), ${zh('我在……上看到', "wo3 zai4 … shang4 kan4dao4")} (I saw on…).</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 20, dist: 38 }, lit: 'sources', look: {}, scene: 'research',
    fig: "论断与来源相连",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "项目陈述", sub: `${M.PREP}分钟准备，${M.SPEAK}分钟陈述，${M.POINTS}个得分点`,
    body: `
      <p class="lede">考试的第一道题，占总分的20%。你研究一月份在课程项目资料包中发布的话题，提交一份提纲（你的个人项目参考），考试当天有${M.PREP}分钟准备，${M.SPEAK}分钟陈述，提纲就摆在面前。</p>
      <p>这${M.POINTS}个得分点，逐行列出（图中逐行点亮）：</p>
      <table class="data">${M.ROWS.map(([n, p, w]) => row(n, `${p}`, w)).join('')}</table>
      <p>听一段关于苏绣的示范演讲的开头，${zh('苏绣', 'Su1xiu4')}（为 Atlas 而写）：</p>
      ${say(M.MODEL, "听示范演讲", 'lecture')}
      <p>它做了什么：点明话题，按顺序给出三个因素（${zh('首先')}、${zh('其次')}、${zh('另外')}），用例子支撑它们（一件作品要绣几个月；如今还有专门的学校），并把这项技艺与一种观念联系起来（${zh('慢慢做、做到最好的精神')}：把一件事慢慢做、做到最好的价值）。最后以${zh('总之')}收尾。</p>
      <p>三分钟很短。要准备三个因素，每个配一个例子，每个因素一句关于观念的话，再加一句背得滚瓜烂熟的开场白和结束语。</p>`,
    cam: { target: [ST.rubric, 0.6, 0.6], az: 0, el: 40, dist: 44 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "五行里的十一个得分点",
  },
  {
    kicker: "考试 · 自由回答", title: "自由回答", sub: "四项任务，占一半分数",
    body: `
      <p class="lede">第一部分是四项任务，占考试的50%：两项口头，两项书面。</p>
      <table class="data"><tr><th>任务</th><th></th><th>权重</th><th>时间</th></tr>${M.FRQ.map(f => row(f.name, zh(f.zh), `${f.weight}%`, f.time)).join('')}</table>
      <ul>
        <li><b>项目陈述</b>和<b>问答</b>（图中的红色）取材于你的课程项目；它们是口头的，并会录音。</li>
        <li><b>故事叙述</b>（根据四幅图讲一个故事）和<b>电子邮件回复</b>（回复朋友或社区成员）用键盘输入，繁体或简体都可以，与项目无关。两项共有30分钟。</li>
      </ul>
      <p>四项任务的共同点，用CED对每项任务的话来说：有逻辑的组织，“增强行文流畅的词语和短语”，以及“多样的词汇和语法结构”。本章的关联词和结构对这四项都有用。</p>`,
    cam: { target: [ST.frq, 1.8, 0.6], az: -8, el: 20, dist: 40 }, lit: 'section', look: {}, scene: 'frq',
    fig: "第一部分按权重",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "中国及其邻国。图钉标出联合国教科文组织《世界遗产名录》上四处因艺术和建筑而入选的地方。", facts: () => [['places', `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map((s, i) => [`s${i}`, { text: `${s.zh}, ${s.en} (${s.where}): ${s.what}.`, facts: () => [["世界遗产名录", `${s.year}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.zh}）。`, facts: () => [['here', p.eg]] }])),
  chart: { text: `某市博物馆一年的参观人次，单位为${M.VISITS.unit}（万；假设数据）。`, facts: () => R.map(([y, v]) => [`${y}`, `${v}`]) },
  low: { text: "图表中参观人次最少。", facts: () => [[`${R[M.LOW][0]}`, `${R[M.LOW][1]} ${M.VISITS.unit}`]] },
  high: { text: `参观人次最多：是最少的${M.TIMES}倍，四倍。`, facts: () => [[`${R[M.HIGH][0]}`, `${R[M.HIGH][1]} ${M.VISITS.unit}`]] },
  trend: { text: "某市小学生中参加传统艺术班（书法、绘画、民乐）的比例，逐年（假设数据）。", facts: () => M.TREND.rows.map(([y, v]) => [`${y}`, `${v}%`]) },
  traced: { text: "从第一年起描出的趋势：一次回落，然后升到两倍。", facts: () => [['from', `${M.TREND.rows[0][1]}%`], ['to', `${M.TREND.rows.at(-1)[1]}% (×${M.DOUBLE})`]] },
  parts: { text: "一场演讲的五个部分，随讲到逐一展示：引言、三个要点、结论。", facts: s => { const g = M.talkU(M.U(s, 'talk')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['now', k < 0 ? "暂无" : `${M.PARTS[k][0]} · ${M.PARTS[k][1]}`]]; } },
  link: { text: "一对关联词：每个分句前各一个词，缺一不可。", facts: s => { const l = M.LINKS[M.turn(s, 'link', M.LINKS.length).k]; return [['now', l.s], ['means', l.en]]; } },
  measure: { text: "数词、量词、名词。量词（红色）按种类给名词（蓝色）分类。", facts: s => { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return [['now', `${m.n}${m.m}${m.noun}: ${m.en}`], ['why', m.why]]; } },
  shide: { text: "是……的把已经发生的事情的细节（何时、何地、怎样）框起来。", facts: s => { const e = M.SHIDE[M.turn(s, 'shide', M.SHIDE.length).k]; return [['now', e.w.join('')], ['detail', e.focus]]; } },
  poem: { text: `${M.POEM.title}，${M.POEM.author}（唐）著：四行，每行五个字。第1、2、4行押韵；第3、4行对仗。`, facts: () => [['rhymes', "光 霜 乡"], ['parallel', "举头 · 低头"]] },
  voice: { text: "这首诗第一行的音高随时间变化：声调2 2 2 4 1，第二个音节后有一个停顿。", facts: () => [['beats', '2 + 3']] },
  reading: { text: "正在读的音节，描出它的音高。", facts: s => { const u = M.voiceU(M.U(s, 'voice')), k = Math.min(Math.floor(u * 5), 4); return [['now', `${M.LINE.zh[k]}：声调${M.LINE.tones[k]}`]]; } },
  idiom: { text: `画龙点睛：${M.IDIOM.means}。`, facts: () => M.IDIOM.zh.map((c, i) => [c, `${pinyin(M.IDIOM.py[i])}: ${M.IDIOM.en[i]}`]) },
  eye: { text: "眼睛：故事里，一点就让画上的龙飞走的那一点。", facts: () => [['story', "历代名画记，9世纪"]] },
  sources: { text: "关于旗袍的研究笔记（为 Atlas 而写）：左边是来源，右边是论断，逐一相连。", facts: () => M.RESEARCH.sources.map(([z, en]) => [z, en]) },
  rubric: { text: `项目陈述的${M.POINTS}个得分点，共五行。`, facts: s => { const r = M.ROWS[M.rubricU(M.U(s, 'rubric')).k]; return [[r[0], `${r[1]} points`], ["询问", r[2]]]; } },
  section: { text: "第一部分：四项自由回答任务，占分数的50%。", facts: () => M.FRQ.map(f => [f.name, `${f.weight}%`]) },
};
