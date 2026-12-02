// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Exam facts are the CED's (Fall 2024) and the Question 1 rubric's (Fall 2019). The sample prompt, its
// six sources, every sample thesis, paragraph and the sample essay are written for Atlas and hypothetical; every number
// comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const E = M.EXAM, C = M.CHART, S = k => M.SOURCES.find(s => s.key === k);
// a quotation from the CED or the rubric, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
// an Atlas-written passage (a source, a sample paragraph), set off and labelled
const BQ = 'style="margin: 10px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 16px/1.45 var(--serif); color: var(--strong)"';
const ex = (t, label) => `<blockquote ${BQ}>${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${label}</span></blockquote>`;
const intro = s => `<i>Source ${s.key} (${s.short}). ${s.who[0].toUpperCase() + s.who.slice(1)}; ${s.where}.</i>`;
const chartTable = `<table class="data"><tr><th>日均访客</th>${C.cats.map(c => `<th>${c}</th>`).join('')}</tr><tr><td>封路前</td>${C.before.map(v => `<td>${M.n0(v)}</td>`).join('')}</tr><tr><td>封路期间</td>${C.during.map(v => `<td>${M.n0(v)}</td>`).join('')}</tr><tr><td>变化</td>${M.CH_DIFF.map((d, i) => `<td>+${M.n0(d)} (${M.pct(M.CH_PCT[i])})</td>`).join('')}</tr></table>`;
const rowB = `<table class="data"><tr><th>分</th><th>证据</th><th>评述</th></tr>${M.ROWB.map(b => `<tr><td>${b.pts}</td><td>${b.evid}</td><td>${b.comm}</td></tr>`).join('')}</table>`;
const timeTable = `<table class="data"><tr><th>时间</th><th>内容</th><th>分钟</th></tr>${M.PLAN.map(p => `<tr><td>${p.when}</td><td>${p.name}</td><td>${p.min}</td></tr>`).join('')}</table>`;

// the six sources of Atlas's sample prompt (all hypothetical: invented people, a made-up town, invented numbers)
const TEXT = {
  A: "I have sold hardware on Main Street for twenty-two years. My customers do not carry forty-pound bags of mulch three blocks to a parking garage. During the pilot closure, my sales fell by a fifth. The people strolling past with ice cream are pleasant to see, but they are not buying lumber. If the town makes the closure permanent, my customers will drive to the store by the highway, and they will not come back.",
  C: "When a street closes to cars, restaurants and cafés gained the most in nearly every town I studied: their customers linger. Stores that sell bulky goods are another matter. Their customers need to load a car at the door, and in several towns those stores lost sales in the first year. The towns that kept them added short-term loading spaces on side streets and a carry-to-your-car service. A car-free street is not one decision but many.",
  D: "Our drivers can serve a car-free Main Street. What we cannot do is carry a refrigerator two blocks from a legal space. If the town allows deliveries on Main Street before 10 a.m. and keeps loading zones on the side streets, our members will adjust their routes. Without those two things, deliveries will be slower and more expensive, and the shops will pay for it.",
  E: "A photograph taken on a Saturday in July during the pilot: café tables in the roadway, people walking in the middle of the street, a bike rack, and a loading-zone sign at the corner of Elm Street.",
  F: "I use a wheelchair, and for thirty years I have parked in front of the pharmacy on Main Street. During the pilot, the nearest accessible space was three blocks away, up the Elm Street hill. I am glad the street was lively. I could not get to it. If the town closes Main Street for good, it must keep accessible drop-off at each end and run a shuttle on market days. Otherwise a street “for people” will be a street for some people.",
};
const PROMPT = `${M.TOPICS[2].intro.replace(' …', '')}, turning them into space for people on foot and on bicycles. Supporters point to busier, safer streets; critics worry about shops, deliveries and residents who depend on cars.`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "综合论述文", sub: "第 1 题:六个来源,你的立场",
    body: `
      <p class="lede">第 1 题给你六个关于同一场争论的来源,要你给出自己对它的立场。来源是你的证据;论证必须是你自己的。</p>
      <p>图就是一篇缩小了的作文。六个来源作为纸质卡片摆在桌上:四篇文本、一幅图表和一张图片。你的<b>立场</b>(position)是那枚红色图钉。每当你用一个来源来支持它,就有一根线从那张卡片拉到图钉上。评分标准要求至少有 ${E.minSources} 根线,而且每一根都要系上你自己的解释。</p>
      <p>考试本身的说明:六个来源,其中 ${E.visual} 个是视觉材料,这些里面至少有一个是定量的(图表、曲线图、表格),文本来源每篇约 ${E.words} 个词。你必须综合至少 ${E.minSources} 个来源中的材料,并提出你自己的立场。<b>综合</b>(synthesize),用 CED 的话说,就是“combine different perspectives from sources to form a support of a coherent position.”</p>
      <p>这道题价值 ${E.points} 分,按三行评分:A 行,论点(0–1);B 行,证据与评述(0–4);C 行,精湛表现(sophistication,0–1)。三篇作文合计占考试成绩的 ${Math.round(100 * E.weight)}%。</p>
      <p>本章用一道 Atlas 编写的题,从第一次阅读到写成整篇作文,逐行评分:题干、时钟、阅读并分类来源、论点、证据与评述、引用、推理思路、图表、相互矛盾的来源,以及评分标准的三行。</p>`,
    cam: { target: [ST.table + 0.6, 0.8, 0], az: -6, el: 36, dist: 56 }, lit: 'pin', look: {}, scene: 'table',
    fig: "六个来源,一个立场",
  },
  {
    kicker: "Q1 · 题干", title: "题目及其固定措辞", sub: "两个空位会变;其余每年都一样",
    body: `
      <p class="lede">每道综合题的题干都出自同一个框架。只有两个部分会变:主题介绍,以及你要表明立场的具体主题。</p>
      ${q(`[Subject introduction].<br>${M.STABLE[0]}<br>${M.STABLE[1]} [specific subject from the introduction].`, "CED:第 1 题题干的固定措辞")}
      <p>CED 自己的样题在空位里填的是土地征收(“develops your position on ${M.TOPICS[0].subject}”)和公共图书馆(“${M.TOPICS[1].subject}”)。框架之下,题干每年列出同样的四项任务:带有站得住脚的立场的论点;来自至少三个来源的证据,按 Source A、Source B 等引用,或按括号中的描述引用;解释证据如何支持你的推理思路的评述;以及恰当的语法和标点。</p>
      <p>因为框架从不改变,现在读一遍就行,把时间花在空位上。第二个空位是你的任务:“develops your position on”后面的内容,就是你的论点必须回答的问题。下面是 Atlas 的样题,本章其余部分都用它(它和它的六个来源都是虚构的):</p>
      ${ex(`${PROMPT}<br>${M.STABLE[0]} ${M.STABLE[1]} ${M.TOPICS[2].subject}.`, "Atlas 样题")}
      <p>注意“develops your position on whether towns should close their main streets to cars”要求什么:一个“是”,一个“否”,或一个有条件的“是”或“否”,并加以论证。它并不要求你解释这场争论。</p>`,
    cam: { target: [ST.prompt + 0.8, 5.6, 0], az: -8, el: 6, dist: 46 }, lit: 'slots', look: {}, scene: 'prompt',
    fig: "同一个框架,新的空位",
  },
  {
    kicker: "Q1 · 时钟", title: "十五分钟阅读,四十分钟写作", sub: "阅读时间,以及作文的计划",
    body: `
      <p class="lede">第二部分共 ${E.sectionMin / 60 | 0} 小时 ${E.sectionMin % 60} 分钟,写三篇作文,其中包括 ${E.readingMin} 分钟的<b>阅读时间</b>(reading period)。CED 建议每篇作文约用 ${E.perEssay} 分钟。</p>
      <p>${E.readingMin} + ${E.essays} × ${E.perEssay} = ${E.readingMin + E.essays * E.perEssay} 分钟:这一部分恰好是阅读时间加三篇作文。综合题是考试中阅读量最大的一题(四篇约 ${E.words} 个词的文本、一幅图表和一张图像),所以阅读时间正是阅读它的来源的合适时间。图中把这一部分表示为带时钟的一条带子,下面是第 1 题的计划:</p>
      ${timeTable}
      <p>这是 Atlas 建议的计划,不是规定;三篇作文之间的时间由你自己安排。它保护的是:</p>
      <ul>
        <li><b>拿着铅笔读。</b>对每个来源,用几个词记下它的主张、它对题目的态度,以及你可能会用到的一句话或一个数字。</li>
        <li><b>先决定,再动笔。</b>用五分钟选定立场和三个理由,可以省下写到一半改主意的作文所浪费的二十分钟。</li>
        <li><b>按评分标准重读。</b>每个正文段落都引用了来源并加以解释了吗?至少有三个来源是用字母或描述引用的吗?</li>
      </ul>
      <p>如果时间不够,一个带有评述的完整段落,比再多两段概述更有价值。</p>`,
    cam: { target: [ST.timing, 1.2, 0.4], az: -4, el: 32, dist: 50 }, lit: 'plan', look: {}, scene: 'timing',
    fig: "一个时钟上的整个部分",
  },
  {
    kicker: "Q1 · 阅读来源", title: "六个来源,从上往下读", sub: "开头的介绍行:谁、在哪里、为什么",
    body: `
      <p class="lede">题干让你阅读“the introductory information for each source.” 这是每个来源上最先要读的东西,也是最容易被忽视的。</p>
      <p>每个来源的开头都有一行,告诉你是谁写的或做的、发表在哪里、什么时候。那一行就是关于证据的证据。图中每张卡片依次抬起,先读它的介绍行。Atlas 的六个来源(虚构的):</p>
      <ul>${M.SOURCES.map(s => `<li>Source ${s.key} (${s.kind === 'text' ? 'text' : s.kind === 'chart' ? 'chart' : 'image'}): ${s.who}; ${s.where}.</li>`).join('')}</ul>
      <p>要以修辞的眼光读每一个:谁在说话,对谁说,对结果有什么利害关系?CED 对此说得很直接。</p>
      <ul>
        <li>有些来源比其他来源更可靠或更可信。研究过许多城镇的规划师(Source C)知道的比一家店主一个季度的经历(Source A)更多;而一位店主比任何人都更了解自己的店。</li>
        <li>最有力的论证会认识并承认其来源的<b>偏见和局限</b>,并把它们考虑进去。旅游办公室(Source E)希望城镇看起来不错,并选了一个夏天的星期六;规划办公室(Source B)举办了它所报告的试点。</li>
        <li>一个来源在多大程度上考虑其他立场,反映了它的<b>偏见</b>(bias)。Okafor(Source A)从不提访客的消费;Lin(Source C)则权衡了得失双方。</li>
      </ul>
      <p>有偏见不是把一个来源扔掉的理由。它是说明这个来源能证明什么、不能证明什么的理由,而这正是评分标准所奖励的一种评述。</p>
      ${ex(TEXT.A, intro(S('A')))}
      ${ex(TEXT.C, intro(S('C')))}
      ${ex(TEXT.D, intro(S('D')))}
      ${ex(TEXT.E, intro(S('E')))}
      ${ex(TEXT.F, intro(S('F')))}
      <p>Source B 是一幅图表;它的数字在关于阅读定量来源的那一页上。</p>`,
    cam: { target: [ST.sources, 2.6, 0], az: -4, el: 8, dist: 60 }, lit: 'reading', look: {}, scene: 'sources',
    fig: "先读最上面一行",
  },
  {
    kicker: "Q1 · 给来源分类", title: "支持、使问题复杂化、质疑", sub: "每个来源站在哪里,又是从哪里出发",
    body: `
      <p class="lede">在你表明立场之前,先把各个来源与一个暂定的立场对照着分类。证据和来源要么支持、要么补充、要么反驳一个论点。</p>
      <p>试试这个立场:“close Main Street.” 图中六张卡片滑入三堆:</p>
      <table class="data"><tr><th>分堆</th><th>来源</th></tr>${['for', 'complicates', 'against'].map(st => `<tr><td>${M.STANCE[st]}</td><td>${M.SOURCES.filter(s => s.stance === st).map(s => `${s.key} (${s.short})`).join(', ')}</td></tr>`).join('')}</table>
      <p>中间那一堆最丰富。Lin(Source C)和 Hale(Source D)没有说是或否;他们说的是 <i>yes, if</i>(有条件的赞成)。这些条件,正是一篇作文在“it is good”或“it is bad”之外找到话可说的地方。</p>
      <p><b>立场</b>(position)和<b>视角</b>(perspective)是不同的。Okafor(Source A)和 Abernathy(Source F)都质疑封路,但视角不同:一位是担心销售额的店主,一位是根本去不了那条街的居民。立场相同的来源可以给你两个不同的理由,和两个不同的答案。</p>
      <p>分类也是对你暂定立场的检验。如果反对你的那一堆比你预想的更重,就改变它:CED 指出,新的证据可能要求修改论点或推理思路。一篇进入这场对话的作文,会回应已经论证过的立场,而不是无视它所不同意的那一堆。</p>
      <p>没有哪一堆是该从中展开论证的正确选择。只要来源为它提供证据,一篇站得住脚的作文可以论证应该封路,也可以论证不应封路,或论证有条件地封路。</p>`,
    cam: { target: [ST.sort, 0.4, 0.2], az: -4, el: 42, dist: 60 }, lit: 'sorted', look: {}, scene: 'sort',
    fig: "三堆",
  },
  {
    kicker: "Q1 · 评分标准 A 行", title: "表明立场", sub: "A 行,论点:一分",
    body: `
      <p class="lede">A 行给一分,要求一个“responds to the prompt with a thesis that presents a defensible position.” 这里丢掉的分,大多以同样的三种方式丢掉。</p>
      <p>图中对同一个问题试了三个拟定的论点。只有一个能让图钉立起来。</p>
      <ul>${M.THESES.map(t => `<li><i>${t.name}</i> (${t.pts} ${t.pts === 1 ? 'point' : 'points'}): “${t.text}”</li>`).join('')}</ul>
      <p>评分标准的判分规则说,如果回答有下列情形,就得不到这一分:</p>
      <ul>
        <li>只是重述题目;</li>
        <li>没有表明立场,或者立场含糊、必须靠推断;</li>
        <li>模棱两可,或者只概述了别人的论证而没有学生自己的论证(“some people say it’s good, some people say it’s bad”);</li>
        <li>陈述一个显而易见的事实,而不是提出一个需要辩护的主张(“Millbrook closed Main Street for one summer.”)。</li>
      </ul>
      <p><b>站得住脚</b>(defensible)的论点,是指一位讲道理的读者可以不同意,并且来源至少为它提供了最低限度证据的论点。你不必在论点本身中引用那条证据。</p>
      <p>评分标准的其他说明,值得准确了解:</p>
      <ul>
        <li>如果几个句子彼此靠近,论点可以不止一个句子,也可以出现在回答的任何位置。不过还是把它放在第一段的末尾,那是读者会去看的地方。</li>
        <li>它可以预告推理思路,但不是必须的;论点不必列出后面要讲的各点。</li>
        <li>这一分是给论点的,不管作文其余部分是否支持它。</li>
      </ul>
      <p>一个有限定的立场(“close it, but only once …”)仍然是一个立场,而且往往是更强的立场。完全不站边的立场则不是。</p>`,
    cam: { target: [ST.pin, 1.6, 0], az: -10, el: 24, dist: 30 }, lit: 'thesis', look: {}, scene: 'pin',
    fig: "立得住的图钉",
  },
  {
    kicker: "Q1 · 证据与评述", title: "是证据,不是概述", sub: "只有当你把来源与你的主张系在一起,它才站得住",
    body: `
      <p class="lede">来源本身不是论证。当你解释它显示了什么、为什么支持你的主张时,它才成为证据。这种解释就是<b>评述</b>(commentary)。</p>
      <p>图中,来自 Source B 的线松松地挂在倒下的主张下面:这就是概述。然后评述(红色的结)把它系上,主张就立住了。CED 说:有效地使用证据,是用评述在证据和它所支持的主张之间建立逻辑关系。作者通过评述把来源材料融入自己的推理思路,从而引入它。</p>
      ${ex("Source B is a chart from the Planning Office. It shows visitors on Main Street before and during the closure. On weekends, there were more visitors during the closure.", "一份学生草稿,概述(Atlas 编写)")}
      ${ex(`The closure brought people downtown even on ordinary days: average weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} (Source B), a ${M.pct(M.CH_PCT[0])} increase that festival weekends cannot explain. A street that draws more people on a Tuesday is a street more shops can live on.`, "同样的证据加上评述(Atlas 编写)")}
      <p>第二个版本做到了三件第一个版本没有做到的事:</p>
      <ul>
        <li>它以<b>自己的主张</b>开头,而不是以来源开头:读者知道这个数字为什么在这里。</li>
        <li>它挑出重要的<b>具体细节</b>(工作日、百分比),而不是描述图表。</li>
        <li>它最后说明<b>这条证据对论证意味着什么</b>。</li>
      </ul>
      <p>一个有用的检验:把来源的那句话盖住。如果剩下的什么也没说,这个段落就全是概述。用 CED 的话说,综合要求对他人的论证加以考虑、解释,并整合进自己的论证。</p>`,
    cam: { target: [ST.threads, 2.4, 0], az: -6, el: 12, dist: 34 }, lit: 'commentary', look: {}, scene: 'threads',
    fig: "评述把线系上",
  },
  {
    kicker: "Q1 · 引用", title: "引用来源", sub: "Source C,或括号中的描述",
    body: `
      <p class="lede">每次使用来源都需要引用,无论你是引用原话、转述还是概述。作者必须承认他人的文字、观点、图像和其他作品。</p>
      <p>题干允许两种形式:“Sources may be cited as Source A, Source B, etc., or by using the description in parentheses.” 描述就是来源列表上括号里的标签,如 (Lin article)。哪种都可以;选一种并始终如一。</p>
      <p>引入来源的三种方式,每种仍然要引用(图中依次循环展示):</p>
      <ul>${M.CITE.map(c => `<li><b>${c.name[0].toUpperCase() + c.name.slice(1)}</b>: ${c.ex}</li>`).join('')}</ul>
      <ul>
        <li>当确切的措辞很重要时,用<b>引用原话</b>(quote):一个醒目的短语,或一个你想表明来源确实提出过的主张。引文要短,并融入你自己的句子。</li>
        <li>当观点比措辞更重要时,用<b>转述</b>(paraphrase)。它仍然是来源的观点:要引用。</li>
        <li>用<b>概述</b>(summarize)把一个来源浓缩在一个分句里作铺垫,然后把你的句子用在它的意义上。</li>
      </ul>
      <p>当点明说话人有助于论证时,就点明:“Okafor, who has sold hardware on Main Street for twenty-two years, …” 把介绍行变成了可信度的证据。引用一张图片也一样:“the tourism office’s photograph (Source E) shows …”。</p>
      <p>评分标准在 B 行中数来源的个数,所以要让你用到的每一个都清晰可见。没有引用的转述,是读者数不到的来源。</p>`,
    cam: { target: [ST.cite + 0.6, 1.0, 0], az: -6, el: 22, dist: 38 }, lit: 'tag', look: {}, scene: 'cite',
    fig: "引用原话、转述、概述:都要引用",
  },
  {
    kicker: "Q1 · 推理思路", title: "至少三个来源,一条推理思路", sub: "一步步通向论点的主张",
    body: `
      <p class="lede">B 行奖励<b>推理思路</b>(line of reasoning):一连串主张,每个都有证据支持,合起来通向论点。三个来源是最低要求;一条完整的思路才是目标。</p>
      <p>图中每个主张是通向论点的一块垫脚石,每块都由来自两个来源的线托起。来源的数量在中途达到 ${E.minSources};直到每个主张都被托住,思路才算完成。样例作文的计划:</p>
      <ol>${M.CLAIMS.map(c => `<li>${c.name[0].toUpperCase() + c.name.slice(1)}:Sources ${c.src.join(' and ')}。</li>`).join('')}</ol>
      <p>综合时,作者会借用多个来源的论证,有策略地挑选最相关的信息,并把贴切而具体的来源材料结合起来,作为自己论证的一部分。这意味着:</p>
      <ul>
        <li><b>按主张组织,而不是按来源组织。</b>每个来源一段(“Source A says … Source B says …”),是在带读者游览这些来源。每个主张一段,让两个来源在其中对话,才是综合。</li>
        <li><b>把来源放在一起用。</b>图中的第二块石头把一个质疑该立场的来源(A)和一个回应它的来源(C)配成一对。在同一段里互相赞同、反对或限定的来源,是最清楚的综合。</li>
        <li><b>给主张排序。</b>计划从支持封路的理由,到它的代价,再到回应这个代价的条件。每个主张都需要前一个。</li>
        <li><b>用你需要的。</b>并不要求用上全部六个来源。用好三个胜过提到六个。</li>
      </ul>
      <p>过渡承载着这条思路:“More visitors do not mean every shop gains.” “The same is true of access.” 每一句都说明下一个主张与上一个的关系。</p>`,
    cam: { target: [ST.line, 1.4, -0.8], az: -8, el: 32, dist: 60 }, lit: 'linereason', look: {}, scene: 'line',
    fig: "每块石头都被托住",
  },
  {
    kicker: "Q1 · 定量来源", title: "读图表", sub: "它衡量什么、显示什么、不能说明什么",
    body: `
      <p class="lede">至少有一个来源是定量的:图表、曲线图或表格。读它的方式和读文本一样:是谁做的,它主张什么,它的数字能支持什么、不能支持什么。</p>
      ${ex(chartTable, `<i>Source B (${S('B').short}). Adapted from a report by the Millbrook Office of Planning, which ran the summer pilot. Visitors were counted by sensors at both ends of Main Street.</i> (hypothetical)`)}
      <p>按顺序读:</p>
      <ul>
        <li><b>标题和坐标轴。</b>它统计的是 <i>visitors</i>,即街上的人。它不衡量销售额,也不衡量谁在消费。</li>
        <li><b>比较。</b>封路前与封路期间,工作日和周末分开比。</li>
        <li><b>算一算。</b>工作日:${M.n0(C.during[0])} − ${M.n0(C.before[0])} = ${M.n0(M.CH_DIFF[0])},即 ${M.n0(M.CH_DIFF[0])} ÷ ${M.n0(C.before[0])} = ${M.pct(M.CH_PCT[0])}。周末:${M.n0(C.during[1])} − ${M.n0(C.before[1])} = ${M.n0(M.CH_DIFF[1])},即 ${M.pct(M.CH_PCT[1])}。无论按人数还是按百分比,周末的增幅都更大,但并不是“double”(翻倍)。</li>
        <li><b>局限。</b>只有一个夏天,出自举办试点的办公室。夏天本来就可能很热闹;图表里没有对照的街道。</li>
      </ul>
      <p>然后把它当作证据来用,加上评述,并让主张保持在它所显示的范围之内:</p>
      ${ex(`Weekday visitors rose ${M.pct(M.CH_PCT[0])} during the closure (Source B), so the street drew people on ordinary days, not just weekends; whether those people spent money in every shop is a question the chart cannot answer, and Okafor’s falling sales suggest they did not.`, 'Atlas-written')}
      <p>夸大图表(“the closure doubled business”)是误用图表最常见的方式。一个正确的小主张,比一个错误的大主张是更好的证据。</p>`,
    cam: { target: [ST.chart + 0.6, 3.4, 0], az: -4, el: 6, dist: 36 }, lit: 'diff', look: {}, scene: 'chart',
    fig: "之前与期间",
  },
  {
    kicker: "Q1 · 相互矛盾的来源", title: "让步与反驳", sub: "承认其中属实的部分,再用一个来源回应其余的",
    body: `
      <p class="lede">来源之间会有分歧,最有力的作文会利用这一点。当作者驳斥、反驳或让步于相反的论证和相矛盾的证据时,会增强自己的可信度。</p>
      <p>CED 对这两种做法都下了定义:</p>
      <ul>
        <li><b>让步</b>(concede)是接受一个相对立的主张的全部或一部分为正确,同意它在不同情形下是正确的,或承认自己论证的局限。</li>
        <li><b>反驳</b>(rebut)是对一个论证及其证据提出相对照的视角,或提供另外的证据,表明相对立的主张的全部或一部分是不成立的。</li>
      </ul>
      <p>图中 Source A 向你的主张施压,它倾斜了。你让步一部分(楔子:<i>for most shops</i>),Source C 又推了回去。主张重新立住,更窄也更稳。</p>
      ${ex(`Okafor’s loss is real: her sales “fell by a fifth” during the pilot (Source A). But Lin found the same pattern elsewhere and the fix for it: towns that kept their bulky-goods stores “added short-term loading spaces on side streets” (Source C). The problem is not the closure but a closure without loading.`, "Atlas 编写:先让步,再用一个来源反驳")}
      <p>要注意三点:</p>
      <ul>
        <li>让步是<b>具体的</b>,并且有引用,而不是含糊的“some may disagree”。</li>
        <li>反驳用的是<b>另一个来源</b>,所以两者在对话:这就是综合。</li>
        <li>主张最后是<b>有限定的</b>。论证是持续进行的论述的一部分,所以有效的论证往往避免绝对的词;<i>most</i>、<i>often</i>、<i>only if</i> 这样的修饰语把主张限制在证据所支持的范围内。</li>
      </ul>`,
    cam: { target: [ST.counter, 2.6, 0], az: -6, el: 10, dist: 40 }, lit: 'concede', look: {}, scene: 'counter',
    fig: "先让步,再反驳",
  },
  {
    kicker: "Q1 · 评分标准 B 行", title: "B 行,一步一步", sub: "论据与评析:0 到 4 分",
    body: `
      <p class="lede">B 行占六分中的四分。每上一级台阶,都需要更多的来源,而最重要的是更好的评述。</p>
      ${rowB}
      <p>B 行给整篇作文评分;这里让一个 Atlas 编写的段落一级级往上爬,这样你可以看到每一级。(带有妨碍交流的错误的写作,得不到第四分。)</p>
      ${ex("Closing Main Street is a good idea because it makes the town better. A better town is good for everyone, so Millbrook should do it.", "0:重述论点;没有来源")}
      ${ex("Source B is a chart about how many people visited Main Street before and during the closure. Source E is a photograph of the street with people and tables. These sources are about the closure.", "1:两个来源,被概述")}
      ${ex("Source B shows that more people visited during the closure. Source C says restaurants did well. Source E shows people at tables. This proves that closing the street is good, because people like it.", "2:三个来源;解释简单化,没有推理思路")}
      ${ex(`Closing Main Street brings people downtown. Weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} during the pilot (Source B), and the tourism photo shows tables and crowds in the roadway (Source E). Lin found that restaurants and cafés “gained the most” (Source C). More people on the street means more customers for the town’s businesses.`, "3:三个来源的具体证据支持主张;解释了其中一部分")}
      ${ex(`Closing Main Street brings people downtown, and the kind of visit it brings matters. Weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} during the pilot (Source B), a ${M.pct(M.CH_PCT[0])} rise on ordinary days, not only on busy weekends. The tourism photo shows why: with the cars gone, the roadway becomes space to sit, and café tables fill it (Source E). That is where Lin found the gains, since restaurants and cafés “gained the most” (Source C) because their customers linger. The closure rewards the businesses people stay in, which is the case for closing the street, and also the first sign of who it may leave behind.`, "4:每条证据都得到解释,段落通向下一个主张")}
      <p>从 3 分到 4 分,证据几乎没变;变的是评述。3 分的那段以一个概括(“more customers for the town’s businesses”)结尾,而它自己的 Source C 就与之矛盾。4 分的那段解释了每个细节,并把段落转向下一个主张。</p>`,
    cam: { target: [ST.stair, 2.6, 0], az: -18, el: 14, dist: 36 }, lit: 'climber', look: {}, scene: 'stair',
    fig: "B 行,0 到 4",
  },
  {
    kicker: "Q1 · 评分标准 C 行", title: "深度见解（Sophistication）", sub: "C 行:一分,给作为论证一部分的复杂性",
    body: `
      <p class="lede">C 行给一分,要求“sophistication of thought and/or a complex understanding of the rhetorical situation.” 它是由整个论证赢得的,而不是靠一个短语。</p>
      <p>评分标准对综合作文的判分规则列出了四种得到这一分的方式:</p>
      <ol>${M.ROWC.map(r => `<li>${r[0].toUpperCase() + r.slice(1)}.</li>`).join('')}</ol>
      <p>在综合作文中,前两种最可靠。图中,立场位于两个相互拉扯的来源之间(更多访客,Source B;进不去,Source F),一圈更广阔的背景在它们周围扩大:公共街道是为谁而设的问题。</p>
      <p>回答在下列情形<i>得不到</i>这一分:</p>
      <ul>
        <li>试图联系背景,但主要是笼统的概括(“Throughout history, people have always loved walking”);</li>
        <li>只是暗示或提及其他论证;</li>
        <li>使用复杂的句子或词汇,却无助于论证。</li>
      </ul>
      <p>还有评分标准的说明:只有当精湛表现是学生论证的一部分,而不仅仅是一个短语或一处提及时,才给这一分。结论里的一个“however”不是细致入微的论证;一个由这种张力构成、并在每一段都受它限定的立场才是。</p>
      <p>对一个问题的复杂性缺乏理解,会导致过度简化。精湛表现正相反:看到 Source B 里的访客和 Source F 里的居民都是真实的,并论证一条对两者都有交代的街道。它也是<b>局限</b>:说明你最好的来源无法证明什么。</p>`,
    cam: { target: [ST.context, 1.4, 0.6], az: -6, el: 34, dist: 56 }, lit: 'tension', look: {}, scene: 'context',
    fig: "张力,置于背景之中",
  },
  {
    kicker: "Q1 · 一篇完整的作文", title: "一篇样例作文,评分", sub: "Atlas 的题,一篇作文,逐行评分",
    body: `
      <p class="lede">一篇 Atlas 编写的、针对 Main Street 题干的作文,约 450 个词,是一份出色的 40 分钟答卷所能达到的长度。然后逐行给出得分。</p>
      ${ex("Every town’s main street was built for a purpose, and for most of the last century that purpose was the car. Millbrook’s summer pilot suggests the street can serve more people with the cars gone. <u>The town should close Main Street to cars for good, but only if it builds in the access that deliveries and residents with disabilities need; without that, the closure trades one group of users for another.</u>", "第 1 段")}
      ${ex(`The strongest case for closing the street is that people come. During the pilot, average weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} and weekend visitors from ${M.n0(C.before[1])} to ${M.n0(C.during[1])} (Source B), an increase of more than a third on weekends. The tourism office’s photograph shows what those numbers looked like: café tables in the roadway and a crowd on foot (Source E). Both sources come from offices that want the pilot to look good, and the photo was taken on a summer Saturday, the busiest day there is. But a count is still a count, and a ${M.pct(M.CH_PCT[0])} rise on ordinary weekdays means the street drew people who were not there before. A main street that more people visit is doing its job better.`, "第 2 段")}
      ${ex("More visitors do not mean every shop gains. Dana Okafor, who has sold hardware on Main Street for twenty-two years, writes that her sales “fell by a fifth” because her customers “do not carry forty-pound bags of mulch three blocks” (Source A). Her loss is real, and Priya Lin’s research confirms the pattern: restaurants and cafés “gained the most,” while stores selling bulky goods “lost sales in the first year” (Source C). Yet Lin also reports what fixed it: towns that kept such stores “added short-term loading spaces on side streets.” Okafor’s problem is not the closure itself but a closure without loading, and that is a problem the town can solve.", "第 3 段")}
      ${ex("The same is true of access. The delivery drivers’ association says its members “can serve a car-free Main Street” if deliveries are allowed “before 10 a.m.” and side-street loading zones stay (Source D). Ruth Abernathy, who uses a wheelchair, found the nearest accessible space “three blocks away, up the Elm Street hill”; she was glad the street was lively but “could not get to it” (Source F). Her warning, that a street “for people” can become “a street for some people,” names the real risk. Drop-off points at each end and a market-day shuttle are small costs next to the business a busy street brings.", "第 4 段")}
      ${ex("The question, then, is not whether cars or people own Main Street, but whether everyone can still reach it. Millbrook should close it, and should judge the closure by the people who could not come before: the shopper with a bag of mulch, the driver with a refrigerator, the woman in the wheelchair.", "第 5 段")}
      <table class="data"><tr><th>行</th><th>得分</th><th>理由</th></tr>
        <tr><td>A 论点</td><td>1 / 1</td><td>划线的句子表明了一个站得住脚、有限定的立场(应该封路,但必须有无障碍通行),来源支持它,读者也可以反驳它。它不是重述,也不是“some say”。</td></tr>
        <tr><td>B 证据与评述</td><td>4 / 4</td><td>六个来源全部被引用;要求至少三个。每个正文段落提出一个主张,给出具体的证据(数字、引用的短语),并加以解释。这些主张构成一条思路:人会来;收益不均,但可以补救;必须把无障碍通行建立起来。</td></tr>
        <tr><td>C 精湛表现</td><td>1 / 1</td><td>它始终探究各来源之间的张力(访客对无障碍通行,Okafor 对 Lin),指出自己最好的证据的局限(Source B 和 E 是谁做的、什么时候做的),并把这场争论放进一个更广的问题:公共街道是为谁而设。</td></tr></table>
      <p>${M.EXAM.points} / ${M.EXAM.points}。注意它没有做什么:它没有按顺序概述各个来源,没有主张超出图表所显示的内容,也从不留下一处引文而不用一个句子说明它的意义。</p>`,
    cam: { target: [ST.table + 2.4, 1.4, 0], az: -8, el: 32, dist: 62 }, lit: 'score', look: { score: 1 }, scene: 'table',
    fig: "满分:6 / 6",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const srcFacts = s => [['who', s.who], ['where', s.where], ['kind', s.kind], ['stance', M.STANCE[s.stance]], ['says', s.gist]];
export const PLATES = {
  tablesrc: { text: "Atlas 样题的六个来源,全部是虚构的:四篇文本、一幅图表(Source B)和一张图片(Source E)。", facts: () => [['texts', "A, C, D, F"], ['visual', "B(定量),E"], ["至少引用", `${E.minSources}`]] },
  pin: { text: "你的立场:作文所捍卫的主张。每一条证据都与它相连。", facts: () => [["Row A", "一个站得住脚的立场,1 分"]] },
  threads6: { text: "每个用作证据的来源一根线。评分标准中较高的档次要求来自至少三个来源的具体证据。", facts: s => [['threads', `${M.tableN(M.U(s, 'table'))} of ${M.SOURCES.length}`], ['needed', `${E.minSources}`]] },
  score: { text: "样例作文的得分,每分一个方块。", facts: () => [["Row A", "1 / 1"], ["Row B", "4 / 4"], ["Row C", "1 / 1"], ['total', `${E.points} of ${E.points}`]] },
  sheet: { text: "固定的措辞:每道综合题题干的框架,每年都一样。", facts: () => [['always', M.STABLE[0]], ['then', `${M.STABLE[1]} …`]] },
  slots: { text: "会变的两个空位:主题介绍(蓝色),以及你的立场必须回答的具体主题(红色)。", facts: s => { const t = M.TOPICS[M.promptAt(s).k]; return [['now', t.from], ["position on", t.subject]]; } },
  section: { text: `第二部分:三篇作文共 ${E.sectionMin} 分钟,包括 ${E.readingMin} 分钟的阅读时间。`, facts: () => [["每篇作文", `约 ${E.perEssay} 分钟(CED)`], ['weight', `占考试的 ${Math.round(100 * E.weight)}%`]] },
  plan: { text: "Atlas 为第 1 题建议的计划:在阅读时间里阅读,然后是简短的计划、正文和重读。", facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "时钟,扫过这一部分。", facts: s => { const m = M.timeMin(M.U(s, 'timing')); return [['minute', `${Math.floor(m)} of ${E.sectionMin}`], ['doing', M.planAt(m)]]; } },
  ...Object.fromEntries(M.SOURCES.map(s => [`src${s.key}`, { text: `Source ${s.key},从它的介绍行读起(虚构)。`, facts: () => srcFacts(s) }])),
  reading: { text: "介绍行:谁做了这个来源,发表在哪里,因而它可能有什么利害关系。", facts: s => { const t = M.SOURCES[M.srcAt(s).k]; return [['source', t.key], ['who', t.who], ['where', t.where]]; } },
  trays: { text: "针对暂定立场的三堆:支持、使问题复杂化、质疑。", facts: () => ['for', 'complicates', 'against'].map(st => [M.STANCE[st], M.SOURCES.filter(s => s.stance === st).map(s => s.key).join(', ')]) },
  position2: { text: "用来给来源分类的暂定立场。分类之后它可能会改变。", facts: () => [['position', "close Main Street to cars"]] },
  sorted: { text: "六个来源,各按其态度摆放。Source A 和 F 立场相同,视角不同。", facts: () => M.SOURCES.map(s => [`Source ${s.key}`, M.STANCE[s.stance]]) },
  board: { text: "题干所问的问题:城镇是否应该禁止汽车通行主街。", facts: () => [["回答它", "是、否,或有条件的是/否"]] },
  thesis: { text: "拟定的论点。重述的躺在地上;“some say, others say”在两处之间摇摆;站得住脚的立场则立得住。", facts: s => { const t = M.THESES[M.pinAt(s).k]; return [['now', t.name], ['thesis', t.text], ["Row A", `${t.pts}`]]; } },
  srcB2: { text: "Source B,规划办公室的图表,即将被用作证据。", facts: () => srcFacts(S('B')) },
  claim: { text: "你的主张:你立场的一个理由。只有当证据与它相连时,它才立得住。", facts: () => [['claim', "the closure brings people downtown"]] },
  evthread: { text: "证据。只有概述而没有评述时,它悬在一边:靠近主张,却没有托住它。", facts: s => [['now', M.threadsU(M.U(s, 'threads')).tie < 0.5 ? 'summary' : "用评述系上"]] },
  commentary: { text: "评述:你对证据显示了什么、为什么支持主张的解释。", facts: () => [['CED', "在证据与主张之间建立逻辑关系"]] },
  sentence: { text: "你的句子:你自己的话承载着来源的话。", facts: () => [['rule', "每次使用来源都要引用"]] },
  borrowed: { text: "来自来源的部分:引用原话(确切的词)、转述(用你自己的话说它的观点)或概述(压缩它的要点)。", facts: s => { const c = M.CITE[M.citeAt(s).k]; return [['now', c.name], ['example', c.ex]]; } },
  tag: { text: "引用:Source C,或括号中的描述,(Lin article)。", facts: s => [['now', M.CITE[M.citeAt(s).k].tag]] },
  cards6: { text: "六个来源。一条推理思路用它需要的那些:至少三个。", facts: s => [["目前已引用", `${M.lineSources(M.U(s, 'line'))}`]] },
  linereason: { text: "推理思路:三个主张,一个通向下一个,每个由两个来源托起。", facts: () => M.CLAIMS.map((c, i) => [`claim ${i + 1}`, `${c.name} (${c.src.join(', ')})`]) },
  thesis2: { text: "这些主张通向的论点。", facts: () => [['thesis', M.THESES[2].text]] },
  lineev: { text: "证据线,一次一个来源。", facts: s => [['threads', `${M.lineShown(M.U(s, 'line'))} of ${M.LINE_N}`], ['sources', `${M.lineSources(M.U(s, 'line'))}`]] },
  chartbars: { text: `Source B(虚构):${C.title.toLowerCase()},封路前(蓝)和封路期间(红)。`, facts: () => C.cats.map((c, i) => [c, `${M.n0(C.before[i])} → ${M.n0(C.during[i])}`]) },
  diff: { text: "差值,即封路期间减封路前,以及占封路前的百分比。它衡量的是访客,不是销售额。", facts: () => C.cats.map((c, i) => [c, `+${M.n0(M.CH_DIFF[i])} (${M.pct(M.CH_PCT[i])})`]) },
  claim2: { text: "你的主张,受到一个不同意的来源的检验。", facts: s => [['now', M.counterStep(M.U(s, 'counter'))]] },
  opposing: { text: "Source A 提出反驳:一位五金店店主,试点期间销售额下降。", facts: () => srcFacts(S('A')) },
  concede: { text: "让步:承认其中属实的部分。主张被缩小为大多数店铺,而不是每家店铺。", facts: () => [['CED', "接受一个相对立的主张的全部或一部分"]] },
  rebut: { text: "反驳:另一个来源(Lin,Source C)回应了异议的其余部分。", facts: () => [['CED', "另外的证据,表明该主张的一部分不成立"]] },
  stair: { text: "B 行如一道阶梯:每一级是评分标准的一个档次。", facts: () => M.ROWB.map(b => [`${b.pts}`, b.comm]) },
  climber: { text: "一份回答,随着证据和评述的改进而攀升。", facts: s => { const b = M.ROWB[M.stairAt(s).k]; return [['points', `${b.pts}`], ['evidence', b.evid], ['commentary', b.comm]]; } },
  tension: { text: "各来源之间的一种张力:更多的访客(Source B)对上到不了街道的居民(Source F)。", facts: () => [["C 行路线", M.ROWC[0]]] },
  pin3: { text: "你的立场,被夹在两个来源之间,并受两者限定。", facts: () => [['position', "close it, with access built in"]] },
  ctx: { text: "更广阔的背景:这场争论是一个更大问题的一部分。", facts: () => [["C 行路线", M.ROWC[1]]] },
};
